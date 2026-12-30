// Progressive mobile layout. All text and enquiry fields remain available without this file.
(()=>{
 'use strict';
 const phone=matchMedia('(max-width: 760px)'), reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const en=document.documentElement.lang==='en', t=(ru,eng)=>en?eng:ru;
 const q=(sel,parent=document)=>parent.querySelector(sel);
 const all=(sel,parent=document)=>Array.from(parent.querySelectorAll(sel));
 const cleanup=[];
 // A rotation can briefly switch the layout to desktop. Preserve disclosure choices.
 const openState=new WeakMap();
 let nextId=0;
 const identify=el=>el.id||(el.id='mobile-region-'+(++nextId));
 function listen(node,event,fn,opts){
   node.addEventListener(event,fn,opts);
   cleanup.push(()=>node.removeEventListener(event,fn,opts));
 }
 function make(cls,label='',tag='button'){
   const el=document.createElement(tag);el.className=cls;
   if(tag==='button')el.type='button';
   el.textContent=label;cleanup.push(()=>el.remove());return el;
 }
 function reveal(button,nodes,initial,update=()=>{}){
   button.setAttribute('aria-controls',nodes.map(identify).join(' '));
   const key=nodes[0];
   const show=value=>{
     openState.set(key,value);
     button.setAttribute('aria-expanded',String(value));
     for(const el of nodes)el.hidden=!value;
     update(value);
   };
   show(initial||openState.get(key)===true);listen(button,'click',()=>show(button.getAttribute('aria-expanded')!=='true'));
   cleanup.push(()=>{for(const el of nodes)el.hidden=false});
   return show;
 }
 function foldHeading(section){
   const heading=q('h2,h3',section),body=heading.nextElementSibling;
   const control=make('fold-title');
   control.append(...heading.childNodes);heading.append(control);
   section.classList.add('fold-section');
   const linked=()=>section.id&&location.hash==='#'+section.id;
   const show=reveal(control,[body],!!linked());
   if(section.id){
     listen(window,'hashchange',()=>{if(linked())show(true)});
     for(const link of all('a[href="#'+section.id+'"]'))listen(link,'click',()=>show(true));
   }
   cleanup.push(()=>{heading.replaceChildren(...control.childNodes);section.classList.remove('fold-section')});
 }
 // Native scrolling remains available independently of the position controls.
 function rail(track){
   const cards=Array.from(track.children);
   if(cards.length<2||track.dataset.rail==='links')return;
   const controls=make('rail-nav','','div');
   controls.setAttribute('role','group');
   controls.setAttribute('aria-label',q('h2',track.closest('section'))?.textContent||t('Листать','Browse'));
   const switches=cards.map((card,index)=>{
     const btn=make('rail-position');
     btn.setAttribute('aria-label',q('h3,h2',card)?.textContent||String(index+1));
     btn.setAttribute('aria-controls',identify(card));
     listen(btn,'click',()=>{
       const pos=card.getBoundingClientRect().left-cards[0].getBoundingClientRect().left;
       track.scrollTo({left:pos,behavior:reduced.matches?'auto':'smooth'});
     });
     listen(btn,'keydown',e=>{
       if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
       const next=({ArrowLeft:index-1,ArrowRight:index+1,Home:0,End:cards.length-1})[e.key];
       if(!Number.isInteger(next))return;
       e.preventDefault();
       const target=switches[Math.max(0,Math.min(cards.length-1,next))];
       target.focus({preventScroll:true});target.click();
     });
     controls.append(btn);return btn;
   });
   track.after(controls);
   let current=-1;
   const update=()=>{
     const rect=track.getBoundingClientRect(),center=rect.left+rect.width/2;
     let active=0,dist=Infinity;
     cards.forEach((card,i)=>{
       const bounds=card.getBoundingClientRect();
       const d=Math.abs(bounds.left+bounds.width/2-center);
       if(d<dist){active=i;dist=d}
     });
     if(active===current)return;
     if(current<0)switches.forEach(button=>button.setAttribute('aria-current','false'));
     else switches[current].setAttribute('aria-current','false');
     switches[active].setAttribute('aria-current','true');
     current=active;
   };
   let frame;
   const queue=()=>{if(!frame)frame=requestAnimationFrame(()=>{frame=0;update()})};
   update();listen(track,'scroll',queue,{passive:true});
   // The address bar changes the viewport height as the page scrolls.
   // Only a width change can move these cards horizontally.
   let width=window.innerWidth;
   listen(window,'resize',()=>{
     if(width===window.innerWidth)return;
     width=window.innerWidth;
     queue();
   },{passive:true});
   cleanup.push(()=>{if(frame)cancelAnimationFrame(frame)});
 }
 function brief(){
   const form=q('#brief');if(!form)return;
   const opener=q('.brief-toggle');
   if(opener){
     const label=opener.textContent;
     const used=Array.from(form.elements).some(field=>field.checked||(['text','textarea','email'].includes(field.type)&&field.value));
     opener.hidden=false;
     const show=reveal(opener,[form],used||location.hash==='#brief',open=>{
       opener.textContent=open?t('Свернуть бриф','Close brief'):label;
     });
     const followHash=()=>{if(location.hash==='#brief')show(true)};
     listen(window,'hashchange',followHash);
     listen(window,'pageshow',followHash);
     listen(opener,'click',()=>{
       if(!form.hidden||location.hash!=='#brief')return;
       const u=new URL(location.href);u.hash='';
       try{history.replaceState(history.state,'',u.href);q('a.language').hash=''}catch{}
     });
     for(const link of all('a[href="#brief"]'))listen(link,'click',()=>show(true));
     cleanup.push(()=>{opener.hidden=true;opener.textContent=label});
   }
   const extra=q('.optional-fields',form);
   const control=make('fold-title budget-toggle',t('Бюджет и срок запуска','Budget and deadline'));
   extra.before(control);
   reveal(control,[extra],!!(form.elements.budget.value||form.elements.deadline.value));
 }
 function about(){
   const rest=q('.studio-intro span'),remote=q('.studio-remote');
   if(!rest||!remote)return;
   const toggle=make('read-studio');remote.after(toggle);
   reveal(toggle,[rest,remote],false,open=>{
     toggle.textContent=open?t('Свернуть','Show less'):t('Подробнее о студии','More about the studio');
   });
 }
 function questions(){
   const groups=all('.faq-group');
   if(groups.length){
     const tabs=all('.jump a'),language=q('.language');
     const current=()=>{
       const index=Math.max(0,groups.findIndex(group=>'#'+group.id===location.hash));
       groups.forEach((group,i)=>group.hidden=i!==index);
       tabs.forEach((link,i)=>i===index?link.setAttribute('aria-current','location'):link.removeAttribute('aria-current'));
       if(language)language.hash=location.hash;
     };
     tabs.forEach((link,i)=>{
       link.setAttribute('aria-controls',groups[i].id);
       listen(link,'click',event=>{
         if(event.button||event.ctrlKey||event.metaKey||event.altKey||event.shiftKey)return;
         event.preventDefault();
         if(location.hash!==link.hash){
           try{history.pushState(null,'',link.hash)}catch{location.hash=link.hash}
         }
         current();
       });
     });
     listen(window,'hashchange',current);listen(window,'popstate',current);listen(window,'pageshow',current);current();
     cleanup.push(()=>{
       groups.forEach(group=>group.hidden=false);
       tabs.forEach(link=>{link.removeAttribute('aria-current');link.removeAttribute('aria-controls')});
     });
   }
 }
 function setMode(){
   while(cleanup.length)cleanup.pop()();
   if(!phone.matches)return;
   all('[data-rail]').forEach(rail);
   all('[data-fold],.web-extras .step-list>div').forEach(foldHeading);
   brief();about();questions();
 }
 phone.addEventListener('change',setMode);setMode();
})();
