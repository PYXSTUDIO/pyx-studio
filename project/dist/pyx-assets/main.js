'use strict';
const isEn=document.documentElement.lang==='en';
const one=(selector,root=document)=>root.querySelector(selector);
const all=(selector,root=document)=>Array.from(root.querySelectorAll(selector));
const press=(nodes,current)=>nodes.forEach(n=>{
 const state=String(n===current);
 if(n.getAttribute('aria-pressed')!==state)n.setAttribute('aria-pressed',state);
});

const nav=one('#nav');
const burger=one('#hamburger');
const drop=one('.drop');
const trigger=one('.chevron');
const compact=window.matchMedia('(max-width:975px)');
const canHover=window.matchMedia('(hover:hover)');
let hoverOnly=false;
function isOpen(b){return b.getAttribute('aria-expanded')==='true'}
function servicesOpen(open,byHover=false){
  hoverOnly=open&&byHover;
  drop.classList.toggle('open',open);
  trigger.setAttribute('aria-expanded',String(open));
}
function menuOpen(open){
  nav.classList.toggle('active',open);
  burger.setAttribute('aria-expanded',String(open));
  if(!open)servicesOpen(false);
}
burger.addEventListener('click',event=>{
  const open=!isOpen(burger);
  menuOpen(open);
  // The navigation precedes its toggle in the tab order.
  if(open&&event.detail===0)one('a',nav).focus();
});
trigger.addEventListener('click',()=>servicesOpen(hoverOnly||!isOpen(trigger)));
trigger.addEventListener('keydown',e=>{
  if(e.key!=='ArrowDown')return;
  e.preventDefault();
  servicesOpen(true);
  one('.dropbox a',drop).focus();
});
drop.addEventListener('pointerenter',e=>{
  if(!compact.matches&&canHover.matches&&e.pointerType==='mouse'&&!isOpen(trigger))servicesOpen(true,true);
});
drop.addEventListener('pointerleave',e=>{
  if(!compact.matches&&e.pointerType==='mouse'&&!drop.contains(document.activeElement))servicesOpen(false);
});
drop.addEventListener('focusout',e=>{if(e.relatedTarget&&!drop.contains(e.relatedTarget))servicesOpen(false)});
compact.addEventListener('change',()=>menuOpen(false));
window.addEventListener('pageshow',()=>menuOpen(false));
document.addEventListener('focusin',e=>{
  if(isOpen(burger)&&e.target!==burger&&!nav.contains(e.target))menuOpen(false);
  else if(isOpen(trigger)&&!drop.contains(e.target))servicesOpen(false);
});
document.addEventListener('click',e=>{
  if(!drop.contains(e.target))servicesOpen(false);
  if(!e.target.closest('.head')||e.target.closest('a'))menuOpen(false);
});
document.addEventListener('keydown',e=>{
  if(e.key!=='Escape'||e.defaultPrevented||one('dialog[open]'))return;
  if(isOpen(trigger)){servicesOpen(false);trigger.focus()}
  else if(isOpen(burger)){menuOpen(false);burger.focus()}
});

const gallery=one('#works');
if(gallery){
  const filters=all('[data-filter]'),views=all('[data-layout]'),tiles=all('.work-tile',gallery);
  let selectedFilter,selectedView;
  const apply=(save=false,filter,view)=>{
    const u=new URL(location.href);
    const selected=filters.find(b=>b.dataset.filter===(filter||(save&&selectedFilter)||u.searchParams.get('type')))||filters[0];
    const layout=views.find(b=>b.dataset.layout===(view||(save&&selectedView)||u.searchParams.get('view')))||views[0];
    const key=selected.dataset.filter;
    selectedFilter=key;selectedView=layout.dataset.layout;
    press(filters,selected);
    press(views,layout);
    gallery.dataset.view=layout.dataset.layout;
    let count=0;
    for(const tile of tiles){
      tile.hidden=key!=='all'&&!tile.dataset.tags.split(' ').includes(key);
      if(!tile.hidden)count++;
    }
    one('#results').textContent=(isEn?'Projects shown — ':'Показано проектов — ')+count;
    if(save){
      if(key==='all')u.searchParams.delete('type');else u.searchParams.set('type',key);
      if(layout===views[0])u.searchParams.delete('view');else u.searchParams.set('view',layout.dataset.layout);
      if(u.href!==location.href){try{history.replaceState(null,'',u.href)}catch{ /* Local copies may restrict history. */ }}
      if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&gallery.animate)gallery.animate([{opacity:.55,transform:'translateY(5px)'},{opacity:1,transform:'translateY(0px)'}],{duration:270,easing:'ease-out'});
    }
    const langLink=one('a.language');
    if(langLink){const target=new URL(langLink.href);target.search=u.search;langLink.href=target.href}
  };
  filters.forEach(button=>button.addEventListener('click',()=>apply(true,button.dataset.filter)));
  views.forEach(button=>button.addEventListener('click',()=>apply(true,null,button.dataset.layout)));
  window.addEventListener('popstate',()=>apply());
  window.addEventListener('pageshow',event=>{if(event.persisted&&location.protocol!=='file:')apply()});
  apply();
}

