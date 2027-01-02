'use strict';
const q=s=>document.querySelector(s), main=q('#main'), nav=q('#navigation');
let state,csrf='',doc,dirty=false,section='articles',locale='ru',busy=false,timer,filter='',query='';
const imgURL=key=>key?.startsWith('uploads/')?'/admin/images/'+key.slice(8):'/pyx-assets/'+key;
function node(tag,cls='',...children){
 const e=document.createElement(tag);if(cls)e.className=cls;
 e.append(...children);return e;
}
const block=(...xs)=>node('div','stack',...xs);
const pair=(...xs)=>node('div','pair',...xs);
const note=s=>node('p','hint',s);
function btn(title,fn,cls=''){
 const e=node('button',cls,title);e.type='button';
 e.onclick=()=>operate(fn);return e;
}
function link(title,url){
 const a=node('a','button',title);a.target='_blank';a.rel='noopener';a.href=url;return a;
}
function feedback(text,bad=false){
 clearTimeout(timer);
 const e=q('#status');e.textContent=text;e.hidden=false;e.className=bad?'bad':'';
 timer=setTimeout(()=>e.hidden=true,bad?7000:3000);
}
function more(title,...xs){
 const e=node('details','',node('summary','',title),block(...xs));return e;
}
function field(name,obj,key,max,kind='text',extra=''){
 const input=node(kind==='textarea'?'textarea':'input',key==='body'?'body':'');
 if(kind!=='textarea')input.type=kind;
 input.value=obj[key]||'';input.maxLength=max;input.autocomplete='off';
 if(kind==='checkbox')input.checked=!!obj[key];
 input.oninput=()=>{obj[key]=kind==='checkbox'?input.checked:input.value;changed()};
 const label=node('label',kind==='checkbox'?'check':'');
 if(kind==='checkbox')label.append(input,name);else label.append(name,input);
 if(extra)label.append(note(extra));return label;
}
function select(name,options,value,fn){
 const control=node('select');
 for(const [key,text] of Object.entries(options))control.append(new Option(text,key,false,key===value));
 control.onchange=()=>fn(control.value);
 control.setAttribute('aria-label',name);return control;
}
function changed(){
 dirty=true;
 const status=q('#save-state');if(status)status.textContent='Не сохранено';
}
function leave(){return !dirty||confirm('Выйти из редактора без сохранения изменений?')}
addEventListener('beforeunload',event=>{
 if(dirty){event.preventDefault();event.returnValue=''}
});
let lockTimer;
function lock(){
 clearTimeout(lockTimer);csrf='';
 if(!dirty){doc=state=null;main.replaceChildren();nav.replaceChildren()}
 signIn();
}
const channel=typeof BroadcastChannel==='function'?new BroadcastChannel('pyx-admin'):null;
if(channel)channel.onmessage=()=>lock();
addEventListener('pageshow',e=>{if(e.persisted){lock();operate(boot)}});
function signIn(){
 q('#workspace').hidden=true;q('#login').hidden=false;
 q('#error').textContent='';q('#enter').elements.password.focus();
}
async function request(path,data){
 const upload=data instanceof Blob,headers={};
 if(data!==undefined){
  headers['Content-Type']=upload?'image/webp':'application/json';
  if(csrf)headers['X-PYX-CSRF']=csrf;
 }
 const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),30000);
 let resp,result;
 try{
  resp=await fetch('/admin/api/'+path,{method:data===undefined?'GET':'POST',headers,cache:'no-store',
   redirect:'error',signal:controller.signal,body:upload?data:JSON.stringify(data)});
  result=await resp.json();
  if(!result||typeof result!=='object'||Array.isArray(result))throw Error();
  if(resp.ok){
   if(['state','login'].includes(path)&&!result.csrf)throw Error();
   if(path==='upload'&&!result.file)throw Error();
   if(path==='delete'&&!result.deleted)throw Error();
   if((path.startsWith('doc?')||['save','new','archive','publish','discard','restore'].includes(path))&&
      (!result.id||!Number.isSafeInteger(result.version)||!result.data))throw Error();
  }
 }catch{
  throw Error('Нет подтверждения от сервера. Проверьте соединение и состояние материала.');
 }finally{clearTimeout(timeout)}
 if((resp.status===401||resp.status===403)&&path!=='login')lock();
 if(resp.ok&&path!=='logout'&&path!=='login'){
  clearTimeout(lockTimer);lockTimer=setTimeout(lock,30*60*1000);
 }
 if(!resp.ok)throw Error(result.error||'Ошибка сервера.');
 return result;
}
async function operate(fn){
 if(busy)return;
 busy=true;const before=main.inert;main.inert=true;nav.inert=true;
 try{await fn()}catch(err){
  if(q('#workspace').hidden&&q('#login').hidden)signIn();
  if(q('#login').hidden)feedback(err.message,true);
  else q('#error').textContent=err.message;
 }finally{busy=false;main.inert=before;nav.inert=false}
}
q('#enter').onsubmit=e=>{
 e.preventDefault();
 operate(async()=>{
  const input=e.target.elements.password;
  try{const response=await request('login',{password:input.value});csrf=response.csrf;await boot()}
  finally{input.value=''}
 });
};
q('#logout').onclick=()=>operate(async()=>{
 if(!leave())return;
 await request('logout',{});
 dirty=false;lock();channel?.postMessage('logout');
});
function navBar(){
 nav.replaceChildren();
 for(const [key,title] of [['articles','Статьи'],...Object.entries(state.panels).map(([id,p])=>[id,p.title])]){
  const item=btn(title,async()=>{
   if(!leave())return;
   if(key==='articles')await list();else await openDoc(key);
  });
  if(key===section)item.setAttribute('aria-current','page');
  nav.append(item);
 }
}
async function boot(){
 state=await request('state');csrf=state.csrf;
 q('#login').hidden=true;q('#workspace').hidden=false;
 if(dirty&&doc){feedback('Вы снова в панели. Изменения остались в форме.');return}
 list(false);
}
function stateChip(row){
 const text=row.published?(row.changed?'Есть правки':'На сайте'):row.lockedSlug?'Снято с сайта':'Черновик';
 return node('span','state'+(row.published&&!row.changed?' live':''),text);
}
async function list(refresh=true){
 if(refresh)state=await request('state');
 dirty=false;doc=null;section='articles';navBar();
 const rows=state.rows.filter(r=>!state.panels[r.id]).sort((a,b)=>b.updated-a.updated);
 const title=node('h1','','Статьи',node('sup','',String(rows.length)));
 const view=node('div','');
 const search=node('input');search.type='search';search.placeholder='Поиск по названию';search.setAttribute('aria-label',search.placeholder);
 search.value=query;
 function draw(){
  view.replaceChildren();
  for(const row of rows.filter(r=>(!filter||(filter==='published'?r.published:r.changed))&&r.title.toLowerCase().includes(query.toLowerCase()))){
   const image=node('img');image.alt='';image.src=imgURL(row.cover);
   const detail=[row.date&&new Date(row.date).toLocaleDateString('ru-RU'),row.hasEnglish?'RU / EN':'RU',row.featured?'На главную':''].filter(Boolean).join(' · ');
   const entry=btn('',()=>openDoc(row.id),'row');
   entry.replaceChildren(image,node('div','',node('strong','',row.title),node('small','',detail)),stateChip(row),node('span','arrow','↗'));
   view.append(entry);
  }
  if(!view.children.length)view.append(node('p','note','Ничего не найдено.'));
 }
 search.oninput=()=>{query=search.value;draw()};
 const filters=select('Статус',{'':'Все материалы',published:'На сайте',draft:'Черновики и правки'},filter,k=>{filter=k;draw()});
 main.replaceChildren(node('div','title',title,btn('Новая статья  +',start,'hot')),node('div','tools',search,filters),view);
 draw();window.scrollTo(0,0);
}
function start(){
 locale='ru';
 const today=new Date();
 doc={data:{slug:'',date:new Date(today.getTime()-today.getTimezoneOffset()*60000).toISOString().slice(0,10),service:'websites',featured:false,hasEnglish:false,ru:{},en:{},cover:state.presets[0].cover,detail:state.presets[0].detail},history:[]};
 edit();changed();
}
async function openDoc(id){
 const loaded=await request('doc?id='+encodeURIComponent(id));
 doc=loaded;locale='ru';dirty=false;section=state.panels[id]?id:'articles';navBar();edit();
}
async function commit(action,revision){
 const value=await request(doc.id?action:'new',{
  id:doc.id,version:doc.version,data:doc.data,revision,
  publish:action==='publish',keepEdits:action==='archive'&&dirty
 });
 dirty=false;
 if(value.deleted){await list();feedback('Черновик удалён.');return}
 doc=value;
 feedback(({save:'Черновик сохранён.',publish:'Изменения опубликованы.',archive:'Статья снята с публикации.',restore:'Версия восстановлена в черновик.',discard:'Правки отменены.'})[action]);
 if(action==='save'){
  const pos=scrollY;edit(false);window.scrollTo(0,pos);
 }else edit();
}
async function preview(){
 if(!doc.id||dirty)await commit('save');
 const href='/admin/preview?id='+encodeURIComponent(doc.id)+'&lang='+(doc.data.hasEnglish?locale:'ru');
 const tab=window.open(href,'_blank');
 if(tab)tab.opener=null;
 else{q('.actions a')?.remove();const a=link('Открыть предпросмотр ↗',href);q('.actions').prepend(a)}
}
async function upload(file,obj,key,image){
 if(!file)return;
 if(file.size>10*1024*1024||!['image/png','image/jpeg','image/webp'].includes(file.type))throw Error('Выберите JPG, PNG или WebP до 10 МБ.');
 const photo=await createImageBitmap(file);
 const canvas=node('canvas');canvas.width=1200;canvas.height=900;
 const ctx=canvas.getContext('2d',{alpha:false}),z=Math.max(1200/photo.width,900/photo.height);
 ctx.fillStyle='#111414';ctx.fillRect(0,0,1200,900);
 ctx.drawImage(photo,(1200-photo.width*z)/2,(900-photo.height*z)/2,photo.width*z,photo.height*z);photo.close();
 const blob=await new Promise(ok=>canvas.toBlob(ok,'image/webp',.88));
 if(!blob||blob.type!=='image/webp')throw Error('Для загрузки фото нужен браузер с поддержкой WebP.');
 const result=await request('upload',blob);obj[key]=result.file;
 image.src=imgURL(result.file);image.hidden=false;changed();
}
function media(key,title){
 const obj=doc.data,photo=node('img');photo.alt=title;photo.hidden=!obj[key];if(obj[key])photo.src=imgURL(obj[key]);
 const file=node('input');file.type='file';file.accept='image/png,image/jpeg,image/webp';
 file.onchange=()=>operate(()=>upload(file.files[0],obj,key,photo));
 const box=node('div','cover',note(title),photo,node('label','button','Загрузить фото',file));
 if(key==='photo')box.append(btn('Убрать фото',()=>{obj.photo='';photo.hidden=true;changed()},'quiet'));
 else{
  const items=Object.fromEntries(state.presets.map(p=>[p[key],p.label]));
  if(!items[obj[key]])items[obj[key]]='Загруженное фото';
  const pick=select(title,items,obj[key],v=>{obj[key]=v;photo.src=imgURL(v);changed()});
  box.append(pick);
  file.onchange=()=>operate(async()=>{
   await upload(file.files[0],obj,key,photo);
   if(obj[key].startsWith('uploads/'))pick.add(new Option('Загруженное фото',obj[key],false,true));
  });
 }
 return box;
}
function languageArea(render,bilingual=true){
 const tabs=node('div','tabs'),area=block();
 function show(){
  tabs.replaceChildren();area.replaceChildren(render(locale));
  if(!bilingual)locale='ru';
  for(const [code,label] of [['ru','Русский'],['en','English']]){
   const b=btn(label,()=>{locale=code;show()});
   if(locale===code)b.setAttribute('aria-current','true');tabs.append(b);
  }
  tabs.hidden=!bilingual;
 }
 show();return block(tabs,area);
}
function article(){
 const data=doc.data;
 const slug=field('Адрес статьи',data,'slug',100,'text',doc.lockedSlug?'Адрес закреплён за статьёй.':'Латинские буквы, цифры и дефисы');
 slug.querySelector('input').readOnly=!!doc.lockedSlug;
 const service=select('Услуга',state.services,data.service,key=>{data.service=key;changed()});
 const setup=pair(slug,field('Дата публикации',data,'date',10,'date'));
 const fields=pair(node('label','','Ссылка на услугу',service),block(
   field('Показывать на главной',data,'featured',0,'checkbox'),
   note('На главную попадают три самые свежие отмеченные статьи.')));
 const translation=field('Публиковать английскую версию',data,'hasEnglish',0,'checkbox');
 const mediaBox=more('Обложка и иллюстрация',pair(media('cover','Обложка'),media('detail','Внутри текста')),note('Фото обрезается по центру до формата 4∶3. Подойдут JPG, PNG или WebP до 10 МБ.'));
 const content=languageArea(lang=>{
  const obj=data[lang];
  const body=field('Текст статьи',obj,'body',60000,'textarea','Каждая строка — абзац. Начните раздел с # и пробела.');
  const input=body.querySelector('textarea');
  input.placeholder=lang==='ru'?'# Первый раздел\nВведите текст…':'# First section\nStart writing…';
  const toolbar=node('div','extra');
  for(const [symbol,label] of [['#','Заголовок'],['-','Список'],['+','Нумерация'],['>','Цитата'],['*','Иллюстрация']]){
   toolbar.append(btn(label,()=>{
    const start=input.selectionStart,end=input.selectionEnd;
    const prefix=(start>0&&input.value[start-1]!=='\n'?'\n':'')+symbol+' ';
    input.setRangeText(prefix+input.value.slice(start,end),start,end,'end');
    obj.body=input.value;changed();requestAnimationFrame(()=>input.focus());
   },'mini'));
  }
  return block(field('Заголовок',obj,'title',160),
   pair(field('Рубрика',obj,'theme',70),field('Короткий заголовок для карточки',obj,'short',140)),
   field('Вступление',obj,'intro',800,'textarea','Первые 170 символов войдут в описание для поиска.'),
   toolbar,body,more('Подписи, источники и анонс',
    field('Описание карточки',obj,'desc',280,'textarea'),
    field('Подпись к обложке',obj,'caption',350),
    pair(field('Описание обложки',obj,'coverAlt',280),field('Описание иллюстрации',obj,'detailAlt',280)),
    field('Автор цитаты',obj,'cite',140),
    field('Источники',obj,'sources',2600,'textarea','По одному в строке. Например «Название | https://example.org».')));
 });
 const settings=more('Параметры публикации',setup,fields,translation);
 settings.open=!doc.lockedSlug;
 return block(content,mediaBox,settings,
  note('Сохранить можно и незавершённый текст. Для публикации заполните адрес и все обязательные поля.'));
}
function panel(){
 const data=doc.data,def=state.panels[section];
 const content=languageArea(lang=>{
  const area=block(),groups=new Map();
  for(const [key,label] of Object.entries(def.fields)){
   const id=(lang==='en'?'en_':'')+key;
   const control=field(label,data,id,section==='company'?350:1100,/^(bio|quote|result|partners|team)/.test(key)?'textarea':'text');
   if(section==='projects'){
    const name=label.split(' · ')[0];if(!groups.has(name))groups.set(name,[]);
    groups.get(name).push(control);
   }else area.append(control);
  }
  for(const [label,items] of groups)area.append(more(label,...items));
  return area;
 },section!=='company');
 const wrap=block(note(({company:'Заполняйте только те реквизиты, которые хотите показать всем посетителям.',studio:'Укажите имя и роль, чтобы на странице появился блок о команде.',reviews:'Отзыв появится на главной после заполнения подписи и текста.',prices:'Укажите стоимость и срок для каждого пакета услуг.',projects:'Здесь можно уточнить состав команды, сроки и результаты в существующих кейсах.'})[section]),content);
 if(section==='studio')wrap.append(media('photo','Фото для страницы «О студии»'));
 return wrap;
}
function edit(scroll=true){
 const isArticle=section==='articles';
 const label=isArticle?(doc.id?'Редактирование':'Новая статья'):state.panels[section].title;
 const top=node('div','meta',btn('← Все статьи',async()=>{if(leave())await list()},'quiet'),stateChip(doc));
 const title=node('div','title',node('h1','',label));
 if(isArticle&&doc.published)title.append(link('На сайте ↗','/'+doc.lockedSlug+'/'));
 const controls=node('div','actions',btn('Сохранить черновик',()=>commit('save')));
 if(isArticle)controls.append(btn('Предпросмотр ↗',preview));
 controls.append(btn('Опубликовать',async()=>{
  if(confirm('Опубликовать изменения на сайте? Они станут видны посетителям.'))await commit('publish');
 },'hot'));
 const status=note(dirty?'Не сохранено':doc.changed?'Сохранено в черновике':'');status.id='save-state';controls.append(status);
 const extra=node('div','extra');
 if(doc.published&&doc.changed)extra.append(btn('Отменить правки',async()=>{
  if(confirm('Заменить черновик опубликованной версией?'))await commit('discard');
 },'quiet'));
 if(isArticle&&doc.published)extra.append(btn('Снять с публикации',async()=>{
  if(confirm('Снять статью с публикации и сохранить текущие правки в черновике?'))await commit('archive');
 },'quiet'));
 if(isArticle&&doc.id&&!doc.lockedSlug)extra.append(btn('Удалить черновик',async()=>{
  if(confirm('Удалить этот черновик без возможности восстановления?'))await commit('delete');
 },'quiet'));
 const history=more('История публикаций',...doc.history.map(item=>btn('В черновик · '+new Date(item.stamp*1000).toLocaleString('ru-RU'),async()=>{
  if(confirm('Заменить черновик этой версией? Публичная страница пока не изменится.'))await commit('restore',item.n);
 })));
 history.hidden=!doc.history.length;
 main.replaceChildren(top,title,isArticle?article():panel(),controls,extra,history);
 if(scroll)window.scrollTo(0,0);
}
operate(boot);
