// Source artwork for the RYAD and REYS design boards. Export each view at 1440 × 960.
import {mkdirSync,writeFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const rect=(x,y,w,h,fill,r=0,attrs='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${attrs}/>`;
const dot=(x,y,r,fill)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
const txt=(x,y,str,size,fill='#131323',weight=500,anchor='start',extra='')=>`<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" fill="${fill}" font-weight="${weight}" ${extra}>${str}</text>`;
const group=(x,y,content,t='')=>`<g transform="translate(${x} ${y}) ${t}">${content}</g>`;
const line=(d,stroke,w=1,extra='')=>`<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" ${extra}/>`;
const defs=`<defs>
<linearGradient id="lilac" x2=".95" y2="1"><stop stop-color="#c1a8ff"/><stop offset="1" stop-color="#8966ed"/></linearGradient>
<linearGradient id="glow" x1="0" y1=".1" x2="0" y2="1"><stop stop-color="#301658"/><stop offset=".54" stop-color="#fe6645"/><stop offset="1" stop-color="#250e38"/></linearGradient>
<linearGradient id="forest" x1="1" y1=".8" x2=".1" y2=".1"><stop stop-color="#008778"/><stop offset="1" stop-color="#004541"/></linearGradient>
<filter id="shade" x="-.7" y="-.7" width="2.4" height="2.6"><feGaussianBlur stdDeviation="27"/></filter>
<clipPath id="poster"><rect width="342" height="420" rx="22"/></clipPath>
</defs>`;
const shadow=(w,h)=>rect(10,30,w,h,'#17052a',45,'opacity=".36" filter="url(#shade)"');
const svg=body=>`<svg xmlns="http://www.w3.org/2000/svg" width="1440" height="960" viewBox="0 0 1440 960" font-family="Inter,DejaVu Sans,sans-serif">${defs}${body}</svg>`;
const white='#fff',lemon='#e2ff73',purple='#b9a1ff',fog='#aaa8bc';
const seat=(x,y,color)=>rect(x,y,28,25,color,8)+rect(x+3,y+26,22,2,color,1);
const status=txt(32,34,'9:41',15,white,650)+rect(131,12,126,31,'#020205',20)+repeat(4,i=>rect(293+5*i,32-i*3,3,4+i*3,white,1))+rect(324,24,24,11,white,3);
const phone=body=>shadow(398,816)+rect(-3,-3,404,822,'#262530',62,'stroke="#555360" stroke-width="2"')+rect(0,0,398,816,'#020204',60)+rect(9,9,380,798,'#15141c',52)+status+body+rect(132,789,134,5,white,3);
const lunar=`<g clip-path="url(#poster)">${rect(0,0,342,420,'url(#glow)')}
${dot(171,170,113,'#ffb165')}${dot(179,156,111,'#190d31')}
${repeat(51,i=>dot((i*179+19)%342,(i*67)%232,i%3?.55:1.05,'#fff6cc'))}
<path d="M0 139L95 263 147 281 177 304 267 249 304 191 342 145V420H0Z" fill="#6a2756"/>
<path d="M0 175L86 291 136 302 151 316H198L256 284 342 200V420H0Z" fill="#210f32"/>
<path d="M0 315H342V420H0Z" fill="#130f21"/>
${repeat(22,i=>line(`M${170-((i*143)%47)} ${318+i*4} h${5+((i*27)%53)}`,'#ffa45e',1.5))}
${dot(172,287,4,'#100d17')}<path fill="#100d17" d="M167 292L175 290 182 310 175 308 176 317H168L169 309 162 310Z"/>
${txt(171,187,'UMBRA',41,white,420,'middle','letter-spacing="4"')}
${txt(171,208,'A   L U N A R   O D Y S S E Y',8,'#febf9a',550,'middle')}</g>`;
const front=txt(29,102,'RYAD',39,lemon,900,'start','letter-spacing="-2"')+dot(346,88,21,'#2d2939')+line('M338 85h16M338 91h16',white,1.8)
 +group(28,130,lunar)+txt(28,603,'Умбра',37,white,690)+rect(311,571,57,32,'#383342',13)+txt(340,593,'16+',16,white,650,'middle')
 +txt(29,639,'Фантастика    •    1 ч 48 мин',16,fog,480)+txt(29,685,'Сегодня, 14 июня',18,white,550)
 +repeat(2,i=>rect(28+i*176,706,166,57,i?'#383444':lemon,30)+txt(111+i*176,742,i?'21:20':'18:40',21,i?white:'#15151a',650,'middle'));
const booked=[1,4,7,10,11,16,20,21,24,26,34,37,42];
const seats=txt(28,105,'Умбра',32,white,650)+txt(28,138,'14 июня    •    Зал 01',16,fog)+rect(285,74,85,40,'#302b3e',24)+txt(328,100,'2D',17,white,620,'middle')
 +repeat(2,i=>rect(28+i*176,171,166,50,i?'#302c39':purple,30)+txt(111+i*176,204,i?'21:20':'18:40',20,i?white:'#14101b',630,'middle'))
 +line('M50 302 Q199 247 348 302',purple,4)+txt(199,304,'Э К Р А Н',11,fog,570,'middle')
 +repeat(48,i=>seat(55+i%8*38,348+Math.floor(i/8)*39,[27,28].includes(i)?lemon:booked.includes(i)?'#34313f':'#a98cff'))
 +txt(28,639,'Ряд 4     Места 4, 5',20,white,600)+txt(28,669,'2 билета',16,fog)+txt(369,664,'960 ₽',25,white,660,'end')+rect(28,706,342,57,lemon,30)+txt(199,742,'Билеты',20,'#121215',710,'middle');
const ryad=svg(rect(0,0,1440,960,'url(#lilac)')+group(483,458,group(-199,-408,phone(front)),'rotate(-9)')+group(959,499,group(-199,-408,phone(seats)),'rotate(8)'));
const ticket=i=>shadow(480,715)+rect(0,0,480,715,i?lemon:'#bba4ff',26)+txt(39,77,'RYAD',42,'#171625',900)+txt(440,72,'14.06   /   18:40',19,'#171625',620,'end')
 +line('M38 109H442','#1e1a35',2)+txt(36,193,'Умбра',68,'#171625',740)+txt(39,245,'Зал 01     /     2D     /     16+',25)
 +txt(40,328,'РЯД',19)+txt(254,328,'МЕСТО',19)+txt(31,476,'04',140,'#171625',650)+txt(248,476,i?'05':'04',140,'#171625',650)
 +line('M20 521H460','#211f38',2,'stroke-dasharray="6 8"')+dot(0,521,18,'#211d31')+dot(480,521,18,'#211d31')
 +repeat(66,j=>rect(42+j*6,566,((j+2)*17)%11%5+1,79,'#151321'))+txt(240,681,'R Y A D    /    D E M O     0 0 '+(i+1),15,'#151321',550,'middle');
const ryadDetail=svg(rect(0,0,1440,960,'#211d31')+group(176,143,ticket(0),'rotate(-9 240 357)')+group(763,118,ticket(1),'rotate(8 240 357)'));

const green='#006452',ink='#153532',grey='#64807c',lime='#d0fc72',coral='#f76243';
const stops=[[161,351,'Пекарня','10:15'],[318,179,'Галерея','10:55'],[574,326,'Мастерская','11:40']];
const district=(x,y,n,m,rotation)=>group(x,y,repeat(n*m,i=>group(i%n*94,Math.floor(i/n)*70,
  rect(0,0,85,62,i%13===1?'#c5e0bb':'#e0e6df',5)+(i%13===1?dot(34,32,12,'#b3d3ad'):
  rect(5,6,46,19,'#d0d9d4',2)+rect(55,6,23,48,'#d0d9d4',2)+rect(5,29,25,25,'#d0d9d4',2)+rect(34,32,17,21,'#d0d9d4',2)))),`rotate(${rotation})`);
const route='M77 487L50 436 72 388 161 351 132 281 221 244 246 304 351 261 318 179 404 143 470 157 441 275 599 315 574 326';
export function streetMap(){
 return `<defs><clipPath id="bounds"><rect width="720" height="560" rx="20"/></clipPath></defs>
 <g clip-path="url(#bounds)">${rect(0,0,720,560,'#fafbf7')}${district(-240,9,7,12,-22.3)}
 <path d="M470 -70L310 630H800V-70" fill="#fafbf7"/>${district(512,-176,6,12,14)}
 ${line('M570 -75Q318 60 415 246T270 648','#a8dcec',67)}
 ${['M-80 449L351 271 442 274 780 356','M320 178L408 142 757 229','M173 -58L421 565','M580 -27L422 630'].map(d=>line(d,'#fdfdfa',13)).join('')}
 ${line(route,white,13,'stroke-linejoin="round"')}${line(route,green,8,'stroke-linejoin="round"')}
 ${dot(77,487,11,green)}${dot(77,487,5,white)}
 ${group(183,139,txt(0,0,'ЗАРЕЧЬЕ',13,grey,650,'middle','letter-spacing="1.5"'),'rotate(-22)')}
 ${group(604,455,txt(0,0,'ЦЕНТР',13,grey,650,'middle','letter-spacing="2"'),'rotate(14)')}
 ${dot(473,283,18,'#fff')}${dot(473,283,13,green)}<path d="M479 277L474 291 471 284 464 281Z" fill="#fff"/></g>`
}
const pin=(i,x,y,c=green)=>group(x,y,dot(0,0,23,white)+dot(0,0,19,c)+txt(0,7,i+1,19,white,750,'middle'));
const map=streetMap()+stops.map(([x,y],i)=>pin(i,x,y,i===2?coral:green)).join('')+rect(470,193,215,93,ink,13)+txt(489,225,'Мастерская',17,white,650)+txt(489,261,'11:40',24,lime,700)+txt(665,259,'до 12:00',15,white,500,'end')+rect(19,19,195,43,white,23)+dot(42,40,5,green)+txt(56,46,'На маршруте',15,ink,580);
const dash=rect(0,0,1240,754,'#f7faf8',30)+txt(39,70,'REYS',42,green,900,'start','letter-spacing="-2"')+txt(263,64,'Маршруты',19,ink,700)+line('M264 85H365',green,3)+txt(426,64,'Заказы',19,grey)+txt(568,64,'Курьеры',19,grey)+rect(989,32,134,48,lime,25)+txt(1056,63,'+ Рейс',18,ink,650,'middle')+dot(1176,55,26,green)+txt(1176,61,'МК',15,white,630,'middle')+line('M40 107H1200','#d3ded8')
 +txt(40,186,'Рейс 012',37,ink,720)+txt(40,224,'3 остановки    /    12,4 км',19,grey)
 +stops.map(([x,y,name,time],i)=>group(35,258+118*i,rect(0,0,404,103,i===2?green:white,16,'stroke="#dee6e0"')+dot(42,49,21,i===2?lime:'#e9f4ed')+txt(42,56,i+1,18,ink,700,'middle')+txt(84,46,name,20,i===2?white:ink,650)+txt(84,73,['Доставлено','Доставлено','В пути'][i],15,i===2?lime:grey)+txt(382,58,time,21,i===2?white:ink,620,'end'))).join('')
 +rect(35,639,404,68,'#e1ece6',15)+txt(55,681,'До закрытия',17,ink,570)+txt(416,682,'20 мин',20,green,670,'end')+group(483,147,map);
const reys=svg(rect(0,0,1440,960,'url(#forest)')+group(100,103,shadow(1240,754)+dash));
const scenario=i=>group(0,i*345,rect(0,0,1220,310,'#f6fcf9',23)+txt(47,73,i?'Задержка на мосту':'По расписанию',33,ink,690)+rect(909,34,263,58,i?'#ffdece':'#d0fa86',33)+txt(1040,70,i?'Опоздание 10 мин':'В запасе 20 мин',21,i?'#832818':green,680,'middle')
 +line('M65 199H1151','#dce9e3',9)+line(`M65 199H${i?1092:896}`,green,8)+line('M1028 121V260',coral,2,'stroke-dasharray="4 5"')+txt(1028,119,'12:00',17,'#af391f',690,'middle')
 +(i?line('M1029 199H1092',coral,8):'')+stops.map(([x,y,title,time],j)=>group([65,461,i?1092:896][j],199,dot(0,0,15,j===2&&i?coral:green)+dot(0,0,6,white)+txt(j===0?-14:0,-34,j===2&&i?'12:10':time,21,ink,650,j?'middle':'start')+txt(j===0?-14:0,56,title,19,ink,550,j?'middle':'start'))).join(''));
const reysDetail=svg(rect(0,0,1440,960,'#d6e8df')+group(110,66,txt(0,0,'REYS',33,green,900)+txt(1220,0,'РЕЙС  012    /    03',19,green,680,'end')+group(0,71,scenario(0)+scenario(1))));
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 const path=process.argv[2];if(!path)throw Error('Provide an output directory');
 mkdirSync(path,{recursive:true});
 for(const [name,art] of Object.entries({ryad,reys,'ryad-detail':ryadDetail,'reys-detail':reysDetail}))writeFileSync(path+'/'+name+'.svg',art);
}

