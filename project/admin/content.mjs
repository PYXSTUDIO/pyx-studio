import {readFileSync, readdirSync} from 'node:fs';
import {join} from 'node:path';
import {posts,journalCopy,journalImages} from '../journal.mjs';
import {projects} from '../content.mjs';
import {groups} from '../offers.mjs';
import dictionary from '../en.json' with {type:'json'};

export const root=join(import.meta.dirname,'..','dist');
export const read=file=>readFileSync(join(root,file),'utf8');
export function check(ok,message,status=422){
 if(!ok)throw Object.assign(new Error(message),{status});
}
export const services={websites:'Разработка сайтов',ux_ui:'Дизайн интерфейсов',style_logo:'Фирменный стиль','style_logo/brandbook':'Брендбук',packages:'Дизайн упаковки',automation:'Автоматизация'};
const options=[
 ['studio','О студии',{member:'Имя и роль ведущего проекта',bio:'Обращение к клиенту',team:'Команда и роли',partners:'Партнёры'}],
 ['reviews','Отзывы',Object.fromEntries([1,2,3].flatMap(n=>[['by'+n,'Автор и компания '+n],['quote'+n,'Отзыв '+n]]))],
 ['prices','Цены и сроки',Object.fromEntries(Object.entries(groups).flatMap(([k,g])=>g.map((o,i)=>['price_'+k+'-'+i,o.title])))],
 ['projects','Кейсы',Object.fromEntries(Object.entries(projects).flatMap(([k,p])=>[['team_'+k,p.name+' · Команда'],['time_'+k,p.name+' · Срок'],['result_'+k,p.name+' · Результат']]))],
 ['company','Реквизиты',{name:'Наименование',tax:'ИНН',reg:'ОГРН или ОГРНИП',kpp:'КПП',address:'Юридический адрес',post:'Почтовый адрес',bank:'Наименование банка',bik:'БИК',account:'Расчётный счёт',corr:'Корреспондентский счёт',director:'Руководитель'}]
];
export const panels=Object.fromEntries(options.map(([id,title,fields])=>[id,{title,fields}]));
export const presets=posts.map(p=>({cover:p.cover,detail:p.detail,label:p.short}));
const texts=readFileSync(join(import.meta.dirname,'..','journal.txt'),'utf8').trim().split(/^@/m).filter(Boolean);
const introFields=['title','intro','caption'];
const textKeys={theme:70,short:140,desc:280,title:160,intro:800,caption:350,coverAlt:280,detailAlt:280,body:60000,cite:140,sources:2600};
function original(p,en){
 const tr=x=>en?(journalCopy[x]||dictionary[x]||x):x;
 const lines=texts.find(x=>x.startsWith(p.slug+'\n')).trim().split('\n').slice(1).map(line=>{
  const prefix=line.match(/^[#*+>\-] /)?.[0]||'';
  return prefix+line.slice(prefix.length).split('|')[Number(en)];
 });
 return {theme:tr(p.theme),short:tr(p.short),desc:tr(p.desc),...Object.fromEntries(introFields.map((k,i)=>[k,lines[i]])),
  coverAlt:tr(p.coverAlt),detailAlt:tr(p.detailAlt),body:lines.slice(3).join('\n'),
  cite:p.key==='interface'?(en?'Steve Jobs':'Стив Джобс'):'PYX Studio',
  sources:p.sources.map(([label,url])=>tr(label)+' | '+url).join('\n')};
}
export function seed(){
 const data={};
 for(const p of posts)data[p.key]={slug:p.slug,date:p.date,service:p.service,cover:p.cover,detail:p.detail,
   featured:[0,2,4].includes(p.i),hasEnglish:true,ru:original(p,false),en:original(p,true)};
 const asset=k=>JSON.parse(read('pyx-assets/'+k+'.js').split(/window\.PYX_\w+\s*=\s*/).at(-1).trim().replace(/;$/,''));
 const studio=asset('studio');
 for(const [id,panel] of Object.entries(panels)){
  const src=id==='company'?asset('company'):studio;
  data[id]=Object.fromEntries(keys(id).map(k=>[k,src[k]||'']));
 }
 return data;
}
function keys(id){
 const fields=Object.keys(panels[id].fields);
 return id==='company'?fields:[...fields,...fields.map(x=>'en_'+x),...(id==='studio'?['photo']:[])];
}
const reserved=new Set([...readdirSync(root),...Object.getOwnPropertyNames(Object.prototype),'admin','api','assets','login','account','media','cms','static','uploads']);
for(const p of posts)reserved.delete(p.slug);
export const filePattern=/^uploads\/[a-f0-9]{64}\.webp$/;
function image(value,hasFile){
 check(Object.hasOwn(journalImages,value)||(filePattern.test(value)&&hasFile(value)),'Выберите обложку из списка или загрузите изображение заново.');
 return value;
}
function field(input,max){
 const s=input??'';
 check(typeof s==='string'&&s.length<=max&&!/[\x00-\x08\x0b\x0c\x0e-\x1f]/.test(s),'Проверьте длину и формат полей.');
 return s.trim();
}
export function parseBody(body,format=value=>value){
 const sections=[];
 for(const raw of body.split(/\r?\n/)){
  const line=raw.trim();
  if(!line)continue;
  const [,kind='',rawValue]=line.match(/^(?:([#*+>\-]) +)?(.+)$/);
  const value=format(rawValue);
  if(kind==='#'){sections.push({heading:value,blocks:[],id:'section-'+(sections.length+1)});continue}
  check(sections.length,'Начните текст с заголовка раздела. Например «# Введение».');
  const blocks=sections.at(-1).blocks;
  if((kind==='+'||kind==='-')&&blocks.at(-1)?.kind===kind)blocks.at(-1).rows.push(value);
  else blocks.push({kind,rows:[value]});
 }
 check(sections.length>0&&sections.length<=80&&sections.every(s=>s.blocks.length),'Добавьте текст под каждым заголовком раздела.');
 return sections;
}
export function sources(s){
 return s.split(/\r?\n/).filter(x=>x.trim()).map(line=>{
  const i=line.indexOf('|'),link=line.slice(i+1).trim();
  check(i>0&&line.slice(0,i).trim()&&URL.canParse(link)&&new URL(link).protocol==='https:','Для источника укажите название, знак | и ссылку https://');
  return [line.slice(0,i).trim(),new URL(link).href];
 });
}
export function validate(id,input,strict,hasFile){
 check(input&&typeof input==='object'&&!Array.isArray(input),'Данные не получены.');
 if(Object.hasOwn(panels,id)){
  const record=Object.fromEntries(keys(id).map(k=>[k,field(input[k],id==='company'?350:1100)]));
  if(record.photo)check(filePattern.test(record.photo)&&hasFile(record.photo),'Загрузите фотографию заново.');
  if(strict)for(const pre of ['','en_']){
   if(id==='studio'&&(record[pre+'bio']||record[pre+'team']))check(record[pre+'member'],'Для показа команды укажите имя и роль ведущего проекта.');
   if(id==='reviews')for(const i of [1,2,3])check(!!record[pre+'by'+i]===!!record[pre+'quote'+i],'Заполните и отзыв, и подпись к нему.');
  }
  return record;
 }
 const slug=field(input.slug,100),date=field(input.date,10);
 check(!slug||(/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)&&!reserved.has(slug)),'Выберите свободный адрес из латинских букв, цифр и дефисов.');
 check(!date||(/^\d{4}-\d\d-\d\d$/.test(date)&&Number.isFinite(Date.parse(date))&&new Date(date).toISOString().slice(0,10)===date),'Проверьте дату.');
 check(typeof input.service==='string'&&Object.hasOwn(services,input.service),'Выберите услугу.');
 const result={slug,date,service:input.service,cover:image(field(input.cover,180),hasFile),detail:image(field(input.detail,180),hasFile),
  featured:input.featured===true,hasEnglish:input.hasEnglish===true};
 if(strict)check(slug&&date,'Укажите адрес и дату публикации.');
 for(const lang of ['ru','en']){
  const text=result[lang]=Object.fromEntries(Object.entries(textKeys).map(([k,max])=>[k,field(input[lang]?.[k],max)]));
  if(strict&&(lang==='ru'||result.hasEnglish)){
   check(text.title&&text.intro&&text.theme&&text.body,'Заполните заголовок, рубрику, вступление и текст ('+lang.toUpperCase()+').');
   parseBody(text.body);sources(text.sources);
  }
 }
 return result;
}
