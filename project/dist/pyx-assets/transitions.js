(()=>{
 'use strict';
 const root=document.documentElement;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const curtain=document.querySelector('.page-transition');
 let finish,watchdog,onCovered;
 const stopListening=()=>{
   if(onCovered)curtain.removeEventListener('animationend',onCovered);
   onCovered=null;
 };
 const clear=()=>{
   stopListening();
   clearTimeout(finish);clearTimeout(watchdog);
   delete root.dataset.travel;
   try{sessionStorage.removeItem('pyx-arrival')}catch{}
 };
 const reveal=()=>{
   if(reduced.matches){clear();return}
   root.dataset.travel='in';
   watchdog=setTimeout(clear,900);
 };
 if(root.dataset.travel==='in')reveal();
 // Let native in-page jumps, form steps, downloads and new tabs pass through.
 document.addEventListener('click',event=>{
   if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||reduced.matches)return;
   const link=event.target.closest('a[href]');
   if(!link||link.hasAttribute('download')||(link.target&&link.target!=='_self'))return;
   const to=new URL(link.href,location.href);
   if(!['file:','http:','https:'].includes(to.protocol)||to.protocol!==location.protocol||to.origin!==location.origin)return;
   if(!/(?:\/|\.html)$/.test(to.pathname)||to.pathname===location.pathname)return;
   event.preventDefault();
   if(root.dataset.travel==='out')return;
   clear();
   root.dataset.travel='out';
   let committed=false;
   const leave=()=>{
     if(committed)return;
     committed=true;
     stopListening();
     clearTimeout(finish);
     try{if(to.protocol!=='file:')sessionStorage.setItem('pyx-arrival',JSON.stringify({url:to.pathname+to.search,time:Date.now()}))}catch{}
     // A failed navigation must never leave the previous page covered.
     watchdog=setTimeout(clear,2800);
     location.assign(to.href);
   };
   onCovered=e=>{
     if(e.target!==curtain.lastElementChild||e.animationName!=='cover-page')return;
     leave();
   };
   curtain.addEventListener('animationend',onCovered);
   finish=setTimeout(leave,595);
 });
 addEventListener('pageshow',e=>{
   if(e.persisted){clear();reveal()}
 });
 addEventListener('pagehide',()=>{
   clearTimeout(finish);clearTimeout(watchdog);
   stopListening();
   delete root.dataset.travel;
 });
})();
