import {posts,journalImages,journalGrid,story} from './journal.mjs';
import {cookieNotice,privacyPage,policyTitle,summary as privacySummary} from './privacy.mjs';
import {redirectList} from './migration.mjs';
import {prepareSearch,primary,crawlFiles,legacy,errorPage} from './seo.mjs';
import policy from './policy.cjs';
const {arrival,labFallback,briefFallback,meta,headers}=policy;
import artwork from './artwork.json' with {type:'json'};
import {automationDemo,automationShowcase} from './automation.mjs';
import {conceptAlts,conceptDims,concepts} from './concepts.mjs';
import {conceptFigure,siteCover} from './casebooks.mjs';
import {routeArt,studioSteps,questionArt} from './handheld.mjs';
import {websiteExtras,groups,presets as scopes,catalogue,introduction,formatList,detail,motion} from './offers.mjs';
import {proof,outcome,floorPlans,featured,cornerMark} from './showcase.mjs';
import {sources,labels,outside,brandTitle,caseFigure} from './details.mjs';
import {about,directory,landing,studioFAQ} from './home.mjs';
import {localize} from './languages.mjs';
import {readFileSync,copyFileSync,mkdirSync,readdirSync,writeFileSync} from 'node:fs';
import {email,telegram,projects,services,basicFAQ} from './content.mjs';

const dir='dist', base='/pyx-assets/', home='https://pyxstudio.ru';
writeFileSync(dir+'/_headers',headers);
const logo=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 143.525 42.95" aria-hidden="true" fill="currentColor">
  <path fill-rule="evenodd" d="M42.9492 34.002H25.0527V42.9492H0V0H42.9492ZM17 8.05371V25.9492H34.8955V8.05371H17Z"/>
  <path d="M64.6035 14.3164H78.9199V0H93.2363V32.2119H82.502V42.9492H61.0244V32.2119H50.2871V0H64.6035V14.3164Z"/>
  <path d="M117.576 8.94824H126.524V0H143.525V17.001H134.576V25.9492H143.525V42.9492H126.524V34.002H117.576V42.9492H100.576V25.9492H109.523V17.001H100.576V0H117.576Z"/>
