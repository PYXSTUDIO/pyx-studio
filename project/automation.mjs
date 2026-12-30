// Shared copy and examples for automation services, in both languages.
export const automationCopy={};
const t=(ru,en)=>{automationCopy[ru]=en;return ru};
const name=t('ИИ и автоматизация','AI and automation');
const lead=t('Подключаем ИИ-ассистентов и чат-ботов к сайту, CRM и 1С. Покажем на вашем примере, как сократить ручную работу.','We connect AI assistants and chatbots to your website, CRM and 1C. We use your own workflow to show where you can save manual work.');
t('ИИ и автоматизация — PYX Studio','AI and automation — PYX Studio');
t('Дизайн, разработка и автоматизация — PYX Studio','Design, development and automation — PYX Studio');
t('Дизайн,','Design,');
t('разработка и','development');
t('автоматизация','& automation');
t('Создаём сайты, бренды и цифровые продукты.','We create websites, brands and digital products.');
t('Внедряем ИИ-ассистентов и чат-ботов, подключаем CRM и 1С.','We build AI assistants and chatbots and connect CRM and 1C.');
t('ИИ-ассистенты, чат-боты, CRM и 1С','AI assistants, chatbots, CRM and 1C');
t('Создаём сайты, бренды и цифровые продукты. Внедряем ИИ-ассистентов и чат-ботов, подключаем CRM и 1С.','We create websites, brands and digital products. We build AI assistants and chatbots and connect CRM and 1C.');
t('Делаем сайты, проектируем интерфейсы, создаём фирменный стиль и упаковку. Внедряем ИИ и автоматизируем работу с заказами.','We build websites, design interfaces, identities and packaging, set up AI assistants and automate order processing.');
t('Проекты PYX Studio в веб-разработке, брендинге, дизайне интерфейсов, упаковке и автоматизации.','PYX Studio projects in web development, branding, interfaces, packaging and automation.');
t('Мы — студия дизайна, разработки и автоматизации.','We are a design, development and automation studio.');
t('Создаём сайты, интерфейсы и айдентику. Подключаем чат-ботов, ИИ-ассистентов и системы учёта.','We create websites, interfaces and visual identities. We integrate chatbots, AI assistants and business software.');
t('Разрабатываем сайты и интерфейсы, создаём айдентику и упаковку. Подключаем ИИ-ассистентов, чат-ботов и настраиваем обмен данными с CRM и 1С.','We develop websites and interfaces, design brand identities and packaging, build AI assistants and chatbots, and connect CRM and 1C.');
t('Хочу автоматизировать работу с клиентами','I want to automate customer service');
t('Покажите на одном примере, как приходит заявка и что делает менеджер. Разберём, где поможет чат-бот, а где достаточно связать форму с CRM.','Show us a typical enquiry and how your team handles it. We’ll identify where a chatbot helps and where a direct link between the form and CRM is enough.');
t('Посмотреть варианты автоматизации','Explore automation options');
t('Все 19 услуг','All 19 services');
t('Обсудить задачу','Discuss a task');
t('Попробовать демо','Try the demo');
t('Что автоматизируем?','What can we automate?');
t('Два примера в работе','Try two examples');
t('Помощник магазина','Shop assistant');
t('Обработка заказа','Order processing');
export const automationService={
 name,short:name,title:name,
 note:t('ИИ-ассистенты, чат-боты, интеграции с CRM и 1С','AI assistants, chatbots, CRM and 1C integrations'),
 headline:lead,cover:'lumo',image:'lumo',example:'lumo',
 prompt:t('Что сейчас делаете вручную? Опишите один пример и укажите, где приходят заявки и какие системы уже используете.','What do you do manually today? Give one example and tell us where enquiries arrive and which systems you use.'),
 deliver:[
  [t('Разбор процесса','Workflow review'),t('Берём одну задачу и проходим весь путь вместе с сотрудником. Находим, где приходится переносить одни и те же данные и в каких случаях нужно решение человека.','We follow one task with a member of your team, identify where people re-enter data and flag decisions that need human judgement.'),t('Схема действий, источники данных и границы автоматизации.','A workflow map, data sources and agreed limits on automated actions.')],
  [t('Рабочий прототип','Working prototype'),t('На примерах без личных данных проверяем типичный запрос, неполное обращение и сбой внешнего сервиса. Согласуем ответы и условия передачи менеджеру.','We test a typical request, an incomplete one and a service outage using anonymised examples. Together we agree on replies and when to hand over to a person.'),t('Прототип, который команда может проверить до запуска.','A prototype your team can try before launch.')],
  [t('Подключение и проверка','Connection and testing'),t('Согласуем доступы и подключаем нужные сервисы. Проверяем, что заявки доходят до ответственных, а повторная отправка не создаёт вторую сделку.','We agree on permissions and connect your tools. We check that requests reach the right team and retries do not duplicate deals.'),t('Настроенный сценарий, журнал обработки и инструкция для сотрудников.','A configured workflow, activity log and instructions for staff.')]
 ],
 showcase:'Два примера в работе',
 demo:[['Помощник магазина','lumo'],['Обработка заказа','pulp']],
 steps:[
  [t('Выбираем одну задачу','Pick one task'),t('Например, покупатели вечером спрашивают о наличии, а ответ получают только утром. Выясняем, где хранится актуальный остаток.','For instance, shoppers asking about stock in the evening have to wait until morning. We locate the source of current inventory data.')],
  [t('Проверяем на примерах','Test real scenarios'),t('Проверяем, что помощник различает похожие товары, уточняет модель и знает, когда передать диалог человеку.','We check that the assistant can distinguish similar items, ask about the model and hand over when needed.')],
  [t('Запускаем поэтапно','Roll out in stages'),t('Подключаем один канал, разбираем с командой первые обращения. После проверки добавляем другие каналы и задачи.','We connect one channel and review the first enquiries with your team before adding further channels and tasks.')]
 ],
 cost:t('На стоимость влияют число сценариев, качество данных и возможности ваших систем. Пришлите пример заявки и названия сервисов. Отдельно оценим разработку и регулярные расходы на модели и внешние сервисы.','Pricing depends on the number of workflows, data quality and the capabilities of your systems. Send a sample enquiry and your tool names. We separate development costs from recurring model and service fees.'),
 questions:[
  [t('Можно подключить бота к готовому сайту?','Can you add a bot to an existing website?'),t('Да. Посмотрим, как устроен сайт и где хранится информация о товарах. Если у платформы есть ограничения, до начала работ покажем доступные варианты.','Yes. We check how your site works and where product information lives. If the platform has limits, we outline the options before work starts.')],
  [t('Чем ИИ-ассистент отличается от обычного бота?','How does an AI assistant differ from a rules-based bot?'),t('Обычный бот удобен для записи или проверки статуса по номеру. Ассистент нужен, когда клиенты задают вопросы своими словами и ответ приходится искать в каталоге или документах. В одном чате можно совместить оба подхода.','A rules-based bot suits bookings or order lookups. An assistant can interpret a question in the customer’s own words and look for an answer in a catalogue or documents. Both can work in the same chat.')],
  [t('Что произойдёт, если ответа нет?','What happens if there is no answer?'),t('Настраиваем уточняющие вопросы и передачу обращения сотруднику. Вместе с диалогом он получает короткую сводку и видит, что уже выяснил клиент.','We set up follow-up questions and handoff to a team member. A short summary travels with the conversation so the customer can pick up where they left off.')],
  [t('Как понять, можно ли связать нашу CRM и 1С?','How do we know if our CRM and 1C can work together?'),t('Нужны названия, версии и пример данных без персональной информации. Проверим доступные способы обмена и согласуем, какая система отвечает за цену, остаток и статус заказа.','Send product names, versions and an anonymised example. We check available integration methods and agree which system owns pricing, stock and order status.')]
 ]
};

