import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import assert from 'node:assert/strict';
import {posts} from './journal.mjs';

const script=readFileSync('dist/pyx-assets/journal.js','utf8');
for(const post of posts)for(const locale of ['','en/']){
 const page=readFileSync('dist/'+locale+post.slug+'/index.html','utf8');
 const target=page.match(/class="language"[^>]+href="([^"]+)"/)[1];
 assert.equal(target,'/'+(locale?'':'en/')+post.slug+'/');
 const nodes=post.sections.map(({id})=>({id}));
 const control=path=>{
  const attrs=new Map([['href',path]]);
  return {getAttribute:k=>attrs.get(k),setAttribute:(k,v)=>attrs.set(k,v),removeAttribute:k=>attrs.delete(k)};
 };
 const language=control(target);
 Object.defineProperty(language,'hash',{set(hash){this.setAttribute('href',this.getAttribute('href').split('#')[0]+hash)}});
 const params='?source=journal';
 const links=Array.from(page.matchAll(/<a href="(#section-\d+)"/g),m=>control(m[1]));
 assert.equal(links.length,nodes.length*2);
 let onClick,observer;
 const mobile={open:true,addEventListener:(name,fn)=>{if(name==='click')onClick=fn}};
 const nav={querySelector:s=>s==='details'?mobile:null,querySelectorAll:()=>links};
 const listeners={},location={hash:'#section-2'};
 const document={
  querySelector:s=>({'.language':language,'.story-index':nav,'.topbar':{offsetHeight:64}})[s],
  querySelectorAll:()=>nodes
 };
 const window={innerHeight:740,addEventListener:(event,fn)=>listeners[event]=fn,
  IntersectionObserver:class{
   constructor(callback){observer=callback}
   observe(){}disconnect(){}
  }
 };
 runInNewContext(script,{window,document,location,IntersectionObserver:window.IntersectionObserver});
 assert.equal(language.getAttribute('href'),target+'#section-2');
 const click={target:{closest:()=>links[2]}};
 onClick({...click,ctrlKey:true});assert(mobile.open);
 onClick(click);assert(!mobile.open);
 location.hash='#section-3';listeners.hashchange();
 assert.equal(language.getAttribute('href'),target+'#section-3');
 language.setAttribute('href',target+params+'#section-3');
 observer([{target:nodes[2],isIntersecting:true}]);
 observer([{target:nodes[2],isIntersecting:false},{target:nodes[3],isIntersecting:true}]);
 assert.equal(links.filter(l=>l.getAttribute('aria-current')==='location').length,2);
 assert.equal(links[3].getAttribute('aria-current'),'location');
 assert.equal(language.getAttribute('href'),target+params+'#section-4');
 assert.equal(location.hash,'#section-3');
 observer([{target:nodes[3],isIntersecting:false}]);
 assert.equal(language.getAttribute('href'),target+params);
}
console.log('Article reading position, mobile disclosure and language switches checked.');
