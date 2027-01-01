(()=>{
 'use strict';
 const notice=document.getElementById('cookie-notice');
 if(!notice)return;
 const skip=document.getElementById('notice-skip');
 const save=document.getElementById('notice-save');
 const reset=document.getElementById('notice-reset');
 const toggle=document.getElementById('policy-toggle');
 if(toggle){
  toggle.hidden=false;
  toggle.addEventListener('click',()=>toggle.setAttribute('aria-expanded',String(toggle.getAttribute('aria-expanded')!=='true')));
  document.getElementById('policy-index').addEventListener('click',event=>{
   if(event.target.closest('a[href]')&&!event.ctrlKey&&!event.metaKey&&!event.shiftKey)toggle.setAttribute('aria-expanded','false');
  });
 }
 const key='pyx_notice',version='v1',age=180*24*60*60;
 const file=location.protocol==='file:';
 const path=location.hostname==='pyxstudio.github.io'?'/pyx-studio/':'/';
 const suffix='; Path='+path+'; SameSite=Lax'+(location.protocol==='https:'?'; Secure':'');
 let closed=false,returnTo=null;
 function remembered(){
  if(file)return false;
  try{return (document.cookie||'').split(';').some(c=>c.trim()===key+'='+version)}
  catch{return false}
 }
 function session(){
  try{return sessionStorage.getItem(key)===version}catch{return false}
 }
 function refresh(){
  notice.hidden=closed||remembered()||session();
 }
 function dismiss(persist){
  if(persist&&!file){
   try{document.cookie=key+'='+version+'; Max-Age='+age+suffix}catch{}
  }
  // With cookies disabled or in the local preview, only remember this tab.
  if(!remembered()){
   try{sessionStorage.setItem(key,version)}catch{}
  }
  closed=true;
  notice.hidden=true;
  if(returnTo){returnTo.focus({preventScroll:true});returnTo=null}
 }
 save.addEventListener('click',()=>dismiss(true));
 skip.addEventListener('click',()=>dismiss(false));
 if(reset){
  reset.hidden=false;
  reset.addEventListener('click',()=>{
   if(remembered()){
    try{document.cookie=key+'=; Max-Age=0'+suffix}catch{}
   }
   try{sessionStorage.removeItem(key)}catch{}
   closed=false;
   returnTo=reset;
   notice.hidden=false;
   skip.focus({preventScroll:true});
  });
 }
 // Restoring a page from history must respect the choice on the next page.
 window.addEventListener('pageshow',e=>{
  if(e.persisted){closed=false;refresh()}
 });
 refresh();
})();
