import {createServer} from 'node:http';
import {createReadStream,statSync,readFileSync} from 'node:fs';
import {join,extname,resolve} from 'node:path';
import {database,makeStore} from './store.mjs';
import {root,read,check,panels,services,presets,filePattern} from './content.mjs';
import {primary} from '../seo.mjs';
import {types,publicFiles} from './public-files.mjs';
import {isIP} from 'node:net';

const files=publicFiles();
const redirects=new Map(readFileSync(join(import.meta.dirname,'../redirects.csv'),'utf8').trim().split('\n').slice(1).map(l=>l.split(',').slice(0,2)));
const ui=new Map(['index.html','app.js','style.css'].map(name=>[name,readFileSync(join(import.meta.dirname,'ui',name))]));
async function body(req,limit){
 const chunks=[];let total=0;
 for await(const buf of req){total+=buf.length;check(total<=limit,'Слишком большой файл или текст.',413);chunks.push(buf)}
 return Buffer.concat(chunks);
}
export function application(db,origin,{direct=false,trustProxy=false}={}){
 const api=makeStore(db,{direct});
 const url=new URL(origin),secure=url.protocol==='https:';
 check(url.origin===origin&&(secure||url.hostname==='127.0.0.1'||url.hostname==='localhost'),'Укажите HTTPS-адрес без пути или localhost.');
 const cookie=secure?'__Host-pyxAdmin':'pyxLocal';
 const attributes='; HttpOnly; Path=/; SameSite=Strict'+(secure?'; Secure':'');
 const server=createServer({requestTimeout:30000,headersTimeout:12000},async(req,res)=>{
  const send=(code,type,data='')=>{
   res.statusCode=code;res.setHeader('Content-Type',types[type]||type);
   res.end(req.method==='HEAD'?undefined:data);
  };
  const json=(data,status=200)=>send(status,'application/json; charset=utf-8',JSON.stringify(data));
  const redirect=(target,status=301)=>{res.writeHead(status,{Location:target});res.end()};
  res.setHeader('X-Content-Type-Options','nosniff');
  res.setHeader('Referrer-Policy','no-referrer');
  res.setHeader('Permissions-Policy','camera=(), microphone=(), geolocation=()');
  res.setHeader('Cache-Control','no-store');
  let isAdmin=false,preview=false;
  try{
   check(req.headers.host===url.host,'Неверный адрес.',400);
   const target=new URL(req.url,origin);
   check(target.origin===origin&&req.url.startsWith('/'),'Некорректный адрес.',400);
   const path=target.pathname;
   const safe=['GET','HEAD'].includes(req.method);
   isAdmin=path==='/admin'||path.startsWith('/admin/');
   if(isAdmin){
    res.setHeader('X-Robots-Tag','noindex, nofollow');
    res.setHeader('Content-Security-Policy',"default-src 'none'; script-src 'self'; style-src 'self'; font-src 'self'; img-src 'self' blob: data:; connect-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'");
    if(path==='/admin')return redirect('/admin/',308);
    const key=path.slice(7)||'index.html';
    if(safe&&ui.has(key))return send(200,extname(key).slice(1),ui.get(key));
    const token=req.headers.cookie?.split(/;\s*/).find(x=>x.startsWith(cookie+'='))?.slice(cookie.length+1);
    const session=api.session(token);
    if(!safe){
     check(req.method==='POST'&&req.headers.origin===origin,'Запрос отклонён.',403);
     check(req.headers['content-type']?.split(';')[0]===(key==='api/upload'?'image/webp':'application/json'),'Неверный формат.',415);
    }
    const input=async()=>{
     const raw=await body(req,key==='api/login'?4096:1100000);let item;
     try{item=JSON.parse(raw.toString())}catch{}
     check(item&&typeof item==='object'&&!Array.isArray(item),'Проверьте данные.',400);return item;
    };
    if(key==='api/login'&&!safe){
     const {password}=await input();
     const remote=req.headers['x-real-ip'];
     const ip=trustProxy&&req.socket.remoteAddress==='127.0.0.1'&&isIP(remote)?remote:req.socket.remoteAddress;
     const {token:next,csrf}=await api.login(password,ip);
     if(session)api.logout(token);
     res.setHeader('Set-Cookie',cookie+'='+next+attributes);
     return json({csrf});
    }
    check(session,'Войдите в панель.',401);
    if(!safe)check(req.headers['x-pyx-csrf']===session.csrf,'Обновите страницу и повторите вход.',403);
    const recheck=()=>check(api.session(token)?.csrf===session.csrf,'Войдите в панель.',401);
    if(safe){
     if(key==='api/state')return json({csrf:session.csrf,rows:api.list(),panels,presets,services});
     if(key==='api/doc')return json(api.doc(target.searchParams.get('id')));
     if(key==='preview'){
      preview=true;
      res.setHeader('Content-Security-Policy',"default-src 'none'; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data:; base-uri 'none'; frame-ancestors 'none'; form-action 'none'");
      return send(200,'html',api.preview(target.searchParams.get('id'),target.searchParams.get('lang')==='en'?'en':'ru'));
     }
     if(key.startsWith('images/')){
      const file='uploads/'+key.slice(7);
      const data=filePattern.test(file)&&api.file(file);
      check(data,'Фото не найдено.',404);return send(200,'webp',data);
     }
    }else{
     if(key==='api/logout'){
      api.logout(token);res.setHeader('Set-Cookie',cookie+'='+attributes+'; Max-Age=0');return json({ok:true});
     }
     if(key==='api/upload'){
      const bytes=await body(req,2000000);recheck();
      return json({file:api.image(bytes)});
     }
     if(/^api\/(save|new|publish|archive|discard|restore|delete)$/.test(key)){
      const params=await input();recheck();
      check(key==='api/new'||(typeof params.id==='string'&&Number.isSafeInteger(params.version)),'Нужна версия документа.',400);
      return json(api.change(key.slice(4),params));
     }
    }
    return json({error:'Раздел не найден.'},404);
   }
   res.setHeader('Content-Security-Policy',"frame-ancestors 'self'; object-src 'none'; base-uri 'self'");
   check(safe,'Метод недоступен.',405);
   if(origin!==primary.slice(0,-1))res.setHeader('X-Robots-Tag','noindex, nofollow');
   let name;
   try{name=decodeURIComponent(path).slice(1)}catch{return send(400,'txt')}
   if(name.includes('\\')||name.includes('\0')||name.split('/').some(s=>s.startsWith('.')))return send(404,'txt');
   const site=api.site;
   if(redirects.has(path))return redirect(redirects.get(path)+target.search);
   const bare=name.replace(/\/index\.html$/,'').replace(/\/$/,'');
   const alias=bare.replace(/^articles\//,'').replace(/\.html$/,'');
   if(site.active.has(alias)&&name!==alias+'/')return redirect('/'+alias+'/'+target.search);
   if(name===''||name.endsWith('/'))name+='index.html';
   const type=extname(name).slice(1);
   if(site.pages.has(name)){
    const value=site.pages.get(name);
    if(value===null)return send(410,'html',read('404.html'));
    return send(200,type,value);
   }
   const photo=name.replace(/^pyx-assets\//,'');
   if(name.startsWith('pyx-assets/')&&site.assets.has(photo))return send(200,'webp',api.file(photo));
   if(!files.has(name))return send(404,'html',read('404.html'));
   const file=join(root,name),size=statSync(file).size;
   res.setHeader('Content-Type',types[type]);
   if(type!=='html'&&type!=='xml'&&type!=='txt')res.setHeader('Cache-Control','public, max-age=3600');
   let start=0,end=size-1;
   res.setHeader('Accept-Ranges','bytes');
   if(req.headers.range){
    const m=/^bytes=(\d*)-(\d*)$/.exec(req.headers.range);
    if(m){start=m[1]?Number(m[1]):Math.max(0,size-Number(m[2]));if(m[1]&&m[2])end=Math.min(end,Number(m[2]))}
    if(!m||start>end){res.setHeader('Content-Range','bytes */'+size);return send(416,'txt')}
    res.statusCode=206;res.setHeader('Content-Range','bytes '+start+'-'+end+'/'+size);
   }
   res.setHeader('Content-Length',size?end-start+1:0);
   if(req.method==='HEAD'||!size)return res.end();
   const stream=createReadStream(file,{start,end});stream.on('error',()=>res.destroy());res.on('close',()=>stream.destroy());stream.pipe(res);
  }catch(error){
   if(res.headersSent)return res.destroy();
   const message=error.status?error.message:'Не удалось выполнить операцию.';
   if(!error.status)console.error(error.name,error.code||'');
   if(preview){
    const detail=message.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
    return send(error.status||500,'html','<!doctype html><html lang="ru"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Предпросмотр · PYX</title><link rel="stylesheet" href="/admin/style.css"><main><h1>Проверьте статью</h1><p>'+detail+'</p><p>Вернитесь во вкладку редактора и повторите предпросмотр.</p></main></html>');
   }
   if(isAdmin)json({error:message},error.status||500);else send(error.status||500,'txt',message);
  }
 });
 return server;
}
if(resolve(process.argv[1]||'')===import.meta.filename){
 const port=Number(process.env.PORT||3080),origin=process.env.PYX_ORIGIN||'http://127.0.0.1:'+port;
 application(database(),origin,{direct:process.env.PYX_CONTACT_PHP==='1',trustProxy:process.env.PYX_TRUST_PROXY==='1'}).listen(port,'127.0.0.1',()=>console.log('PYX Studio · '+origin+'/admin/'));
}
