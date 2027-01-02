(()=>{
'use strict';
const q=(s,r=document)=>r.querySelector(s), en=document.documentElement.lang==='en';
const t=(ru,eng)=>en?eng:ru;
function goal(event){
 const detail={event:'pyx_'+event,page:document.body.dataset.page,language:document.documentElement.lang};
 document.dispatchEvent(new CustomEvent('pyx:goal',{detail}));
 if(Array.isArray(window.dataLayer))window.dataLayer.push(detail);
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a');if(!a)return;
 if(a.href.includes('scope=')&&a.href.includes('service='))goal('select_package');
 else if(a.matches('.work-tile,.web-mockup,.lead-work'))goal('case_open');
 else if(a.closest('[data-proof]')&&a.href.includes('case='))goal('case_enquiry');
 else if(a.matches('.topbar .connect'))goal('start_brief');
 else if(a.protocol==='mailto:')goal('email_open');
 else if(a.hostname==='t.me')goal('telegram_open');
},true);
const studio=window.PYX_STUDIO||{};
const get=(key)=>String(studio[(en?'en_':'')+key]||'').trim();
function insert(parent,tag,txt){let e=document.createElement(tag);e.textContent=txt;parent.append(e);return e}
const team=q('[data-person]');
if(team&&get('member')){
 const info=q('[data-person-text]');
 insert(info,'h3',get('member'));if(get('bio'))insert(info,'p',get('bio'));
 if(get('team'))insert(info,'p',get('team'));
 if(studio.photo&&(/^\/pyx-assets\/uploads\/[a-f0-9]{64}\.webp$/.test(studio.photo)||/^data:image\/(jpeg|png|webp);base64,/.test(studio.photo))){
  let pic=q('img',team);pic.src=studio.photo;pic.alt=get('member');pic.hidden=false;
 }
 team.hidden=false;
}
const part=q('.partner-facts');
if(part&&get('partners')){part.hidden=false;part.textContent=get('partners')}
const reviews=q('[data-reviews]');
if(reviews)for(let i=1;i<=3;i++){
 const quote=get('quote'+i),person=get('by'+i);
 if(!quote||!person)continue;
 const fig=insert(reviews,'figure','');
 insert(fig,'blockquote',en?'“'+quote+'”':'«'+quote+'»');insert(fig,'figcaption',person);
 reviews.closest('section').hidden=false;
}
for(const block of document.querySelectorAll('[data-package]')){
 const quote=q('.quote-data',block);let v=get('price_'+block.dataset.package);
 if(v){quote.hidden=false;quote.textContent=v}
}
const project=q('[data-proof]');
if(project){
 for(const [key,label] of [['team',t('Команда','Team')],['time',t('Срок работы','Timeline')],['result',t('После запуска','After launch')]]){
  const value=get(key+'_'+project.dataset.proof);if(!value)continue;
  const p=insert(q('[data-case-facts]',project),'p','');
  insert(p,'b',label);p.append(document.createTextNode(value));
 }
}
const brief=q('#brief');
if(brief){
 const u=new URLSearchParams(location.search),ref=u.get('case'),service=u.get('service'),scope=u.get('scope');
 const choice=Array.from(brief.querySelectorAll('[data-option]')).find(el=>el.dataset.option===service+'-'+scope);
 const project=Array.from(brief.querySelectorAll('[data-reference]')).find(el=>el.dataset.reference===ref);
 const subject=q('#brief-subject');
 if(project||choice){
  subject.hidden=false; subject.textContent=choice?choice.textContent:t('Ориентир — ','Reference — ')+project.textContent;
  const change=document.createElement('button');change.type='button';change.className='clear-ref';change.setAttribute('aria-label',t('Убрать выбранный пример','Remove reference'));change.textContent='×';
  change.onclick=()=>{
   subject.hidden=true;subject.dataset.value='';subject.replaceChildren();
   const updated=new URL(location.href);
   updated.searchParams.delete('case');updated.searchParams.delete('scope');
   updated.searchParams.delete('service');
   for(const field of brief.querySelectorAll('input[name=service]:checked'))updated.searchParams.append('service',field.value);
   try{history.replaceState(null,'',updated.href)}catch{}
   const a=q('a.language');if(a){const other=new URL(a.href);other.search=updated.search;a.href=other.href}
  };
  subject.dataset.value=subject.textContent;subject.append(change);
  for(const item of brief.querySelectorAll('input[name=service]'))item.addEventListener('change',()=>{if(!subject.hidden&&item.value===service&&!item.checked)change.click()});
 }
 const live=(location.hostname==='pyxstudio.ru'||location.hostname==='www.pyxstudio.ru')&&location.protocol==='https:';
 if(live&&brief.dataset.delivery!=='manual'){
  const send=q('#deliver'),consent=brief.elements.consent,report=q('#server-status');
  q('#direct-email').hidden=false;send.type='submit';send.hidden=false;send.disabled=false;
  q('#prepare').classList.remove('accent');
  brief.elements.contact.placeholder=t('Телефон или @telegram','Phone or @telegram');
  brief.elements.contact.addEventListener('input',()=>brief.elements.contact.setCustomValidity(''));
  consent.addEventListener('change',()=>consent.setCustomValidity(''));
  brief.addEventListener('submit',async e=>{
   if(e.submitter!==send)return;
   e.preventDefault();e.stopImmediatePropagation();
   if(send.disabled)return;
   const val=k=>brief.elements.namedItem(k).value.trim();
   const phone=val('contact'),task=val('task');
   if(val('name').length<2){
    report.textContent=t('Введите имя из двух или более символов.','Please enter at least two characters for your name.');brief.elements.namedItem('name').focus();return
   }
   if(val('email')&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val('email'))){
    report.textContent=t('Проверьте адрес электронной почты.','Check your email address.');brief.elements.email.focus();return
   }
   if(!task){report.textContent=t('Опишите задачу.','Please describe your project.');brief.elements.task.focus();return}
   if(!(phone.startsWith('@')?phone.length>=3:phone.replace(/\D/g,'').length>=7)){
    report.textContent=t('Проверьте телефон или укажите @telegram.','Please enter your phone number or Telegram handle.');brief.elements.contact.focus();return
   }
   if(!consent.checked){report.textContent=t('Нужно согласие на обработку данных.','Please confirm your consent.');consent.focus();return}
   const names=Array.from(brief.querySelectorAll('[name=service]:checked'),i=>i.dataset.name);
   const payload={consent:true,consentVersion:consent.value+'-'+(en?'en':'ru'),
    name:val('name'),phone,email:val('email'),budget:val('budget')||'Не указан',website:val('website'),
    about:[names.join(', '),subject.dataset.value||'',task,val('deadline')?t('Срок — ','Deadline — ')+val('deadline'):''].filter(Boolean).join('\n')};
   // Do not discard edits made while an earlier version of the brief was in flight.
   let edited=false;
   const markEdited=()=>{edited=true};
   brief.addEventListener('input',markEdited);
   brief.addEventListener('change',markEdited);
   const clear=q('.clear-ref',subject);
   clear?.addEventListener('click',markEdited);
   send.disabled=true;report.textContent=t('Отправляем…','Sending…');
   let cancel=new AbortController(),timer=setTimeout(()=>cancel.abort(),20000);
   try{
    const res=await fetch('/api/contact.php',{
      method:'POST',mode:'same-origin',credentials:'same-origin',redirect:'error',
      cache:'no-store',referrerPolicy:'no-referrer',
      headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),signal:cancel.signal
    });
    if(!res.ok||(await res.json()).success!==true)throw Error('delivery');
    goal('request_sent');report.textContent=t('Заявка отправлена. Спасибо!','Thank you. Your request was sent.');
    if(edited){
     report.textContent=t('Заявка отправлена. Последние правки остались в форме и не вошли в заявку.','Request sent. Your latest changes are still in the form and were not submitted.');
    }else{
     brief.reset();clear?.click();
     brief.dispatchEvent(new CustomEvent('pyx:brief-sent'));
    }
   }catch{report.textContent=t('Отправку не удалось подтвердить. Сохраните бриф и свяжитесь с нами по почте или в Telegram.','We could not confirm delivery. Please use the message option below to reach us by email or Telegram.')}
   finally{
    clearTimeout(timer);
    brief.removeEventListener('input',markEdited);
    brief.removeEventListener('change',markEdited);
    clear?.removeEventListener('click',markEdited);
    send.disabled=false;
   }
  });
 }
}
const language=q('a.language');
if(language){
 const equivalent=()=>{
  const url=new URL(language.href);
  url.search=location.search;
  url.hash=['#studio','#edit'].includes(location.hash)?'':location.hash;
  language.href=url.href;
 };
 equivalent();addEventListener('hashchange',equivalent);addEventListener('popstate',equivalent);
}
})();


// Let tall side columns scroll normally when they cannot fit below the header.
(()=>{
 const sides=[...document.querySelectorAll('.section-aside,.split>h2,.study-case>.example-copy,.lab-scene>.example-copy')];
 if(!sides.length)return;
 const header=document.querySelector('.topbar');
 const singleColumn=matchMedia('(max-width:760px)');
 const fit=()=>{
   // The mobile layout has no sticky columns. Ignore browser toolbar resizes.
   if(singleColumn.matches)return;
   const height=window.innerHeight-header.getBoundingClientRect().height-55;
   const tall=sides.map(el=>el.getBoundingClientRect().height>height);
   sides.forEach((el,i)=>el.classList.toggle('oversized',tall[i]));
 };
 if('ResizeObserver' in window){
   const observer=new ResizeObserver(fit);
   [header,...sides].forEach(el=>observer.observe(el));
 }
 let frame=0;
 addEventListener('resize',()=>{
   if(!singleColumn.matches&&!frame)frame=requestAnimationFrame(()=>{frame=0;fit()});
 },{passive:true});
 fit();
})();
