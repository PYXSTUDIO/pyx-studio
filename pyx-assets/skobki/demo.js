// Interactive portfolio piece. This page does not collect contact or patient data.
(() => {
 'use strict';
 const one=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s));
 const burger=one('#burger'),menu=one('#menu'),dialog=one('#booking');
 function toggleMenu(open){
  menu.classList.toggle('open',open);
  burger.setAttribute('aria-expanded',String(open));
 }
 burger.onclick=()=>toggleMenu(!menu.classList.contains('open'));
 document.addEventListener('click',e=>{if(!burger.contains(e.target))toggleMenu(false)});
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&menu.classList.contains('open')){toggleMenu(false);burger.focus()}
 });
 const photo=one('#photo');
 const images=[photo,...all('.rooms img')].map(img=>[img.src,img.alt]);
 let current=0;
 function show(delta){
  current=(current+delta+images.length)%images.length;
  [photo.src,photo.alt]=images[current];
  one('#counter').textContent='0'+(current+1)+' / 03';
 }
 all('[data-direction]').forEach(b=>b.onclick=()=>show(Number(b.dataset.direction)));
 let start=null;
 photo.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true});
 photo.addEventListener('touchend',e=>{
  if(!start)return;
  const end=e.changedTouches[0],x=end.clientX-start.clientX,y=end.clientY-start.clientY;
  if(Math.abs(x)>45&&Math.abs(x)>Math.abs(y)*1.5)show(x<0?1:-1);
  start=null;
 },{passive:true});
 const visit=one('#visit'),proceed=one('#proceed'),again=one('#again'),
  title=one('#dialog-title'),status=one('#status');
 const doctors=all('#doctors article h3').map(el=>el.textContent);
 const services=all('#services summary').map((el,i)=>({
  name:el.querySelector('span').textContent,price:el.querySelector('small').textContent,
  available:[[0,1],[0],[0],[1]][i]
 }));
 services.forEach(({name,price},i)=>visit.add(new Option(name+' · '+price,String(i))));
 const slots=[['09:30','11:00','14:30','18:00'],['10:00','12:30','15:00','17:30'],['09:00','11:30','16:00','19:00']];
 let doctor=0,day=0,time='',dates=[],review=false;
 const service=()=>services[Number(visit.value)];
 function nextDays(){
  const date=new Date();
  date.setHours(12,0,0,0);
  return Array.from({length:4},()=>{
   date.setDate(date.getDate()+1);
   return date.toLocaleDateString('ru-RU',{weekday:'short',day:'numeric',month:'short'}).replace('.', '');
  });
 }
 function choices(selector,items,selected,onPick){
  const box=one(selector);
  box.replaceChildren();
  for(const [key,label] of items){
   const b=document.createElement('button');
   b.type='button'; b.textContent=label;
   b.setAttribute('aria-pressed',String(key===selected));
   b.onclick=()=>{
    if(b.getAttribute('aria-pressed')==='true')return;
    for(const node of box.children)node.setAttribute('aria-pressed',String(node===b));
    onPick(key);
   };
   box.append(b);
  }
 }
 function updateHours(){
  time='';proceed.disabled=true;
  status.textContent='Выберите время. Это пример, данные не отправляются.';
  choices('#hours',slots[(doctor+day)%slots.length].map(t=>[t,t]),time,t=>{
   time=t;proceed.disabled=false;
   status.textContent=dates[day]+' в '+time+' · '+doctors[doctor];
  });
 }
 function updateDoctors(){
  const allowed=service().available;
  if(!allowed.includes(doctor))doctor=allowed[0];
  choices('#who',allowed.map(d=>[d,doctors[d]]),doctor,d=>{doctor=d;updateHours()});
  updateHours();
 }
 function mode(isReview){
  review=isReview;
  one('#summary').hidden=!review;
  one('#options').hidden=review;
  again.hidden=!review;status.hidden=review;
  title.textContent=review?'Ваш выбор':'Выбор времени';
  proceed.textContent=review?'Готово':'Посмотреть запись';
  dialog.scrollTop=0;
  if(dialog.open)title.focus();
 }
 visit.onchange=updateDoctors;
 all('[data-book]').forEach(b=>b.onclick=()=>{
  toggleMenu(false);
  visit.value=b.dataset.visit||'0';doctor=Number(b.dataset.doc||0);
  dates=nextDays();day=0;
  choices('#when',dates.map((d,i)=>[i,d]),day,i=>{day=i;updateHours()});
  updateDoctors();mode(false);
  dialog.showModal();title.focus();dialog.scrollTop=0;
 });
 proceed.onclick=()=>{
  if(review){dialog.close();return}
  if(!time)return;
  const dl=one('#summary dl');dl.replaceChildren();
  for(const [term,value] of [['Услуга',service().name],['Врач',doctors[doctor]],['Приём',dates[day]+' в '+time],['Стоимость',service().price]]){
   const row=document.createElement('div'),dt=document.createElement('dt'),dd=document.createElement('dd');
   dt.textContent=term;dd.textContent=value;row.append(dt,dd);dl.append(row);
  }
  mode(true);
 };
 again.onclick=()=>mode(false);
 one('#close').onclick=()=>dialog.close();
 dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
})();