</svg>`;
writeFileSync(dir+base+'pyx.svg',logo.replace('currentColor','white'));
writeFileSync(dir+base+'favicon.svg','<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 44 44"><rect width="44" height="44" fill="#111414"/><path fill="#ff5b2e" fill-rule="evenodd" d="M43 34H25V43H0V0H43ZM17 8V26H35V8H17Z"/></svg>');
const pages={projects:'Проекты',services:'Услуги',about:'О студии',contacts:'Контакты',articles:'Статьи',faq:'FAQ'};
const alts={...conceptAlts,...labels,
  'iceflow':'Логотип ICEFLOW с тиснением на зелёной бумаге',
  'iceflow-sign':'Визуализация знака ICEFLOW на стене студии',
  'mario-model':'Коллекция одежды Mario Mikke',
  'mario-photo':'Образ из новой коллекции Mario Mikke',
  'mm-range':'Подборки трикотажа, кардиганов и юбок Mario Mikke',
  'sloi':'Концепция упаковки кофе SLOI в трёх цветах',
  'sloi-campaign':'Концепция серии уличных плакатов SLOI',
  'catalog':'Каталог одежды Mario Mikke с фильтрами',
  'product':'Карточка юбки с выбором цвета и размера',
  'arh-laptop':'Сайт архитектурного бюро ARH на ноутбуке',
  'arh-tablet':'Страница услуг бюро ARH на планшете',
  'arh-grid':'Галерея проектов архитектурного бюро ARH',
  'arh-page':'Макет страницы ARH целиком',
  'xport-top':'Стартовый экран сайта XPORT',
  'xport-planet':'Зелёная планета и световое кольцо в оформлении XPORT',
  'xport-grid':'Иконки для категорий сделок XPORT',
  'meeting':'Обсуждение материалов проекта за рабочим столом'
};
const imgPath=id=>sources[id]?base+sources[id]:base+(id.startsWith('xport-')?'xport.webp':['arh-grid','arh-page'].includes(id)?'arh.webp':['arh-laptop','arh-tablet'].includes(id)?id+'.png':id+'.webp');
const dimensions={...journalImages,...conceptDims,"arh-be.webp":[1400,12722],
  ...Object.fromEntries(Object.entries(artwork).map(([id,rect])=>[id+'.webp',rect.slice(2)])),
  "lumo-still.webp":[800,1067],"pulp-still.webp":[800,1067],
  "reel-cover.webp":[1280,853],
  "plan-1.jpg":[725,1000],"plan-2.jpg":[721,1000],"plan-3.jpg":[614,1000],
  "plan-4.jpg":[615,1000],"plan-5.jpg":[588,1000],
  "arh-laptop.png":[1062,593],
  "arh-tablet.png":[720,473],
  "arh.avif":[800,2966],
  "arh.webp":[1920,7118],
  "catalog.webp":[2040,2136],
  "arh-studio.webp":[1400,900],
  "iceflow-sign.webp":[1536,1024],
  "iceflow-small.webp":[1260,840],
  "iceflow.webp":[2200,1467],
  "mm-range.webp":[2040,1176],
  "mario-model.webp":[1672,940],
  "mario-photo.webp":[1024,1024],
  "meeting.webp":[1024,1024],
  "mir-beach.avif":[1400,1147],
  "mir-city.webp":[1413,1440],
  "mir-cityin.webp":[1440,1080],
  "mir-hero.webp":[1440,715],
  "mir-lounge.avif":[1544,926],
  "mir-room.avif":[1400,1147],
  "mir-villa.webp":[1413,1440],
  "partner-bck.png":[326,117],
  "partner-chudo.png":[250,129],
  "partner-gs.png":[144,141],
  "partner-kupibilet.png":[511,138],
  "partner-niyat.png":[326,137],
  "positive-bag.webp":[1536,1024],
  "product.webp":[2040,1200],
  "sloi-campaign.webp":[1536,1024],
  "sloi.webp":[1536,1024],
  "xp-catalog.webp":[1400,1446],
  "xp-display.webp":[1400,861],
  "xp-mobile.webp":[1400,861],
  "xport.avif":[800,3115],
  "xport.webp":[1920,7477],
  "positive.svg":[2048,731],
  "positive-icon.svg":[512,512]};
// responsive.cjs builds these once. HTML generation itself needs only Node.
const previews=new Set(readdirSync(dir+base+'responsive'));
function optimizeImage(tag){
 const name=tag.match(/\ssrc="\/pyx-assets\/([^"]+)"/)?.[1];
 if(!name||name.endsWith('.svg'))return tag;
 const size=dimensions[name];
 if(!size)throw new Error('Missing image size: '+name);
 const [w,h]=size;
 let attributes='';
 if(!tag.includes(' width='))attributes+=' width="'+w+'" height="'+h+'"';
 if(!tag.includes(' decoding='))attributes+=' decoding="async"';
 const small=name.replace(/\.[^.]+$/,'.webp');
 const alternate=['arh.webp','xport.webp'].includes(name)?name.replace('.webp','.avif'):null;
 if(alternate||previews.has(small)){
   const sizes=tag.includes('loading="lazy"')?'auto, 100vw':'100vw';
   const variant=alternate?alternate+' 800w':'responsive/'+small+' 828w';
   attributes+=' srcset="'+base+variant+', '+base+name+' '+w+'w" sizes="'+sizes+'"';
 }
 return tag.slice(0,-1)+attributes+'>';
}
function media(id,{eager=false,small=false}={}){
  if (id==='ice-symbol')return `<div class="ice-symbol" role="img" aria-label="Геометрия цветка ICEFLOW на двух оттенках зелёного">${['',''].map(()=>`<svg viewBox="-54 -54 108 108" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">${Array.from({length:8},(_,i)=>`<path d="M0 -4 Q-2 -14 -11 -31 L0 -47 L11 -31 Q2 -14 0 -4Z" transform="rotate(${i*45})"/>`).join('')}</svg>`).join('')}</div>`;
  if (id==='xport-palette')return `<div class="xport-palette" role="img" aria-label="Цвета XPORT. Чёрный, изумрудный, мятный"><i></i><i></i><i></i></div>`;
  if (id==='sloi-palette') return `<div class="sloi-palette" role="img" aria-label="Кобальтовый, оранжевый и сливочный цвета с волнообразным узором">${[0,1,2].map(()=>`<svg viewBox="0 0 120 90" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="6">${[20,33,46,59,72].map(y=>`<path d="M-25 ${y} q20 -22 42 0 t43 0 t43 0 t43 0"/>`).join('')}</svg>`).join('')}</div>`;
  const src=Object.hasOwn(artwork,id)?base+id+'.webp':small&&id==='xport-top'?base+'xport.avif':imgPath(id==='iceflow'&&small?'iceflow-small':id);
  const [width,height]=dimensions[src.slice(base.length)];
  const expanded=id==='arh-page';
  return `<span class="media media-${id}" ${expanded?'role="region" aria-label="Прокручиваемый макет ARH" tabindex="0"':''}>
    <img alt="${alts[id]}" src="${src}" width="${width}" height="${height}" ${eager?'fetchpriority="high"':'loading="lazy"'} decoding="async">
    ${siteCover(id)}${id==='mir-cover'?brandTitle:''}
    ${id==='mario-model'?'<span class="mario-type" aria-hidden="true"></span>':''}
    </span>`;
}
const contactLink=key=>'/contacts/'+(key?'?service='+key:'');
const go=(href,text,extra='')=>`<a class="pill ${extra}" href="${href}">${text}</a>`;
const contactIcons={
  mail:'<path d="M2 5h20v14H2zm1.5 1.7L12 13l8.5-6.3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
  tele:'<path fill="currentColor" d="M21.7 2.4 2.6 9.8c-1.6.7-1.5 1.6-.3 2l4.8 1.5L18.3 6c.5-.3.8-.1.4.3L9.6 14.7l-.3 4.9c.5 0 .7-.2 1-.5l2.4-2.4 5 3.7c1 .6 1.7.3 2-.9l3.2-15.7c.2-1.1-.4-1.7-1.2-1.4Z"/>'
};
const icon=s=>`<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24">${s}</svg>`;
function direct(){
 return `<div class="direct"><a href="mailto:${email}">${icon(contactIcons.mail)}<span>${email}</span></a>
  <a href="https://t.me/${telegram}" rel="noopener" target="_blank" aria-label="Telegram @${telegram}">${icon(contactIcons.tele)}<span>@${telegram}</span></a></div>`
}
const entry=(p,active)=>`<a class="nav-link" href="/${p}/" ${active===p?'aria-current="page"':''}>${pages[p]}</a>`;
function header(active,service='',path=''){
 const project=path.startsWith('projects/')?path.slice(9):'';
 const enquiry=active==='contacts'?'#brief':contactLink(service)+(project?'&amp;case='+project+'#brief':'');
 return `<a class="skip" href="#main">К содержанию</a>
 <header class="topbar"><div class="wrap head">
   <a class="brand" aria-label="PYX Studio, главная" href="/">${logo}</a>
   <nav class="navigation" id="nav" aria-label="Основная навигация">
     ${entry('projects',active)}
     <div class="drop"><div class="drop-label">${entry('services',active)}
      <button aria-controls="service-menu" aria-label="Список услуг" aria-expanded="false" class="chevron"><svg width="15" height="10" viewBox="0 0 15 10" fill="none" aria-hidden="true"><path d="M1 1L7.5 7.5L14 1" stroke="currentColor" stroke-width="1.7"/></svg></button></div>
      <div class="dropbox" id="service-menu"><a href="/services/">Все услуги</a>${Object.entries(services).map(([k,s])=>`<a href="/${k}/" ${service===k?'aria-current="page"':''}>${s.name}</a>`).join('')}</div>
     </div>
     ${entry('about',active)}
     <div class="mobile-faq">${entry('articles',active)}</div>
     <div class="mobile-faq">${entry('faq',active)}</div>
   </nav>
   <div class="side"><a class="language" lang="en" hreflang="en" href="/en/${path?path+'/':''}" aria-label="English">EN</a>${go(enquiry,'Обсудить проект '+cornerMark,'connect')}
   <button id="hamburger" class="burger" aria-controls="nav" aria-label="Меню" aria-expanded="false"><span></span><span></span></button></div>
 </div></header>`;
}
function footer(cta,service){
 return `<footer class="wrap"${service?' id="contacts"':''}>${cta?`<div class="closing"><h2>${cta===true?'Создаёте новый проект <br>и хотите связаться с нами?':cta}</h2><a href="${contactLink(service)}" class="closing-link">Связаться</a></div>`:''}
 <a class="phone-only signoff" href="/" aria-label="PYX Studio, главная">${logo}</a>
 <div class="end">${direct()}<div class="legal"><nav aria-label="Меню в подвале">${Object.keys(pages).map(k=>entry(k)).join('')}</nav><p>© 2027 PYX Studio <span>Все права защищены</span> <a href="/about/#requisites">Реквизиты компании</a> <a href="/privacy/">Политика конфиденциальности</a></p></div></div>
 </footer>`;
}
function render(path,title,description,content,{active=path,cta=true,service='',cover='iceflow-small'}={}){
 const canonical=home+'/'+(path?path+'/':'');
 // Mark both featured examples and the project grid on each service page.
 if(service&&!path.startsWith('projects/')){
  content=content.replace(/<a ([^>]*href="\/projects\/([a-z0-9-]+)\/[^"]*"[^>]*)>/g,
   (link,attrs,id)=>projects[id]?.tags.includes(service)?`<a ${attrs} data-collection="${service}">`:link);
 }
 const picked=service?groups[service].findIndex(x=>path===service+'/'+x.slug):-1;
 const conceptStyles=/\b(?:concept-badge|concept-case|concept-title|label-stage|web-face|sample-link|strip-copy|media-talve|media-bend)\b|class="try /.test(content);
 const labStyles=content.includes('class="lab ');
 const study=content.includes('data-study="');
 const hasBrief=content.includes('id="brief"');
 const html=`<!doctype html>
<html lang="ru"><head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">
${meta()}
<title>${title} — PYX Studio</title>
<meta name="description" content="${description}">
<link rel="alternate" hreflang="ru" href="${canonical}"><link rel="alternate" hreflang="en" href="${home}/en/${path?path+'/':''}">
<link rel="canonical" href="${canonical}"><meta name="theme-color" content="#111414">
<meta property="og:title" content="${title} — PYX Studio"><meta property="og:description" content="${description}">
<meta property="og:image" content="${home}${imgPath(cover)}">
<link rel="icon" href="${base}favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" sizes="180x180" href="/pyx-assets/touch-icon.png">
<link rel="preload" href="${base}montserrat-cyrillic-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${base}montserrat-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${base}style.css?v=27">
<link rel="stylesheet" href="${base}projects.css?v=27">
<link rel="stylesheet" href="${base}studio.css?v=27">
<link rel="stylesheet" href="/pyx-assets/revision.css?v=${hasBrief?32:27}">
<link rel="stylesheet" href="/pyx-assets/mobile.css?v=27">
${conceptStyles?'<link rel="stylesheet" href="/pyx-assets/concepts.css">':''}
${study?'<link rel="stylesheet" href="/pyx-assets/studies.css?v=30"><script defer src="/pyx-assets/studies.js?v=30"></script>':''}
${labStyles?'<link rel="stylesheet" href="/pyx-assets/automation.css?v=19">':''}
<link rel="stylesheet" href="/pyx-assets/opening.css?v=27">
<link rel="stylesheet" href="/pyx-assets/privacy.css?v=35">
${active==='articles'||!path?'<link rel="stylesheet" href="/pyx-assets/journal.css?v=36">\n':''}<script defer src="/pyx-assets/privacy.js?v=35"></script>
${(path===''||path==='about')?'<script defer src="/pyx-assets/opening.js?v=27"></script>':''}
${service==='automation'&&!study?'<script defer src="/pyx-assets/automation.js?v=27"></script><noscript><style>'+labFallback+'</style></noscript>':''}
<script defer src="/pyx-assets/studio.js"></script>
${path==='about'?'<script defer src="/pyx-assets/editor.js?v=27"></script>':''}
<script defer src="/pyx-assets/features.js?v=${hasBrief?32:27}"></script>
${path==='about'?'<script defer src="/pyx-assets/company.js"></script><script defer src="/pyx-assets/card.js"></script>':''}
<script defer src="${base}main.js?v=${hasBrief?32:30}"></script>
<script defer src="${base}mobile.js?v=27"></script>
${path.startsWith('projects/')&&concepts[path.slice(9)]&&!concepts[path.slice(9)].demo&&service!=='automation'&&!study?'<script defer src="/pyx-assets/concepts.js"></script>':''}
<script>${arrival}</script>
<script defer src="${base}transitions.js?v=25"></script>
</head><body data-page="${path||'home'}">
${header(active,service,path)}
<main class="wrap" id="main"><span id="main-content" class="visually-hidden"></span>${content}</main>
${footer(cta,service)}
${cookieNotice()}
<dialog id="lightbox" class="lightbox" aria-label="Просмотр макета"><form method="dialog"><button class="x-close" aria-label="Закрыть"></button></form><img alt=""></dialog>
</body></html>`;
 mkdirSync(dir+'/'+path,{recursive:true});
 const output=picked<0?html:html.replaceAll('href="/contacts/?service='+service+'"','href="/contacts/?service='+service+'&amp;scope='+picked+'"');
 writeFileSync(dir+'/'+(path?path+'/':'')+'index.html',output.replace(/<img\b[^>]*>/g,optimizeImage).replace(/[ \t]+$/gm,'').replace(/\n{3,}/g,'\n\n')+'\n');

}
function display(text,cn='',size=''){
 return `<h1 class="display ${cn}" ${size?'style="--size:'+size+'vw"':''}>${text}</h1>`;
}
const filters=[['all','Все'],['websites','Веб-разработка'],['style_logo','Фирменный стиль и логотип'],['ux_ui','UX/UI-дизайн'],['packages','Упаковка товара'],['automation','ИИ и автоматизация']];
const choices=(list,sel,action)=>list.map(([key,name])=>`<button type="button" class="pill choice" data-${action}="${key}" aria-pressed="${key===sel}" >${action==='filter'&&['style_logo','ux_ui','packages'].includes(key)?`<span class="long-label">${name}</span><span class="phone-only">${({style_logo:'Брендинг',ux_ui:'UX/UI',packages:'Упаковка'})[key]}</span>`:name}</button>`).join('');
const projectLink=(id,hash='')=>'/projects/'+id+'/'+hash;
function tile(id,p,i,small=false){
 return `<a class="work-tile" href="${projectLink(id)}" data-tags="${p.tags.join(' ')}">
   <div class="tile-visual">${media(p.cover,{eager:i<2,small:true})}${motion(id,media)}</div>
   <div class="tile-caption"><h2>${p.name}</h2><p>${p.label}</p>${concepts[id]?'<span class="concept-badge">Концепт</span>':''}</div>
 </a>`;
}
render('projects','Проекты','Проекты PYX Studio в веб-разработке, брендинге, дизайне интерфейсов, упаковке и автоматизации.',
 `<section aria-labelledby="gallery-title" class="gallery">
  <h1 id="gallery-title" class="display">Проекты</h1>
  <div class="toolbar">
   <div class="pills filters" role="group" aria-label="Фильтр по направлениям">${choices(filters,'all','filter')}</div>
   <div class="switch" role="group" aria-label="Вид портфолио">
    <button type="button" class="view" aria-label="Плитка" title="Плитка" data-layout="grid" aria-pressed="true">${icon('<path fill="currentColor" d="M1 1h9.5v9.5H1zm12.5 0H23v9.5h-9.5zM1 13.5h9.5V23H1zm12.5 0H23V23h-9.5z"/>')}</button>
    <button type="button" class="view" aria-label="Список" title="Список" data-layout="list" aria-pressed="false">${icon('<path stroke="currentColor" stroke-width="2.6" d="M1 4h22M1 12h22M1 20h22"/>')}</button>
   </div>
  </div>
  <p class="visually-hidden" id="results" role="status"></p>
  <div id="works" class="works" data-view="grid">${Object.entries(projects).map(([id,p],i)=>tile(id,p,i)).join('')}</div>
 </section>`);

