import {readFileSync} from 'node:fs';
import {articles} from './content.mjs';

export const journalCopy={};
const t=(ru,en)=>{if(!ru||!en||/[<>&]/.test(ru))throw Error('Invalid article copy: '+ru);journalCopy[ru]=en;return ru};
const tr=pair=>t(...pair.split('|'));
const meta=[
 ['brief','2026-08-08','Проектирование структуры будущего сайта|Planning the structure of a website','Сбор и согласование требований к сайту|Organising the website requirements','websites'],
 ['redesign','2026-08-08','Старая и новая версии интерфейса|Old and new versions of a website','Аудит сайта перед редизайном|A website audit before a redesign','websites'],
 ['brand','2026-06-30','Брендбук с правилами использования фирменного стиля|Brand guidelines in an open book','Одна визуальная система на разных носителях|A shared visual identity across formats','style_logo/brandbook'],
 ['interface','2026-03-25','Интерфейс магазина на компьютере и телефоне|A storefront on desktop and mobile','Путь пользователя от первого экрана до заказа|The customer journey from landing page to order','ux_ui'],
 ['seo','2026-03-25','Поисковая выдача и рост посещаемости|Search results and traffic growth','Группировка поисковых запросов|Grouping search queries by topic','websites']
];
const references={
 seo:[
  [t('Яндекс Практикум. Что такое SEO-продвижение сайта','Yandex Practicum. An introduction to SEO'),'https://practicum.yandex.ru/blog/chto-takoe-seo-prodvizhenie-saytov/'],
  [t('Яндекс Вебмастер','Yandex Webmaster'),'https://yandex.ru/support/webmaster/']
 ],
 interface:[['Nielsen Norman Group','https://www.nngroup.com/'],['UX Design Collective','https://uxdesign.cc/']],
 brand:[[t('Яндекс Практикум. Что такое брендбук','Yandex Practicum. What is a brand book?'),'https://practicum.yandex.ru/blog/chto-takoe-brandbook/']]
};
const format=(date,lang)=>new Intl.DateTimeFormat(lang,{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(date)).replace(/ г\.$/,'');
const originals=new Map(readFileSync(new URL('./journal.txt',import.meta.url),'utf8').trim().split(/^@/m).filter(Boolean).map(block=>{
 const [slug,...lines]=block.trim().split(/\r?\n/);
 return [slug,lines];
}));
export const journalImages={};
export const posts=articles.map(([theme,short,slug,desc],i)=>{
 const [key,date,coverAlt,detailAlt,service]=meta[i];
 const cover='journal/'+key+'.avif';
 const detail='journal/'+key+'-detail.'+(key==='brief'?'webp':'avif');
 journalImages[cover]=[800,600];
 journalImages[detail]=key==='brief'?[1448,1086]:[800,600];
 const [title,lead,caption,...body]=originals.get(slug);
 const heading=tr(title);
 t(heading+' — PYX Studio',journalCopy[heading]+' — PYX Studio');
 const intro=tr(lead);
 const sections=[];
 for(const raw of body){
  const [,kind='',value]=raw.match(/^(?:([#*+>\-]) )?(.+)$/);
  const copy=tr(value);
  if(kind==='#'){sections.push({heading:copy,blocks:[],id:'section-'+(sections.length+1)});continue}
  const blocks=sections.at(-1).blocks;
  const list=kind==='+'||kind==='-';
  if(list&&blocks.at(-1)?.kind===kind)blocks.at(-1).rows.push(copy);
  else blocks.push({kind,rows:[copy]});
 }
 const dateText=t(format(date,'ru-RU'),format(date,'en-GB'));
 return {i,key,slug,theme,short,desc,service,date,dateText,heading,intro,caption:tr(caption),cover,coverAlt:tr(coverAlt),detail,detailAlt:tr(detailAlt),sections,
  sources:references[key]||[],titles:title.split('|'),descriptions:lead.split('|')};
});
export const bySlug=Object.fromEntries(posts.map(p=>[p.slug,p]));
const pic=(name,alt='',eager=false)=>`<img src="/pyx-assets/${name}" alt="${alt}" ${eager?'fetchpriority="high"':'loading="lazy"'}>`;
const num=n=>String(n+1).padStart(2,'0');
const time=p=>`<time datetime="${p.date}">${p.dateText}</time>`;
const topic=p=>`<div class="story-meta"><span>${p.theme}</span>${time(p)}</div>`;
const arrow='<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M4 20 20 4M5 4h15v15"/></svg>';

// The archive, home selection and related links use the same image, date and title.
export function storyCard(p,mode='archive'){
 const catalog=mode==='archive',tag=catalog?'h2':'h3';
 const titleId='read-'+p.key;
 const description=catalog?`<p>${p.desc}</p><span class="story-open">${t('Читать статью','Read article')} ${arrow}</span>`:'';
 return `<a class="story-card" href="/${p.slug}/" aria-labelledby="${titleId}">
  ${pic(p.cover,'',catalog&&p.i===0)}
  <div>${topic(p)}<${tag} id="${titleId}">${p.short}</${tag}>${description}</div>
 </a>`;
}
export function journalGrid(items=posts){
 return `<div class="story-grid">${items.map(p=>storyCard(p)).join('')}</div>`;
}
const companions={
 brief:['redesign','interface'],
 redesign:['brief','seo'],
 brand:['interface','redesign'],
 interface:['brand','brief'],
 seo:['redesign','brief']
};
const byKey=new Map(posts.map(p=>[p.key,p]));
function recommendations(p,related){
 const cards=(related??companions[p.key].map(key=>byKey.get(key))).map(item=>storyCard(item,'related'));
 if(!cards.length)return '';
 return `<section class="story-more" aria-labelledby="related-title">
  <h2 id="related-title">${t('Читайте также','Related articles')}</h2>
  <div class="story-pair">${cards.join('')}</div>
 </section>`;
}
function block({kind,rows},p){
 if(kind==='*')return `<figure>${pic(p.detail,p.detailAlt)}<figcaption>${rows[0]}</figcaption></figure>`;
 if(kind==='>')return `<blockquote><p>${rows[0]}</p><cite>${p.cite||(p.key==='interface'?t('Стив Джобс','Steve Jobs'):'PYX Studio')}</cite></blockquote>`;
 if(kind==='+'||kind==='-'){
  const tag=kind==='+'?'ol':'ul';
  return `<${tag}>${rows.map(s=>`<li>${s}</li>`).join('')}</${tag}>`;
 }
 return `<p>${rows[0]}</p>`;
}
export function story(p,related){
 const contents=t('В этой статье','In this article');
 const index=p.sections.map(({heading,id},i)=>`<a href="#${id}"><span aria-hidden="true">${num(i)}</span>${heading}</a>`).join('');
 const sources=p.sources.length?`<section class="story-sources"><h2>${t('Источники','Sources')}</h2>${p.sources.map(([label,url])=>`<a class="under" href="${url}" target="_blank" rel="noopener noreferrer">${label} <span aria-hidden="true">↗</span></a>`).join('')}</section>`:'';
 return `<article class="story">
 <div class="story-rule"><a href="/articles/"><span aria-hidden="true">←</span> ${t('Все статьи','All articles')}</a>${topic(p)}</div>
 <div class="story-intro">
  <div><h1>${p.heading}</h1><p>${p.intro}</p><span class="story-author">PYX Studio</span></div>
  <figure>${pic(p.cover,p.coverAlt,true)}<figcaption>${p.caption}</figcaption></figure>
 </div>
 <div class="story-layout">
  <nav aria-label="${contents}" class="story-index">
   <div><p>${contents}</p>${index}</div>
   <details><summary>${contents}</summary>${index}</details>
  </nav>
  <div class="story-copy">
  ${p.sections.map(({heading,id,blocks},i)=>`<section id="${id}" tabindex="-1"><h2><span aria-hidden="true">${num(i)}</span>${heading}</h2>${blocks.map(b=>block(b,p)).join('')}</section>`).join('\n')}
  ${sources}
  <a class="pill story-service" href="/${p.service}/">${({'websites':t('Разработка сайтов','Web development'),'style_logo/brandbook':t('Создание брендбука','Brand guidelines'),'ux_ui':t('Дизайн интерфейсов','Interface design'),'packages':t('Дизайн упаковки','Packaging design'),'automation':t('Автоматизация','Automation'),'style_logo':t('Фирменный стиль','Visual identity')})[p.service]} ${arrow}</a>
  </div>
 </div>
 </article>
 ${recommendations(p,related)}`;
}
