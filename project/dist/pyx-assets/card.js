/* Редактор открывается по ссылке #edit. Публичный вид читает только company.js. */
(()=>{
'use strict';
const en=document.documentElement.lang==='en';
const fields=en?{name:'Registered name',tax:'Tax ID',reg:'Registration number',kpp:'Tax registration code',address:'Registered address',post:'Postal address',bank:'Bank',bik:'Bank identification code',account:'Account number',corr:'Correspondent account',director:'Director'}:{name:'Полное наименование',tax:'ИНН',reg:'ОГРН или ОГРНИП',kpp:'КПП',address:'Юридический адрес',post:'Почтовый адрес',bank:'Наименование банка',bik:'БИК',account:'Расчётный счёт',corr:'Корреспондентский счёт',director:'Руководитель'};
const byId=id=>document.getElementById(id);
const form=byId('company-form');
if(!form&&!en)return;
const list=byId('company-list'),preview=byId('requisites'),edit=byId('edit');
const messages=byId('company-status'),editStatus=byId('edit-status');
const copy=byId('copy-company'),save=byId('export-company'),original=window.PYX_COMPANY||{};
const key='pyx.info.v1';
let rows='';
function el(n,t){const item=document.createElement(n);item.textContent=t;return item}
function readable(obj){
 return Object.entries(fields).filter(([id])=>typeof obj[id]==='string'&&obj[id].trim()).map(([id,label])=>[!en&&id==='reg'?(obj[id].trim().length===15?'ОГРНИП':'ОГРН'):label,obj[id].trim()]);
}
function paint(obj){
 const values=readable(obj);
 list.replaceChildren();
 for(const [label,value] of values){
   const line=document.createElement('div');
   line.append(el('dt',label),el('dd',value));list.append(line);
 }
 list.hidden=copy.hidden=save.hidden=!values.length;
 byId('request-info').hidden=!!values.length;
 messages.textContent='';
 rows=values.map(pair=>pair.join(' — ')).join('\r\n');
}
function download(name,contents,type){
 const url=URL.createObjectURL(new Blob([contents],{type:type+';charset=UTF-8'}));
 const a=document.createElement('a');a.href=url;a.download=name;
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);
}
copy.addEventListener('click',async()=>{
 try{await navigator.clipboard.writeText(rows);messages.textContent=en?'Company details copied':'Реквизиты скопированы'}
 catch{
 const range=document.createRange();range.selectNodeContents(list);const sel=window.getSelection();
 sel.removeAllRanges();sel.addRange(range);
 messages.textContent=en?'Details selected. Choose Copy on your device.':'Текст выделен. Выберите «Копировать» на устройстве.';
 }
});
save.addEventListener('click',()=>download('PYX-Studio.txt','\uFEFF'+rows+'\r\n','text/plain'));
if(!form){paint(original);return}
const draft=()=>Object.fromEntries(Object.keys(fields).map(k=>[k,form.elements.namedItem(k).value.trim()]));
const fill=obj=>Object.keys(fields).forEach(id=>{form.elements.namedItem(id).value=typeof obj[id]==='string'?obj[id]:''});
function activate(){
 if(location.hash!=='#edit'){paint(original);edit.hidden=true;return}
 if(!form.querySelector('input')){
  for(const [id,title] of Object.entries(fields)){
   const label=document.createElement('label');label.className='field';
   const input=document.createElement('input');input.name=id;input.type='text';input.maxLength=350;
   if(['tax','reg','kpp','bik','account','corr'].includes(id))input.inputMode='numeric';
   label.append(el('span',title),input);form.querySelector('.company-fields').append(label);
  }
 }
 let obj=original;
 try{const local=localStorage.getItem(key);if(local){obj=JSON.parse(local)||original;editStatus.textContent='Открыт ваш локальный черновик.'}}catch{}
 fill(obj);paint(obj);edit.hidden=false;
 requestAnimationFrame(()=>edit.scrollIntoView({block:'start'}));
}
function remember(){
 const obj=draft();
 try{localStorage.setItem(key,JSON.stringify(obj));editStatus.textContent='Черновик сохранён в этом браузере.'}
 catch{editStatus.textContent='Локальное сохранение отключено. Скачайте company.js до закрытия страницы.'}
 return obj;
}
form.addEventListener('input',()=>{paint(remember())});
form.addEventListener('submit',e=>{e.preventDefault();paint(remember());preview.scrollIntoView({block:'start'})});
byId('download-company').addEventListener('click',()=>{
 const obj=remember();
 const js='// Публичные реквизиты PYX Studio\nwindow.PYX_COMPANY = '+JSON.stringify(obj,null,2).replaceAll('<','\\u003c')+';\n';
 download('company.js',js,'text/javascript');
 editStatus.textContent='Файл подготовлен. Замените им pyx-assets/company.js в папке сайта, чтобы обновить публичную карточку.';
});
byId('reset-company').addEventListener('click',()=>{
 if(!window.confirm('Очистить локальный черновик и вернуться к опубликованным данным?'))return;
 try{localStorage.removeItem(key)}catch{}fill(original);paint(original);editStatus.textContent='Черновик сброшен.';
});
addEventListener('hashchange',activate);
activate();
})();