function questionsAside(title,key=''){
 return `<div class="section-aside"><h2>${title}</h2><div class="question-actions"><a href="${contactLink(key)}" class="under">Задать вопрос</a></div></div>`
}
function faqs(faq,name='questions',first=false){
 return `<div class="answers">${faq.map(([q,a,b],idx)=>`<details name="${name}" ${idx===0&&first?'open':''}><summary>${q}<span class="plus" aria-hidden="true"></span></summary>
   <div class="answer"><p>${a}</p>${b?`<p class="deliverable"><strong>Результат</strong>${b}</p>`:''}</div></details>`).join('')}</div>`;
}
function light(id,opts={}){
 if(['ice-symbol','sloi-palette','arh-page','arh-room'].includes(id)||id.startsWith('xport-')||id==='arh-grid')return media(id,opts);
 return `<button type="button" class="zoom" data-zoom="${imgPath(id)}" aria-label="Увеличить изображение. ${alts[id]}">${media(id,opts)}</button>`;
}
function nextRows(title,items){
 return `<section class="split section"><h2>${title}</h2><div class="rowlinks" data-rail="links">${items.map(([a,b,c])=>`<a href="${a}">${routeArt(a)}<span class="route-label">${b}</span>${c?`<span>${c}</span>`:''}</a>`).join('')}</div></section>`;
}
// The normal next project also works with scripts off. Inert alternatives keep images
// out of the loading queue until the visitor chooses a specific portfolio filter.
function nextPreview(id,category=''){
 const ids=Object.keys(projects).filter(key=>!category||projects[key].tags.includes(category));
 const next=ids[(ids.indexOf(id)+1)%ids.length],n=projects[next];
 return `<div><p class="meta">Следующий проект</p><a class="next-title" data-next="${next}" href="${projectLink(next)}">${n.name}</a><p class="meta">${n.label}</p>${go('/projects/',category?'К подборке':'Все проекты')}</div>
 <a href="${projectLink(next)}" aria-label="${n.name}" class="tile-visual">${media(n.cover,{small:true})}${motion(next,media)}</a>`;
}
function casePage(id,p){
 const info=`<dl class="facts"><dt>Направления</dt><dd><ul>${p.tags.map(k=>`<li><a href="/${k}/">${services[k].name}</a></li>`).join('')}${(p.extras||[]).map(v=>`<li>${v}</li>`).join('')}</ul></dd>
 <dt>Отрасль</dt><dd>${p.industry}</dd>${p.region?`<dt>География</dt><dd>${p.region}</dd>`:''}${p.year?`<dt>Год</dt><dd>${p.year}</dd>`:''}${p.concept&&!concepts[id]?'<dt>Формат</dt><dd>Концепт</dd>':''}</dl>`;
 render('projects/'+id,p.name+' · '+p.label, p.intro[0],
 `<article class="case${concepts[id]?' concept-case':''}">${concepts[id]?`<div class="concept-title"><span>${p.label}</span><span class="concept-badge">Концепт</span></div>`:''}${display(p.name,'case-title',p.size||(id==='mario-mikke'?'11.4':''))}
 <div class="case-intro">${info}<div class="intro-text"><h2 class="case-question">${proof[id][0]}</h2>${p.intro.map(s=>`<p>${s}</p>`).join('')}${p.site?outside(...p.site,'pill outgoing'):''}${p.demo?`<a class="pill accent outgoing" href="${base}${p.demo}" target="_blank" rel="noopener">Открыть демоверсию</a>`:''}${p.action?`<a hidden class="under study-link" href="#try">${p.action}<span aria-hidden="true">↓</span></a>`:''}</div></div>
 <div class="case-cover">${id==='miracon'?media('mir-cover',{eager:true}):['talve','bend'].includes(id)?`<a href="#try" class="sample-link" aria-label="${id==='talve'?'Рассчитать проживание':'Примерить кресло'}">${media(p.hero,{eager:true})}</a>`:light(p.hero,{eager:true})}</div>
 ${p.sections.map(([t,d,img,caption])=>`<section class="case-row"${img===id+'-sample'?' hidden':''}><div><h2>${t}</h2><p>${d}</p></div><figure>${img===id+'-sample'?`<div class="edition ed-${id}" data-study="${id}" id="try" tabindex="-1"></div>`:img==='mir-plans'?floorPlans():automationDemo(img)||conceptFigure(img)||caseFigure(img,media,light)}${caption?`<figcaption>${caption}</figcaption>`:''}</figure></section>`).join('')}
 ${p.scene?`<figure class="ed-scene">${light(p.scene)}<figcaption>${p.caption}</figcaption></figure>`:''}
 ${outcome(id,p)}
 </article>
 <section class="next-work section">${nextPreview(id)}</section>
 ${p.tags.map(tag=>`<template data-series="${tag}">${nextPreview(id,tag)}</template>`).join('')}`,
 {active:'projects',service:p.tags[0],cover:id==='arh'?'arh-laptop':id==='miracon'?'mir-cover':id==='nastoyashchiy-pozitiv'?p.cover:p.hero,cta:false});
}
Object.entries(projects).forEach(([id,p])=>casePage(id,p));
render('services','Услуги','Делаем сайты, проектируем интерфейсы, создаём фирменный стиль и упаковку. Внедряем ИИ и автоматизируем работу с заказами.',
 `${catalogue(media)}
 ${featured(media,motion)}
 <section class="section split">${questionsAside('С чего начать?')}${faqs([
 ['Запускаем новый бренд','Начните с визуальной основы. Выберите название, определите аудиторию и основные места встречи с покупателем. От этого зависит, понадобятся ли логотип и шаблоны, дизайн упаковки или сайт.'],
 ['Нужен сайт или приложение','Если у вас есть разработчики, начнём с прототипа и дизайна интерфейса. Для запуска готового сайта включим в проект программирование и настройку сервисов.'],
 ['Хочу автоматизировать работу с клиентами','Покажите на одном примере, как приходит заявка и что делает менеджер. Разберём, где поможет чат-бот, а где достаточно связать форму с CRM.'],
 ['Обновляем существующий продукт','Пришлите ссылку или фотографии. Обсудим, что хорошо работает, а где есть трудности. Иногда достаточно изменить один сценарий покупки или доработать этикетку.']
 ])}</section>`,{cta:'Расскажите, что вы планируете'});
