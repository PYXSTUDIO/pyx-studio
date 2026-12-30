import {choice} from './details.mjs';
import {dictionary} from './concepts.mjs';
import {streetMap} from './artboards.mjs';
const times=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const t=(ru,en)=>{dictionary[ru]=en;return ru};
const btn=(label,attr)=>`<button type="button" ${attr}>${label}</button>`;
const pick=(set,labels,index=0)=>labels.map((v,i)=>btn(v,`data-${set}="${i}" aria-pressed="${index===i}"`)).join('');
export function siteCover(id){
 if(id==='talve')return `<span class="web-face lake-face" aria-hidden="true">
  <span class="face-nav"><span>60° N</span><span>THE CABINS　　 STAY　　 CONTACT</span><i></i></span>
  <span class="lake-title">TALVE</span><span class="face-lead">${t('Домики у озера','Cabins by the lake')}</span>
  <span class="face-base"><span>${t('Рассчитать проживание','Plan your stay')}</span><span>01　/　03</span></span></span>`;
 if(id==='bend')return `<span class="web-face form-face" aria-hidden="true">
  <span class="face-nav"><span>FURNITURE STUDIO</span><span>COLLECTION　 　 ABOUT　 　 BAG (0)</span><i></i></span>
  <b>BEND</b><span>B01　 /　COBALT</span>
  <span class="face-base"><span>${t('Примерить кресло','Try the layout')}</span><span>01　—　06</span></span></span>`;
 return ''
}
export function siteStrip(id,media){
 const lake=id==='talve';
 return media(id)+`<div class="strip-copy"><span>${lake?'TALVE　/　01':'BEND　/　B01'}</span><b>${lake?t('Окна на восток','East-facing windows'):t('Мягкая форма','Soft form')}</b><span>${lake?t('Два гостя　·　Печь　·　Терраса','Two guests　·　Stove　·　Deck'):t('Букле　·　Хром　·　82 см','Bouclé　·　Chrome　·　82 cm')}</span></div>`+media(id+'-detail')
}
function talve(){
 return `<div class="try stay" id="try">
  <div class="try-line"><b class="lake-brand">TALVE</b><span>01 / 03</span></div>
  <strong>${t('Дом у воды','Lakeside cabin')}</strong>
  <span>${t('Два гостя · 9 500 ₽ за ночь','Two guests · 9,500 ₽ per night')}</span>
  <div class="try-line counter"><span>${t('Ночей','Nights')}</span><div>${btn('−',`data-step="-1" aria-label="${t('Убрать ночь','Remove a night')}"`)}<output data-nights>2</output>${btn('+',`data-step="1" aria-label="${t('Добавить ночь','Add a night')}"`)}</div></div>
  <label class="try-line"><span>${t('Завтрак на двоих','Breakfast for two')}<small>${t('1 200 ₽ в день','1,200 ₽ a day')}</small></span><input type="checkbox" data-breakfast></label>
  <div class="try-line stay-total"><span>${t('Итого за поездку','Stay total')}</span><output data-stay aria-live="polite">19 000 ₽</output></div>
  <span>${t('Дрова для печи включены','Firewood included')}</span>
 </div>`
}
const chair=`<g transform="translate(-41 -39)">
 <rect x="4" y="12" width="74" height="62" rx="8" fill="#c7c9ca"/>
 <rect x="0" y="15" width="82" height="62" rx="15" fill="#193adb" stroke="#092aa9"/>
 <path d="M3 63Q7 71 15 71H67Q75 71 79 63" fill="none" stroke="#6579ef"/>
 <rect x="3" y="1" width="76" height="20" rx="10" fill="#0c23a4"/>
 <rect x="3" y="0" width="76" height="17" rx="8" fill="#3454ff"/></g>`;
