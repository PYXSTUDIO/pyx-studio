// Standalone design studies. All choices stay on this page.
(()=>{
 'use strict';
 const root=document.querySelector('.try');
 if(!root)return;
 const q=sel=>root.querySelector(sel),all=sel=>Array.from(root.querySelectorAll(sel));
 const en=document.documentElement.lang==='en',tr=(a,b)=>en?b:a;
 const money=n=>n.toLocaleString(tr('ru-RU','en-US'))+' ₽';
 const cm=n=>n+tr(' см',' cm');
 const set=(el,label)=>{el.textContent=label};
 function switcher(key,selected,draw){
  const options=all('[data-'+key+']');
  function choose(i){
   options.forEach(button=>button.setAttribute('aria-pressed',String(Number(button.dataset[key])===i)));
   draw(i)
  }
  options.forEach(btn=>btn.addEventListener('click',()=>choose(Number(btn.dataset[key]))));
  choose(selected)
 }
 if(root.matches('.stay')){
  let nights=2;
  const breakfast=q('[data-breakfast]');
  function update(){
   set(q('[data-nights]'),nights);
   set(q('[data-stay]'),money(nights*(9500+(breakfast.checked?1200:0))));
   q('[data-step="-1"]').disabled=nights<=1;
   q('[data-step="1"]').disabled=nights>=30;
  }
  for(const button of all('[data-step]'))button.addEventListener('click',()=>{
   nights=Math.min(30,Math.max(1,nights+Number(button.dataset.step)));
   update()
  });
  breakfast.addEventListener('change',update);
  update()
 }
 if(root.matches('.chairs')){
  let pair=true;
  const slider=q('[data-gap]');
  function update(){
   const gap=Number(slider.value),span=pair?164+gap:82,offset=41+gap/2;
   q('[data-left]').setAttribute('transform','translate('+(pair?-offset:0)+')');
   q('[data-right]').style.display=pair?'':'none';
   q('[data-right]').setAttribute('transform','translate('+offset+')');
   q('[data-dimension]').setAttribute('d','M'+(-span/2)+' 44v12m0 -6h'+span+'m0 -6v12');
   q('.gap-input').hidden=!pair;
   set(q('[data-gap-value]'),cm(gap));
   slider.setAttribute('aria-valuetext',cm(gap));
   set(q('[data-span]'),cm(span));
   set(q('[data-width]'),cm(span));
  }
  slider.addEventListener('input',update);
  switcher('count',1,i=>{pair=!!i;update()});
 }
 if(root.matches('.bib')){
  const input=q('[data-no]');
  input.addEventListener('focus',()=>input.select());
  function drawNumber(){
   input.value=input.value.replace(/\D/g,'').slice(0,3);
   set(q('[data-bib]'),input.value.padStart(3,'0'));
  }
  input.addEventListener('input',drawNumber);
  input.addEventListener('change',()=>{input.value=input.value.padStart(3,'0');drawNumber()});
  drawNumber()
 }
 if(root.matches('.florist')){
  const note=q('[data-message]');
  function write(){set(q('[data-note]'),note.value)}
  note.addEventListener('input',write);
  switcher('tone',0,i=>root.classList.toggle('dark-note',i===1));
  write()
 }
 if(root.matches('.cinema')){
  const sessions=all('[data-session]'),seats=all('[data-seat]'),list=q('#sample-tickets'),open=q('[data-open-tickets]');
  const choices=[new Set([27,28]),new Set()],occupied=[new Set(seats.filter(b=>b.disabled).map(b=>Number(b.dataset.seat))),new Set([3,5,11,12,16,19,21,24,25,26,27,28,30,31,34,37,43])];
  const seatLabel=i=>tr('Ряд ','Row ')+(1+Math.floor(i/8))+tr(' · Место ',' · Seat ')+(1+i%8);
  let current=0;
  function show(visible){
   list.hidden=!visible;
   open.setAttribute('aria-expanded',String(visible));
   set(open,visible?tr('Скрыть билеты','Hide tickets'):tr('Показать билеты','Show tickets'));
   list.replaceChildren();
   if(!visible)return;
   [...choices[current]].sort((a,b)=>a-b).forEach(i=>{
    const ticket=document.createElement('div'),id=document.createElement('strong'),meta=document.createElement('small');
    set(meta,'RYAD    /    '+sessions[current].textContent+'    /    DEMO');
    set(id,seatLabel(i));ticket.append(meta,id);list.append(ticket);
   })
  }
  function update(){
   show(false);
   const selected=choices[current];
   seats.forEach((b,i)=>{
    b.disabled=occupied[current].has(i);
    b.setAttribute('aria-pressed',String(selected.has(i)));
   });
   const desc=q('[data-seats]');desc.replaceChildren();
   const groups=new Map();
   for(const i of [...selected].sort((a,b)=>a-b)){
    const row=Math.floor(i/8)+1;
    if(!groups.has(row))groups.set(row,[]);
    groups.get(row).push(i%8+1)
   }
   for(const [row,cols] of groups){
    const rowText=document.createElement('span');
    const title=cols.length===1?tr('Место ','Seat '):tr('Места ','Seats ');
    set(rowText,tr('Ряд ','Row ')+row+' · '+title+cols.join(', '));desc.append(rowText)
   }
   if(!selected.size)set(desc,tr('Выберите места','Choose seats'));
   set(q('[data-sum]'),money(480*selected.size));
   open.disabled=!selected.size;
  }
  seats.forEach((b,i)=>b.addEventListener('click',()=>{
   const selection=choices[current];
   if(selection.has(i))selection.delete(i);else selection.add(i);
   update()
  }));
  open.addEventListener('click',()=>show(list.hidden));
  switcher('session',0,i=>{current=i;update()})
 }
 if(root.matches('.dispatch')){
  const toggle=q('[data-delay]');
  const stops=[
   ['10:00–10:30',tr('Зайти со двора, дверь рядом с печью.','Use the courtyard door beside the oven.')],
   ['10:40–11:15',tr('Оставить коробку у администратора.','Leave the box at the front desk.')],
   ['11:30–12:00',tr('Заехать со стороны набережной.','Use the waterfront entrance.')]
  ];
  const rows=all('.stop-list button');
  let active=2;
  function update(){
   const late=toggle.checked;
   root.classList.toggle('late',late);
   set(rows[2].querySelector('time'),late?'12:10':'11:40');
   const [time,hint]=stops[active];
   set(q('[data-place-label]'),rows[active].querySelector('span').textContent+' · '+time);
   set(q('[data-delivery]'),hint);
   set(q('[data-arrival]'),late?tr('Мастерская · опоздание на 10 минут из-за задержки на мосту','Workshop · 10 minutes late due to the bridge delay'):tr('Мастерская · в запасе 20 минут','Workshop · 20 minutes to spare'));
  }
  toggle.addEventListener('change',update);
  switcher('place',2,i=>{active=i;update()});
 }
})();