// Put the most relevant examples first on each specialist service route.
const examplesByTopic={
 property:['mys','talve'], developer:['mys','miracon'], store:['spur','velin'],landing:['skobki','spur'],corporate:['medstandart','mys'],
 logo:['krosh','kern'],identity:['katok','krosh'],brandbook:['katok','volna'],
 audit:['depo','kadr'],prototype:['flux','depo'],'design-system':['flux','rif'],
 product:['iskra','tala'],range:['pik','nori'],label:['iskra','pik'],
 assistants:['loft','echo'],chatbots:['rama','loft'],integrations:['loft','inko'],workflows:['loft','inko'],'business-ai':['rama','echo']
};
function related(key,featured,onlyNew=false,topic=''){
 const more=Object.entries(projects).filter(([id,p])=>p.tags.includes(key)&&id!==featured&&(!onlyNew||concepts[id]));
 const first=examplesByTopic[topic]||[];
 const priority=([id,p])=>first.includes(id)?first.indexOf(id):p.demo?2:p.workshop?3:p.scene?4:5;
 more.sort((a,b)=>priority(a)-priority(b));
 if(!more.length)return '';
 return `<section class="section study-references"><h2>${key==='automation'&&!featured?'Проекты':'Ещё проекты'}</h2><div class="works">${more.map(([id,p])=>tile(id,p,2)).join('')}</div></section>`
}
function servicePage(key,s){
 const p=projects[s.example];
 const more=Object.entries(services).filter(([k])=>k!==key).map(([k,v])=>['/'+k+'/',v.name]);
 const selected=s.demo[0][1]===s.image?1:0;
 const featured={websites:'arh-studio',style_logo:'iceflow-small',ux_ui:'xp-mobile',packages:'sloi',automation:'lumo'}[key];
 render(key,s.name,s.headline,
 `<article class="service">
 ${introduction(key,media,go)}
 ${key==='automation'?automationShowcase():''}
 ${formatList(key)}
 <section class="split section deliverables"><h2>Что входит <br>в работу</h2>${faqs(s.deliver,'deliver',true)}</section>
 ${websiteExtras(key)}
 ${key==='automation'?'':`<section class="section study" id="example">
  <h2>${s.showcase}</h2>
  <div class="demo" data-demo>
    <div class="pills" role="group" aria-label="Примеры">${choices(s.demo.map(([label],i)=>[i,label ]),selected,'screen')}</div>
    <div aria-live="polite">${s.demo.map(([label,id,copy],i)=>`<div class="demo-panel" data-panel="${i}" ${i!==selected?'hidden':''}><div><p>${copy}</p><a class="under" href="${projectLink(s.example)}">${p.concept?'Смотреть концепт':'Смотреть проект'}</a></div>${key==='websites'?`<div class="study-scroll">${light(id)}${motion('arh',media)}</div>`:light(id)}</div>`).join('')}</div>
  </div>
 </section>`}
 <section class="split section"><h2>Как работаем</h2>${studioSteps(key,s.steps)}</section>
 <section class="split section fees"><h2>Стоимость <br>и сроки</h2><div class="estimate"><p>${s.cost}</p>${go(contactLink(key),'Узнать стоимость','accent')}</div></section>
 <section class="split section">${questionsAside('Вопросы <br>и ответы',key)}${faqs(s.questions,'local')}</section>
 </article>
 ${related(key,key==='automation'?null:s.example)}
 ${nextRows('Другие услуги',more)}`,{active:'services',service:key,cover:featured,cta:'Обсудим ваш проект?'});
}
for(const [key,s] of Object.entries(services)){
 servicePage(key,s);
 groups[key].forEach((item,i)=>render(key+'/'+item.slug,item.title,item.lead,detail(key,i,{media,light,nextRows,faqs,go,related}),{active:'services',service:key,cover:item.cover,cta:false}));
}


