import {readFileSync,globSync} from 'node:fs';
import {join} from 'node:path';
import assert from 'node:assert/strict';
import {posts} from './journal.mjs';
import {email} from './content.mjs';

export function checkJournal(root,base,aliases){
 const read=name=>readFileSync(join(root,name),'utf8');
 const resolve=(name,link)=>new URL(link,base+name).href;
 const loaded=new Set();
 const files=globSync('**/*.html',{cwd:root});
 const demos=['pyx-assets/medstandart/demo.html','pyx-assets/skobki/demo.html'];
 for(const file of files){
  if(demos.includes(file))continue;
  const page=read(file);
  assert(page.includes('pyx-assets/style.css?'),file+' studio typography');
  if(file==='404.html'){
   assert(page.includes('missing.css')&&page.includes('articles/'),file+' navigation');
   continue;
  }
  for(const marker of ['class="topbar','<footer class="wrap"','id="cookie-notice"','privacy.css?','mailto:'+email]){
   assert(page.includes(marker),file+' missing '+marker);
  }
  for(const [,href] of page.matchAll(/<a\b[^>]*?\shref="([^"]+)"/g)){
   assert(!/^(?:https?:)?\/\/(?:www\.)?pyxstudio\.ru(?:\/|$)/i.test(href),file+' legacy link '+href);
  }
  const nav=page.match(/<nav class="navigation"[\s\S]*?<\/nav>/)?.[0]||'';
  const accessible=nav.replace(/<div class="mobile-faq">[\s\S]*?<\/div>/g,'');
  const journal=[...accessible.matchAll(/<a class="nav-link" href="([^"]+)"/g)]
   .filter(([,href])=>resolve(file,href)===base+(file.startsWith('en/')?'en/':'')+'articles/');
  assert.equal(journal.length,1,file+' journal in main navigation');
  loaded.add(file);
 }
 assert.equal(loaded.size,files.length-demos.length-1);
 for(const [alias,route] of aliases){
  const html=read(alias),url=base+route+'/';
  assert(loaded.has(alias)&&html.includes('content="0;url='+url+'"'),alias+' static redirect');
  assert(html.includes('rel="canonical" href="'+url+'"')&&html.includes('name="robots" content="noindex,follow"'),alias+' alias indexing');
 }
 for(const prefix of ['','en/']){
  const name=prefix+'articles/index.html',listing=read(name);
  const urls=posts.map(p=>base+prefix+p.slug+'/');
  const cards=(file,page,tag)=>{
   const targets=[];
   for(const [,href,key,body] of page.matchAll(/<a class="story-card" href="([^"]+)" aria-labelledby="read-([^"]+)">([\s\S]*?)<\/a>/g)){
    const post=posts.find(p=>p.key===key),dest=resolve(file,href);
    assert(post && dest===base+prefix+post.slug+'/',file+' '+href);
    assert(body.includes('<'+tag+' id="read-'+key+'">')&&body.includes('datetime="'+post.date+'"'),file+' card title and date');
    const src=body.match(/<img [^>]*src="([^"]+)"/)[1];
    assert.equal(resolve(file,src),base+'pyx-assets/'+post.cover,file+' cover');
    assert(dest!==base+file.slice(0,-10)&&!targets.includes(dest),file+' self-link or duplicate');
    targets.push(dest);
   }
   return targets;
  };
  assert.deepEqual(cards(name,listing,'h2'),urls,name);
  const home=prefix+'index.html';
  assert.equal(cards(home,read(home),'h3').length,3,home+' selected articles');
  const recommended=new Set();
  assert(!listing.includes('Read in Russian'));
  for(const p of posts){
   const file=prefix+p.slug+'/index.html',page=read(file);
   const canonical=base+prefix+p.slug+'/';
   assert(loaded.has(file)&&page.includes('journal.css?')&&page.includes('class="story"'),file);
   assert(page.includes('datetime="'+p.date+'"')&&page.includes('property="og:type" content="article"'),file);
   const graph=JSON.parse(page.match(/<script type="application\/ld\+json">([^<]+)/)[1])['@graph'];
   const data=graph.find(s=>s['@type']==='WebPage').mainEntity;
   assert.equal(data['@type'],'Article');
   assert.equal(data.url,canonical);assert.equal(data.datePublished,p.date);
   assert.equal(data.image,base+'pyx-assets/'+p.cover);
   assert.equal(graph.find(s=>s['@type']==='BreadcrumbList').itemListElement[1].item,base+prefix+'articles/');
   assert(page.includes('pyx-assets/'+p.detail)&&page.includes('pyx-assets/'+p.cover));
   for(const {id} of p.sections)assert(page.includes('id="'+id+'"')&&page.includes('href="#'+id+'"'),file+' '+id);
   for(const [,url] of p.sources)assert(page.includes('href="'+url+'"'),file+' source');
   const related=cards(file,page,'h3');
   assert.equal(related.length,2,file+' related articles');
   for(const dest of related)recommended.add(dest);
   if(!prefix)for(const variant of [p.slug+'.html','articles/'+p.slug+'.html']){
    const alias=read(variant);
    assert(alias.includes('content="0;url='+canonical+'"')&&alias.includes('rel="canonical" href="'+canonical+'"'),variant);
   }
  }
  assert.deepEqual(recommended,new Set(urls),'All articles should be recommended');
 }
 console.log(files.length+' HTML files checked for legacy links and templates, including '+posts.length+' bilingual articles and their aliases.');
}
