import {posts as originals,story,storyCard,journalGrid,journalImages,journalCopy} from '../journal.mjs';
import {metadata,primary} from '../seo.mjs';
import {read,parseBody,sources,panels,check,filePattern} from './content.mjs';

const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
const baseSlug=originals[0].slug;
const tmpl=new Map();
function source(file){
 if(!tmpl.has(file))tmpl.set(file,read(file));
 return tmpl.get(file);
}
function inject(page,start,end,value){
 const a=page.indexOf(start),b=page.indexOf(end,a);
 if(a<0||b<0)throw Error('Missing layout marker '+start);
 return page.slice(0,a)+value+page.slice(b);
}
function pageFor(route,lang,catalog,body,preview){
 const path=lang==='en'?'en/':'', article=route!=='articles';
 let page=source(path+(article?baseSlug:'articles')+'/index.html');
 if(article){
  page=page.replaceAll(baseSlug,route);
  if(!catalog.bySlug[route].hasEnglish)page=page.replace('href="/en/'+route+'/" aria-label="English"','href="/en/articles/" aria-label="English"');
 }
 page=inject(page,article?'<article class="story">':'<div class="story-grid">','</main>',body);
 const head=metadata(route,lang,'pyx-social.png',primary,!preview,catalog);
 return inject(page,'<title>','<link rel="icon"',head+'\n');
}
function publicPost(key,p,lang){
 const l=p[lang];
 const dateText=new Intl.DateTimeFormat(lang==='en'?'en-GB':'ru-RU',{year:'numeric',month:'long',day:'numeric',timeZone:'UTC'}).format(new Date(p.date)).replace(/ г\.$/,'');
 return {key,date:p.date,dateText,slug:p.slug,cover:p.cover,detail:p.detail,service:p.service,hasEnglish:p.hasEnglish,
  titles:[p.ru.title,p.en.title],descriptions:[p.ru.intro,p.en.intro].map(t=>t.slice(0,170)),
  short:esc(l.short||l.title),desc:esc(l.desc||l.intro),theme:esc(l.theme),caption:esc(l.caption),
  heading:esc(l.title),intro:esc(l.intro),coverAlt:esc(l.coverAlt||l.title),detailAlt:esc(l.detailAlt),
  cite:esc(l.cite||'PYX Studio'),sources:sources(l.sources).map(pair=>pair.map(esc)),sections:parseBody(l.body,esc)};
}
function ready(markup,lang){
 if(lang==='en'){
  markup=markup.replace(/href="\/(?!pyx-assets\/)/g,'href="/en/')
    .replace(/(>|aria-label=")([^<>"\n]+)(?=<|")/g,(str,before,s)=>{
     const key=s.trim();
     return Object.hasOwn(journalCopy,key)?before+s.replace(key,()=>esc(journalCopy[key])):str;
    });
 }
 return markup.replace(/<img src="\/pyx-assets\/([^"]+)"/g,(item,name)=>{
  const [w,h]=journalImages[name]||[1200,900];
  return item+' width="'+w+'" height="'+h+'" decoding="async"';
 });
}
const program=(name,data)=>'window.PYX_'+name+' = '+JSON.stringify(data).replaceAll('<','\\u003c')+';\n';
const basePaths=new Set(originals.flatMap(p=>[p.slug,'en/'+p.slug]));
const sitemap=source('sitemap.xml').split('\n').filter(l=>![...basePaths].some(p=>l.includes('<loc>'+primary+p+'/</loc>'))).join('\n');
export function renderSite(live,preview=false,direct=false){
 const pages=new Map(),assets=new Set(),paths=new Set(),studio={};
 const rows=Object.entries(live).filter(([id])=>!Object.hasOwn(panels,id)).sort(([,a],[,b])=>b.date.localeCompare(a.date));
 for(const [id,p] of rows){
  check(!paths.has(p.slug),'Этот адрес уже занят другой статьёй.',409);
  paths.add(p.slug);
  for(const name of [p.cover,p.detail])if(filePattern.test(name))assets.add(name);
 }
 for(const [id] of Object.entries(panels))if(id!=='company')Object.assign(studio,live[id]);
 if(studio.photo){assets.add(studio.photo);studio.photo='/pyx-assets/'+studio.photo}
 pages.set('pyx-assets/studio.js',program('STUDIO',studio));
 pages.set('pyx-assets/company.js',program('COMPANY',live.company));
 // Local export forms are unnecessary on the server. Keep the public company card.
 pages.set('pyx-assets/card.js',source('pyx-assets/card.js').replace('if(!form&&!en)return;',''));
 const active=new Set();
 for(const lang of ['ru','en']){
  const prefix=lang==='ru'?'':'en/';
  let about=source(prefix+'about/index.html').replace(/<script defer src="\/pyx-assets\/editor\.js[^"]*"><\/script>/g,'')
    .replace(/<section class="section split" id="(?:edit|studio)" hidden>[\s\S]*?<\/section>/g,'');
  pages.set(prefix+'about/index.html',about);
  const items=rows.filter(([,p])=>lang==='ru'||p.hasEnglish);
  const posts=items.map(([id,p])=>publicPost(id,p,lang));
  const catalog={posts,bySlug:Object.assign(Object.create(null),Object.fromEntries(posts.map(p=>[p.slug,p])))};
  const picks=posts.filter(p=>live[p.key].featured).slice(0,3);
  const home=source(prefix+'index.html');
  const opening='<div class="story-picks" data-rail="articles">';
  const homeCards=ready(picks.map(p=>storyCard(p,'home')).join(''),lang);
  const main=picks.length?inject(home,opening,'</div></section>',opening+homeCards):
    home.replace(/<section class="section selected-reading">[\s\S]*?<\/section>/,'');
  const contactMode=html=>direct?html:html.replace('<form id="brief"','<form id="brief" data-delivery="manual"');
  pages.set(prefix+'index.html',contactMode(main));
  const contactPage=prefix+'contacts/index.html';
  pages.set(contactPage,contactMode(source(contactPage)));
  const grid=posts.length?journalGrid(posts):'<p>'+(lang==='ru'?'Публикации скоро появятся.':'New articles coming soon.')+'</p>';
  pages.set(prefix+'articles/index.html',pageFor('articles',lang,catalog,ready(grid,lang),preview));
  for(const p of posts){
   const rest=posts.filter(r=>r!==p);
   const related=rest.sort((a,b)=>Number(b.theme===p.theme)-Number(a.theme===p.theme)||Number(b.service===p.service)-Number(a.service===p.service)).slice(0,2);
   const html=pageFor(p.slug,lang,catalog,ready(story(p,related),lang),preview);
   const route=prefix+p.slug;
   pages.set(route+'/index.html',html);
   active.add(route);
  }
 }
 for(const route of basePaths)if(!active.has(route))pages.set(route+'/index.html',null);
 pages.set('sitemap.xml',sitemap.replace('</urlset>',()=>[...active].map(key=>'  <url><loc>'+primary+key+'/</loc></url>').join('\n')+'\n</urlset>'));
 return {pages,assets,active};
}
