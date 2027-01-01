import {journalCopy} from './journal.mjs';
import {privacyCopy} from './privacy.mjs';
import {automationCopy} from './automation.mjs';
import {dictionary} from './concepts.mjs';
import {readFileSync,writeFileSync,mkdirSync,globSync} from 'node:fs';
import {translations} from './offers.mjs';
const path='dist/';
const pages=()=>globSync('**/index.html',{cwd:path}).filter(name=>!name.startsWith('en/')).sort();
const file=name=>readFileSync(path+name,'utf8');
const langMap=(html,fn)=>html.replace(/(<[^>]+>)|([^<]+)/g,(all,tag,txt)=>{
 if(tag)return tag.replace(/\b(aria-label|alt|content|data-name|data-prompt|title|placeholder|value)="([^"]*)"/g,(item,attr,value)=>attr+'="'+fn(value)+'"');
 return txt.trim()?txt.replace(txt.trim(),()=>fn(txt.trim())):txt;
});
const rus=/[А-Яа-яЁё]/;
const sanitize=s=>s.replace(/<section class="section split" id="studio"[\s\S]*?(?=<section class="section split"><h2>Связаться)/,'').replace(/<script defer src="\/pyx-assets\/editor\.js(?:\?v=\d+)?"><\/script>/,'');
export function inventory(){
 const strings=new Set();
 for(const name of pages())langMap(sanitize(file(name)),t=>{if(rus.test(t))strings.add(t);return t});
 return Array.from(strings);
}
export function localize(){
 const map={...JSON.parse(readFileSync('en.json','utf8')),...translations,...dictionary,...automationCopy,...privacyCopy,...journalCopy};
 const missing=new Set();
 for(const name of pages()){
   const slug=name.slice(0,-10);
   let txt=sanitize(file(name));
   txt=langMap(txt,t=>{
    if(!rus.test(t))return t;
    if(!map[t]){missing.add(t);return t}
    return map[t].replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')
   }).replace('<html lang="ru"','<html lang="en"').replace(/(<a [^>]*?href=")\/(?!en\/|pyx-assets\/)/g,'$1/en/')
    .replace('lang="en" hreflang="en" href="/en/'+slug+'" aria-label="English">EN<','lang="ru" hreflang="ru" href="/'+slug+'" aria-label="Русский">RU<')
    .replace('<link rel="canonical" href="https://pyxstudio.ru/','<link rel="canonical" href="https://pyxstudio.ru/en/')
    .replace(/<link rel="preload" href="[^"]*cyrillic[^>]*>/,'');
   txt=txt.replace('subject=Реквизиты%20PYX%20Studio','subject=PYX%20Studio%20company%20details');
   txt=txt.replace('subject=Отзыв%20согласия','subject=Withdraw%20consent');
   const dir=path+'en/'+slug;mkdirSync(dir,{recursive:true});writeFileSync(dir+'index.html',txt)
 }
 if(missing.size)throw new Error('Missing English copy: '+JSON.stringify([...missing]));
}
