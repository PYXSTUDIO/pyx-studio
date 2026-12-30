// UI presentation boards. Run with an output folder containing lumo-still.png
// and pulp-still.png exported from the corresponding original photographs.
import {writeFileSync} from 'node:fs';
const dir=process.argv[2];
const R=(x,y,w,h,fill,rx=0,more='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" ${more}/>`;
const C=(x,y,r,fill)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
const T=(x,y,s,size=22,color='#17181a',weight=500,anchor='start',space=0)=>`<text x="${x}" y="${y}" font-weight="${weight}" font-size="${size}" fill="${color}" text-anchor="${anchor}" letter-spacing="${space}">${s}</text>`;
const G=(x,y,el,more='')=>`<g transform="translate(${x} ${y}) ${more}">${el}</g>`;
const P=(path,color,w)=>`<path d="${path}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const W='#fff',D='#171715',A='#ff6622',muted='#616263',blue='#193dd7',navy='#081948';
const photo=(id,x,y,w,h,r=0,pos='xMidYMid')=>`<defs><clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/></clipPath></defs><image x="${x}" y="${y}" width="${w}" height="${h}" clip-path="url(#${id})" preserveAspectRatio="${pos} slice" xlink:href="${id.startsWith('lamp')?'lumo':'pulp'}-still.png"/>`;
const shadow=(x,y,w,h,r)=>R(x+6,y+25,w,h,'#110608',r,'filter="url(#shadow)" opacity=".30"');
function save(id,inner){
 writeFileSync(dir+'/'+id+'.svg',`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" font-family="Inter,DejaVu Sans,sans-serif" width="1440" height="960" viewBox="0 0 1440 960">
 <defs><filter id="shadow" x="-.5" y="-.5" width="2" height="2"><feGaussianBlur stdDeviation="25"/></filter>
 <linearGradient id="warm" x1="0" x2="1" y1="0" y2=".6"><stop stop-color="#ff9234"/><stop offset="1" stop-color="#e94214"/></linearGradient>
 <linearGradient id="cool" x1="0" x2="1" y1="0" y2=".6"><stop stop-color="#172ef6"/><stop offset="1" stop-color="#061568"/></linearGradient></defs>
 ${inner}</svg>`)
}
const tick=(x,y,color='#087550',bg='#d6f5e1')=>C(x,y,21,bg)+P(`M${x-8} ${y}l6 6 11 -13`,color,4);
const star=(x,y,color,r)=>G(x,y,Array.from({length:14},(_,i)=>`<path d="M0 -${r}V-${r*.38}" stroke="${color}" stroke-width="${r*.23}" transform="rotate(${i*360/14})"/>`).join(''));
const phone=shadow(0,0,454,862,63)+R(-3,-3,460,868,'#4e331e',66)+R(0,0,454,862,'#090a0d',63)+R(11,11,432,840,'#fff8ed',54)
 +T(46,45,'9:41',17,D,690)+R(160,20,134,35,D,20)
 +[0,1,2,3].map(i=>R(340+i*5,38-i*3,3,6+i*3,D,1)).join('')+R(367,32,28,12,D,3)
 +star(60,106,A,22)+T(94,117,'LUMO',31,D,850,'start',-1)+C(399,107,19,'#f1e7d8')+P('M392 100l14 14m-14 0l14 -14',D,2)
 +P('M29 151H425','#ded3c6',1)
 +R(39,180,302,60,W,23)+T(56,219,'Куда подбираем свет?',22,D,550)
 +R(116,262,300,91,D,23)+T(137,299,'Читаю перед сном.',22,W)+T(137,329,'Бюджет до 8 000 ₽',22,W)
 +R(37,377,374,265,W,28)+T(57,418,'Попробуйте Beam Mini.',22,D,690)+T(57,453,'Поверните плафон к книге,',21,D)+T(57,482,'чтобы свет падал на лист.',21,D)
 +photo('lamp',56,506,110,113,15)+T(187,540,'Beam Mini',24,D,660)+T(187,571,'Тёплый свет',18,muted)+T(187,603,'7 900 ₽',21,D,670)
 +R(37,663,374,57,'#ff6929',29)+T(224,699,'Уточнить у менеджера',21,D,640,'middle')
 +R(37,752,374,59,W,30)+T(61,789,'Спросить о свете',19,muted)+C(378,782,19,D)+P('M370 782h16M378 774v16',W,2)+R(156,831,142,5,D,3);
save('lumo',R(0,0,1440,960,'url(#warm)')+photo('lampCover',0,0,720,960)+T(40,117,'LUMO',110,W,860,'start',-7)+G(852,51,phone,'rotate(4 227 431)'));
const info=[['Задача','Чтение перед сном'],['Бюджет','До 8 000 ₽'],['Модель','Beam Mini'],['Уточнить','Есть ли белый цвет?']];
const card=shadow(0,0,1140,700,34)+R(0,0,1140,700,'#fff8ed',34)+star(62,65,A,26)+T(105,79,'LUMO',41,D,820,'start',-2)+R(841,36,255,54,'#ffe0c0',27)+T(968,71,'Ждёт ответа',24,'#8e2806',620,'middle')+P('M39 126H1101','#dccfc0',2)+photo('lamp',39,164,361,491,18)+T(449,222,'Консультация',47,D,670,'start',-1)
 +info.map(([label,value],i)=>G(449,308+i*72,T(0,0,label,23,muted)+T(640,0,value,25,D,590,'end')+P('M0 22H640','#dfd8cc',1.3))).join('')
 +R(449,579,640,74,D,38)+T(769,625,'Открыть диалог',25,W,600,'middle');
save('lumo-detail',R(0,0,1440,960,'#ed642b')+G(150,130,card));
const logo=(x,y)=>G(x,y,Array.from({length:4},(_,i)=>`<path d="M0 ${i*17}l80 -17v11l-80 17Z" fill="#ffffff"/>`).join('')+T(98,53,'PULP',87,W,900,'start',-5));
const row=(i,name,label,value)=>G(58,350+i*97,tick(18,-8,blue,'#dbe4ff')+T(63,0,name,26,navy,680)+T(63,29,label,19,'#526180')+T(529,2,value,23,navy,620,'end'));
const order=shadow(0,0,657,742,38)+R(0,0,657,742,'#f8f9ff',38)+T(50,89,'Заказ #2048',47,navy,730,'start',-2)+R(431,45,177,53,'#dcf6e5',29)+T(520,80,'В резерве',22,'#096448',600,'middle')+P('M50 132H607','#cfd7e7',1.8)
 +photo('paper',49,165,94,105,12)+T(165,204,'Cobalt 300',26,navy,700)+T(165,242,'Бумага A3',21,'#54617c')+T(604,222,'8 пачек',27,navy,650,'end')
 +P('M50 295H607','#cfd7e7',1.8)+P('M76 342V536','#b4c9ff',3)+row(0,'Сайт','Магазин PULP','Принят')+row(1,'CRM','Отдел продаж','Одна сделка')+row(2,'1С','Основной склад','8 из 12')
 +R(47,617,560,82,blue,18)+T(327,668,'Заказ готов к сборке',25,W,650,'middle');
save('pulp',R(0,0,1440,960,'url(#cool)')+photo('cover',0,0,1440,960,0,'xMidYMid')+R(0,0,1440,960,'#031458',0,'opacity=".11"')+logo(77,106)+G(687,109,order));
const logs=[['10:04:26','Заказ получен','8 пачек','Резерв 8'],['10:04:29','Повтор запроса','8 пачек','Без изменений']];
save('pulp-detail',R(0,0,1440,960,'url(#cool)')+logo(113,131)+G(109,251,shadow(0,0,1222,590,34)+R(0,0,1222,590,'#f7f9ff',34)+T(59,95,'История заказа',53,navy,700,'start',-2)+T(1157,92,'#2048',38,blue,630,'end')
 +[0,1,2,3].map((j)=>T([60,295,651,872][j],191,['Время','Событие','Количество','Статус в 1С'][j],23,'#54617c')).join('')
 +logs.map((line,i)=>G(0,270+105*i,P('M59 -47H1160','#c9d3e6',2)+line.map((s,j)=>T([60,295,651,872][j],15,s,28,navy,590)).join(''))).join('')
 +R(50,447,1124,94,'#e1eaff',18)+tick(101,494,blue,W)+T(149,505,'Одна сделка в CRM',30,navy,650)+T(1140,504,'В резерве 8 пачек',26,blue,630,'end')));

