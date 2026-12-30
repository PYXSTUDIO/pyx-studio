(()=>{
 'use strict';
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const mobile=matchMedia('(max-width:760px)');
 const stage=document.querySelector('.film-stage');
 if(!stage)return;
 const video=stage.querySelector('[data-film]');
 const toggle=stage.querySelector('.film-toggle');
 const brand=document.querySelector('.brand');
 const opening=document.querySelector('.opening');

 // The original vector stays in place. Assemble it once from its own pixel grid.
 function assemble(){
   if(reduced.matches||!Element.prototype.animate||!CSS.supports('selector(:has(*))'))return;
   try{
     if(sessionStorage.getItem('pyx-intro'))return;
     sessionStorage.setItem('pyx-intro','1');
   }catch{}
   const layer=document.createElement('span');
   layer.className='fragments';layer.setAttribute('aria-hidden','true');
   const cols=14,rows=4,all=[];
   for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){
     const piece=document.createElement('i');
     const step=(c*7+r*5)%11;
     Object.assign(piece.style,{
       width:100/cols+'%',height:100/rows+'%',left:c*100/cols+'%',top:r*100/rows+'%',
       backgroundSize:cols*100+'% '+rows*100+'%',
       backgroundPosition:c*100/(cols-1)+'% '+r*100/(rows-1)+'%'
     });
     layer.append(piece);
     all.push(piece.animate([
       {opacity:0,transform:'translate('+(step-5)*42+'%,'+(r%2?1:-1)*(110+step*17)+'%) scale(.2)'},
       {opacity:1,transform:'translate(0,0) scale(1)'}
     ],{delay:12*c+18*step,duration:450,easing:'cubic-bezier(.15,.83,.3,1)',fill:'both'}).finished);
   }
   brand.append(layer);
   const clear=()=>layer.remove();
   Promise.allSettled(all).then(clear);setTimeout(clear,1100);
 }
 if(opening){assemble();followScroll()}

 // Only the visible area grows. The poster, copy and following projects
 // keep their layout positions even when a scrollbar appears or disappears.
 function followScroll(){
   let tick=0,gutter=0,distance=1,previous=-1;
   function paint(){
     tick=0;
     const v=reduced.matches?0:Math.min(1,Math.max(0,scrollY/distance));
     const progress=v*v*(3-2*v);
     const edge=Math.floor(gutter*progress*10)/10;
     if(edge===previous)return;
     stage.style.setProperty('--bleed',edge+'px');
     stage.style.setProperty('--crop-radius',(1-progress)*8+'px');
     previous=edge;
   }
   function queue(){
     if(tick||previous>=0&&(reduced.matches||scrollY>=distance&&previous===Math.floor(gutter*10)/10))return;
     tick=requestAnimationFrame(paint);
   }
   function measure(){
     const bounds=stage.getBoundingClientRect();
     gutter=Math.max(0,Math.min(bounds.left,document.documentElement.clientWidth-bounds.right));
     distance=Math.max(80,bounds.top+scrollY-document.querySelector('.topbar').offsetHeight);
     previous=-1;queue();
   }
   measure();
   window.addEventListener('scroll',queue,{passive:true});
   let width=window.innerWidth;
   window.addEventListener('resize',()=>{
     // A mobile toolbar moving changes viewport height, not the reel margins.
     if(width===window.innerWidth&&mobile.matches)return;
     width=window.innerWidth;
     measure();
   },{passive:true});
   window.addEventListener('pageshow',measure);
   if('ResizeObserver'in window)new ResizeObserver(measure).observe(opening);
   reduced.addEventListener('change',measure);
 }

 // Keep the poster visible until the chosen rendition is actually playing.
 const en=document.documentElement.lang==='en';
 const pauseLabel=toggle.getAttribute('aria-label');
 const resumeLabel=en?'Play the PYX Studio project reel':'Воспроизвести видео о проектах PYX Studio';
 let visible=!("IntersectionObserver" in window),away=false;
 let paused=reduced.matches,blocked=false,failed=false,request=0;
 const inView=()=>visible&&!document.hidden&&!away;
 function label(playing){
   toggle.setAttribute('aria-label',playing?pauseLabel:resumeLabel);
 }
 function play(){
   if(!inView()||paused||blocked||failed){
     request++;
     video.autoplay=false;
     video.pause();
     label(false);
     return;
   }
   const src=mobile.matches?video.dataset.portrait:video.dataset.wide;
   video.muted=true;
   video.autoplay=true;
   if(video.getAttribute('src')!==src){
     video.classList.remove('ready');
     video.setAttribute('src',src);
   }
   const id=++request;
   const denied=error=>{
     if(id!==request||error?.name==='AbortError')return;
     blocked=true;
     toggle.classList.add('play-blocked');
     video.autoplay=false;
     label(false);
   };
   try{video.play()?.catch(denied)}catch(error){denied(error)}
 }
 video.addEventListener('playing',()=>{
   if(!inView()||paused){video.pause();return}
   blocked=false;
   toggle.classList.remove('play-blocked');
   video.classList.add('ready');
   label(true);
 });
 video.addEventListener('pause',()=>label(false));
 video.addEventListener('error',()=>{
   request++;
   failed=true;
   video.classList.remove('ready');
   toggle.hidden=true;
 });
 toggle.addEventListener('click',()=>{
   if(!inView())return;
   paused=!video.paused&&!blocked;
   blocked=false;
   play();
 });
 toggle.hidden=false;
 label(false);
 if('IntersectionObserver' in window){
   // Stop decoding the studio reel as it disappears behind the sticky header.
   // A small gap between stop and restart prevents rapid toggling near the edge.
   new IntersectionObserver(entries=>{
     const entry=entries[entries.length-1];
     const ratio=entry.intersectionRatio??(entry.isIntersecting?1:0);
     const next=entry.isIntersecting&&(!!opening||ratio>=(visible ? .12 : .2));
     if(visible===next)return;
     visible=next;
     play();
   },opening?{}:{threshold:[0,.12,.2]}).observe(stage);
   const ribbon=document.querySelector('.logo-ribbon');
   if(ribbon){
     new IntersectionObserver(entries=>{
       ribbon.style.animationPlayState=entries[entries.length-1].isIntersecting?'running':'paused';
     }).observe(ribbon.parentElement);
   }
 }
 document.addEventListener('visibilitychange',play);
 window.addEventListener('pagehide',()=>{away=true;play()});
 window.addEventListener('pageshow',()=>{away=false;play()});
 reduced.addEventListener('change',()=>{paused=reduced.matches;play()});
 mobile.addEventListener('change',()=>{
   failed=false;blocked=false;toggle.hidden=false;
   // A previous rendition must not stay frozen over the poster while paused.
   video.classList.remove('ready');
   play();
 });
 play();
})();
