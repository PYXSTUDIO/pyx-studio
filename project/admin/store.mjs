import {DatabaseSync} from 'node:sqlite';
import {randomBytes,createHash,timingSafeEqual,scrypt} from 'node:crypto';
import {promisify} from 'node:util';
import {mkdirSync,realpathSync,existsSync} from 'node:fs';
import {homedir} from 'node:os';
import {join,resolve,sep} from 'node:path';
import {seed,check,validate,panels,root} from './content.mjs';
import {renderSite} from './site.mjs';

const derive=promisify(scrypt);
const hash=(pass,salt)=>derive(pass,salt,64,{N:65536,r:8,p:2,maxmem:128*1024*1024});
export const random=()=>randomBytes(32).toString('base64url');
export const digest=value=>createHash('sha256').update(value).digest('hex');
const idleSeconds=30*60;
const now=()=>Math.floor(Date.now()/1000);
export const dataDir=()=>resolve(process.env.PYX_DATA||join(homedir(),'.pyx-studio'));
export function database(dir=dataDir(),init=false){
 process.umask(0o077);
 if(init)mkdirSync(dir,{recursive:true,mode:0o700});
 check(existsSync(dir),'Сначала выполните node admin/manage.mjs init');
 dir=realpathSync(dir);
 check(dir!==root&&!dir.startsWith(root+sep),'Хранилище должно быть за пределами dist.');
 const file=join(dir,'content.sqlite');
 if(!init)check(existsSync(file),'Сначала выполните node admin/manage.mjs init');
 const db=new DatabaseSync(file);
 db.exec('PRAGMA busy_timeout=4000; PRAGMA foreign_keys=ON; PRAGMA journal_mode=WAL; PRAGMA synchronous=FULL');
 db.exec([
  'CREATE TABLE IF NOT EXISTS owner (id INTEGER PRIMARY KEY CHECK(id=1),salt TEXT NOT NULL,hash BLOB NOT NULL)',
  'CREATE TABLE IF NOT EXISTS sessions (key TEXT PRIMARY KEY, csrf TEXT NOT NULL, expires INTEGER NOT NULL, last_seen INTEGER NOT NULL)',
  'CREATE TABLE IF NOT EXISTS docs (id TEXT PRIMARY KEY, version INTEGER NOT NULL, draft TEXT, live TEXT, slug TEXT UNIQUE, updated INTEGER NOT NULL)',
  'CREATE TABLE IF NOT EXISTS versions (n INTEGER PRIMARY KEY,id TEXT NOT NULL, data TEXT NOT NULL, stamp INTEGER NOT NULL)',
  'CREATE TABLE IF NOT EXISTS photos (file TEXT PRIMARY KEY, bytes BLOB NOT NULL)',
  'CREATE TABLE IF NOT EXISTS attempts (ip TEXT NOT NULL, stamp INTEGER NOT NULL)'
 ].join(';'));
 // Existing sessions have no known activity time. Require a fresh login after upgrading.
 if(!db.prepare('PRAGMA table_info(sessions)').all().some(col=>col.name==='last_seen')){
  db.exec('ALTER TABLE sessions ADD COLUMN last_seen INTEGER NOT NULL DEFAULT 0');
 }
 return db;
}
function transaction(db,fn){
 db.exec('BEGIN IMMEDIATE');
 try{const x=fn();db.exec('COMMIT');return x}
 catch(e){db.exec('ROLLBACK');throw e}
}
export async function provision(db,init){
 const password=randomBytes(21).toString('base64url'),salt=random(),derived=await hash(password,salt);
 transaction(db,()=>{
  const existing=db.prepare('SELECT id FROM owner').get();
  check(init?!existing:existing,init?'Панель уже настроена. Для смены пароля используйте reset.':'Сначала выполните init.');
  if(init){
   const insert=db.prepare('INSERT INTO docs VALUES(?,1,NULL,?,?,?)');
   for(const [id,value] of Object.entries(seed()))insert.run(id,JSON.stringify(value),value.slug||null,now());
  }
  db.prepare('INSERT OR REPLACE INTO owner VALUES(1,?,?)').run(salt,derived);
  db.exec('DELETE FROM sessions; DELETE FROM attempts');
 });
 return password;
}
export function makeStore(db,{direct=false}={}){
 const get=id=>db.prepare('SELECT * FROM docs WHERE id=?').get(id);
 const hasFile=file=>!!db.prepare('SELECT 1 FROM photos WHERE file=?').get(file);
 const entries=()=>db.prepare('SELECT * FROM docs ORDER BY rowid').all();
 const live=()=>Object.fromEntries(entries().filter(row=>row.live).map(row=>[row.id,JSON.parse(row.live)]));
 const file=name=>db.prepare('SELECT bytes FROM photos WHERE file=?').get(name)?.bytes;
 const info=row=>({id:row.id,version:row.version,published:!!row.live,changed:!!row.draft,lockedSlug:row.slug,updated:row.updated});
 const describe=row=>({...info(row),data:JSON.parse(row.draft||row.live),history:db.prepare('SELECT n,stamp FROM versions WHERE id=? ORDER BY n DESC LIMIT 10').all(row.id)});
 const user=()=>db.prepare('SELECT * FROM owner').get();
 check(user(),'Сначала выполните node admin/manage.mjs init');
 const publishedSite=()=>renderSite(live(),false,direct);
 let site=publishedSite();
 let hashing=0;
 return {
  get site(){return site},file,
  async login(password,ip){
   const t=now();
   db.prepare('DELETE FROM attempts WHERE stamp<?').run(t-600);
   db.prepare('DELETE FROM sessions WHERE expires<=? OR last_seen<=?').run(t,t-idleSeconds);
   check(hashing<2&&db.prepare('SELECT count(*) n FROM attempts').get().n<120&&
    db.prepare('SELECT count(*) n FROM attempts WHERE ip=?').get(ip).n<8,'Слишком много попыток. Попробуйте позже.',429);
   check(typeof password==='string'&&password.length<=256,'Проверьте пароль.',401);
   db.prepare('INSERT INTO attempts VALUES(?,?)').run(ip,t);
   const owner=user();let result;
   hashing++;
   try{result=await hash(password,owner.salt)}finally{hashing--}
   check(timingSafeEqual(result,owner.hash)&&owner.salt===user().salt,'Проверьте пароль.',401);
   db.prepare('DELETE FROM attempts WHERE ip=?').run(ip);
   const token=random(),csrf=random();
   db.prepare('INSERT INTO sessions(key,csrf,expires,last_seen) VALUES(?,?,?,?)').run(digest(token),csrf,t+8*3600,t);
   return {token,csrf};
  },
  session(token){
   if(!token)return;
   const t=now(),key=digest(token);
   const session=db.prepare('SELECT csrf,last_seen FROM sessions WHERE key=? AND expires>? AND last_seen>?').get(key,t,t-idleSeconds);
   if(session&&session.last_seen<t-30)db.prepare('UPDATE sessions SET last_seen=? WHERE key=?').run(t,key);
   return session;
  },
  logout(token){db.prepare('DELETE FROM sessions WHERE key=?').run(digest(token))},
  list(){return entries().map(row=>{
   const d=JSON.parse(row.draft||row.live);
   return {...info(row),title:panels[row.id]?.title||d.ru.title||'Без названия',date:d.date,slug:d.slug,cover:d.cover,hasEnglish:d.hasEnglish,featured:d.featured};
  })},
  doc(id){const row=get(id);check(row,'Материал не найден.',404);return describe(row)},
  image(bytes){
   // Canvas may wrap a lossy WebP frame in VP8X. Store only the image frame.
   const size=bytes.length;
   const bad='Выберите другую фотографию в формате JPG, PNG или WebP.';
   check(size>30&&size<=2000000&&bytes.toString('latin1',0,4)==='RIFF'&&bytes.readUInt32LE(4)===size-8&&
    bytes.toString('latin1',8,12)==='WEBP',bad);
   let frame;
   for(let pos=12;pos<size;){
    check(pos+8<=size,bad);
    const kind=bytes.toString('latin1',pos,pos+4),length=bytes.readUInt32LE(pos+4);
    const next=pos+8+length+(length%2);
    check(next<=size,bad);
    if(kind==='VP8 '){
     check(!frame&&length>=10&&bytes.readUIntBE(pos+11,3)===0x9d012a&&
      bytes.readUInt16LE(pos+14)===1200&&bytes.readUInt16LE(pos+16)===900,bad);
     frame=bytes.subarray(pos,next);
    }else check(['VP8X','ICCP','EXIF','XMP '].includes(kind),bad);
    pos=next;
   }
   check(frame,bad);
   bytes=Buffer.concat([bytes.subarray(0,12),frame]);
   bytes.writeUInt32LE(bytes.length-8,4);
   const name='uploads/'+digest(bytes)+'.webp';
   db.prepare('INSERT OR IGNORE INTO photos VALUES(?,?)').run(name,bytes);
   return name;
  },
  preview(id,lang){
   const row=get(id);
   check(row&&!Object.hasOwn(panels,id),'Выберите статью.',404);
   const article=validate(id,JSON.parse(row.draft||row.live),true,hasFile);
   check(lang==='ru'||article.hasEnglish,'Перевод отключён.');
   const view=renderSite({...live(),[id]:article},true);
   return view.pages.get((lang==='en'?'en/':'')+article.slug+'/index.html')
     .replaceAll('/pyx-assets/uploads/','/admin/images/').replace(/<script\b[^>]*>[\s\S]*?<\/script>/g,'');
  },
  change(action,{id,version,data,revision,publish=false,keepEdits=false}){
   let candidate;
   const result=transaction(db,()=>{
    if(action==='new'){
     id='a-'+randomBytes(12).toString('hex');
     db.prepare('INSERT INTO docs VALUES(?,0,NULL,NULL,NULL,?)').run(id,now());
     version=0; action=publish===true?'publish':'save';
    }
    const row=get(id);
    check(row,'Материал не найден.',404);
    check(row.version===version,'Материал изменился в другой вкладке. Скопируйте свои правки и обновите страницу.',409);
    const article=!Object.hasOwn(panels,id);
    let {draft,live:published,slug}=row;
    if(action==='restore'){
     const item=db.prepare('SELECT data FROM versions WHERE n=? AND id=?').get(revision,id);
     check(item,'Версия не найдена.',404);draft=item.data;
    }else if(action==='discard'){
     check(published,'Нет опубликованной версии.');draft=null;
    }else if(action==='delete'){
     check(article&&!published&&!slug,'Удалять можно только новые черновики.');
     db.prepare('DELETE FROM docs WHERE id=?').run(id);return {deleted:true};
    }else if(action==='archive'){
     check(published&&article,'Эту запись нельзя снять с публикации.');
     if(keepEdits===true){
      const value=validate(id,data,false,hasFile);
      check(value.slug===slug,'Адрес уже опубликованной статьи менять нельзя.');
      draft=JSON.stringify(value);
     }
     draft=draft||published;published=null;
    }else{
     check(action==='save'||action==='publish','Неизвестное действие.',400);
     const value=validate(id,data,action==='publish',hasFile);
     check(!slug||slug===value.slug,'Адрес уже опубликованной статьи менять нельзя.');
     if(value.slug)check(!db.prepare('SELECT 1 FROM docs WHERE slug=? AND id<>?').get(value.slug,id),'Адрес уже занят.',409);
     draft=JSON.stringify(value);
     if(action==='publish'){published=draft;draft=null;slug=value.slug||null}
    }
    if(['publish','archive'].includes(action)){
     if(row.live)db.prepare('INSERT INTO versions(id,data,stamp) VALUES(?,?,?)').run(id,row.live,now());
     db.prepare('DELETE FROM versions WHERE id=? AND n NOT IN (SELECT n FROM versions WHERE id=? ORDER BY n DESC LIMIT 10)').run(id,id);
    }
    db.prepare('UPDATE docs SET version=version+1,draft=?,live=?,slug=?,updated=? WHERE id=?').run(draft,published,slug,now(),id);
    if(['publish','archive'].includes(action))candidate=publishedSite();
    return describe(get(id));
   });
   if(candidate)site=candidate;
   return result;
  }
 };
}