function bend(){
 return `<div class="try chairs" id="try"><div class="try-line"><b>BEND</b><span>B01　/　82 × 77 cm</span></div>
 <div class="plan-controls" role="group" aria-label="${t('Количество кресел','Chair count')}">${pick('count',[t('Одно кресло','One chair'),t('Два кресла','Two chairs')],1)}</div>
 <svg class="chair-plan" viewBox="-130 -54 260 121" aria-hidden="true">
   <g data-left transform="translate(-53)">${chair}</g><g data-right transform="translate(53)">${chair}</g>
   <path data-dimension d="M-94 44v12m0 -6h188m0 -6v12" fill="none" stroke="currentColor" stroke-width=".7"/>
   <text x="0" y="64" text-anchor="middle" data-span font-size="9">188 cm</text>
 </svg>
 <label class="gap-input"><span class="try-line"><span>${t('Между креслами','Space between chairs')}</span><output data-gap-value>24 cm</output></span>
 <input data-gap type="range" min="0" max="72" step="1" value="24"></label>
 <div class="try-line plan-total">${t('Общая ширина','Total width')}<output data-width aria-live="polite">188 cm</output></div></div>`
}
function ritm(){
 return `<div class="try bib"><div class="number-card"><b><i></i>RITM</b><output data-bib aria-live="polite">048</output><span>10 KM</span><i></i></div>
 <label class="try-line"><span>${t('Стартовый номер','Race number')}</span><input data-no type="text" inputmode="numeric" maxlength="3" autocomplete="off" value="048"></label></div>`
}
function lino(){
 const note=t('Просто так. В четверг.','Just because. On a Thursday.');
 return `<div class="try florist"><div class="note-paper"><span>LINO</span><output data-note aria-live="polite">${note}</output>
 <svg viewBox="-25 -25 50 50" aria-hidden="true">${times(4,i=>`<ellipse rx="6" ry="10" cy="-12" transform="rotate(${90*i})" fill="currentColor"/>`)}</svg></div>
 <div class="note-tone" role="group" aria-label="${t('Цвет бумаги','Paper colour')}">${pick('tone',[t('Пыльная роза','Dusty rose'),t('Вишня','Cherry')])}</div>
 <label>${t('Текст открытки','Note text')}<input type="text" maxlength="46" data-message value="${note}" autocomplete="off"></label>
 </div>`
}
function ryad(){
 const full=[1,4,7,10,11,16,20,21,24,26,34,37,42];
 return `<div class="try cinema">
 <div class="try-line"><b>RYAD</b><span>${t('Умбра · Зал 01','Umbra · Screen 01')}</span></div>
 <div class="screenings" role="group" aria-label="${t('Время сеанса','Showtime')}">${pick('session',['18:40','21:20'])}</div>
 <div class="seat-area"><div class="screen-arc">${t('Экран','Screen')}</div>
 <div class="seat-map" role="group" aria-label="${t('Выберите места','Choose seats')}">${times(48,i=>{
  const r=Math.floor(i/8)+1,c=i%8+1,booked=full.includes(i);
  return btn(`<span>${c}</span>`,`data-seat="${i}" aria-pressed="${[27,28].includes(i)}" ${booked?'disabled':''} aria-label="${t('Ряд '+r+', место '+c,'Row '+r+', seat '+c)}"`)
 })}</div>
 <div class="seat-key"><span>${t('Свободно','Available')}</span><span>${t('Занято','Taken')}</span><span>${t('Выбрано','Selected')}</span></div></div>
 <div class="seat-summary try-line" aria-live="polite"><span data-seats></span><output data-sum>960 ₽</output></div>
 ${btn(t('Показать билеты','Show tickets'),'data-open-tickets aria-expanded="false" aria-controls="sample-tickets"')}
 <div id="sample-tickets" hidden aria-live="polite"></div></div>`
}
function reys(){
 const points=[[161,351,'Пекарня','Bakery','10:15'],[318,179,'Галерея','Gallery','10:55'],[574,326,'Мастерская','Workshop','11:40']];
 return `<div class="try dispatch">
 <div class="try-line"><b>REYS</b><span>${t('Рейс 012 · 12,4 км','Route 012 · 12.4 km')}</span></div>
 <div class="route-body"><div class="route-map"><svg aria-hidden="true" viewBox="0 0 720 560">${streetMap()}</svg>
 ${points.map(([x,y,a,b],i)=>btn(i+1,`style="left:${x/7.2}%;top:${y/5.6}%" data-place="${i}" aria-label="${t(a,b)}" aria-pressed="${i===2}"`)).join('')}</div>
 <div class="stop-list">${points.map(([x,y,a,b,time],i)=>btn(`<i>${i+1}</i><span>${a}</span><time>${time}</time>`,`data-place="${i}" aria-pressed="${i===2}"`)).join('')}</div></div>
 <div class="route-fact" aria-live="polite"><strong data-place-label></strong><span data-delivery></span></div>
 <label class="try-line"><span>${t('Задержка на мосту · 30 мин','Bridge delay · 30 min')}</span><input type="checkbox" data-delay></label>
 <output data-arrival aria-live="polite"></output></div>`
}

