import {exportSite} from './export.mjs';
import {backup} from 'node:sqlite';
import {test} from 'node:test';
import {once} from 'node:events';
import assert from 'node:assert/strict';
import {mkdtempSync,mkdirSync,rmSync,readFileSync,existsSync} from 'node:fs';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {application} from './server.mjs';
import {database,provision,makeStore} from './store.mjs';
import {posts} from '../journal.mjs';

test('Edit, preview, publish, restore and archive using an isolated local database',async t=>{
 const dir=mkdtempSync(join(process.env.PYX_TEST_TMP||tmpdir(),'pyx-test-'));
 let db=database(dir,true),server;
 t.after(async()=>{
  if(server?.listening)await new Promise(ok=>server.close(ok));
  db.close();rmSync(dir,{recursive:true,force:true});
 });
 const password=await provision(db,true);
 await assert.rejects(provision(db,true));
 const origin='http://127.0.0.1:3080';
 let endpoint,cookie='',csrf='';
 async function start(){
  server=application(db,origin);server.listen(0,'127.0.0.1');await once(server,'listening');
  endpoint='http://127.0.0.1:'+server.address().port;
 }
 await start();
 async function send(path,payload,status=200,headers={}){
  const hasBody=payload!==undefined;
  const opts={method:hasBody?'POST':'GET',headers:{host:new URL(origin).host,cookie,origin,'x-pyx-csrf':csrf,'content-type':'application/json',...headers},redirect:'manual'};
  if(hasBody)opts.body=Buffer.isBuffer(payload)?payload:JSON.stringify(payload);
  const {request}=await import('node:http');
  const response=await new Promise((ok,fail)=>{
   const req=request(endpoint+path,opts,res=>{
    const chunks=[];res.on('data',b=>chunks.push(b));res.on('end',()=>ok({code:res.statusCode,headers:res.headers,body:Buffer.concat(chunks).toString()}));
   });
   req.on('error',fail);req.end(opts.body);
  });
  if(path.startsWith('/admin/')){
   assert.equal(response.headers['cache-control'],'no-store');
   assert.match(response.headers['x-robots-tag'],/noindex/);
   assert.match(response.headers['content-security-policy'],/frame-ancestors 'none'/);
  }else if(status===200){
   assert.match(response.headers['x-robots-tag'],/noindex/);
   assert.match(response.headers['content-security-policy'],/frame-ancestors 'self'/);
  }
  assert.equal(response.code,status,path+' '+response.code+' '+response.body.slice(0,90));
  if(status===301)return response.headers.location;
  if(response.headers['set-cookie']){
   const header=response.headers['set-cookie'][0];
   assert.match(header,/HttpOnly; Path=\/; SameSite=Strict/);
   cookie=header.split(';')[0];
  }
  return response.headers['content-type']?.startsWith('application/json')?JSON.parse(response.body):response.body;
 }
 const get=(url,status=200)=>send(url,undefined,status);
 const api=(method,payload,status=200,headers)=>send('/admin/api/'+method,payload,status,headers);
 const doc=id=>api('doc?id='+id);
 const act=(action,d,status=200,extra={})=>api(action,{id:d.id,version:d.version,data:d.data,...extra},status);
 await get('/admin/api/state',401);await get('/admin/store.mjs',401);
 await get('/content.sqlite',404);
 assert.match(await get('/admin/'),/Вход в панель/);
 await api('login',{password:'not-the-owner'},401);
 await api('login',{password},403,{origin:'https://example.org'});
 csrf=(await api('login',{password})).csrf;
 const state=await api('state');
 assert.equal(state.rows.length,10);
 assert.equal(state.csrf,csrf);
 await api('save',{},403,{'x-pyx-csrf':''});
 await get('/admin/store.mjs',404);
 const listing=await get('/articles/');
 const directSite=makeStore(db,{direct:true}).site;
 for(const route of ['/','/en/','/contacts/','/en/contacts/']){
  assert.match(await get(route),/id="brief" data-delivery="manual"/);
  assert(!directSite.pages.get(route.slice(1)+'index.html').includes('data-delivery="manual"'));
 }
 const sitemap=await get('/sitemap.xml');
 const urls=[...sitemap.matchAll(/<loc>(.*?)<\x2floc>/g)].map(m=>new URL(m[1]));
 assert(urls.length>150);
 for(const url of urls){
  const html=await get(url.pathname);
  assert(html.includes('rel="canonical" href="'+url.href+'"'),url.pathname);
  assert.equal((html.match(/<h1[ >]/g)||[]).length,1,url.pathname);
  assert(!html.includes('/pyx-assets/editor.js'));
  assert(!html.includes('mc.yandex.ru'));
  assert(!html.includes('data-delivery="manual"')||html.includes('id="brief"'));
 }
 const redirects=readFileSync(join(import.meta.dirname,'../redirects.csv'),'utf8').trim().split('\n').slice(1);
 for(const line of redirects){
  const [from,to]=line.split(',');
  assert.equal(await get(from+'?source=test',301),to+'?source=test',from);
 }
 t.diagnostic(urls.length+' canonical pages and '+redirects.length+' redirects');
 for(const p of posts)for(const prefix of ['/','/en/']){
  const page=await get(prefix+p.slug+'/');
  assert.match(page,/class="story-index"/);
  assert.match(page,/href="#section-3"/);
  assert(page.includes('datetime="'+p.date+'"'));
  if(prefix==='/en/')assert(!/[А-Яа-яЁё]/.test(page.split('<main')[1].split('</main>')[0]));
 }
 assert(!(await get('/about/')).includes('id="studio-form"'));
 assert(!(await get('/about/')).includes('id="company-form"'));
 assert(!listing.includes('mc.yandex'));
 assert.equal((await get('/articles/')).match(/class="story-card"/g).length,5);
 const before=await doc('brief'),oldTitle=before.data.ru.title;
 before.data.ru.title='Обновлённая статья';
 const draft=await act('save',before);
 await act('save',before,409);
 assert((await get('/'+draft.data.slug+'/')).includes(oldTitle));
 const preview=await get('/admin/preview?id=brief&lang=ru');
 assert.match(preview,/Обновлённая статья/);assert.match(preview,/noindex/);
 const changed=await act('publish',draft);
 assert((await get('/'+draft.data.slug+'/')).includes('Обновлённая статья'));
 const restored=await act('restore',changed,200,{revision:changed.history[0].n});
 assert.equal(restored.data.ru.title,oldTitle);
 await act('publish',restored);
 const data=structuredClone(restored.data);
 data.featured=true;data.hasEnglish=false;data.slug='novaya-statya';data.date='2027-01-02';
 data.ru.title='Новая статья & студия';data.ru.short='Тест <макет>';data.ru.body='# Начало\nТекст черновика\n- Пример\n# Финал\nГотово';
 // A failed first publication must not leave an orphan draft or overwrite the next edit.
 await api('new',{publish:true,data:{...data,slug:''}},422);
 assert.equal((await api('state')).rows.length,state.rows.length);
 const one=await api('new',{publish:true,data:{...data,slug:'one-step',ru:{...data.ru,body:'# Заголовок & текст\n> Цитата <текст>'}}});
 assert.equal(one.version,1);assert(one.published&&!one.changed);
 const single=await get('/one-step/');
 assert.match(single,/<blockquote><p>Цитата &lt;текст&gt;<\/p>/);
 assert.match(single,/Заголовок &amp; текст/);
 one.data.ru.title='Последние правки перед снятием';
 const archived=await act('archive',one,200,{keepEdits:true});
 assert.equal(archived.data.ru.title,one.data.ru.title);
 assert(!archived.published&&archived.changed);
 await get('/one-step/',404);
 const fresh=await api('new',{data});
 await get('/novaya-statya/',404);
 assert.match(await get('/admin/preview?id='+fresh.id+'&lang=en',422),/Перевод отключён/);
 await act('publish',fresh,422,{data:{...data,slug:'admin'}});
 await act('publish',fresh,409,{data:{...data,slug:restored.data.slug}});
 await api('upload',Buffer.from('not a picture'),422,{'content-type':'image/webp'});
 if(process.env.PYX_TEST_PHOTO){
  const bytes=readFileSync(process.env.PYX_TEST_PHOTO);
  const {file}=await api('upload',bytes,200,{'content-type':'image/webp'});
  await get('/pyx-assets/'+file,404);
  await get('/admin/images/'+file.slice(8));
  fresh.data.cover=file;
 }
 let live=await act('publish',fresh);
 if(process.env.PYX_TEST_PHOTO)await get('/pyx-assets/'+live.data.cover);
 const page=await get('/novaya-statya/');
 assert.match(page,/Новая статья &amp; студия/);assert.match(page,/Текст черновика/);
 assert(!page.includes('hreflang="en" href="https://pyxstudio.ru/en/novaya-statya/'));
 assert.match(await get('/articles/'),/Тест &lt;макет&gt;/);
 assert.match(await get('/'),/Тест &lt;макет&gt;/);
 assert.match(await get('/sitemap.xml'),/novaya-statya/);
 await get('/en/novaya-statya/',404);
 live.data.hasEnglish=true;live.data.en.title='A second article';
 live=await act('publish',live);
 assert.match(await get('/en/novaya-statya/'),/A second article/);
 for(const id of ['studio','reviews','prices','projects','company']){
  const fields=state.panels[id].fields;const form=await doc(id);
  const field=Object.keys(fields)[0];form.data[field]='Тест записи '+id;
  if(id==='reviews')form.data.quote1='Отзыв';
  await act('publish',form);
  assert((await get('/pyx-assets/'+(id==='company'?'company':'studio')+'.js')).includes(form.data[field]));
 }
 await new Promise(ok=>server.close(ok));db.close();db=database(dir);await start();
 assert.match(await get('/novaya-statya/'),/Текст черновика/);
 const pending=await doc('seo');
 pending.data.ru.title='Черновик для проверки экспорта';
 await act('save',pending);
 const copy=join(dir,'restored');
 mkdirSync(copy);
 await backup(db,join(copy,'content.sqlite'));
 const restoredDB=database(copy);
 try{
  const restoredSite=makeStore(restoredDB);
  assert.equal(restoredSite.doc('seo').data.ru.title,pending.data.ru.title);
  assert(!restoredSite.site.pages.get(pending.data.slug+'/index.html').includes(pending.data.ru.title));
  assert(restoredSite.site.pages.get('novaya-statya/index.html').includes('Текст черновика'));
  if(process.env.PYX_TEST_PHOTO)assert(restoredSite.file(live.data.cover).length);
  await provision(restoredDB,false);
  assert.equal(restoredDB.prepare('SELECT count(*) n FROM sessions').get().n,0);
 }finally{restoredDB.close()}
 const out=exportSite(db,join(dir,'output'));
 assert(!existsSync(join(out,'one-step'))&&!existsSync(join(out,'pyx-assets','editor.js')));
 assert(existsSync(join(out,'_headers')));
 assert(readFileSync(join(out,'en','contacts','index.html'),'utf8').includes('data-delivery="manual"'));
 assert(!existsSync(join(out,'admin'))&&!existsSync(join(out,'content.sqlite')));
 assert(!readFileSync(join(out,pending.data.slug,'index.html'),'utf8').includes(pending.data.ru.title));
 assert(readFileSync(join(out,'novaya-statya','index.html'),'utf8').includes('Текст черновика'));
 assert(!readFileSync(join(out,'about','index.html'),'utf8').includes('id="studio-form"'));
 assert.throws(()=>exportSite(db,out));
 await act('archive',live);
 await get('/novaya-statya/',404);
 assert(!(await get('/sitemap.xml')).includes('novaya-statya'));
 const fresh2=await api('new',{data:{...data,slug:''}});await act('delete',fresh2);
 await api('logout',{});await get('/admin/api/state',401);
 csrf=(await api('login',{password})).csrf;
 db.exec('UPDATE sessions SET last_seen=unixepoch()-1801');
 await get('/admin/api/state',401);
 csrf=(await api('login',{password})).csrf;
 db.exec('UPDATE sessions SET expires=unixepoch()-1');
 await get('/admin/api/state',401);
 csrf=(await api('login',{password})).csrf;
 await provision(db,false);await get('/admin/api/state',401);
})
