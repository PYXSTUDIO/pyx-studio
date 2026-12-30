// Local, deterministic demonstrations. No customer data or calls to real stores.
(()=>{
 'use strict';
 const en=document.documentElement.lang==='en';
 const t=(a,b)=>en?b:a;
 const price=n=>n.toLocaleString(en?'en-US':'ru-RU')+' ₽';
 const select=(root,key,id)=>root.querySelectorAll('[data-'+key+']').forEach(button=>{
  button.setAttribute('aria-pressed',String(Number(button.dataset[key])===id));
 });
 const catalogue=[
  {name:'Beam Mini',amount:7900,use:t('Чтение','Reading'),match:/beam|читать|почита|читаю|чтен|книг|книж|прикроват|перед сном|read|book|bedside/i,
   reason:t('Поворотный плафон направит свет на книгу. Для чтения у кровати поверните его к странице.','The shade tilts to focus light on a book. Point it at the page for bedtime reading.'),
   spec:t('Настольная лампа · 2 700 К · поворотный плафон · красный корпус','Table lamp · 2,700 K · adjustable shade · red finish')},
  {name:'Line 60',amount:9900,use:t('Рабочий стол','Desk work'),match:/line|офис|работ|рабоч|урок|монитор|стол|уч[её]б|письм|компьют|work|office|study|desk|computer|homework/i,
   reason:t('Широкая световая полоса накрывает клавиатуру и блокнот. Яркость можно менять.','A wide beam covers the keyboard and a notebook together. Brightness is adjustable.'),
   spec:t('Настольная лампа · 4 000 К · регулировка яркости · ширина 60 см','Desk lamp · 4,000 K · dimmable · 60 cm wide')},
  {name:'Halo',amount:5900,use:t('Мягкий свет','Soft light'),match:/halo|мягк|уют|отдых|диван|гостин|фонов|спальн|ночник|вечер|рассеян|soft|living|cosy|cozy|ambient|bedroom|sofa|relax/i,
   reason:t('Матовый плафон рассеивает свет. Подойдёт вечером для полки у дивана.','A frosted shade diffuses the light. Try it on a shelf by the sofa in the evening.'),
   spec:t('Настольная лампа · 2 700 К · матовое стекло · диаметр 18 см','Table lamp · 2,700 K · frosted glass · 18 cm diameter')}
 ];
 function parseBudget(value){
  // Ignore model names, dimensions and quantities when looking for a price.
  const clean=value.toLowerCase().replace(/\bline\s*60\b/g,'')
   .replace(/(\d)[\s.,](?=\d{3}(?!\d))/g,'$1');
  let bare=null;
  for(const m of clean.matchAll(/(\d+(?:[.,]\d+)?)\s*(тыс|k\b|к(?![а-я])|thousand)?/g)){
   const before=clean.slice(0,m.index),after=clean.slice(m.index+m[0].length);
   const n=Number(m[1].replace(',','.'));
   if(!Number.isFinite(n))continue;
   if(m[2]&&!(n>=1000&&/^[кk]$/.test(m[2])))return Math.round(n*1000);
   if(m[2]||/^(?:см|мм|вт|люмен|лм|ламп|штук|шт|pcs|cm|mm|watt|lumens|lights|lamps|lm\b|w\b)/.test(after))continue;
   if(/(?:руб|₽|бюджет|до|за|дешевле|under|budget|up to|less than|rub)\s*[:=]?\s*$/.test(before)||/^(руб|₽|roubl|rubl|rub)/.test(after))return Math.round(n);
   if(n>=100)bare=Math.round(n);
  }
  return bare;
 }
 for(const root of document.querySelectorAll('[data-assistant]')){
  const q=sel=>root.querySelector(sel),input=q('[data-query]'),form=q('form');
  let kind=-1,limit=null,chosen=null,last='',pending='';
  const updateSummary=()=>{
   q('[data-summary]').textContent=[
    kind>=0?catalogue[kind].use:t('Задачу нужно уточнить','Use to be confirmed'),
    limit===null?t('Бюджет не указан','No budget specified'):t('До ','Up to ')+price(limit),
    chosen?chosen.name+' · '+price(chosen.amount):t('Модель не выбрана','No model selected'),
    pending?t('Уточнить — ','Follow up on ')+pending:last
   ].filter(Boolean).join('\n');
  };
  const handoff=visible=>{
   q('.handoff').hidden=!visible;
   q('[data-human]').setAttribute('aria-expanded',String(visible));
   q('[data-human]').textContent=visible?t('Скрыть сводку','Hide summary'):t('Сводка для консультанта','Advisor summary');
   if(visible)updateSummary();
  };
  function reply(text,choice){
   last=text;
   const query=text.toLowerCase().replace(/ё/g,'е');
   const named=catalogue.findIndex(item=>query.includes(item.name.toLowerCase()));
   const found=choice??(named>=0?named:catalogue.findIndex(item=>item.match.test(query)));
   const budget=parseBudget(query);
   if(/без (?:лимита|ограничений)|любой бюджет|no limit|any budget/i.test(query))limit=null;
   else if(budget!==null)limit=budget;
   if(found>=0&&kind!==found){kind=found;chosen=null}
   if(chosen&&limit!==null&&chosen.amount>limit)chosen=null;
   q('.lab-reply').hidden=false;
   q('[data-request]').textContent=text;
   q('[data-manual]').open=false;
   q('[data-manual]').hidden=true;
   const current=kind<0?null:catalogue[kind];
   const manager=/человек|менеджер|консультант|оператор|advisor|person|human|sales/i.test(query);
   let heading='',body='';
   if(manager){
    heading=t('Консультация','Advice');
    body=t('Подготовил сводку для менеджера. Проверьте её под полем ввода.','I prepared a summary for the advisor. Check it below the input.');
   }else if(/достав|привез|курьер|delivery|deliver|shipping/i.test(query)){
    heading=t('Доставка','Delivery');
    body=t('Курьер по городу доставит заказ за два рабочих дня после оплаты. Для других адресов срок уточнит консультант.','City delivery takes two business days from payment. Ask a consultant about other locations.');
   }else if(/скидк|гарант|оптом|возвр|наличи|бел[ыао]|черн[ыао]|black|white|discount|stock|warranty|return/i.test(query)){
    pending=last;
    heading=t('Уточним у консультанта','An advisor can check');
    body=t('Этих сведений в каталоге нет. Я добавил вопрос в сводку для менеджера.','The catalogue does not cover this. I added your question to the advisor summary.');
   }else if(found<0&&budget===null&&!/любой бюджет|без лимита|без ограничений|no limit|any budget|характеристик|параметр|цен[ауые]|стоит|стоимост|почём|почем|specs|price|how much|cost/i.test(query)){
    pending=last;
    heading=t('Не нашёл ответа в каталоге','No match in the catalogue');
    body=t('Я подбираю свет для чтения, работы или отдыха. Вопрос сохранён в сводке для консультанта.','I can help with reading, desk or ambient lighting. Your question is in the advisor summary.');
   }else if(!current){
    heading=limit===null?t('Для чего нужна лампа?','What is the lamp for?'):t('Бюджет до ','Budget up to ')+price(limit);
    const matches=catalogue.filter(item=>limit===null||item.amount<=limit);
    body=!matches.length?t('В этом бюджете моделей нет. Самая доступная лампа в каталоге стоит 5 900 ₽.','No matches at this price. The lowest-priced lamp is 5,900 ₽.'):
     t('Для чтения, работы за столом или мягкого вечернего света?','Reading, desk work or soft evening light?');
   }else if(limit!==null&&current.amount>limit){
    chosen=null;
    heading=t('До ','Up to ')+price(limit)+t(' подходящих моделей нет',' · No match');
    body=current.name+t(' стоит ',' costs ')+price(current.amount)+t('. Можно увеличить бюджет или обсудить другие варианты с консультантом.','. Raise your budget or ask an advisor about other options.');
   }else{
    chosen=current;
    heading=chosen.name+' · '+price(chosen.amount);
    body=chosen.reason;
    q('[data-spec]').textContent=chosen.spec;
    q('[data-manual]').hidden=false;
   }
   q('[data-model]').textContent=heading;q('[data-answer]').textContent=body;
   select(root,'use',kind);
   handoff(manager);
   input.value='';
   input.placeholder=kind>=0?t('А до 6 000 ₽?','What about under 6,000 ₽?'):t('Для чтения до 8 000 ₽','For reading under 8,000 ₽');
  }
  form.addEventListener('submit',e=>{
   e.preventDefault();
   const value=input.value.trim();
   if(value)reply(value);else{input.value='';input.focus();input.reportValidity()}
  });
  for(const btn of root.querySelectorAll('[data-use]'))btn.addEventListener('click',()=>reply(btn.textContent,Number(btn.dataset.use)));
  q('[data-human]').addEventListener('click',()=>handoff(q('.handoff').hidden));
  q('[data-clear]').addEventListener('click',()=>{
   kind=-1;limit=null;chosen=null;last='';pending='';
   select(root,'use',-1);input.value='';handoff(false);
   for(const node of root.querySelectorAll('[data-spec],[data-answer],[data-request],[data-model],[data-summary]'))node.textContent='';
   q('.lab-reply').hidden=true;
   q('[data-manual]').open=false;q('[data-manual]').hidden=true;
   input.placeholder=t('Для чтения до 8 000 ₽','For reading under 8,000 ₽');
  });
 }
 for(const root of document.querySelectorAll('[data-pipeline]')){
  const q=sel=>root.querySelector(sel),write=(sel,txt)=>{q(sel).textContent=txt};
  const stock=12;
  let count=8,version=0,previous=null;
  function show(run=false,duplicate=false){
   const enough=count<=stock;
   write('[data-packs]',String(count));
   q('[data-change="-1"]').disabled=count===1;
   q('[data-change="1"]').disabled=count===100;
   select(root,'qty',count);
   root.classList.toggle('needs-review',run&&!enough);
   write('[data-web]',run?'#2048 · '+t('версия ','revision ')+version:t('Заказ готов к проверке','Ready to check'));
   write('[data-crm]',version?t('Одна сделка · #2048','One deal · #2048'):t('Ожидает заявку','Awaiting order'));
   write('[data-stock]',run?(enough?t('В резерве ','Reserved ')+count+t(' из 12',' of 12'):t('Не хватает пачек — ','Packs missing — ')+(count-stock)):t('Проверка остатка','Check inventory'));
   write('[data-alert]',!run?t('Нет уведомлений','No notifications'):enough?t('Склад · можно собирать заказ','Warehouse · ready to pack'):t('Менеджер · согласовать поставку','Sales · arrange a delivery'));
   write('[data-decision]',duplicate?t('Повтор распознан. Новых сделок, резервов и уведомлений нет.','Retry detected. No new deals, reservations or notifications.'):!run?t('Проверьте наличие для выбранного тиража.','Check availability for the selected quantity.'):enough?t('Готово к сборке. Свободных пачек — ','Ready to pack. Packs still available — ')+(stock-count):t('Резерв приостановлен. Нужен ответ менеджера.','Reservation on hold. Waiting for the sales team.'));
   write('[data-process]',run?t('Повторить запрос','Retry request'):t('Проверить заказ','Check order'));
  }
  function change(n){
   const next=Math.max(1,Math.min(100,n));
   if(next===count)return;
   count=next;show();
  }
  for(const btn of root.querySelectorAll('[data-change]'))btn.addEventListener('click',()=>change(count+Number(btn.dataset.change)));
  for(const btn of root.querySelectorAll('[data-qty]'))btn.addEventListener('click',()=>change(Number(btn.dataset.qty)));
  q('[data-process]').addEventListener('click',()=>{
   const duplicate=count===previous;
   if(!duplicate)version++;
   previous=count;show(true,duplicate);
  });
  q('[data-reset]').addEventListener('click',()=>{version=0;previous=null;count=8;show()});
  show()
 }
})();
