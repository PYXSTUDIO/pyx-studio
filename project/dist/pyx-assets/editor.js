/* Локальный редактор. Публикация возможна только через замену файла на сервере. */
(()=>{
const form=document.querySelector('#studio-form'), section=document.querySelector('#studio');
if(!form||!section)return;
const status=document.querySelector('#studio-status'),key='pyx.studio.editor.1';
const studio=window.PYX_STUDIO||{};
const projects={miracon:'Miracon',arh:'ARH','nastoyashchiy-pozitiv':'Настоящий позитив',xport:'XPORT',iceflow:'ICEFLOW','mario-mikke':'Mario Mikke',sloi:'SLOI'};
const packages={websites:['Сайт одного дома','Каталог застройщика','Интернет-магазин','Лендинг','Корпоративный сайт'],style_logo:['Логотип','Фирменный стиль','Брендбук'],ux_ui:['Аудит интерфейса','Прототип и дизайн','Дизайн-система'],automation:['ИИ-ассистенты','Чат-боты','Интеграции с CRM и 1С','Автоматизация процессов','ИИ для бизнеса'],packages:['Дизайн упаковки','Линейка товаров','Дизайн этикетки']};
const groups=[
 ['О студии',[['member','Имя и роль ведущего проекта'],['bio','Обращение к клиенту'],['team','Команда и роли'],['partners','Сотрудничество с партнёрами — имя, проект и роль студии']]],
 ['Отзывы клиентов',Array.from({length:3},(_,n)=>[['by'+(n+1),'Автор и компания '+(n+1)],['quote'+(n+1),'Согласованный отзыв '+(n+1)]]).flat()],
 ['Цены и сроки',Object.entries(packages).flatMap(([k,arr])=>arr.map((label,i)=>['price_'+k+'-'+i,label]))],
 ...Object.entries(projects).map(([k,label])=>[label,[['team_'+k,'Команда и роли'],['time_'+k,'Срок работы'],['result_'+k,'Подтверждённый результат, период и источник']]])
];
const container=document.querySelector('#studio-fields');
let data={...studio};
function load(){try{const prior=JSON.parse(localStorage.getItem(key));if(prior&&typeof prior==='object'){data={...data,...prior};status.textContent='Открыт локальный черновик.'}}catch{}}
function save(){
 try{localStorage.setItem(key,JSON.stringify(data));status.textContent='Черновик сохранён в этом браузере.'}
 catch{status.textContent='Не удалось сохранить в браузере. Скачайте файл до закрытия страницы.'}
}
function add(parent,tag,txt='',cls=''){
 const e=document.createElement(tag);e.className=cls;e.textContent=txt;parent.append(e);return e;
}
function build(){
 container.replaceChildren();
 const portrait=add(container,'label','','field');add(portrait,'span','Фото для страницы «О нас» до 750 КБ');
 const file=add(portrait,'input');file.type='file';file.accept='image/jpeg,image/png,image/webp';
 const thumb=add(container,'img');thumb.width=135;thumb.hidden=!data.photo;
 if(data.photo)thumb.src=data.photo;
 const remove=add(container,'button','Убрать фото','under');remove.type='button';remove.hidden=thumb.hidden;
 remove.onclick=()=>{delete data.photo;file.value='';thumb.hidden=remove.hidden=true;thumb.removeAttribute('src');save()};
 file.onchange=()=>{
  const image=file.files[0];if(!image)return;
  if(!['image/jpeg','image/webp','image/png'].includes(image.type)||image.size>750*1024){status.textContent='Выберите JPG, PNG или WebP до 750 КБ.';file.value='';return}
  const reader=new FileReader();reader.onload=()=>{data.photo=reader.result;thumb.src=data.photo;remove.hidden=thumb.hidden=false;save()};reader.readAsDataURL(image);
 };
 add(container,'p','Поля EN относятся к английской версии. Указывайте только публичные данные. Отзыв появится, когда заполнены текст и подпись.','form-detail');
 for(const [title,fields] of groups){
  const block=add(container,'details'),head=add(block,'summary',title);add(head,'span','','plus');
  for(const [k,label] of fields){
   for(const prefix of ['','en_']){
    const field=add(block,'label','','field');add(field,'span',label+(prefix?' · EN':''));
    const id=prefix+k,input=add(field,/^(bio|quote|result|partners|team)/.test(k)?'textarea':'input');
    input.maxLength=1100;input.name=id;input.value=data[id]||'';
    input.oninput=()=>{data[id]=input.value.trim();save()};
   }
  }
 }
}
function open(){section.hidden=location.hash!=='#studio';if(!section.hidden){if(!container.childNodes.length){load();build()}requestAnimationFrame(()=>section.scrollIntoView({block:'start'}))}}
form.addEventListener('submit',e=>{
 e.preventDefault();
 const src='// Публичные материалы PYX Studio\nwindow.PYX_STUDIO = '+JSON.stringify(data,null,2).replaceAll('<','\\u003c')+';\n';
 const link=document.createElement('a');link.href=URL.createObjectURL(new Blob([src],{type:'text/javascript;charset=utf-8'}));link.download='studio.js';document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(link.href),4000);
 status.textContent='Файл готов. Замените им pyx-assets/studio.js на своём сайте.';
});
document.querySelector('#reset-studio').onclick=()=>{
 if(!confirm('Сбросить локальные изменения и вернуться к опубликованным данным?'))return;
 try{localStorage.removeItem(key)}catch{}data={...studio};build();status.textContent='Черновик сброшен.'
};
addEventListener('hashchange',open);open();
})();

