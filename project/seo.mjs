import {readFileSync,writeFileSync,globSync,existsSync} from 'node:fs';
import {join} from 'node:path';
import {bySlug,posts} from './journal.mjs';
import {services,projects,email,telegram} from './content.mjs';
import {cases,sections} from './seo-copy.mjs';
import policy from './policy.cjs';

export const primary='https://pyxstudio.ru/';
export const github='https://pyxstudio.github.io/pyx-studio/';
// A public preview may be visited and shared without competing with the production domain.
export const indexGithub=false;
const escape=str=>str.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const json=data=>JSON.stringify(data).replaceAll('<','\\u003c').replaceAll('>','\\u003e').replaceAll('&','\\u0026');
const read=f=>readFileSync(f,'utf8');
const item=id=>({'@id':id});
const locales={ru:'ru_RU',en:'en_GB'};
const paths=route=>route?route+'/':'';
const asset='pyx-assets/';
const social='pyx-social.png';
const images={
 ...Object.fromEntries(posts.map(p=>[p.slug,p.cover])),
 '/':social,projects:social,contacts:social,privacy:social,faq:social,services:social,articles:social,
 'websites/corporate':'arh-studio.webp','websites/developer':'mir-hero.webp','websites/landing':'spur.webp',
 'packages/label':'iskra.webp','packages/range':'pik.webp','style_logo/identity':'katok.webp',
 'automation/chatbots':'rama.webp','automation/assistants':'loft.webp','ux_ui/prototype':'depo.webp',
 'projects/nastoyashchiy-pozitiv':'positive-bag.webp','projects/miracon':'mir-hero.webp'
};
function details(route,en,lookup=bySlug){
 const key=route||'/';
 const id=route.startsWith('projects/')?route.slice(9):'';
 const post=lookup[key];
 const entry=post?post.titles.map((title,i)=>[title,post.descriptions[i]]):id?cases[id]:sections[key];
 if(!entry)throw Error('Missing search copy for '+key);
 const [label,description]=entry[en?1:0];
 const localName=en?{'medstandart':'Medstandart','skobki':'Skobki','nastoyashchiy-pozitiv':'Nastoyashchiy Pozitiv'}[id]:null;
 const projectName=id?(localName||projects[id].name):'';
 const name=id?projectName+' · '+label:label;
 return {name,title:name+' — PYX Studio',label,description,projectName,id};
}
function linkedData(route,lang,url,base,image,d,posts,bySlug){
 const en=lang==='en',path=base+(en?'en/':''),org=base+'#organization',site=base+'#website';
 const category=route.split('/')[0],isService=Object.hasOwn(services,category);
 const kind=({contacts:'ContactPage',about:'AboutPage',articles:'CollectionPage',projects:'CollectionPage',services:'CollectionPage'})[route]||'WebPage';
 const page={'@type':kind,'@id':url+'#page',url,name:d.name,description:d.description,inLanguage:lang,isPartOf:item(site),image};
 const graph=[
  {'@type':'Organization','@id':org,name:'PYX Studio',url:base,email,logo:base+asset+'pyx-logo.png',sameAs:['https://t.me/'+telegram]},
  {'@type':'WebSite','@id':site,name:'PYX Studio',url:base,inLanguage:['ru','en'],publisher:item(org)},page
 ];
 if(!route||route==='about'||route==='contacts')page.about=item(org);
 if(route){
  const trail=[''];
  if(isService)trail.push('services');
  if(bySlug[route])trail.push('articles');
  if(category!==route)trail.push(category);
  trail.push(route);
  page.breadcrumb=item(url+'#breadcrumbs');
  graph.push({'@type':'BreadcrumbList','@id':page.breadcrumb['@id'],itemListElement:trail.map((key,i)=>({
    '@type':'ListItem',position:i+1,name:key?details(key,en,bySlug).name:(en?'Home':'Главная'),item:path+paths(key)
  }))});
 }
 if(isService)page.mainEntity={'@type':'Service','@id':url+'#service',name:d.name,serviceType:details(category,en).label,description:d.description,url,provider:item(org),
  areaServed:{'@type':'Country',name:en?'Russia':'Россия'}};
 if(d.id)page.mainEntity={'@type':'CreativeWork','@id':url+'#work',name:d.name,description:d.description,creator:item(org),url,image,inLanguage:lang};
 const story=bySlug[route];
 if(story)page.mainEntity={'@type':'Article','@id':url+'#article',headline:d.name,description:d.description,inLanguage:lang,
  datePublished:story.date,author:item(org),publisher:item(org),url,mainEntityOfPage:item(url+'#page'),image};
 if(route==='projects'||route==='services'||route==='articles'){
  const keys=route==='articles'?posts.map(p=>p.slug):route==='projects'?Object.keys(projects).map(k=>'projects/'+k):Object.keys(services);
  page.mainEntity={'@type':'ItemList',numberOfItems:keys.length,itemListElement:keys.map((key,i)=>({
   '@type':'ListItem',position:i+1,name:details(key,en,bySlug).name,url:path+paths(key)
  }))};
 }
 return json({'@context':'https://schema.org','@graph':graph});
}
// Build each language's head from its actual route. No JavaScript is needed to read the metadata.
const compiledJournal={posts,bySlug};
export function metadata(route,lang,cover,base,indexable=true,catalog=compiledJournal){
 const {posts,bySlug}=catalog;
 const en=lang==='en',ru=base+paths(route),english=base+'en/'+paths(route),url=en?english:ru;
 const d=details(route,en,bySlug),file=bySlug[route]?.cover||images[route||'/']||cover,image=base+asset+file;
 if(catalog===compiledJournal&&!existsSync(join('dist',asset,file)))throw Error('Missing social image '+file);
 const alt=file===social?'PYX Studio':d.name;
 const tags=[
  '<title>'+escape(d.title)+'</title>',
  '<meta name="description" content="'+escape(d.description)+'">',
  '<meta name="robots" content="'+(indexable?'index,follow,max-image-preview:large':'noindex,follow')+'">',
  '<link rel="canonical" href="'+url+'">',
  '<link rel="alternate" hreflang="ru" href="'+ru+'">',
  '<link rel="alternate" hreflang="en" href="'+english+'">',
  '<link rel="alternate" hreflang="x-default" href="'+ru+'">',
  '<meta name="theme-color" content="#111414">'
 ];
 const props={'og:type':bySlug[route]?'article':'website','og:site_name':'PYX Studio','og:locale':locales[lang],'og:locale:alternate':locales[en?'ru':'en'],
  'og:url':url,'og:title':d.title,'og:description':d.description,'og:image':image,'og:image:alt':alt};
 if(bySlug[route])props['article:published_time']=bySlug[route].date;
 if(file===social)Object.assign(props,{'og:image:type':'image/png','og:image:width':'1200','og:image:height':'630'});
 for(const [k,v] of Object.entries(props))tags.push('<meta property="'+k+'" content="'+escape(v)+'">');
 for(const [k,v] of Object.entries({card:'summary_large_image',title:d.title,description:d.description,image,'image:alt':alt}))
  tags.push('<meta name="twitter:'+k+'" content="'+escape(v)+'">');
 tags.push('<script type="application/ld+json">'+linkedData(route,lang,url,base,image,d,posts,bySlug)+'</script>');
 if(bySlug[route]?.hasEnglish===false)return tags.filter(line=>!line.includes('hreflang="en"')&&!line.includes('property="og:locale:alternate"')).join('\n');
 return tags.join('\n');
}
export function localHead(html,route,lang,base,indexable){
 const cover=html.match(/<meta property="og:image" content="[^"]+\/pyx-assets\/([^"]+)">/)?.[1];
 if(!cover)throw Error('Missing cover for '+route);
 const head=metadata(route,lang,cover,base,indexable);
 return html.replace(/<title>[\s\S]*?(?=<link rel="icon")/,()=>head+'\n');
}
export function prepareSearch(root){
 for(const name of globSync('**/index.html',{cwd:root})){
  const file=join(root,name),en=name.startsWith('en/');
  const route=name.replace(/^(?:en\/)?/,'').replace(/\/?index\.html$/,'');
  writeFileSync(file,localHead(read(file),route,en?'en':'ru',primary,true));
 }
}
export function crawlFiles(root,base){
 const urls=globSync('**/index.html',{cwd:root}).sort().map(f=>base+f.slice(0,-10));
 const xml=['<?xml version="1.0" encoding="UTF-8"?>','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...urls.sort().map(s=>'  <url><loc>'+escape(s)+'</loc></url>'),'</urlset>',''].join('\n');
 writeFileSync(join(root,'sitemap.xml'),xml);
 if(new URL(base).pathname==='/')writeFileSync(join(root,'robots.txt'),
  'User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /scripts/\n\nClean-param: service&scope&case /contacts/\nClean-param: service&scope&case /en/contacts/\n\nSitemap: '+base+'sitemap.xml\n');
}
export function legacy(html,category,base){
 // Static fallback for hosts without server redirects. A 301 is preferable on the main domain.
 return html.replace(/<meta name="robots" content="[^"]+">/,'<meta name="robots" content="noindex,follow">')
  .replace('<title>','<meta http-equiv="refresh" content="0;url='+base+category+'/">\n<title>');
}
export function errorPage(base){
 const root=new URL(base).pathname;
 return ['<!doctype html>','<html lang="ru"><head>','<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">',
  policy.meta(),'<title>Страница не найдена — PYX Studio</title>','<meta name="robots" content="noindex,follow">',
  '<link rel="icon" href="'+root+asset+'favicon.svg" type="image/svg+xml">',
  '<link rel="stylesheet" href="'+root+asset+'style.css?v=27">',
  '<link rel="stylesheet" href="'+root+asset+'missing.css?v=31"></head>',
  '<body><main class="wrap missing"><a href="'+root+'"><img src="'+root+asset+'pyx.svg" width="145" height="44" alt="PYX Studio"></a>',
  '<div><p class="number">404</p><h1>Страница не найдена</h1>',
  '<p>Возможно, адрес изменился. Найдите нужный проект или услугу в каталоге.</p></div>',
  '<div class="pills"><a class="pill accent" href="'+root+'">На главную</a><a class="pill" href="'+root+'projects/">Проекты</a>',
  '<a class="pill" href="'+root+'services/">Услуги</a><a class="pill" href="'+root+'articles/">Статьи</a><a class="under" lang="en" href="'+root+'en/">English homepage</a></div>',
  '</main></body></html>',''].join('\n');
}
