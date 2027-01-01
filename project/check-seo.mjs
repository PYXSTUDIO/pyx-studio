import {staticAliases,previewAliases} from './migration.mjs';
import {checkJournal} from "./check-journal.mjs";
// Static SEO regression tests. Run after render.mjs, or with --github after github-pages.mjs.
import {readFileSync,globSync,statSync,existsSync} from 'node:fs';
import {join,resolve} from 'node:path';
import assert from 'node:assert/strict';
import {github,primary,indexGithub} from './seo.mjs';
import {projects,services} from './content.mjs';

export function checkSEO(root,base,indexable){
 const aliases=base===github?previewAliases:staticAliases;
 checkJournal(root,base,aliases);
 const read=name=>readFileSync(join(root,name),'utf8');
 const files=globSync('**/index.html',{cwd:root}).filter(f=>!aliases.has(f)).sort();
 const addresses=new Set(files.map(name=>base+name.slice(0,-10)));
 const next=new Map(),titles=new Set(),descriptions=new Set(),headings=new Set();
 const value=(html,regex,context)=>{
  const found=[...html.matchAll(regex)];
  assert.equal(found.length,1,context+' '+regex);
  return found[0][1].trim();
 };
 const image=src=>{
  assert(src.startsWith(base+'pyx-assets/'),src);
  assert(statSync(join(root,src.slice(base.length))).size>0,src);
 };
 for(const name of files){
  const html=read(name),head=html.split('</head>')[0],url=base+name.slice(0,-10);
  const en=name.startsWith('en/'),lang=en?'en':'ru',route=name.replace(/^en\//,'').slice(0,-10);
  const meta=key=>value(head,new RegExp('<meta (?:name|property)="'+key+'" content="([^"]+)"','g'),name);
  assert(html.includes('<html lang="'+lang+'">'),name);
  assert.equal(value(head,/<link rel="canonical" href="([^"]+)"/g,name),url,name);
  assert.equal(meta('robots'),indexable?'index,follow,max-image-preview:large':'noindex,follow',name);
  assert(!head.includes('http-equiv="refresh"'),name);
  const title=value(head,/<title>([^<]+)<\/title>/g,name),desc=meta('description');
  const h1=value(html,/<h1\b[^>]*>([\s\S]*?)<\/h1>/g,name).replace(/<[^>]+>/g,'').trim().replace(/\s+/g,' ');
  for(const [text,seen] of [[title,titles],[desc,descriptions],[lang+' '+h1,headings]]){
   assert(text&&!seen.has(text),name+' duplicate '+text);seen.add(text);
   if(en)assert(!/[а-яё]/i.test(text),name+' language mismatch');
  }
  assert(h1&&desc.length>=60&&desc.length<=170&&title.length<=75,name+' editorial length');
  const translations=[...head.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)];
  assert.equal(translations.length,3,name);
  const versions=Object.fromEntries(translations.map(([,key,target])=>[key,target]));
  assert.deepEqual(versions,{ru:base+route,en:base+'en/'+route,'x-default':base+route},name);
  assert(Object.values(versions).every(a=>addresses.has(a)),name+' alternate missing');
  assert.equal(meta('og:url'),url,name);
  assert.equal(meta('og:locale'),en?'en_GB':'ru_RU',name);
  for(const app of ['og','twitter']){
   assert.equal(meta(app+':title'),title,name);
   assert.equal(meta(app+':description'),desc,name);
   image(meta(app+':image'));assert(meta(app+':image:alt'));
  }
  const ld=JSON.parse(value(head,/<script type="application\/ld\+json">([^<]+)<\/script>/g,name));
  assert.equal(ld['@context'],'https://schema.org');
  const graph=ld['@graph'],page=graph.find(p=>p['@id']===url+'#page');
  assert.equal(page.inLanguage,lang,name);
  assert.equal(page.url,url,name);
  assert.equal(page.description,desc.replaceAll('&amp;','&'),name);
  image(graph.find(p=>p['@type']==='Organization').logo);
  if(route){
   const trail=graph.find(p=>p['@type']==='BreadcrumbList').itemListElement;
   assert.equal(trail.at(-1).item,url,name);
   for(const [i,p] of trail.entries())assert(p.position===i+1&&addresses.has(p.item),name+' breadcrumb');
  }
  if(route!=='projects/'&&route.startsWith('projects/'))assert.equal(page.mainEntity['@type'],'CreativeWork',name);
  if(Object.hasOwn(services,route.split('/')[0])){
   assert.equal(page.mainEntity['@type'],'Service',name);
   assert.deepEqual(page.mainEntity.areaServed,{'@type':'Country',name:en?'Russia':'Россия'},name);
  }
  if(route==='projects/'||route==='services/'){
   const items=page.mainEntity.itemListElement;
   assert.equal(items.length,Object.keys(route==='projects/'?projects:services).length,name);
   assert(items.every(p=>addresses.has(p.url)),name);
  }
  // Crawl rendered links, ignoring inert alternatives and previews.
  const body=html.split('</head>')[1].replace(/<template\b[\s\S]*?<\/template>/g,'');
  const outbound=new Set();
  for(const [,href] of body.matchAll(/<a\b[^>]* href="([^"]+)"/g)){
   const link=new URL(href.replaceAll('&amp;','&'),url);
   link.search='';link.hash='';
   if(link.href.startsWith(base)){
    const demo=link.href.slice(base.length).match(/^pyx-assets\/(skobki|medstandart)\/demo\.html$/);
    if(demo){
     assert.equal(route,'projects/'+demo[1]+'/');
     assert(read(demo[0]).includes('name="robots" content="noindex,nofollow"'));
     continue;
    }
    assert(addresses.has(link.href),name+' '+link.href);
    if(addresses.has(link.href))outbound.add(link.href);
   }
  }
  next.set(url,outbound);
 }
 const reached=new Set([base]);
 for(const page of reached)for(const link of next.get(page))reached.add(link);
 assert.deepEqual([...reached].sort(),[...addresses].sort(),'orphan pages');
 for(const key of Object.keys(services)){
  const old=read('pages/services/'+key+'.html'),url=base+key+'/';
  assert(old.includes('content="0;url='+url+'"')&&old.includes('rel="canonical" href="'+url+'"'),key);
 }
 const missing=read('404.html');
 assert(missing.includes('noindex,follow')&&!missing.includes('rel="canonical"'));
 for(const [,ref] of missing.matchAll(/(?:href|src)="([^"]+)"/g)){
  const target=new URL(ref,base+'a/b/c/');assert(target.href.startsWith(base),ref);
  assert(addresses.has(target.href)||statSync(join(root,target.pathname.slice(new URL(base).pathname.length))).isFile(),ref);
 }
 if(base===primary){
  const robots=read('robots.txt');
  assert.deepEqual(robots.split('\n').filter(line=>line.startsWith('Clean-param:')),
   ['Clean-param: service&scope&case /contacts/','Clean-param: service&scope&case /en/contacts/']);
  assert(robots.includes('Sitemap: '+base+'sitemap.xml')&&!/^Disallow:\s*\/\s*$/m.test(robots));
 }
 if(indexable){
  const links=[...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
  const expected=[...addresses];
  assert.deepEqual(links.sort(),expected.sort(),'sitemap differs from canonical URL set');
 }else assert(!existsSync(join(root,'sitemap.xml')),'Remove outdated preview sitemap');
 console.log(base,files.length+' distinct titles, descriptions, headings and linked-data graphs. All pages reachable.');
}
if(process.argv[1]===import.meta.filename){
 const preview=process.argv.includes('--github');
 checkSEO(resolve(preview?'../pages-build':'dist'),preview?github:primary,preview?indexGithub:true);
}
