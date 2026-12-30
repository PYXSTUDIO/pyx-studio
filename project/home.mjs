import {studioSteps} from './handheld.mjs';
import {groups} from './offers.mjs';
import {automationService} from './automation.mjs';
const numberOfOffers=Object.values(groups).flat().length;
const gridIcon='<svg class="all-grid" viewBox="0 0 25 25" aria-hidden="true" fill="currentColor"><rect width="10" height="10"/><rect x="15" width="10" height="10"/><rect y="15" width="10" height="10"/><rect x="15" y="15" width="10" height="10"/></svg>';
import {feature,featured,reading,reviewBlock,reel} from './showcase.mjs';
export function directory({services,media},home=false){
 const rows=Object.entries(services);
 const mobileLabels={websites:'Сайты',style_logo:'Брендинг',ux_ui:'UX/UI',packages:'Упаковка',automation:'ИИ и автоматизация'};
 if(home)rows.unshift(['all',{name:'Все'}]);
 const gallery=(key,s,eager=false)=>key==='all'
  ?`<span class="all-preview">${['iceflow','xp-display','mario-model','sloi'].map(image=>media(image,{small:true})).join('')}</span>`
  :media(s.image,{small:true,eager});
 return `<div class="service-directory ${home?'services-home':'services-index'}">
  <div class="spotlight" aria-hidden="true">${rows.map(([k,s],i)=>`<div class="shot" data-shot="${k}" ${i===0?'data-visible':''}>${gallery(k,s,!home&&i===0)}</div>`).join('')}</div>
  <div class="offer-links">${rows.map(([k,s],i)=>`<a href="/${k==='all'?'services':k}/" data-shot-key="${k}" ${k==='all'?`aria-label="Все ${numberOfOffers} услуг"`:''} ${i===0?'data-visible':''}><div><h2>${k==='all'?`${gridIcon}<span>${s.name}</span><sup>${numberOfOffers}</sup>`:`<span class="long-label">${s.name}</span><span class="phone-only tile-label">${mobileLabels[k]}</span>`}</h2>${s.note?`<p>${s.note}</p>`:''}</div><span class="mobile-cover" aria-hidden="true">${gallery(k,s)}</span></a>`).join('')}</div>
 </div>`;
}
const partners=[['chudo','Маленькое чудо'],['bck','ВСК'],['niyat','НИЯТ'],['gs','Good Start'],['kupibilet','Купибилет']];
export const studioFAQ={
  tasks:['Какие задачи вы берёте?','Разрабатываем сайты и интерфейсы, создаём айдентику и упаковку. Подключаем ИИ-ассистентов, чат-ботов и настраиваем обмен данными с CRM и 1С.'],
  industries:['С какими отраслями вы работаете?','Среди наших проектов есть сайт архитектурного бюро, магазин одежды, каталог недвижимости, логотип магазина электроники и айдентика фитнес-студии.'],
  pricing:['От чего зависит стоимость?','Для сайта важны число разных типов страниц, сценарии и интеграции. Для брендинга — состав носителей. На старте уточняем объём работ, бюджет и важные даты.'],
  responsive:['Делаете ли вы адаптивные сайты?','Да. Мы продумываем, как на небольшом экране будут работать меню, фильтры, карточки и формы. Перед запуском проверяем основные действия на разных устройствах.'],
  international:['Работаете ли вы с зарубежными клиентами?','Да. Например, для греческого застройщика Miracon мы сделали сайт на английском и греческом языках. Отдельно проверили, как в обоих языках читаются заголовки и подписи кнопок.']
};
const common=[
 studioFAQ.tasks,
 automationService.questions[1],
 studioFAQ.industries,
 ['Как начать сотрудничество?','Опишите проект в нескольких предложениях. Добавьте ссылку на текущий сайт или фотографии продукта, если они есть. Мы уточним задачу и предложим первый этап.'],
 studioFAQ.pricing,
 ['Кто будет обновлять сайт после запуска?','Вы сможете менять тексты и фотографии в админ-панели. Мы настраиваем её для каждого сайта и первый месяц после запуска поддерживаем сайт бесплатно.'],
 studioFAQ.responsive,
 studioFAQ.international
];
export function landing(api){
 const {faqs,go,direct,media}=api;
 return `${feature()}${featured(media,api.motion,true)}
  <section class="section" id="services"><div class="section-top"><h2>Услуги</h2></div>
    ${directory(api,true)}
  </section>
  <section class="section" id="partners"><div class="section-top"><h2>Партнёры</h2></div>
    <div class="logo-window"><div class="logo-ribbon" id="ribbon">${[0,1].map(n=>`<div class="partners" ${n?'aria-hidden="true"':''}>${partners.map(([file,name])=>`<img loading="lazy" src="/pyx-assets/partner-${file}.png" alt="${n?'':name}">`).join('')}</div>`).join('')}</div></div><div class="partner-facts" hidden></div>
  </section>
  ${reviewBlock}${reading()}
  <section class="home-contact section" id="contacts">
   <div class="section-aside"><h2>Обсудим ваш проект?</h2><p>Пришлите ссылку или кратко опишите задачу. Мы уточним состав работ и предложим следующий шаг.</p><button class="phone-only brief-toggle" type="button" aria-controls="brief" aria-expanded="false" hidden>Заполнить бриф</button>${direct()}</div>
   <div>${api.briefFields()}</div>
  </section>
  ${api.draftDialog()}
  <section class="section split" id="faq"><div class="section-aside"><h2>Часто задаваемые вопросы</h2><div class="question-actions"><a class="under" href="#brief">Задать вопрос</a><a class="quiet-action" href="/faq/">Все вопросы</a></div></div>${faqs(common,'home-questions')}</section>`;
}
export function about({email,media,nextRows,direct,display,go,projects}){
 // Generate the local editor from the same catalogue as the public pages.
 const catalogue={
  projects:Object.fromEntries(Object.entries(projects).map(([id,p])=>[id,p.name])),
  packages:Object.fromEntries(Object.entries(groups).map(([key,items])=>[key,items.map(item=>item.title)]))
 };
 return `<section class="identity-intro">
   ${display('О студии')}
   <div class="studio-first">
    <div class="studio-copy"><h2>Мы — студия дизайна, разработки и автоматизации.</h2>
      <p class="studio-intro">Создаём сайты, интерфейсы и айдентику. Подключаем чат-ботов, ИИ-ассистентов и системы учёта. <span>Можно прийти к нам с идеей нового продукта или с конкретной задачей для уже работающего бизнеса.</span></p>
      <p class="studio-remote">Работаем онлайн. На старте договариваемся, как будем показывать макеты, собирать обратную связь и принимать решения.</p>
      <div class="pitch-actions">${go('/contacts/','Обсудить проект','accent')}<a class="quiet-action" href="/projects/">Все проекты</a></div>
    </div>
    <div class="studio-show">${reel(true)}</div>
   </div>
 </section>
 <section class="section split person" hidden data-person><div><h2>Кто ведёт проект</h2><img hidden alt="" loading="lazy"></div><div data-person-text></div></section>
 <section class="split section"><h2>Как строим работу</h2>${studioSteps('about',[
    ['Сначала задача','Просим показать продукт и рассказать о клиентах. Вместе определяем, каким должен быть результат и как его проверить.'],
    ['Затем проверка на примерах','Для сайта собираем прототип ключевого пути. Знак проверяем в реальном масштабе — на этикетке, вывеске или экране.'],
    ['После запуска','Передаём команде материалы для ежедневной работы. В зависимости от проекта это могут быть правила оформления, исходники или инструкция по обновлению сайта.']
  ])}</section>
 ${reviewBlock}
 <section class="section split" id="requisites"><div><h2>Реквизиты компании</h2></div>
  <div class="requisite-data">
   <dl id="company-list" hidden></dl>
   <p id="request-info">Чтобы получить реквизиты для договора или счёта, <a class="under" href="mailto:${email}?subject=Реквизиты%20PYX%20Studio">напишите нам</a>.</p>
   <button id="copy-company" class="pill" hidden type="button">Скопировать реквизиты</button>
   <button id="export-company" class="pill" hidden type="button">Скачать карточку</button>
   <span role="status" id="company-status"></span>
  </div>
 </section>
 <section class="section split" id="studio" hidden>
   <div><h2>Материалы студии</h2><p>Заполните только подтверждённые сведения. Пустые блоки скрыты. Черновик остаётся на устройстве.</p><p>Чтобы опубликовать изменения, скачайте файл и замените им pyx-assets/studio.js на хостинге.</p><a class="under" href="#edit">Заполнить реквизиты</a></div>
   <form id="studio-form" autocomplete="off" data-catalogue="${JSON.stringify(catalogue).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')}"><div id="studio-fields"></div><div class="pills"><button class="pill accent" type="submit">Скачать studio.js</button><button type="button" class="under" id="reset-studio">Сбросить черновик</button></div><p class="form-detail" id="studio-status" role="status"></p></form>
 </section>
 <section class="section split" id="edit" hidden><div><h2>Заполнить реквизиты</h2>
  <p>Здесь можно проверить вид карточки. Черновик хранится только в этом браузере.</p>
  <p>Для публикации скачайте файл company.js и замените им одноимённый файл в папке pyx-assets на своём сайте. Пустые строки будут скрыты.</p><a class="under" href="#studio">Команда, отзывы и цены</a>
  </div><form id="company-form" autocomplete="off">
    <div class="company-fields"></div>
    <div class="pills"><button class="pill accent" type="submit">Посмотреть карточку</button>
    <button class="pill" type="button" id="download-company">Скачать company.js</button>
    <button class="under" type="button" id="reset-company">Сбросить черновик</button></div>
    <p class="form-detail" role="status" id="edit-status"></p>
  </form></section>
 <section class="section split"><h2>Связаться</h2>${direct()}</section>
 ${nextRows('Познакомиться ближе',[['/projects/','Проекты'],['/services/','Услуги'],['/faq/','Частые вопросы']])}`;
}