const api={email,motion,logo,briefFields,draftDialog,media,display,go,services,projects,tile,faqs,direct,nextRows};
render('','Дизайн, разработка и автоматизация','Создаём сайты, бренды и цифровые продукты. Внедряем ИИ-ассистентов и чат-ботов, подключаем CRM и 1С.',landing(api),{active:'home',cta:false,cover:'sloi'});
render('about','О студии','Как работает команда PYX Studio, чем мы занимаемся, как с нами связаться и получить реквизиты компании.',about(api),{cta:false,cover:'meeting'});
render('articles','Статьи','Практические материалы PYX Studio о брендинге, дизайне, подготовке и продвижении сайта.',
 `${display('Статьи')}
 ${journalGrid()}`,{cta:'Обсудим вашу задачу?'});
for(const post of posts)render(post.slug,post.heading,post.intro,story(post),{active:'articles',cta:false});
const faqList=[
 ['general','Начало работы',[...basicFAQ,studioFAQ.tasks,studioFAQ.industries,studioFAQ.pricing,studioFAQ.international]],
 ...Object.entries(services).map(([k,s])=>[k,s.short,k==='websites'?[...s.questions,studioFAQ.responsive]:s.questions])
];
render('faq','Вопросы и ответы','Что нужно для начала работы со студией, как мы оцениваем проекты и что передаём после запуска.',
 `${display('FAQ')}<div class="pills jump">${faqList.map(([k,t])=>go('#'+k,t)).join('')}</div>
 ${faqList.map(([k,t,answers])=>`<section class="section split faq-group" id="${k}">${questionArt(k)}<h2>${t}</h2>${faqs(answers,k,k==='general')}</section>`).join('')}
 <div class="faq-contact"><span>Остались вопросы?</span><a class="under" href="/contacts/">Задать вопрос</a></div>`,{cta:false});