// Label studies are drawn flat so the artwork can be compared at the same scale.
function solta(){
 const labels=[t('Лимон','Lemon'),t('Ревень','Rhubarb'),t('Лайм','Lime')];
 const displays=[['#ffda12','#1a1b10','#ffef91','LEMON'],['#ffbfbb','#bb1b24','#ffc3c0','RHUBARB'],['#bde6b2','#04562e','#c5ecc7','LIME']].map(([paper,ink,bg,flavour],i)=>{
  let state=17;
  const rand=()=>{state=state*16807%2147483647;return state/2147483647};
  const shade=times(340,j=>`<circle cx="${(rand()*180).toFixed(1)}" cy="${(rand()*207).toFixed(1)}" r="${(rand()*1.7+.3).toFixed(1)}"/>`);
  const mark=i===1?`<path d="M5 38L37 18 115 189 82 206Z M122 3L160 14 93 201 69 189Z"/>
   ${times(5,j=>`<path d="M${15+j*4} ${37-j*2}l68 153 M${129+j*5} 15l-54 161" stroke="${paper}" stroke-width="1.5" opacity=".8"/>`)}`:
  `<path d="M96 48Q40 -17 0 57Q41 71 96 48M84 56Q127 44 138 3L144 5Q135 48 94 58Z"/>
   ${i===2?'<circle cx="91" cy="122" r="75"/>':'<path d="M12 185Q-5 161 18 107Q53 42 110 49L136 40 138 56Q178 70 156 131Q126 188 52 190L32 206Z"/>'}
   <path d="M28 142Q45 73 107 71Q38 104 28 142" fill="${paper}" opacity=".72"/>`;
  return `<div class="label-stage juice" style="--label:${paper};--back:${bg}"><div class="soda"><strong>SOLTA</strong>
    <svg viewBox="0 0 174 211" aria-hidden="true"><g fill="${ink}">${mark}</g><g opacity=".82" fill="${paper}">${shade}</g></svg>
    <span>${flavour}　 /　330 ml</span></div></div>`
 });
 return choice(t('Вкус лимонада','Soda flavour'),labels,displays,0,'label-set')
}
function mera(){
 const labels=['64%','72%','80%'];
 const displays=[['#f5e1c4','#9b4a1a','#2a140c','#d6b897'],['#131929','#ed9457','#ffe3cc','#a1b3c2'],['#46261b','#d5804d','#ffead4','#c79879']].map(([paper,foil,letters,bg],i)=>
  `<div class="label-stage chocolate" style="--label:${paper};--back:${bg};--ink:${letters}"><div class="wrapper">
    <strong>MERA</strong><span>${labels[i]}</span>
    <svg aria-hidden="true" viewBox="0 0 200 200" stroke="${foil}" stroke-width=".75" fill="none">
     ${times([11,17,25][i],j=>`<path d="M-5 ${44+j*190/[11,17,25][i]} q40 ${-45+j%5*4} 78 -9 t66 -4 t73 -17"/>`)}
    </svg></div></div>`);
 return choice(t('Доля какао','Cocoa percentage'),labels,displays,1,'label-set')
}
const demos={'talve-book':talve,'bend-plan':bend,'ritm-bib':ritm,'lino-note':lino,'ryad-seats':ryad,'reys-route':reys,'solta-flavour':solta,'mera-cocoa':mera};
export const conceptFigure=id=>demos[id]?.();

Object.assign(dictionary,{'ЗАРЕЧЬЕ':'RIVERSIDE','ЦЕНТР':'CENTRE'});