const directory=all('[data-shot-key]'),shots=all('[data-shot]');
for(const link of directory){
  const select=()=>{
    directory.forEach(n=>n.toggleAttribute('data-visible',n===link));
    shots.forEach(s=>s.toggleAttribute('data-visible',s.dataset.shot===link.dataset.shotKey));
  };
  link.addEventListener('pointerenter',select);
  link.addEventListener('focus',select);
}

for(const demo of all('[data-demo]')){
  const buttons=all('[data-screen]',demo),panels=all('[data-panel]',demo);
  const selectScreen=button=>{
    press(buttons,button);
    for(const panel of panels)panel.hidden=panel.dataset.panel!==button.dataset.screen;
  };
  buttons.forEach(button=>button.addEventListener('click',()=>{
    selectScreen(button);
    const url=new URL(location.href);
    url.searchParams.set('screen',button.dataset.screen);
    try{history.replaceState(history.state,'',url)}catch{}
    const language=one('a.language'),target=new URL(language.href);
    target.search=url.search;
    language.href=target.href;
  }));
  const screen=new URLSearchParams(location.search).get('screen');
  const initial=buttons.find(b=>b.dataset.screen===screen);
  if(initial)selectScreen(initial);
}
const viewer=one('#lightbox');
const bigImage=one('img',viewer);
for(const button of all('[data-zoom]'))button.addEventListener('click',()=>{
  if(typeof viewer.showModal!=='function'){location.assign(button.dataset.zoom);return}
  bigImage.src=button.dataset.zoom;
  bigImage.alt=one('img',button).alt;
  if(!viewer.open)viewer.showModal();
});
viewer.addEventListener('close',()=>bigImage.removeAttribute('src'));
bigImage.onclick=()=>viewer.close();
all('dialog').forEach(dialog=>dialog.addEventListener('click',e=>{
  if(e.target!==dialog)return;
  const r=dialog.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
}));

const form=one('#brief');
if(form){
  const list=all('input[name=service]',form),task=form.elements.task;
  const fallback=task.placeholder;
  const picked=()=>list.filter(i=>i.checked);
  const updatePrompt=()=>{task.placeholder=picked().length===1?picked()[0].dataset.prompt:fallback};
  const query=new URLSearchParams(location.search).getAll('service');
  list.forEach(item=>{if(query.includes(item.value))item.checked=true});
  const syncService=()=>{
    updatePrompt();
    const language=one('a.language'),target=new URL(language.href);
    const selected=picked().map(item=>item.value);
    const primary=query[0];
    target.searchParams.delete('service');
    if(one('#brief-subject').hidden){
      target.searchParams.delete('scope');target.searchParams.delete('case');
    }else if(selected.includes(primary)){
      selected.splice(selected.indexOf(primary),1);
      selected.unshift(primary);
    }
    for(const key of selected)target.searchParams.append('service',key);
    language.href=target.href;
  };
  syncService();
  list.forEach(input=>input.addEventListener('change',syncService));
  window.addEventListener('hashchange',syncService);
  window.addEventListener('popstate',syncService);
  window.addEventListener('pageshow',syncService);
  form.addEventListener('pyx:brief-sent',()=>{
    const url=new URL(location.href);
    for(const key of ['case','scope','service'])url.searchParams.delete(key);
    try{history.replaceState(history.state,'',url)}catch{}
    syncService();
  });
  task.addEventListener('input',()=>task.setCustomValidity(''));
  const dialog=one('#draft'),message=one('#message'),status=one('#copy-status');
  const toEmail=one('#mail-draft'),toTelegram=one('#tg-draft');
  const updateLinks=()=>{
    const draft=encodeURIComponent(message.value);
    toEmail.href='mailto:'+toEmail.dataset.email+'?subject='+encodeURIComponent(isEn?'Project enquiry for PYX Studio':'Обсудить проект с PYX Studio')+'&body='+draft;
    toTelegram.href='https://t.me/'+toTelegram.dataset.telegram+'?text='+draft;
    status.textContent='';
  };
  message.addEventListener('input',updateLinks);
  one('[data-close]',dialog).addEventListener('click',()=>{
    if(typeof dialog.close==='function')dialog.close();
    else dialog.removeAttribute('open');
  });
  form.addEventListener('submit',e=>{
    e.preventDefault();
    if(!form.elements.consent.checked){form.elements.consent.reportValidity();return}
    const value=field=>form.elements.namedItem(field).value.trim();
    if(!value('task')){
      task.setCustomValidity(isEn?'Please describe your project':'Опишите задачу в нескольких словах');
      task.reportValidity();return;
    }
    const items=picked().map(item=>item.dataset.name);
    const reference=one('#brief-subject').dataset.value||'';
    const email=value('email');
    message.value=(isEn?[
      'Hello, my name is '+value('name')+'. I would like to discuss a project.',
      items.length?'Services — '+items.join(', '):'',reference,
      '\n'+value('task')+'\n',value('budget')?'Budget — '+value('budget'):'',
      value('deadline')?'Deadline — '+value('deadline'):'','Contact — '+value('contact'),email?'Email — '+email:''
    ]:[
      'Здравствуйте! Меня зовут '+value('name')+'. Хочу обсудить проект.',
      items.length?'Направления — '+items.join(', '):'',reference,
      '\n'+value('task')+'\n',
      value('budget')?'Бюджет: '+value('budget'):'',
      value('deadline')?'Срок: '+value('deadline'):'',
      'Для связи — '+value('contact'),email?'Почта — '+email:''
    ]).filter(Boolean).join('\n');
    updateLinks();
    if(typeof dialog.showModal==='function'){
      if(!dialog.open)dialog.showModal();
    }else{
      dialog.setAttribute('open','');
      dialog.scrollIntoView({block:'center'});
    }
    dialog.scrollTop=0;
  });
  one('#copy').addEventListener('click',async()=>{
    try{
      await navigator.clipboard.writeText(message.value);
      status.textContent=isEn?'Copied':'Бриф скопирован';
    }catch{
      message.focus();
      message.select();
      let copied=false;
      try{copied=document.execCommand('copy')}catch{}
      status.textContent=isEn?(copied?'Copied':'Select Copy to save the message.'):(copied?'Бриф скопирован':'Текст выделен. Выберите «Копировать» в меню устройства.');
    }
  });
}