render('contacts','Контакты','Обсудить проект с PYX Studio в Telegram или по электронной почте. Подготовьте короткий бриф для команды.',
 `${display('Контакты','contacts-title','10.8')}
 <div class="contact-grid">
  <div class="contact-info section-aside"><h2>Расскажите <br>о проекте</h2><p>Планируете проект в России? Заполните короткий бриф или напишите нам напрямую.</p>${direct()}
   <p class="brief-route">Сначала уточним задачу и согласуем объём работы. Затем подготовим оценку и план по этапам.</p><a href="/about/#requisites" class="under get-requisites">Реквизиты компании</a>
  </div>
  ${briefFields()}
 </div>
 ${draftDialog()}`,{cta:false,cover:'meeting'});

function briefFields(){return `<noscript><style>${briefFallback}</style><p>Чтобы обсудить проект, напишите нам по почте или в Telegram.</p></noscript>
  <form id="brief" class="ym-disable-keys" autocomplete="off">
   <p id="brief-subject" hidden></p>
   <div id="brief-presets" hidden>${Object.entries(scopes).map(([k,arr])=>arr.map(([scope],i)=>`<span data-option="${k}-${i}">${scope}</span>`).join('')).join('')}${Object.entries(projects).map(([k,p])=>`<span data-reference="${k}">${p.name}</span>`).join('')}</div>
   <fieldset><legend>Что нужно сделать?</legend><div class="pills">${Object.entries(services).map(([k,s])=>`<label class="tag"><input type="checkbox" name="service" value="${k}" data-name="${s.name}" data-prompt="${s.prompt}"><span class="pill">${s.short}</span></label>`).join('')}</div></fieldset>
   <div class="input-pair">
    <label class="field"><span>Как вас зовут?</span><input name="name" autocomplete="name" placeholder="Имя" maxlength="60" required pattern=".*\\S.*"></label>
    <label class="field"><span>Как с вами связаться?</span><input name="contact" type="text" placeholder="Телефон, почта или @telegram" autocomplete="off" maxlength="110" required pattern=".*\\S.*"></label>
   </div>
   <label class="field"><span>Задача</span><textarea name="task" rows="4" placeholder="Расскажите о продукте и о том, что хотите изменить." required maxlength="850"></textarea></label>
   <div class="input-pair optional-fields">
    <label class="field"><span>Бюджет</span><input name="budget" placeholder="Если уже определили" maxlength="70"></label>
    <label class="field"><span>Срок запуска</span><input name="deadline" placeholder="Если есть важная дата" maxlength="70"></label>
   </div>
   <div id="server-contact"><label class="field" id="direct-email" hidden><span>Электронная почта</span><input type="email" name="email" autocomplete="email" maxlength="160" placeholder="Если хотите получить ответ на почту"></label>
   <label class="trap" aria-hidden="true">Website<input type="text" name="website" autocomplete="off" tabindex="-1"></label>
   <label class="permission"><input type="checkbox" name="consent" value="brief-v1" required><span>Даю PYX Studio согласие на обработку моего имени, контактных данных и сведений из брифа, чтобы обсудить проект и получить предложение.</span></label>
   <p class="form-detail brief-policy"><a class="under" href="/privacy/" target="_blank" rel="noopener">Политика конфиденциальности</a><span> · </span><a class="under" href="mailto:${email}?subject=Отзыв%20согласия">Отозвать согласие</a></p>
   <button type="button" class="pill accent" id="deliver" hidden disabled>Отправить заявку</button><p class="form-detail" id="server-status" role="status"></p></div>
   <button type="submit" class="pill accent" id="prepare">Выбрать способ отправки</button>
  </form>`}
