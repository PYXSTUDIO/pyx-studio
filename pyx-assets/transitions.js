(()=>{
 'use strict';
 // The browser handles navigation, including history, anchors and opening new tabs.
 if(location.protocol!=='file:'&&'CSSViewTransitionRule' in window)return;
 const root=document.documentElement;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const reset=()=>{delete root.dataset.travel};
 addEventListener('pagehide',reset);
 reduced.addEventListener('change',reset);
 document.addEventListener('animationend',event=>{
   if(event.animationName==='content-up')reset();
 });
 // Only mark a normal same-site page link. Never cancel it or delay loading.
 document.addEventListener('click',event=>{
   if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||reduced.matches)return;
   const link=event.target.closest('a[href]');
   if(!link||link.hasAttribute('download')||(link.target&&link.target!=='_self'))return;
   const to=new URL(link.href,location.href);
   if(to.protocol!==location.protocol||to.origin!==location.origin||to.pathname===location.pathname)return;
   if(!/(?:\/|\.html)$/.test(to.pathname))return;
   try{sessionStorage.setItem('pyx-arrival',JSON.stringify({path:to.pathname,time:Date.now()}))}catch{}
 });
})();