export const automationTopics=topic=>[
 topic('assistants','lumo','lumo','lumo-chat',`
ИИ-ассистенты|AI assistants
Помощник на сайте уточняет запрос, подбирает товар из вашего каталога и передаёт сложный вопрос специалисту.|A website assistant clarifies what the customer needs, suggests products from your catalogue and passes complex questions to a specialist.
Подбор по задаче, бюджету и характеристикам товара.|Recommendations based on use, budget and product specifications.
Ответы на основе согласованных материалов с переходом к источнику.|Answers grounded in approved materials, with a link back to the source.
Передача менеджеру истории диалога и параметров подбора.|Handoff with the conversation and selection criteria.
В демо LUMO подберите лампу для чтения. Измените бюджет и откройте сводку для консультанта.|Find a reading lamp in the LUMO demo. Change the budget and open the advisor summary.
Достаточно нескольких обезличенных вопросов покупателей и примера карточки товара. Отметьте, какие ответы должен проверить сотрудник.|Send a few anonymised questions and one example product page. Note which answers need a staff review.
Что делать, если цены часто меняются?|What if prices change frequently?
Получаем цену из каталога или учётной системы при запросе. Если источник недоступен, помощник предложит уточнить стоимость у менеджера.|We retrieve the price from the catalogue or inventory system when a question arrives. If it is unavailable, the assistant can offer to check with a manager.
`),
 topic('chatbots','lumo','lumo-detail','lumo-chat',`
Чат-боты|Chatbots
Настраиваем ботов для сайта и Telegram. Они отвечают на частые вопросы, собирают заявки и передают диалог сотруднику.|We set up website and Telegram bots to answer routine questions, take enquiries and hand conversations over to staff.
Сценарии диалога с кнопками, проверкой ответов и возможностью вернуться на шаг назад.|Guided conversations with buttons, input checks and a way to go back.
Запись обращения в CRM или уведомление в рабочем чате.|A CRM entry or a notification in the team chat.
Переход к живому специалисту вместе с уже собранными данными.|A handoff to a person with the details already collected.
В демо LUMO выберите, для чего нужен светильник. Откройте сводку и посмотрите, какие данные бот подготовил для консультанта.|Choose what you need a lamp for in the LUMO demo. Open the summary to see what the bot has prepared for the advisor.
Опишите, где должен работать бот, какие вопросы задают чаще всего и кому передавать заявки.|Tell us where the bot should run, what customers ask most and who should receive the enquiries.
Обязательно подключать языковую модель?|Does every bot need a language model?
Нет. Для записи на услугу или проверки заказа часто достаточно кнопок и нескольких правил. Заранее обсудим, где полезен свободный ввод.|No. Buttons and a few rules often cover bookings and order checks. We identify where free text would help.
`),
 topic('integrations','pulp','pulp','pulp-order',`
Интеграции с CRM и 1С|CRM and 1C integrations
Связываем сайт, CRM, 1С и другие системы учёта. Заказы приходят в нужную систему, а цены и остатки обновляются в каталоге.|We connect websites, CRM, 1C and other inventory platforms. Orders reach the right system while prices and availability update in your catalogue.
Правила передачи заказов, цен и остатков между выбранными системами.|Rules for sharing orders, prices and inventory across systems.
Сопоставление артикулов и полей, проверка повторных отправок.|Product and field mapping with checks for repeated submissions.
Журнал обмена и уведомления о сбоях для ответственного сотрудника.|An exchange log and error notifications for the person in charge.
В PULP заказ с сайта попадает в CRM, а 1С проверяет остаток бумаги. Измените тираж и сравните статусы.|In PULP, an online order enters the CRM and 1C checks paper stock. Change the quantity and compare the results.
Пришлите названия и версии систем, перечень нужных полей и пример выгрузки без личных данных.|Share system names and versions, the fields you need and an anonymised sample export.
Если у сервиса нет API, обмен возможен?|Can systems exchange data without an API?
Иногда подходит обмен файлами по расписанию. Проверим доступные форматы и уточним, как быстро должны обновляться данные.|Scheduled file exchange can work in some cases. We check the available formats and how frequently data must be refreshed.
`),
 topic('workflows','pulp','pulp-detail','pulp-order',`
Автоматизация процессов|Workflow automation
Настраиваем путь заявки от формы на сайте до задачи менеджеру. Вручную остаётся разбирать исключения и принимать решения.|We connect online enquiries to assigned tasks, leaving staff to resolve exceptions and make decisions.
Согласованная последовательность действий и роли сотрудников.|An agreed sequence of actions and team responsibilities.
Правила назначения ответственных, уведомления и напоминания.|Assignment rules, notifications and reminders.
Сценарии на случай нехватки данных, повторной заявки или сбоя.|Fallbacks for missing information, repeated requests and outages.
Запустите обработку заказа PULP дважды. Проверьте, как система распознаёт повтор и сообщает о нехватке бумаги.|Run a PULP order twice. See how the workflow recognises a retry and flags insufficient stock.
Опишите один обычный заказ и один проблемный. Укажите, кто и на каком этапе должен подключиться.|Describe one routine order and one difficult case. Tell us who should step in and when.
Можно оставить ручное подтверждение?|Can we keep a manual approval step?
Да. Система подготовит данные и задачу. Дальнейшие действия начнутся после подтверждения сотрудником.|Yes. The system prepares the details and a task. Further actions wait for a team member’s approval.
`),
 topic('business-ai','lumo','lumo-detail','lumo-knowledge',`
ИИ для бизнеса|AI for business
Помогаем команде искать ответы в инструкциях, разбирать обращения и готовить черновики на основе внутренних документов.|We help teams search manuals, sort enquiries and draft answers from internal documents.
Поиск по выбранным документам с указанием источника ответа.|Search across approved documents with a source for the answer.
Краткое содержание переписки, тема и следующий шаг для сотрудника.|A concise conversation summary, category and next step for staff.
Проверка прав доступа и сценарии, в которых ответ утверждает человек.|Access checks and review rules for answers that require human approval.
Консультант LUMO сверяет условия доставки и характеристики светильников. Выберите вопрос, откройте источник и сравните ответ с оригиналом.|A LUMO consultant checks delivery terms and product specifications. Choose a question, open its source and compare the draft with the original.
Выберите одну задачу и несколько типовых документов. Подготовьте вопросы с проверенными ответами, по которым можно оценить качество.|Choose one task and a few typical documents. Add questions with verified answers so we can evaluate quality.
Что, если в документах нет нужной информации?|What if the documents do not contain the answer?
Отдельно проверяем такие запросы. Если источника нет, помощник помечает вопрос для сотрудника и не предлагает неподтверждённое условие клиенту.|We test these requests separately. When no source is available, the assistant flags the question for review and leaves unsupported terms out of customer replies.
`)
];

