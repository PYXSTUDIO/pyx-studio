import "./check-reader.mjs";
import "./check-privacy.mjs";
import {redirectList} from './migration.mjs';
// Run from the project directory with Node.js 24 after render.mjs.
import {globSync, readFileSync, statSync} from 'node:fs';
import {resolve,dirname,join} from 'node:path';
import assert from 'node:assert/strict';
import {checkSEO} from './check-seo.mjs';
import policy from './policy.cjs';
import {primary} from './seo.mjs';
import {email,projects} from './content.mjs';
import {groups} from './offers.mjs';
const root=resolve('dist');
assert.equal(readFileSync(join(root,'_headers'),'utf8'),policy.headers);
const pages=new Map();
const studies=Object.entries(projects).filter(([,p])=>p.scene);
for(const category of Object.keys(groups)){
 const pair=studies.filter(([,p])=>p.tags.includes(category));
 assert.equal(pair.filter(([,p])=>p.workshop).length,2,category+' new portfolio pair');
 assert.equal(pair.filter(([,p])=>!p.workshop).length,2,category+' previous portfolio pair');
 for(const lang of ['','en/']){
  const service=readFileSync(join(root,lang,category,'index.html'),'utf8');
  const gallery=readFileSync(join(root,lang,'projects/index.html'),'utf8');
  for(const {slug} of groups[category]){
   const detail=readFileSync(join(root,lang,category,slug,'index.html'),'utf8');
   for(const [id] of pair)assert(detail.includes('/projects/'+id+'/'),slug+' missing '+id);
  }
  for(const [id,p] of pair){
   for(const page of [service,gallery])assert(page.includes('href="/'+lang+'projects/'+id+'/" data-tags="'+category+'"'),id+' missing from gallery');
   const article=readFileSync(join(root,lang,'projects',id,'index.html'),'utf8');
   assert(article.includes('data-study="'+id+'"')&&article.includes('studies.js')&&article.includes('studies.css'),id+' prototype');
   assert(article.includes('class="under study-link" href="#try"')&&article.includes('id="try" tabindex="-1"'),id+' accessible study link');
   assert(p.concept&&article.includes('class="concept-badge"'),id+' disclosure');
   for(const image of [id,id+'-detail',p.scene])assert(article.includes('data-zoom="/pyx-assets/'+image+'.webp"'),id+' image '+image);
  }
 }
}
const localOrigin='https://local.invalid';
const references=[];
const attrs=(markup,key)=>[...markup.matchAll(new RegExp('\\s'+key+'="([^"]*)"','g'))].map(m=>m[1]);
const count=s=>s.length;
for(const name of globSync('**/*.html',{cwd:root})){
 const html=readFileSync(join(root,name),'utf8');
 if(['pyx-assets/skobki/demo.html','pyx-assets/medstandart/demo.html'].includes(name)){
  const id=name.split('/')[1];
  assert(html.includes('name="robots" content="noindex,nofollow"'));
  assert.equal(attrs(html,'id').length,new Set(attrs(html,'id')).size);
  assert(!html.includes('<form'));
  const fields=html.match(/<input\b[^>]*>/g)||[];
  assert.equal(fields.length,id==='skobki'?0:1);
  assert(fields.every(el=>el.includes('type="search"')));
  for(const path of [...attrs(html,'src'),...attrs(html,'href')]){
   if(path.startsWith('#'))assert(attrs(html,'id').includes(path.slice(1)),path);
   else if(id==='medstandart' && path.startsWith('https://'))assert.equal(new URL(path).origin,'https://medstandart-rb.ru');
   else assert(statSync(join(root,dirname(name),path)).isFile(),path);
  }
  for(const lang of ['', 'en/']){
   const caseHtml=readFileSync(join(root,lang,'projects/'+id+'/index.html'),'utf8');
   assert(caseHtml.includes('href="/'+name+'"')&&caseHtml.includes('class="concept-badge"'));
   for(const page of ['','projects/','websites/',id==='skobki'?'websites/landing/':'websites/corporate/']){
    assert(readFileSync(join(root,lang,page,'index.html'),'utf8').includes('href="/'+lang+'projects/'+id+'/'),lang+page+' missing '+id);
   }
  }
  continue;
 }
 if(name==='404.html'){assert(html.includes('noindex,follow'));continue}
 assert(html.includes(policy.meta())&&html.indexOf(policy.meta())<html.indexOf('<link'),name+' head order');
 assert.deepEqual([...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]),[policy.arrival],name+' startup script');
 for(const [,css] of html.matchAll(/<style>([\s\S]*?)<\/style>/g))assert([policy.labFallback,policy.briefFallback].includes(css),name+' fallback style');
 const recipients=attrs(html,'href').filter(h=>h.startsWith('mailto:')).map(h=>h.slice(7).split('?')[0]);
 assert(recipients.length>0&&recipients.every(v=>v===email),name+' mail links');
 assert(attrs(html,'data-email').every(v=>v===email),name+' email drafts');
 assert(html.includes('<span>'+email+'</span>'),name+' visible email');
 const ids=attrs(html,'id');
 const idsSet=new Set(ids);
 assert.equal(ids.length,idsSet.size,name+' duplicate id');
 assert.equal(count(html.match(/<h1\b/g)||[]),1,name+' h1');
 const signs=[...html.matchAll(/<a class="phone-only signoff"([^>]*)>([\s\S]*?)<\/a>/g)];
 assert.equal(signs.length,1,name+' mobile footer logo');
 assert.equal(attrs(signs[0][1],'href')[0],name.startsWith('en/')?'/en/':'/',name+' footer home link');
 assert.equal(count(signs[0][2].match(/<path\b/g)||[]),3,name+' PYX letter paths');
 assert(html.includes('/pyx-assets/mobile.js')&&html.includes('/pyx-assets/mobile.css'),name+' mobile assets');
 for(const [a] of html.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)){
  const rel=attrs(a,'rel')[0]?.split(/\s+/)||[];
  assert(rel.includes('noopener')||rel.includes('noreferrer'),name+' new tab link');
 }
 for(const [img] of html.matchAll(/<img\b[^>]*\ssrc="[^"]+"[^>]*>/g)){
  for(const key of ['width','height'])assert(Number(attrs(img,key)[0])>0,name+' image '+key);
  if(!img.includes(' srcset='))continue;
  assert(img.includes(' sizes='),name+' missing sizes');
  for(const candidate of attrs(img,'srcset')[0].split(',')){
   const [file,width]=candidate.trim().split(/\s+/);
   assert(/^\d+w$/.test(width),name+' srcset descriptor');
   references.push({name,url:new URL(file,localOrigin)});
  }
 }
 if(html.includes('class="lab '))assert(html.includes('/pyx-assets/automation.css'),name+' lab CSS');
 if(html.includes('class="try '))assert(html.includes('/pyx-assets/concepts.css'),name+' concept CSS');
 for(const attr of ['aria-controls','aria-labelledby','aria-describedby','for']){
  for(const list of attrs(html,attr)){
   for(const id of list.split(/\s+/))assert(idsSet.has(id),name+' missing '+attr+' target '+id);
  }
 }
 const service=name.replace(/^en\//,'').split('/')[0];
 if(groups[service]){
  for(const [a,id] of html.matchAll(/<a [^>]*href="(?:\/en)?\/projects\/([a-z0-9-]+)\/[^"]*"[^>]*>/g)){
   assert.equal(a.includes('data-collection="'+service+'"'),projects[id].tags.includes(service),name+' collection for '+id);
  }
 }
 const policyPath=(name.startsWith('en/')?'/en/':'/')+'privacy/';
 assert.equal((html.match(/id="cookie-notice"/g)||[]).length,1,name+' one cookie notice');
 assert(html.includes('href="'+policyPath+'#cookies"'),name+' cookie details');
 assert(html.includes('href="'+policyPath+'"'),name+' internal policy');
 if(name.endsWith('privacy/index.html')){
  assert(!html.includes('id="brief"')&&html.includes('aria-controls="policy-index"'),name+' policy navigation');
  assert(html.includes('id="notice-reset"')&&html.includes('id="cookies"'),name+' privacy settings');
  assert(html.includes(name.startsWith('en/')?'Radim Irekovich Rakhmatullin':'Рахматуллин Радим Ирекович'),name+' controller');
  assert(html.includes('mailto:'+email+'?subject='+(name.startsWith('en/')?'Withdraw%20consent':'Отзыв%20согласия')),name+' revocation');
 }
 const home=name==='index.html'||name==='en/index.html';
 const about=name==='about/index.html'||name==='en/about/index.html';
 const project=name.match(/^(?:en\/)?projects\/([^/]+)\/index\.html$/)?.[1];
 if(project){
  const cta=html.match(/<a class="pill connect"[^>]+>/)?.[0];
  const contact=new URL(attrs(cta,'href')[0].replaceAll('&amp;','&'),localOrigin);
  assert.equal(contact.searchParams.get('case'),project,name+' header case');
  assert.equal(contact.searchParams.get('service'),projects[project].tags[0],name+' case service');
  assert.equal(contact.hash,'#brief',name+' enquiry target');
  assert.equal(attrs(html,'href').filter(h=>h.includes('&amp;case='+project+'#brief')).length,2,name+' enquiry links');
  assert.deepEqual(attrs(html,'data-series'),projects[project].tags,name+' category alternatives');
  for(const [,key,branch] of html.matchAll(/<template data-series="([^"]+)">([\s\S]*?)<\/template>/g)){
   const selection=Object.keys(projects).filter(id=>projects[id].tags.includes(key));
   const next=selection[(selection.indexOf(project)+1)%selection.length];
   assert.equal(attrs(branch,'data-next')[0],next,name+' next in '+key);
   assert.equal(attrs(branch,'href').filter(h=>h.endsWith('/projects/'+next+'/')).length,2,name+' next cover in '+key);
  }
  const next=html.match(/<a class="next-title"[^>]+>/)?.[0];
  assert(attrs(next,'href')[0].endsWith('/projects/'+attrs(next,'data-next')[0]+'/'),name+' next case');
 }
 if(name==='about/index.html'){
  const catalogue=JSON.parse(attrs(html,'data-catalogue')[0].replaceAll('&quot;','"').replaceAll('&amp;','&'));
  assert.deepEqual(Object.keys(catalogue.projects),Object.keys(projects),'editor projects');
  for(const [key,items] of Object.entries(groups))
   assert.deepEqual(catalogue.packages[key],items.map(item=>item.title),'editor packages '+key);
 }
 if(name==='en/about/index.html')assert(!html.includes('editor.js')&&!html.includes('data-catalogue='),'editor is Russian only');
 for(const [key,panel] of [['screen','panel'],['choose','scene'],['choose','ambient']]){
  assert.deepEqual(attrs(html,'data-'+key),attrs(html,'data-'+panel),name+' '+panel+' controls');
 }
 if(home||name.endsWith('contacts/index.html')){
  const consent=html.match(/<label class="permission">([\s\S]*?)<\/label>/)?.[1];
  assert(consent && consent.includes('name="consent" value="brief-v1" required')&&!/checked|<a /.test(consent),name+' separate consent');
  assert(html.includes('class="form-detail brief-policy"><a class="under" href="'+policyPath+'"'),name+' policy');
  assert(html.includes('mailto:'+email+'?subject='+(name.startsWith('en/')?'Withdraw%20consent':'Отзыв%20согласия')),name+' withdrawal');
  assert.deepEqual(attrs(html,'data-reference'),Object.keys(projects),name+' case presets');
  const services=attrs(html,'data-option');
  for(const [key,items] of Object.entries(groups))
   items.forEach((_,i)=>assert(services.includes(key+'-'+i),name+' missing preset '+key+'-'+i));
 }
 if(home){
  const cards=[...html.matchAll(/<a class="work-tile(?: wide-work)?" href="([^"]+)"/g)];
  assert.equal(new Set(cards.map(m=>m[1])).size,12,name+' featured selection');
  assert.equal(count(html.match(/class="work-tile wide-work"/g)||[]),2,name+' wide covers');
  const homeFAQ=html.match(/<section[^>]*id="faq"[^>]*>([\s\S]*?)<\/section>/)?.[1];
  assert(homeFAQ,name+' home FAQ');
  const faqPath=name.startsWith('en/')?'/en/faq/':'/faq/';
  assert.equal(attrs(homeFAQ,'href').filter(h=>h===faqPath).length,1,name+' single FAQ link');
  assert(!homeFAQ.includes('more-questions'),name+' duplicate FAQ control');
  const portfolio=readFileSync(join(root,dirname(name),'projects/index.html'),'utf8');
  const total=count(portfolio.match(/class="work-tile"/g)||[]);
  assert(total>=cards.length&&html.includes('class="portfolio-count">('+total+')</span>'),name+' portfolio count');
 }
 if(about)assert(!/studio-lock|studio-wordmark/.test(html)&&html.includes('class="studio-show"'),name+' studio heading');
 if(name==='faq/index.html'||name==='en/faq/index.html'){
  const titles=[...html.matchAll(/<summary>([^<]+)/g)].map(m=>m[1]);
  assert.equal(new Set(titles).size,titles.length,name+' duplicate question');
  assert(html.includes('class="faq-contact"')&&!html.includes('class="question-actions"'),name+' single contact link');
 }
 assert(!/Получить оценку|Запросить оценку/.test(html),name+' outdated CTA');
 if(home||about){
  assert(!/quick-demo|sample-answer|data-assistant|data-query/.test(html),name+' unexpected chat widget');
  const reel=html.match(/<video\b[^>]*data-film[^>]*>/)?.[0]||'';
  for(const key of ['autoplay','muted','loop','playsinline','data-portrait','data-wide']){
   assert(reel.includes(' '+key),name+' missing video attribute '+key);
  }
  assert(!/film-dialog|film-button|aria-haspopup="dialog"|0:18/.test(html)&&!reel.includes(' controls'),name+' obsolete video controls');
  assert.equal(count(html.match(/fetchpriority="high"/g)||[]),1,name+' only the poster has high priority');
  for(const key of ['data-wide','data-portrait']){
   const url=new URL(attrs(reel,key)[0],localOrigin);
   assert(url.pathname.includes(about?'pyx-film':'reel-preview'),name+' correct film');
   const limit=about?(key==='data-wide'?2100000:1700000):(key==='data-wide'?2300000:1300000);
   assert(statSync(join(root,url.pathname)).size<=limit,name+' video exceeds '+limit+' bytes');
  }
 }
 for(const [marker,script] of [['data-assistant','automation'],['data-pipeline','automation'],['class="try ','concepts'],['data-film','opening']]){
  if(html.includes(marker))assert(html.includes('/pyx-assets/'+script+'.js'),name+' script '+script);
 }
 if(!name.startsWith('en/')&&name.endsWith('index.html')){
  assert(statSync(join(root,'en',name)).isFile(),name+' missing translation');
 }
 pages.set(name,{idsSet,html});
 for(const key of ['href','src','poster','data-zoom','data-portrait','data-wide']){
  for(const path of attrs(html,key)){
   const url=new URL(path.replaceAll('&amp;','&'),localOrigin+'/'+name);
   if(url.origin===localOrigin)references.push({name,url});
  }
 }
}
for(const {name,url} of references){
 let relative=decodeURIComponent(url.pathname.slice(1));
 if(url.pathname.endsWith('/'))relative+='index.html';
 const target=pages.get(relative);
 const origin=name+' -> '+url.pathname+url.search+url.hash;
 assert(target||statSync(join(root,relative),{throwIfNoEntry:false})?.isFile(),origin);
 if(url.hash)assert(target?.idsSet.has(decodeURIComponent(url.hash.slice(1))),origin);
 for(const [key,value] of url.searchParams){
  const k={service:'value',case:'data-reference',type:'data-filter',scope:'data-option',screen:'data-screen',view:'data-layout'}[key];
  if(!k)continue;
  const v=key==='scope'?url.searchParams.get('service')+'-'+value:value;
  assert(attrs(target.html,k).includes(v),origin);
 }
}
for(const name of globSync('**/*.css',{cwd:root})){
 const file=join(root,name);
 const css=readFileSync(file,'utf8');
 assert.equal(css.split('{').length,css.split('}').length,name+' brackets');
 for(const [,url] of css.matchAll(/url\(['"]?([^'")]+)['"]?\)/g)){
  if(!url.startsWith('data:'))assert(statSync(resolve(dirname(file),url)).isFile(),name+' '+url);
 }
}
assert(!readFileSync(join(root,'pyx-assets/mobile.js'),'utf8').includes('signoff-pixels'),'animated footer');
console.log(pages.size+' pages, '+references.length+' local references checked.');
checkSEO(root,primary,true);

// Every redirect must lead directly to a canonical sitemap entry.
const routes=readFileSync('redirects.csv','utf8');
assert.equal(routes,redirectList(root),'outdated redirects.csv');
const canonicals=new Set([...readFileSync(join(root,'sitemap.xml'),'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>new URL(m[1]).pathname));
const redirects=new Map();
for(const row of routes.trim().split('\n').slice(1)){
 const [from,to,status]=row.split(',');
 assert.equal(status,'301',row);
 assert(!canonicals.has(from)&&canonicals.has(to)&&!redirects.has(from),row);
 redirects.set(from,to);
}
assert.equal(redirects.get('/services/websites.html'),'/websites/');
assert.equal(redirects.get('/articles/articles.html'),'/articles/');
for(const base of ['/privacy','/en/privacy'])for(const suffix of ['','.html','/index.html'])assert.equal(redirects.get(base+suffix),base+'/');
console.log(redirects.size+' aliases with a single hop to a canonical destination.');
