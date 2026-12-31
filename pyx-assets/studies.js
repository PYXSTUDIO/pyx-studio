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
 app.innerHTML=`<div class="ed-mast"><b>${title}</b><span>${meta}</span></div><div class="ed-canvas" aria-hidden="true"></div><div class="ed-controls">${fields}</div><div class="ed-answer" role="status" aria-atomic="true"></div>`;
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
const studies={volna,kern,nori,tala,velin,brum,rif,kadr,echo,inko};
if(Object.hasOwn(studies,app.dataset.study))studies[app.dataset.study]();
})();

