(()=>{
 'use strict';
 const nav=document.querySelector('.story-index');
 if(!nav)return;
 const disclosure=nav.querySelector('details');
 const language=document.querySelector('.language');
 const original=language.getAttribute('href');
 const sections=Array.from(document.querySelectorAll('.story-copy section[id]'));
 const links=Array.from(nav.querySelectorAll('a[href]'));
 const sectionByHash=new Map(sections.map(el=>['#'+el.id,el]));
 let current=null;
 function mark(section){
  if(current===section)return;
  current=section;
  const anchor=section?'#'+section.id:'';
  for(const a of links){
   if(a.getAttribute('href')===anchor)a.setAttribute('aria-current','location');
   else a.removeAttribute('aria-current');
  }
  language.setAttribute('href',original+anchor);
 }
 function fromURL(){mark(sectionByHash.get(location.hash)||null)}
 fromURL();
 window.addEventListener('hashchange',fromURL);
 disclosure.addEventListener('click',event=>{
  if(event.defaultPrevented||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||event.button)return;
  const link=event.target.closest('a[href]');
  if(link&&sectionByHash.has(link.getAttribute('href')))disclosure.open=false;
 });

 // Keep native anchors and history. Observe one reading line instead of measuring every scroll.
 if(!('IntersectionObserver' in window))return;
 let observer;
 function watch(){
  observer?.disconnect();
  const height=window.innerHeight;
  const bar=document.querySelector('.topbar').offsetHeight;
  const line=Math.min(height-1,Math.max(bar+52,Math.round(height*.26)));
  const visible=new Set();
  observer=new IntersectionObserver(entries=>{
   for(const e of entries){
    if(e.isIntersecting)visible.add(e.target);
    else visible.delete(e.target);
   }
   mark(sections.find(s=>visible.has(s))||null);
  },{rootMargin:'-'+line+'px 0px -'+(height-line-1)+'px 0px'});
  for(const section of sections)observer.observe(section);
 }
 watch();
 if('ResizeObserver' in window){
  const resize=new ResizeObserver(watch);
  resize.observe(document.querySelector('.topbar'));
 }
 let lastHeight=window.innerHeight;
 window.addEventListener('resize',()=>{
  if(Math.abs(window.innerHeight-lastHeight)<100)return;
  lastHeight=window.innerHeight;
  watch();
 });
})();