// Переключатели примеров. Каждый блок независим от остальных.
for(const section of all('[data-example]')){
 const buttons=all('[data-pick]',section);
 for(const button of buttons)button.addEventListener('click',()=>{
   press(buttons,button);
   for(const panel of all('[data-variant]',section))panel.hidden=panel.dataset.variant!==button.dataset.pick;
 });
}
for(const section of all('[data-doc]')){
 const paper=one('.media-arh-page',section),buttons=all('[data-top]',section);
 const pos=(b,width)=>Number(b.dataset.top)*width;
 const refresh=()=>{
   const limit=paper.scrollHeight-paper.clientHeight;
   const top=paper.scrollTop,width=paper.clientWidth;
   const hit=limit>0&&top>=limit-2?buttons[buttons.length-1]:buttons.reduce((last,b)=>pos(b,width)<=top+12?b:last,buttons[0]);
   press(buttons,hit||buttons[0]);
 };
 for(const button of buttons)button.addEventListener('click',()=>{
    const dest=pos(button,paper.clientWidth);
    paper.scrollTo({top:dest,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
    press(buttons,button);
 });
 let frame=0;
 const schedule=()=>{if(!frame)frame=requestAnimationFrame(()=>{frame=0;refresh()})};
 paper.addEventListener('scroll',schedule,{passive:true});
 window.addEventListener('resize',schedule);
}

// Choose a case without leaving the service page.
for(const stage of all('[data-showcase]')){
 const options=all('[data-choose]',stage);
 const activate=(button,focus=false)=>{
   const id=button.dataset.choose;
   press(options,button);
   for(const scene of all('[data-scene]',stage))scene.hidden=scene.dataset.scene!==id;
   for(const cover of all('[data-ambient]',stage))cover.hidden=cover.dataset.ambient!==id;
   if(focus)button.focus({preventScroll:true});
 };
 options.forEach((button,i)=>{
   button.addEventListener('click',()=>activate(button));
   button.addEventListener('keydown',e=>{
    if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
    e.preventDefault();
    let next=e.key==='Home'?0:e.key==='End'?options.length-1:(i+options.length+(e.key==='ArrowRight'?1:-1))%options.length;
    activate(options[next],true);
   });
 });
}
// On a touchscreen, show one pass while the cover is in view. Taps still open the case.
if('IntersectionObserver' in window&&matchMedia('(hover:none) and (prefers-reduced-motion:no-preference)').matches){
 const visible=new IntersectionObserver(entries=>{
   for(const e of entries)e.target.classList.toggle('touch-play',e.intersectionRatio>=.67);
 },{threshold:[.3,.67]});
 for(const preview of all('.page-scroll'))visible.observe(preview);
}