function draftDialog(){return `<dialog id="draft" aria-labelledby="draft-title"><div class="draft-inner">
   <button class="x-close" type="button" aria-label="Закрыть черновик" data-close></button>
   <h2 id="draft-title">Бриф готов</h2>
   <p>Проверьте текст. Для отправки в Telegram сначала скопируйте бриф, затем вставьте его в чат.</p>
   <textarea class="ym-disable-keys" aria-label="Текст сообщения" id="message" rows="9"></textarea>
   <div class="pills"><a class="pill accent" id="mail-draft" data-email="${email}">Открыть почту</a><a class="pill" data-telegram="${telegram}" id="tg-draft" target="_blank" rel="noreferrer">Telegram</a><button type="button" id="copy" class="under">Скопировать</button></div>
   <p id="copy-status" role="status"></p>
 </div></dialog>`}

render('privacy',policyTitle,privacySummary,privacyPage(),{cta:false});
localize();
prepareSearch(dir);
crawlFiles(dir,primary);
writeFileSync('redirects.csv',redirectList(dir));
writeFileSync(dir+'/404.html',errorPage(primary));
copyFileSync('dist/index.html','integration/index.html');

mkdirSync('dist/pages/services',{recursive:true});
for(const key of Object.keys(services))writeFileSync('dist/pages/services/'+key+'.html',legacy(readFileSync('dist/'+key+'/index.html','utf8'),key,primary));

for(const {slug} of posts){
 const page=legacy(readFileSync(dir+'/'+slug+'/index.html','utf8'),slug,primary);
 for(const prefix of ['','articles/'])writeFileSync(dir+'/'+prefix+slug+'.html',page);
}
