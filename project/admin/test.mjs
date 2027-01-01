import {exportSite} from './export.mjs';
import {test} from 'node:test';
import {once} from 'node:events';
import assert from 'node:assert/strict';
import {mkdtempSync,rmSync,readFileSync,existsSync} from 'node:fs';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {application} from './server.mjs';
import {database,provision} from './store.mjs';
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
  assert.equal(response.code,status,path+' '+response.code+' '+response.body.slice(0,90));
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
 const fresh=await api('new',{data});
 await get('/novaya-statya/',404);
 await get('/admin/preview?id='+fresh.id+'&lang=en',422);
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
 const out=exportSite(db,join(dir,'output'));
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
 await provision(db,false);await get('/admin/api/state',401);
})
