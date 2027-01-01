import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import assert from 'node:assert/strict';

const script=readFileSync('dist/pyx-assets/privacy.js','utf8');
function browser(url='https://pyxstudio.ru/',blocked=false){
 const writes=[];
 let cookie='other=existing',tab=new Map();
 function visit(){
  let focused='',restore;
  const elements=Object.fromEntries(['cookie-notice','notice-skip','notice-save','notice-reset'].map(id=>[id,{
   hidden:true,focus(){focused=id},addEventListener(event,fn){this[event]=fn}
  }]));
  const document={
   getElementById:id=>elements[id],
   get cookie(){if(blocked)throw Error('Storage disabled');return cookie},
   set cookie(v){
    if(blocked)throw Error('Storage disabled');
    writes.push(v);
    cookie='other=existing'+(v.includes('Max-Age=0')?'':'; '+v.split(';')[0]);
   }
  };
  const ctx={document,location:new URL(url),
   window:{addEventListener(event,fn){if(event==='pageshow')restore=fn}},
   get sessionStorage(){
    if(blocked)throw Error('Storage disabled');
    return {getItem:k=>tab.get(k),setItem:(k,v)=>tab.set(k,v),removeItem:k=>tab.delete(k)}
   }};
  runInNewContext(script,ctx);
  return {
   get shown(){return !elements['cookie-notice'].hidden},
   get focus(){return focused},
   click:name=>elements['notice-'+name].click(),
   back:()=>restore({persisted:true})
  };
 }
 return {visit,writes,newTab(){tab=new Map()}};
}

for(const [url,root] of [['https://pyxstudio.ru/','/'],['https://pyxstudio.github.io/pyx-studio/en/privacy/','/pyx-studio/']]){
 const b=browser(url),first=b.visit(),page=b.visit();
 assert(first.shown&&page.shown);
 page.click('skip');
 assert(!page.shown&&!b.visit().shown);
 first.back();assert(!first.shown);
 assert.deepEqual(b.writes,[]);
 b.newTab();const next=b.visit();assert(next.shown);
 next.click('save');
 assert.deepEqual(b.writes,['pyx_notice=v1; Max-Age=15552000; Path='+root+'; SameSite=Lax; Secure']);
 b.newTab();const settings=b.visit();assert(!settings.shown);
 settings.click('reset');
 assert(settings.shown);assert.equal(settings.focus,'notice-skip');
 assert.equal(b.writes[1],'pyx_notice=; Max-Age=0; Path='+root+'; SameSite=Lax; Secure');
 settings.click('skip');assert.equal(settings.focus,'notice-reset');
 assert(!b.visit().shown);b.newTab();assert(b.visit().shown);
}
const local=browser('file:///preview/privacy/index.html');
local.visit().click('save');assert(!local.visit().shown);assert.deepEqual(local.writes,[]);
for(const action of ['skip','save']){
 const locked=browser('https://pyxstudio.ru/',true),page=locked.visit();
 assert(page.shown);page.click(action);assert(!page.shown);
 page.click('reset');assert(page.shown);
}
console.log('Cookie notice checked with simulated storage, new tabs, history, reset, offline and blocked storage.');