const subhead=(brand,desc)=>`<div class="lab-title"><strong>${brand}</strong><span>${desc}</span></div>`;
const interactive=(key,label)=>`<button type="button" ${key}>${label}</button>`;
function assistant(){
 return `<div class="lab lamp-kit" data-assistant>
  ${subhead('LUMO',t('Подбор света · Демо','Lighting guide · Demo'))}
  <div class="lamp-intro"><img src="/pyx-assets/lumo-still.webp" alt="" width="800" height="1067" loading="lazy">
    <strong>${t('Где вам нужен свет?','Where do you need light?')}</strong></div>
  <div class="intent" role="group" aria-label="${t('Задача для светильника','What the lamp is for')}">
   ${[t('Для чтения','Reading'),t('Для работы','Desk work'),t('Мягкий свет','Soft light')].map((s,i)=>interactive(`data-use="${i}" aria-pressed="false"`,s)).join('')}
  </div>
  <div class="lab-reply" aria-live="polite" aria-atomic="true" hidden>
   <span data-request></span><strong data-model></strong><span data-answer></span>
   <details data-manual hidden><summary>${t('Сверить с каталогом','View catalogue entry')}</summary><span data-spec></span></details>
  </div>
  <form class="lab-form" autocomplete="off">
    <input type="text" data-query aria-label="${t('Ваш вопрос о свете','Your lighting question')}" maxlength="140" placeholder="${t('Для чтения до 8 000 ₽','For reading under 8,000 ₽')}" required>
    <button type="submit">${t('Спросить','Ask')}</button>
  </form>
  <div class="lab-options">${interactive('data-human aria-expanded="false"',t('Сводка для консультанта','Advisor summary'))}${interactive('data-clear',t('Сначала','Start over'))}</div>
  <div class="handoff" hidden aria-live="polite"><strong>${t('Что увидит консультант','Advisor preview')}</strong><span data-summary></span></div>
  <small>${t('Демо на трёх светильниках. Ответы подготовлены заранее, сообщения никуда не отправляются.','Three-lamp demo with prepared replies. Messages stay on this device.')}</small>
 </div>`
}
function pipeline(){
 return `<div class="lab paper-kit" data-pipeline>
  ${subhead('PULP',t('Заказ #2048 · Демо','Order #2048 · Demo'))}
  <div class="paper-product"><img src="/pyx-assets/pulp-still.webp" loading="lazy" width="800" height="1067" alt="">
   <div><strong>Cobalt 300</strong><span>${t('A3 · 50 листов в пачке','A3 · 50 sheets per pack')}</span><span>${t('На складе 12 пачек','12 packs in stock')}</span></div>
  </div>
  <div class="lab-qty"><span>${t('Количество пачек','Packs to order')}</span><div>
   ${interactive(`data-change="-1" aria-label="${t('Убрать пачку','Remove a pack')}"`,'−')}
   <output data-packs>8</output>
   ${interactive(`data-change="1" aria-label="${t('Добавить пачку','Add a pack')}"`,'+')}
  </div></div>
  <div class="quick-qty" role="group" aria-label="${t('Пробный тираж','Sample quantities')}">${interactive('data-qty="8" aria-pressed="true"',t('8 пачек','8 packs'))}${interactive('data-qty="15" aria-pressed="false"',t('15 пачек','15 packs'))}</div>
  <div class="paper-progress" aria-live="polite" aria-atomic="true">
   <div><b>${t('Сайт','Website')}</b><span data-web></span></div>
   <div><b>CRM</b><span data-crm></span></div>
   <div><b>1C</b><span data-stock></span></div>
   <div><b>Telegram</b><span data-alert></span></div>
   <output data-decision></output>
  </div>
  <div class="lab-options">${interactive('data-process',t('Проверить заказ','Check order'))}${interactive('data-reset',t('Сбросить','Reset'))}</div>
  <small>${t('Демонстрация на тестовых данных. Резерв и уведомления только на этом экране.','Sample data only. Reservations and notifications are simulated on this screen.')}</small>
 </div>`
}
function knowledge(){
 const items=[
  [t('Что выбрать для чтения?','Which light works for reading?'),t('Для чтения подойдёт Beam Mini. Поверните плафон так, чтобы свет падал на страницу.','Beam Mini suits reading. Tilt the shade to direct light onto the page.'),t('Каталог · Beam Mini','Catalogue · Beam Mini'),t('Настольный светильник. Поворотный плафон, направленный свет, 2 700 К. Для чтения у кровати.','Table lamp. Adjustable shade, directed light, 2,700 K. For reading by the bed.')],
  [t('Когда привезут заказ?','When will my order arrive?'),t('Курьер по городу доставит заказ за два рабочих дня после оплаты. Для других адресов срок уточнит консультант.','City delivery takes two business days from payment. Ask a consultant about other locations.'),t('Справочник · Доставка','Handbook · Delivery'),t('Курьер по городу — два рабочих дня с момента оплаты. Доставка в другие города по согласованию.','City courier delivery within two business days of payment. Other cities by arrangement.')],
  [t('Будет скидка за объём?','Is there a bulk discount?'),t('В материалах нет условий оптовой скидки. Передать запрос менеджеру и уточнить количество светильников.','The materials do not cover volume discounts. Ask for the quantity and refer the request to sales.'),t('Нужна проверка','Requires review'),t('Проверены каталог и справочник доставки. Правила скидок отсутствуют.','The catalogue and delivery guide have been checked. Neither contains a discount policy.')]
 ];
 return `<div class="lab knowledge" data-example>
 ${subhead('LUMO',t('Рабочее место консультанта','Advisor workspace'))}
 <strong>${t('Вопрос покупателя','Customer question')}</strong>
 <div class="doc-buttons">${items.map(([a],i)=>interactive(`data-pick="${i}" aria-pressed="${i===0}"`,a)).join('')}</div>
 <div aria-live="polite">${items.map(([,answer,source,body],i)=>`<div data-variant="${i}" ${i?'hidden':''}>
 <span>${i===2?t('Задача менеджеру','Task for sales'):t('Черновик ответа','Draft response')}</span>
 <strong>${answer}</strong>
 <details><summary>${source}</summary><span>${body}</span></details></div>`).join('')}</div>
 <small>${t('Демонстрация на примере двух документов LUMO.','Demonstration based on two sample LUMO documents.')}</small>
 </div>`
}
export function automationDemo(id){
 if(id==='lumo-chat')return assistant();
 if(id==='lumo-knowledge')return knowledge();
 if(id==='pulp-order')return pipeline();
 return ''
}
export function automationShowcase(){
 const cases=[['lumo',t('Подбор лампы в чате','Choose a lamp in chat'),t('Напишите, для чего нужен свет и сколько готовы потратить. Проверьте, как помощник реагирует на уточнение бюджета.','Tell the assistant what you need a light for and how much you can spend. Then try changing the budget.'),assistant()],['pulp',t('От сайта до склада','From shop to warehouse'),t('Запустите один заказ дважды. Затем закажите больше бумаги, чем есть на складе, и посмотрите, какую задачу получит менеджер.','Run one order twice. Then order more paper than is available and see which task the sales team receives.'),pipeline()]];
 return `<section class="section lab-study" id="example"><h2>${automationService.showcase}</h2><div class="demo" data-demo>
 <div class="pills" role="group" aria-label="${automationService.showcase}">${automationService.demo.map(([label],i)=>interactive(`class="pill" data-screen="${i}" aria-pressed="${i===0}"`,label)).join('')}</div>
 ${cases.map(([id,title,copy,ui],i)=>`<div class="lab-scene" data-panel="${i}" ${i?'hidden':''}>
  <div class="example-copy"><h3>${title}</h3><p>${copy}</p><a class="under" href="/projects/${id}/">${t('Концепт '+id.toUpperCase(),id.toUpperCase()+' concept')}</a></div>
  ${ui}</div>`).join('')}</div></section>`
}

