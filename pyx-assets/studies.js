// Self-contained portfolio prototypes. All examples use local, illustrative data.
(()=>{
'use strict';
const app=document.querySelector('[data-study]');
if(!app)return;
const en=document.documentElement.lang==='en',t=(ru,eng)=>en?eng:ru;
const number=n=>n.toLocaleString(en?'en-US':'ru-RU',{maximumFractionDigits:2});
const cm=t(' см',' cm'),m=t(' м',' m'),mm=t(' мм',' mm');
const $=sel=>app.querySelector(sel);
const values={};
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const group=(key,label,options,initial=0)=>{
 values[key]=initial;
 return `<div class="ed-field" role="group" aria-label="${label}"><span>${label}</span><div class="ed-options">${options.map((name,i)=>`<button type="button" data-key="${key}" data-option="${i}" aria-pressed="${i===initial}">${name}</button>`).join('')}</div></div>`;
};
const range=(key,label,min,max,step,v)=>{
 values[key]=v;
 return `<label class="ed-dial"><span>${label}</span><span data-reading="${key}"></span><input type="range" min="${min}" max="${max}" step="${step}" value="${v}" data-dial="${key}"></label>`;
};
const read=(key,value)=>$('[data-reading="'+key+'"]').textContent=value;
const art=(body,height=250)=>`<svg viewBox="0 0 640 ${height}" aria-hidden="true" focusable="false">${body}</svg>`;
const text=(x,y,s,size=28,extra='')=>`<text x="${x}" y="${y}" fill="currentColor" font-size="${size}" ${extra}>${s}</text>`;
const path=(d,w=2,extra='')=>`<path d="${d}" fill="none" stroke="currentColor" stroke-width="${w}" ${extra}/>`;
const bar=(x,y,w,h,fill='currentColor',r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
const strong='font-weight="850"',center='text-anchor="middle"';
function mount(title,meta,fields,draw){
 app.innerHTML=`<div class="ed-mast"><b>${title}</b><span>${meta}</span></div><div class="ed-canvas"></div><div class="ed-controls">${fields}</div><div class="ed-answer" role="status" aria-atomic="true"></div>`;
 const stage=$('.ed-canvas'),note=$('.ed-answer');
 function update(){
  const [picture,summary]=draw(values);
  stage.innerHTML=picture;
  note.textContent=summary;
 }
 app.querySelectorAll('button[data-key]').forEach(button=>{
  button.addEventListener('click',()=>{
   const {key,option}=button.dataset;
   values[key]=Number(option);
   app.querySelectorAll('[data-key="'+key+'"]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
   update();
  });
 });
 app.querySelectorAll('[data-dial]').forEach(field=>field.addEventListener('input',()=>{
  values[field.dataset.dial]=Number(field.value);
  update();
 }));
 update();
 app.closest('.case-row').hidden=false;
 const shortcut=document.querySelector('.study-link');
 if(shortcut)shortcut.hidden=false;
 return update;
}
function volna(){
 const types=['GUEST','ARTIST','CREW'];
 mount('VOLNA','16 / 08',group('pass',t('Пропуск','Access'),[t('Гость','Guest'),t('Артист','Artist'),t('Команда','Crew')],1),({pass})=>{
  const [bg,ink]=[['#3823bf','#e3fb32'],['#e3fb32','#181922'],['#191923','#fffaf3']][pass];
  const wave=repeat(10,k=>path('M0 '+(72+k*7)+' '+repeat(160,x=>'L'+(x*4+4)+' '+(72+k*7+Math.sin((x+1)*Math.PI*(pass+1)/40)*24)),3));
  const tag=art(bar(0,0,640,236,bg)+`<g color="${ink}">${wave}${text(17,35,'16 — 08',23,strong)}${text(620,35,'ACCESS  /  0'+(pass+1),22,'text-anchor="end" '+strong)}${text(12,219,'VOLNA',74,strong+' letter-spacing="-4"')}${text(620,218,types[pass],45,'text-anchor="end" '+strong)}</g>`,236);
  return [tag,[t('Гостевая зона и обе сцены','Guest area and both stages'),t('Сцены, гримёрные и вход за кулисы','Stages, dressing rooms and backstage'),t('Все площадки и технические зоны','All venues and production areas')][pass]];
 });
}
function kern(){
 const stones=[t('Травертин','Travertine'),t('Мрамор','Marble'),t('Гранит','Granite')];
 const finishes=[t('Матовая','Honed'),t('Полировка','Polished')];
 mount('K E R N',t('Архив материалов','Materials archive'),group('rock',t('Камень','Stone'),stones)+group('finish',t('Поверхность','Finish'),finishes),({rock,finish})=>{
  const code=['TR','MA','GR'][rock]+'–0'+(rock+1)+'–'+['H','P'][finish];
  const specimen=bar(0,0,640,300,['#e2ccaa','#e5e5e0','#8d8780'][rock])+repeat(rock===1?10:285,i=>{
    const x=(i*173)%640,y=(i*59)%300;
    if(rock===1)return path('M'+(i*85-250)+' 300q90 -24 125 -125t180 -180',i%3+1,'opacity=".21"');
    return bar(x,y,rock===0?10+i%18:3+i%11,3+i%6,i%2?'#ffffff56':'#1010103b',rock===0?4:0)
  })+(finish?'<path d="M75 0h150L75 300H-75Z" fill="#ffffff6b"/>':'');
  const label=bar(253,29,359,242,'#faf6e9')+'<path d="M281 55h21v70h-21zm23 34 28-34h26l-30 34zm0 2h24l30 34h-26z" fill="#201a19"/>'+text(578,98,'K E R N',24,'text-anchor="end" '+strong)+path('M280 153H581',1)+text(278,237,code,57,'font-weight="600"');
  return [art(specimen+label,300),code+'   /   '+stones[rock]+' · '+finishes[finish]];
 });
}
function nori(){
 const flavours=['SALT','CHILLI','WASABI'];
 const names=[t('Соль','Salt'),t('Чили','Chilli'),t('Васаби','Wasabi')];
 mount('nori','30 g',group('flavour',t('Вкус','Flavour'),names)+group('lid',t('Ракурс','View'),[t('Развёртка','Wrap'),t('Крышка','Lid')]),({flavour:f,lid})=>{
  const paper=['#cbb6ee','#ff6632','#deec29'][f];
  const leaf=`<path fill="currentColor" d="${['M0 0Q-48 -35 -33 -91Q-16 -134 0 -105Q15 -137 31 -88Q42 -47 0 0','M0 0Q-36 -60 3 -120Q-2 -85 16 -53T0 0','M0 0Q-31 -26 -20 -42T-25 -78Q-46 -110 -8 -116Q25 -110 15 -88T21 -51Q32 -20 0 0'][f]}"/>`;
  const algae=(x,y,z)=>`<g transform="translate(${x} ${y}) scale(${z})">${repeat(5,i=>`<g transform="rotate(${i*35-70})">${leaf}</g>`)}</g>`;
  const wrap=bar(0,0,640,295,paper)+algae(22,232,1.12)+algae(625,217,1.27)+text(320,140,'nori',132,center+' font-weight="900" letter-spacing="-10"')+text(320,218,flavours[f],34,center+' '+strong);
  const seal=`<circle cx="320" cy="155" r="152" fill="${paper}"/>`+algae(320,173,1.13)+text(320,251,flavours[f],35,center+' '+strong);
  return [art(lid?seal:wrap,310),names[f]+'   /   '+[t('Широкий лист','Broad leaf'),t('Острый лист','Pointed leaf'),t('Волнистый лист','Wavy leaf')][f]];
 });
}
function tala(){
 const scents=[t('Берег','Shore'),t('Соль','Salt'),t('Хвоя','Pine')];
 mount('TALA','100 g',group('scent',t('Аромат','Scent'),scents)+range('light',t('Свет','Light'),0,100,1,35),({scent:s,light:l})=>{
  const bg=['#526c75','#e7e1d3','#12464b'][s];
  const lines=repeat(24,i=>path('M-10 '+(2+i*11)+' C130 '+(60+i*15)+' 140 '+(-90+i*11)+' 295 '+(14+i*11)+' S509 '+(104-55*s+i*11)+' 656 '+(20+i*11),2));
  read('light',l+'%');
  const foil=`<defs><linearGradient id="glint"><stop stop-color="#fff" stop-opacity="0"/><stop offset="0.5" stop-color="#fff" stop-opacity=".33"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs><rect x="${l*6.9-155}" width="270" height="300" fill="url(#glint)" transform="skewX(-11)"/>`;
  return [art(bar(0,0,640,300,bg)+`<g color="#071318" opacity=".34" transform="translate(${(l-50)/30} 2)">${lines}</g><g color="white" opacity=".26">${lines}</g><g color="${s===1?'#193234':'#fff7dd'}">${text(320,177,'TALA',112,center+' style="font-family:Georgia,serif" letter-spacing="9"')}${text(320,254,['SHORE','SALT','PINE'][s],23,center+' letter-spacing="5"')}</g>`+foil,300),scents[s]+'   /   '+[t('Морской шалфей и глина','Sea sage and clay'),t('Соль и белый чай','Sea salt and white tea'),t('Хвоя и кедр','Pine needles and cedar')][s]];
 });
}


function velin(){
 const sizes=[45,70,90],limits=[55,90,120],looks=[t('Запястье','Wrist'),t('Косынка','Headscarf'),t('Бант','Bow')];
 mount('VELIN','ÉDITION  01',group('look',t('Способ носки','Style'),looks,1)+group('size',t('Сторона','Side'),sizes.map(x=>x+cm),1),({look,size})=>{
  const span=sizes[size]*Math.SQRT2,k=sizes[size]/90,dim=number(Math.round(span))+cm;
  const silk=`<g transform="translate(320 60) scale(${k})"><path d="M-244 0H244L0 244Z" fill="#b10b21"/>${path('M-236 3L0 239 236 3M-220 3L0 223 220 3',3,'style="color:#ffdcbb"')}${path('M-244 -7v-18M244 -7v-18M-244 -16H244',2)}</g>`;
  const rec=sizes.find(v=>v*Math.SQRT2>=limits[look]);
  return [art(silk+text(320,30,dim,25,center)+text(320,68+125*k,['I','II','III'][size],27,center+' style="font-family:Georgia,serif;color:#fff4ea"'),313),t('Диагональ ','Diagonal ')+dim+'. '+(span>=limits[look]?t('Длины достаточно.','Long enough.'):t('Для этого узла попробуйте размер ','For this look try ')+rec+cm+'.')];
 });
}
function brum(){
 mount('BRUM','MONITOR   01',range('wall',t('Ширина стены','Wall width'),220,600,10,360)+range('depth',t('До дивана','Seat depth'),100,380,10,220),({wall:w,depth:d})=>{
  const max=w-60,ideal=d*2/Math.sqrt(3),fits=ideal<=max,s=Math.min(ideal,max),scale=Math.min(570/w,298/d),y=45+d*scale;
  const gap=(w-s)/2;
  read('wall',number(w/100)+m);read('depth',number(d/100)+m);
  const x=s*scale/2;
  const sketch=path('M'+(320-w*scale/2)+' 14h'+(w*scale),4)+path('M'+(320-x)+' 45H'+(320+x)+'L320 '+y+'Z',2,'stroke-dasharray="8 6"')+bar(274,y-14,92,42,'#e5b181',12)+bar(280,y+13,80,7,'#724c37',3)+[320-x,320+x].map(p=>bar(p-15,28,30,34,'#c89567',5)+bar(p-11,49,22,6,'#221b19')).join('')+text(320,91,Math.round(s)+cm,25,center);
  return [art(sketch,380),t('Между центрами ','Centre spacing ')+Math.round(s)+cm+t(', от края стены до центра ','. Side clearance to centre ')+Math.round(gap)+cm+'. '+(fits?t('Пара помещается.','The pair fits.'):t('Подвиньте диван до отметки ','Move the seat to ')+Math.floor(max*Math.sqrt(3)/2)+cm+'.')];
 });
}
function rif(){
 const hours=['06','08','10','12','14','16'].map(x=>x+':00');
 const beaches=[t('Северная бухта','North bay'),t('Белый мыс','White cape')];
 mount('RIF',t('Демо-прогноз','Sample forecast'),group('bay',t('Пляж','Beach'),beaches)+group('hour',t('Время','Time'),hours,2),({bay:b,hour:h})=>{
  const heights=[[12,15,18,16,13,10],[9,11,14,17,19,17]][b],seconds=[[10,11,12,10,9,8],[9,10,11,11,13,11]][b][h];
  const chart=heights.map((v,i)=>{
   const x=18+i*103,y=244-v*10;
   return bar(x,y,86,v*10,i===h?'#d3fd54':'#3e756a',8)+text(x+43,y-13,number(v/10),26,center)+text(x+43,285,hours[i],23,center)+path('M'+(x+57)+' 315l-28 28m0 -17v17h17',3,i>=3+b?'transform="rotate(180 '+(x+43)+' 329)"':'');
  }).join('');
  return [art(chart,362),beaches[b]+'  /  '+hours[h]+'   ·   '+number(heights[h]/10)+m+'   ·   '+seconds+t(' с   ·   ветер ',' s   ·   ')+(h>=3+b?t('с моря','onshore wind'):t('с берега','offshore wind'))];
 });
}
function kadr(){
 const pieces=[t('Камера','Body'),t('Объектив','Lens'),t('Монитор','Monitor')];
 const dates=t(['Пт','Сб','Вс','Пн','Вт','Ср'],['Fri','Sat','Sun','Mon','Tue','Wed']);
 mount('KADR','16 — 21  /  08',group('start',t('Начало','Start'),[t('Пт, 16','Fri 16'),t('Пн, 19','Mon 19')])+group('days',t('Дни','Days'),['1','2','3'])+group('monitor',pieces[2],[t('Взять','Include'),t('Убрать','Remove')]),({start,days,monitor})=>{
  const n=days+1,startDay=start*3,busy=!monitor&&!start&&n>1;
  const grid=repeat(6,i=>text(211+i*77,30,dates[i],24,center))+repeat(3,j=>{
   const y=49+j*68;
   return text(3,y+38,pieces[j],25)+repeat(6,i=>{
    const x=177+i*77,booked=j===2&&(i===1||i===2),selected=i>=startDay&&i<startDay+n;
    if(j===2&&monitor)return bar(x+16,y+27,37,2);
    return bar(x,y,68,57,booked?'#ffcdab':selected?'#1e1d1b':'#e0dfd9',6)+(booked?repeat(4,k=>path('M'+(x+4+12*k)+' '+(y+52)+'l20 -47',4,'style="color:#d24407"')):text(x+34,y+37,i+16,24,center+' style="color:'+(selected?'white':'black')+'"'));
   })
  });
  const price=n*(6500+1500+(monitor?0:900));
  return [art(grid,255),number(price)+' ₽   /   '+(busy?t('Монитор занят. Уберите его или смените даты.','Monitor booked. Remove it or change dates.'):t('Весь комплект свободен.','Full kit available.'))];
 });
}
function echo(){
 const marks=['00:00','02:16','05:40'],titles=t(['Бобины с плёнкой','Первый концерт','Дорога домой'],['Tape reels','The first show','The ride home']);
 const quotes=t(['Всё началось с одной катушки плёнки.','На наш первый концерт пришли двенадцать человек.','После выступления мы опоздали на последнюю электричку.'],['It all began with a reel of tape.','Twelve people came to our first show.','We missed the last train after the show.']);
 const update=mount('echo','STUDIO   /   EP 08',group('cut',t('Метка','Marker'),marks,1)+
 `<label class="ed-caption">${t('Заголовок главы','Chapter title')}<input type="text" maxlength="54" autocomplete="off"></label>`+
 group('merged',t('Отступление в 05:40','Aside at 05:40'),[t('Своей главой','Separate chapter'),t('Объединить','Merge')]),({cut,merged})=>{
  const wave=repeat(96,i=>{
   const height=5+76*(.55+.45*Math.sin(i*.22))*Math.abs(Math.cos(i*44));
   return bar(i*6.66,88-height,4,2*height,i<[0,30,75][cut]?'#857797':'#d6baff',2);
  })+bar([0,200,500][cut],0,4,176,'#d7ff70');
  const field=$('.ed-caption input');
  if(field.dataset.cut!==String(cut)){field.value=titles[cut];field.dataset.cut=String(cut)}
  field.disabled=!!merged&&cut===2;
  return [art(wave,180)+'<q>'+quotes[cut]+'</q>',marks.slice(0,merged?2:3).map((mark,i)=>mark+'    '+(titles[i].trim()||t('Без названия','Untitled'))).join('\n')];
 });
 const field=$('.ed-caption input');
 field.addEventListener('input',()=>{titles[values.cut]=field.value;update()});
}
function inko(){
 const counts=[16,18,20],bleeds=[0,2,3];
 mount('INKO','A5   /   200',group('count',t('Страницы','Pages'),counts,1)+group('bleed',t('Вылеты','Bleed'),bleeds.map(x=>x+mm)),({count,bleed})=>{
  const n=counts[count],b=bleeds[bleed],issues=[];
  if(n%4)issues.push(t('Сверстайте 16 или 20 страниц под скрепку.','Use 16 or 20 pages for saddle stitching.'));
  if(b<3)issues.push(t('Добавьте по '+(3-b)+' мм фона с каждой стороны.','Extend the artwork by '+(3-b)+' mm on every side.'));
  const blue='#1638d4',red='#f94435';
  const picture=bar(9,8,212,296,'#e0ddd4')+bar(38-b*3,45-b*3,154+b*6,218+b*6,'#fff')+'<circle cx="98" cy="122" r="52" fill="#1535dc"/><circle cx="136" cy="180" r="52" fill="#f54231"/>'+path('M38 45h154v218H38Z',2,'stroke-dasharray="6 4"')+text(250,91,(148+2*b)+' × '+(210+2*b)+mm,38,strong)+text(250,179,'01   /   '+n+t(' стр.',' pp.'),30)+text(250,250,'02   /   '+b+mm,30)+bar(574,154,40,26,n%4?red:blue)+bar(574,225,40,26,b<3?red:blue);
  return [art(picture,312),issues.length?t('Черновик для автора','Designer note')+'\n'+issues.join(' '):t('Для менеджера','Job card')+'\nA5   ·   '+n+t(' стр.   ·   200 экз.   ·   Вылеты 3 мм. Обе проверки пройдены.',' pp.   ·   200 copies   ·   3 mm bleed. Both checks passed.')];
 });
}

function krosh(){
 const sizes=[t('Слойка','Pastry'),t('Две булочки','Two buns'),t('Багет','Baguette')];
 mount('KROSH',t('Пекарня','Bakery'),group('bake',t('Что внутри','Inside'),sizes,1)+group('fold',t('Подворот','Fold'),[t('Один','Once'),t('Двойной','Twice')]),({bake,fold})=>{
  const y=114-bake*38+fold*25,width=[375,447,315][bake],x=(640-width)/2;
  const runner='<g transform="translate(311 273)" stroke-linejoin="round" stroke-linecap="round">'+
   '<path d="M-82 14Q-76 -20 17 -38C102 -54 105 -9 63 0L-37 22Q-85 30 -82 14Z" fill="#ffe59e" stroke="currentColor" stroke-width="6"/>'+
   path('M-51 -6l16 11m9 -23 16 11m11 -20 17 10 M-19 18l-24 32 -17 -7 M2 13l25 24 12 -18 M-95 7h-23m23 14h-14 M80 9q13 -20 22 -2 M85 6l-12 30 43 -5 -12 -27Z M45 -15q8 11 15 -2',6)+
   '<g fill="currentColor"><circle cx="41" cy="-26" r="4"/><circle cx="59" cy="-29" r="4"/></g></g>';
  const motif=bar(x+8,y+12,width,385-y,'#cfa160')+bar(x,y,width,385-y,'#ffde84')+bar(x,y,width,26,'#eec064')+path('M'+x+' '+(y+26)+'h'+width,2,'stroke-dasharray="6 6"')+text(320,218,'KROSH',58,center+' '+strong+' letter-spacing="-3"')+runner+repeat(16,i=>bar(x+i*width/16,348+(i%2)*18,width/16,18));
  return [art(motif,400),sizes[bake]+'   /   '+t('До сгиба ','Space below fold ')+[16,21,29].map(v=>v-fold*2)[bake]+cm];
 });
}
function katok(){
 const places=[t('Прокат','Rental'),t('Лёд','Rink'),t('Выход','Exit')];
 mount('katok',t('Схема арены','Arena plan'),group('zone',t('Куда идём','Destination'),places,1),({zone:z})=>{
  const routes=['M0 0v-132q0 -22 -21 -22H-95','M0 0v-132q0 -22 21 -22h95','M0 0v-53h115'];
  const map=bar(0,0,640,302,'#96edff')+bar(347,0,293,302,'#d7f7ff')+text(19,161,'0'+(z+1),167,strong+' font-style="italic"')+text(24,262,places[z],47,strong)+text(267,145,['←','→','→'][z],74,center)+`<g transform="translate(484 259)">${path(routes[z],17)}${path(routes[z],6,'style="color:#d7f7ff"')}<circle r="13" fill="currentColor"/></g>`+[[390,76],[587,76],[591,173]].map(([x,y],i)=>text(x,y,'0'+(i+1),32,center+' '+strong+' opacity="'+(i===z?1:.4)+'"')).join('');
  return [art(map,302),'0'+(z+1)+'   /   '+[t('В конце коридора налево','Left at the end of the hall'),t('В конце коридора направо','Right at the end of the hall'),t('Первый поворот направо','First right')][z]];
 });
}
function iskra(){
 const peppers=[t('Поблано','Poblano'),t('Халапеньо','Jalapeño'),t('Хабанеро','Habanero')];
 mount('ISKRA',t('Серия соусов','Sauce series'),group('heat',t('Перец','Pepper'),peppers,1)+group('ml',t('Объём','Volume'),['150'+t(' мл',' ml'),'50'+t(' мл',' ml')]),({heat:h,ml})=>{
  const width=ml?260:404,x=(640-width)/2;
  const label=bar(x,0,width,383,['#ffc332','#ff8637','#ff9186'][h])+text(320,304,'ISKRA',ml?79:106,center+' '+strong+' letter-spacing="-5"')+
   '<circle cx="287" cy="111" r="55" fill="#de351e"/><path d="M210 206L305 109h36l97 97Z" fill="#231811"/>'+
   repeat(10,i=>path('M'+(239+i*19)+' 202l'+(67-i*15)+' -78',2,'style="color:#ffb36b"'))+repeat(2+h*6,i=>{let a=i*2.39,r=10+3.4*i;return `<circle cx="${325+Math.sin(a)*r}" cy="${86-r*.55+Math.cos(a)*r*.6}" r="${4+i%4}" fill="currentColor"/>`})+
   repeat(h+1,i=>`<circle cx="${320-24*h+48*i}" cy="347" r="14" fill="currentColor"/>`);
  return [art(label,383),peppers[h]+'   /   '+[t('Мягкий','Mild'),t('Острый','Hot'),t('Очень острый','Extra hot')][h]+'   ·   '+(h+1)+'/3'];
 });
}
function pik(){
 const meals=[t('Рис','Rice'),t('Паста','Pasta'),t('Каша','Oats')],water=[280,320,220],mins=[12,10,6];
 const unit=t(' мл',' ml'),minute=t(' мин',' min');
 mount('PIK',t('Две порции','Two pouches'),group('first',t('Первый пакет','First pouch'),meals)+group('second',t('Второй пакет','Second pouch'),meals,1),({first:a,second:b})=>{
  const bags=[a,b].map((j,i)=>{
   const x=18+317*i,col=['#174bce','#365843','#91294a'][j];
   return bar(x,5,285,300,col,8)+`<g color="#fff">${text(x+18,57,meals[j],34,strong)}${path('M'+x+' 80h285',2,'stroke-dasharray="8 5"')}${text(x+15,166,water[j]+unit,54,strong)}${text(x+18,210,mins[j]+minute,29)}${path('M'+(x+2)+' 294l71 -32 42 13 47 -48 60 41 61 -21',5)}</g>`;
  }).join('');
  const wait=Math.abs(mins[a]-mins[b]);
  const first=mins[a]>mins[b]?a:b;
  return [art(bags,310),t('Всего ','Total ')+(water[a]+water[b])+unit+'. '+(wait?meals[first]+t(' — залить сразу. Второй пакет — через ',' first. Start the other pouch in ')+wait+minute+'.':t('Залейте оба пакета одновременно.','Start both pouches together.'))];
 });
}
function mys(){
 const rooms=[t('Спальня','Bedroom'),t('Гостиная','Lounge'),t('Кухня','Kitchen')];
 mount('MYS',t('Первый этаж','Ground floor'),group('room',t('Комната','Room'),rooms,1),({room:k})=>{
  const plan=[[24,177,20],[201,260,42],[461,155,16]];
  const drawing=repeat(3,i=>path('M30 '+(15+12*i)+'q24 -9 48 0'+repeat(11,()=> 't48 0'),1,'opacity=".68"'))+plan.map(([x,w,area],i)=>bar(x,68,w-3,161,i===k?'#d8ae79':'#465761')+text(x+w/2,161,area+t(' м²',' m²'),25,center+(i===k?' style="color:#142029"':''))+bar(x+13,i===2?226:63,w-29,9,i===k?'#fff7dd':'#96a5b0')).join('')+text(28,298,t('Двор','Courtyard'),24)+path('M412 278h202M412 288h202M412 298h202');
  return [art(drawing,319),rooms[k]+'   ·   '+plan[k][2]+t(' м². ',' m². ')+[t('Вид на бухту, выход в сад.','Bay view and a door to the garden.'),t('Панорама моря и широкая терраса.','Sea panorama with a broad terrace.'),t('Окна во двор, выход к летнему столу.','Courtyard windows beside the outdoor table.')][k]];
 });
}
function spur(){
 const sets=[t('База','Base'),t('Свет','Lights'),t('Свет и крылья','Lights and guards')];
 mount('SPUR',t('Городская серия','City series'),group('equipment',t('Комплект','Build'),sets,2)+group('rack',t('Багажник','Rack'),[t('Без него','None'),t('Добавить','Add')]),({equipment:e,rack:r})=>{
  const wheels=[161,489].map(x=>repeat(12,i=>path('M'+x+' 207h98',1,`transform="rotate(${i*30} ${x} 207)" opacity=".6"`))+`<circle cx="${x}" cy="207" r="96" fill="none" stroke="currentColor" stroke-width="12"/>`).join('');
  const frame=path('M161 207L263 89H421L301 207H161L263 89M301 207L250 48M489 207L419 89L405 39',12,'style="color:#9670cf" stroke-linejoin="round"')+path('M207 49h80M404 41l32 -13h23q35 13 3 39',11,'stroke-linecap="round"')+path('M278 195l47 24m-59 -24h16m42 24h18',7)+'<circle cx="301" cy="207" r="31" fill="none" stroke="currentColor" stroke-width="5"/>';
  return [art(wheels+frame+(e?bar(435,72,23,17,'#ffffee',4)+bar(232,65,21,13,'#c8230a',4):'')+(e===2?path('M51 201a110 110 0 0 1 173 -84M393 261a110 110 0 0 1 108 -164',6):'')+(r?path('M66 79h159M103 80l58 127 43 -127',6):''),330),sets[e]+(r?t(' и багажник',' and rack'):'')+'   /   '+number(9.4+[0,.24,.68][e]+.55*r)+t(' кг',' kg')+'   ·   '+number(68000+[0,3200,7600][e]+4700*r)+' ₽'];
 });
}


function depo(){
 const fmt=n=>'08:'+String(n).padStart(2,'0'),unit=t(' мин',' min');
 mount('DEPO','01  /  04',group('step',t('Переход','Transfer'),[t('Лестница','Stairs'),t('Лифт','Lift')])+group('late',t('Задержка','Arrival delay'),[t('Вовремя','On time'),'+3'+unit,'+7'+unit]),({step,late})=>{
  const arrival=33+[0,3,7][late],walk=step?8:4,end=arrival+walk;
  const target=end<40?40:52,left=target-end,px=n=>38+(n-33)*29.5;
  const chart=bar(38,162,560,16,'#484848',8)+bar(px(arrival),162,walk*29.5,16,'#ffcf39',8)+bar(px(end),162,left*29.5,16,'#fbf8eb',8)+[40,52].map(x=>text(px(x),132,fmt(x),25,center)+path('M'+px(x)+' 146v48',3)).join('')+text(16,57,fmt(arrival),48,strong)+text(621,57,fmt(target),48,'text-anchor="end"'+' '+strong+' style="color:#ffcf39"')+text(20,242,t('Переход ','Walk ')+walk+unit,25)+text(617,242,t('Запас ','Margin ')+left+unit,25,'text-anchor="end"');
  return [art(chart,270),t('На платформе 04 в ','At platform 04 by ')+fmt(end)+'. '+(target===40?t('Поезд в 08:40.','Train at 08:40.'):t('На 08:40 не успеть. Следующий поезд в 08:52.','Too late for 08:40. Next departure at 08:52.'))+t(' В запасе ',' Margin ')+left+unit+'.'];
 });
}
function flux(){
 mount('FLUX',t('Цель 80%','Target 80%'),range('start',t('Сейчас','Current charge'),5,80,5,30)+group('power',t('Мощность','Power'),[30,60].map(v=>v+t(' кВт',' kW'))),({start,power})=>{
  read('start',start+'%');
  const energy=(80-start)*.6,minutes=Math.round(energy*(power?1:2));
  const arc=(v,color)=>`<circle cx="158" cy="158" r="127" fill="none" stroke="${color}" stroke-width="24" stroke-dasharray="${v*2*Math.PI*127/100} 800" transform="rotate(-90 158 158)"/>`;
  const dial=arc(100,'#283044')+arc(80,'#8e98ff')+arc(start,'#69fce4')+text(158,181,start+'%',69,center+' '+strong)+text(332,117,number(energy)+t(' кВт·ч',' kWh'),40)+text(332,216,minutes+t(' мин',' min'),69,'font-weight="700"');
  return [art(dial,316),energy?t('До 80% нужно ','To reach 80% add ')+number(energy)+t(' кВт·ч. Время в модели — ',' kWh. Estimated time ')+minutes+t(' мин.',' min.'):t('Уже 80%. Цель достигнута.','Already at 80%. Target reached.')];
 });
}
function rama(){
 const sheets=[[210,297],[300,400],[500,700]],colours=[t('Дуб','Oak'),t('Вишня','Cherry'),t('Чёрный','Black')];
 mount('RAMA',t('Чат мастерской','Atelier chat'),group('sheet',t('Размер листа, мм','Print size, mm'),sheets.map(([x,y])=>x+' × '+y))+group('border',t('Паспарту','Mat'),[30,50,80].map(x=>x+mm),1)+group('wood',t('Рама','Frame'),colours),({sheet,border,wood})=>{
  const [w,h]=sheets[sheet].map(n=>n-4),margin=[30,50,80][border],W=w+2*(margin+20),H=h+2*(margin+20),ratio=332/H;
  const rect=(width,height,c)=>bar(215-width*ratio/2,179-height*ratio/2,width*ratio,height*ratio,c);
  const sample=rect(W,H,['#996331','#762e20','#1e1b19'][wood])+rect(W-40,H-40,'#fdfbf4')+rect(w,h,'#eee9df')+`<g transform="translate(215 179) scale(${ratio*w/200})"><path d="M-91 22C-68 -72 -17 -34 -8 -100S105 -87 80 -46Q30 7 63 58C96 119 -21 142 -16 69Q-19 10 -56 85Z" fill="#162ac0"/></g>`+text(406,121,t('Окно','Opening'),23)+text(406,164,w+' × '+h,34,strong)+text(406,232,t('Габарит','Outer size'),23)+text(406,274,W+' × '+H,34,strong);
  return [art(sample,362),t('Мастеру • ','Work order • ')+colours[wood]+t(', окно ', ', opening ')+w+' × '+h+mm+t(', поле ',', border ')+margin+mm+t(', с рамой ',', framed ')+W+' × '+H+mm+'.'];
 });
}
function loft(){
 const msgs=t(['Два полотенца','Полотенца и слив','Зайдите'],['Two towels','Towels and drain','Please visit']);
 const request=t(['Принесите два полотенца, пожалуйста.','Нужны два полотенца. В душе не уходит вода.','Пожалуйста, зайдите в номер.'],['Could you bring two towels?','Two towels, please. The shower drain is blocked.','Could you come to the room?']);
 mount('LOFT','204',group('msg',t('Просьба гостя','Guest request'),msgs,1)+group('slot',t('Время визита','Visit time'),[t('Сейчас','Now'),t('После 15:00','After 15:00')],1)+
  group('closed',t('Выполнено','Completed'),t(['Пока ничего','Полотенца','Слив','Обе задачи'],['Neither','Towels','Drain','Both tasks'])),({msg:j,slot,closed})=>{
  $('[data-key="closed"]').closest('.ed-field').hidden=j!==1;
  const time=slot?t('После 15:00','After 15:00'):t('Сейчас','Now');
  const jobs=t(['Два полотенца','Проверить слив','Уточнить просьбу'],['Two towels','Check drain','Ask for details']);
  const team=t(['Горничная','Техник','Дежурный'],['Housekeeping','Maintenance','Reception']);
  const chosen=j===2?[2]:j===1?[0,1]:[0];
  const done=k=>j===1&&!!(closed&(1<<k));
  const status=k=>done(k)?t('Готово','Done'):jobs[k];
  const cards=chosen.map((k,i)=>bar(6,5+i*119,628,110,done(k)?'#a6e4bc':k===2?'#ffcd81':'#f2efdc',8)+`<g color="#203b32">${text(27,51+i*119,team[k],28,strong)}${text(27,90+i*119,status(k),24)}${text(606,57+i*119,'204',36,'text-anchor="end" '+strong)}</g>`).join('');
  return ['<q>'+request[j]+'</q>'+art(cards,243),time+'   /   '+(j===2?t('Дежурный уточнит, какая помощь нужна.','Reception will ask what help is needed.'):chosen.map(k=>team[k]+' — '+status(k).toLowerCase()).join(' · '))];
 });
}


const studies={krosh,katok,pik,iskra,mys,spur,flux,depo,rama,loft,volna,kern,nori,tala,velin,brum,rif,kadr,echo,inko};
if(Object.hasOwn(studies,app.dataset.study))studies[app.dataset.study]();
})();
