import {automationTopics,automationDemo} from './automation.mjs';
import {siteStrip} from './casebooks.mjs';
import {topicArt} from './handheld.mjs';
import {services,projects} from './content.mjs';
import {caseFigure,choice,hero,brandTitle,realty} from './details.mjs';
import {floorPlans} from './showcase.mjs';
export const translations={};
const t=s=>{const [key,en]=s.split('|'); if(!en)throw Error(key);translations[key]=en;return key};
const topic=(slug,id,cover,demo,copy)=>{
 const [title,lead,a,b,c,story,prep,q,answer]=copy.trim().split('\n').map(t);
 if(!answer)throw Error(slug);
 translations[title+' — PYX Studio']=translations[title]+' — PYX Studio';
 return {slug,id,cover,demo,title,lead,items:[a,b,c],story,prep,q,answer};
};
export const groups={
websites:[
topic('property','miracon','mir-villa','plans',`
Сайт одного дома|Single property website
Покажем будущему владельцу, как устроен дом, что видно из окон и как записаться на просмотр.|Show buyers the layout, the view and how to book a viewing.
Страница дома с видами участка, фасадом и картой.|A property page with exterior views, grounds and location.
Планы этажей с возможностью рассмотреть комнаты крупнее.|Floor plans with zoom for room details.
Форма записи на просмотр с выбранным вариантом дома.|A viewing request form with the selected home.
Выберите площадь виллы и откройте нужный этаж, чтобы рассмотреть расположение комнат.|Choose a villa size and open a floor plan to see the rooms.
Пришлите планы, фотографии или рендеры и точку на карте. Уточните, нужны ли второй язык и виртуальный тур.|Send plans, photos or renders, and a map pin. Tell us if you need a second language or a virtual tour.
Можно запустить сайт до конца стройки?|Can we launch before construction is complete?
Да. Сначала покажем визуализации и этап строительства. Предусмотрим место для новых фотографий.|Yes. We can start with renders and construction progress and leave room for new photos.
`),
topic('developer','miracon','mir-beach','mir-selector',`
Каталог застройщика|Property catalogue
Поможем покупателю сравнить объекты в разных районах, выбрать планировку и передать вопрос менеджеру.|Help buyers compare developments, choose a layout and speak to a sales contact.
Каталог с фильтрами по расположению, площади и другим параметрам.|A directory with location, size and other filters.
Карточка объекта с планировками и формой запроса.|A property page with floor plans and an enquiry form.
Обновление цен и статусов вручную или через интеграцию с CRM.|Manual updates or CRM integration for prices and availability.
На сайте Miracon выбор начинается с места. Сравните, как меняется карточка при переключении между побережьем и городом.|On Miracon, the first decision is location. Switch between coast and city to compare property details.
Понадобятся пример выгрузки, количество объектов и список языков. Для импорта проверим, какие поля доступны в CRM.|Share a sample export, property count and languages. We will check the available CRM fields.
Можно начать без подключения CRM?|Can we launch without a CRM?
Да. Если объектов немного, менеджер может менять данные через панель управления. Для будущего импорта заранее согласуем названия полей.|Yes. A small portfolio can be maintained in the admin panel. We can agree on field names for a later import.
`),
topic('store','mario-mikke','mario-model','shopping',`
Интернет-магазин|Online store
Соберём путь от поиска товара до подтверждения заказа. Свяжем витрину с оплатой, доставкой и складским учётом.|Build a complete shopping journey and connect your store to payments, delivery and inventory.
Каталог с фильтрами и карточки с выбором варианта товара.|Filtered listings and product pages with variant selection.
Корзина с изменением количества и пересчётом стоимости.|An editable basket with updated totals.
Подключение согласованных способов доставки и оплаты, проверка тестового заказа.|Agreed shipping and payment integrations, verified with a test order.
Сравните три экрана магазина Mario Mikke. Важно, чтобы покупатель мог проверить выбранный размер и цвет до оплаты.|Compare three screens from Mario Mikke. Customers should be able to check their size and colour before payment.
Пришлите пример карточки товара, список способов оплаты и сведения о складе и 1С.|Send a sample product, payment options and details of your inventory system.
Сохранится ли каталог при переезде?|Can we migrate an existing catalogue?
Проверим выгрузку на нескольких товарах со сложными вариантами, затем согласуем перенос остальных позиций и старых ссылок.|We test a sample export with complex variants before planning the remaining items and redirects.
`),
topic('landing','miracon','mir-lounge','mir-languages',`
Лендинг|Landing page
Соберём одну страницу для одного предложения. Покажем продукт, условия и следующий шаг для клиента.|Present a single offer, explain its terms and make the next step clear.
Прототип страницы с учётом источника переходов из рекламы.|A prototype built around the ad that brought visitors to your page.
Адаптивная вёрстка с примерами и ответами на вопросы.|Responsive layout with examples and answers.
Короткая форма с проверкой заполнения и сообщением об отправке.|A short validated form with confirmation.
На первом экране Miracon фотография объекта работает вместе с коротким заголовком. Переключите язык, чтобы сравнить длину строк.|The opening of Miracon pairs property photography with a short headline. Switch languages to compare the line lengths.
Нужны описание предложения, фотографии и примеры объявлений. Уточните, куда должны поступать обращения.|Send the offer description, photos and sample ads. Tell us where enquiries should go.
Когда одной страницы мало?|When is a single page too short?
Если у товаров разная аудитория или посетителю нужно сравнить много вариантов, удобнее разделить предложения и добавить каталог.|If products serve distinct audiences or visitors compare many options, separate pages and a catalogue work better.
`),
topic('corporate','arh','arh-room','arh-pages',`
Корпоративный сайт|Corporate website
Свяжем услуги компании с портфолио и понятным способом обратиться к нужному специалисту.|Connect your capabilities to relevant work and make it easy to reach the right specialist.
Карта разделов на основе частых вопросов клиентов.|A site map shaped by your clients’ questions.
Шаблоны услуг, кейсов и новостей с перекрёстными ссылками.|Service, work and news templates with contextual links.
Система управления и инструкция для самостоятельного добавления проектов.|A content management system and instructions for adding projects.
С бюро ARH можно знакомиться через галерею зданий или сразу перейти к услуге. Сравните структуру этих двух страниц.|Visitors can discover ARH through its portfolio or go straight to a service. Compare the structure of both pages.
Покажите действующий сайт, перечень услуг и один типовой кейс. Отметьте, какие разделы редакторы будут обновлять сами.|Send your existing site, services and a typical case study. Identify which sections editors will maintain.
Можно перенести старые статьи?|Can existing articles be migrated?
Да. Перенесём пробный материал и подготовим перенаправления для изменившихся адресов.|Yes. We migrate a sample article and prepare redirects for changed URLs.
`)],
style_logo:[
topic('logo','nastoyashchiy-pozitiv','positive-bag','positive-sizes',`
Логотип|Logo design
Нарисуем знак и написание названия. Проверим, как они выглядят на вывеске, в аватаре и на чеке.|Create a symbol and wordmark, then test them on signage, a profile image and a receipt.
Основная и компактная версии логотипа.|Primary and compact logo versions.
Цветной и одноцветный варианты для светлого и тёмного фона.|Colour and monochrome variants on light and dark backgrounds.
Исходники SVG и PDF, изображения PNG и памятка по размещению.|SVG, PDF and PNG assets with placement guidance.
У магазина длинное название. В аватаре его заменяет пакет с улыбкой. Переключите размер и проверьте, как читается знак.|The shop has a long name. A smiling bag replaces it in the avatar. Change the size to check its legibility.
Пришлите точное написание названия, описание продукта и три места, где покупатель чаще всего увидит логотип.|Send the exact spelling of the name, your product and three key applications.
Можно сохранить старый знак?|Can we keep our old symbol?
Да. Определим узнаваемые детали и покажем старую и обновлённую версии рядом в одном масштабе.|Yes. We identify familiar details and compare the old and revised designs side by side at the same size.
`),
topic('identity','iceflow','iceflow','iceflow-sign',`
Фирменный стиль|Visual identity
Свяжем логотип, шрифт, цвет и графику так, чтобы клиент узнавал бренд и в ленте, и в пространстве магазина.|Bring logo, typography, colour and graphics together so customers recognise the brand in a social feed and in store.
Знак, шрифтовая часть и цветовая палитра.|Symbol, wordmark and colour palette.
Правила композиции, работы с фотографиями и графикой.|Composition, photography and graphic treatments.
Редактируемые шаблоны для согласованных носителей.|Editable templates for agreed applications.
В логотипе ICEFLOW цветок занимает место буквы O. На визуализации вывески видно, как тонкие линии читаются на тёмной стене.|A flower replaces the O in ICEFLOW. The sign mockup shows how fine lines read against a dark wall.
Покажите действующие материалы бренда и перечислите ближайшие задачи, например оформление магазина или запуск соцсетей.|Share your current materials and upcoming needs such as a shop opening or social media launch.
Нужно ли менять готовый логотип?|Does the existing logo have to change?
Можем сохранить его и разработать остальные элементы вокруг него. Сначала проверим качество исходника.|We can keep it and develop the rest of the identity around it. We first review the source files.
`),
topic('brandbook','iceflow','iceflow-sign','iceflow',`
Брендбук|Brand guidelines
Соберём правила и файлы бренда в одном руководстве для вашей команды, дизайнеров и типографии.|A shared reference for your internal team, designers and printers.
Проверенные файлы знака, палитры и шрифтов.|Verified logo files, colours and typography.
Правила размещения и типичные ошибки на примерах.|Examples of placement and common mistakes.
Руководство в PDF и архив исходников для печати и экрана.|An indexed PDF and a folder of print and digital assets.
Тонкие штрихи знака ICEFLOW показывают, почему для тиснения в брендбуке нужны отдельные ограничения по размеру.|The fine strokes of ICEFLOW illustrate why an embossing guide needs its own minimum size rules.
Пришлите актуальные макеты и вопросы, с которыми подрядчики часто обращаются к вашей команде.|Share your current layouts and recurring questions from suppliers.
Нужно описывать все возможные носители?|Does the guide have to cover every application?
Начнём с тех, которыми команда пользуется каждую неделю. Для остальных дадим общие принципы.|We start with what the team uses every week and include broader principles for the rest.
`)],

ux_ui:[
topic('audit','mario-mikke','mm-range','shopping',`
Аудит интерфейса|UX audit
Разберём задачу пользователя, найдём лишние шаги и предложим правки в порядке приоритета.|Review a user task, identify unnecessary steps and prioritise changes.
Карта пути с отметками, где приходится возвращаться или повторять действие.|A map of repeated actions and backtracking.
Снимки экранов с комментариями к каждой проблеме.|Screenshots annotated with specific findings.
Список рекомендаций и способы проверить результат.|Prioritised recommendations and how to evaluate them.
Пример пути на экранах магазина. При проверке заказа важно понять, видны ли выбранные размер и цвет до перехода к оплате.|An example shopping journey. One useful check is whether the selected size and colour remain visible before payment.
Достаточно ссылки на продукт и описания проблемного шага. Если есть статистика, пригодятся обезличенные данные по этому сценарию.|Start with a link and the problem step. Anonymised usage data is useful when available.
Что можно проверить без аналитики?|What can you check without analytics?
Проверим навигацию, состояния экранов, формы и сообщения об ошибках. Подскажем, какие события измерять после запуска.|We review navigation, screen states, forms and error messages, then suggest what to measure.
`),
topic('prototype','xport','xp-mobile','xp-catalog',`
Прототип и дизайн|Prototyping and UI design
Соберём кликабельный прототип сайта или приложения и подготовим экраны для разработки.|Create an interactive website or app prototype and prepare the screens for engineering.
Карта экранов для разных ролей пользователей.|A screen map for different user roles.
Прототип в Figma с переходами между основными шагами.|A Figma prototype linking key steps.
Макеты для разных устройств и описание состояний загрузки и ошибки.|Responsive layouts with loading and error states.
В XPORT байеров можно найти в каталоге и личных рекомендациях. Единая структура карточек помогает сравнить условия.|XPORT lists buyers in its directory and personal recommendations. A shared card structure makes terms easy to compare.
Расскажите, кто будет пользоваться продуктом и какое действие важнее всего. Отметьте платформы и технические ограничения.|Describe the users, key task, platforms and known technical constraints.
Можно проверить идею до вёрстки?|Can we test an idea before coding?
Да. Ключевые шаги можно пройти в прототипе без подключения к рабочей базе и показать этот сценарий пользователям.|Yes. You can try the key steps without a production database and show the flow to prospective users.
`),
topic('design-system','xport','xp-display','xp-mobile',`
Дизайн-система|Design system
Приведём повторяющиеся части продукта к общим правилам и соберём библиотеку компонентов в Figma.|Standardise recurring parts of a product and build a component library in Figma.
Набор цветов, текстовых стилей и отступов.|Colour, type and spacing styles.
Поля, кнопки и карточки со всеми нужными состояниями.|Inputs, buttons and cards in the required states.
Пример сборки экрана и правила обновления библиотеки.|A sample screen and instructions for maintaining the library.
На экранах входа и регистрации повторяются поля и кнопки. Это пример элементов, для которых удобно задать состояния один раз.|Sign-in and registration reuse inputs and buttons. A shared definition of their behaviour saves work.
Понадобятся типовые экраны, текущая библиотека, если она есть, и список платформ.|Share representative screens, your current library and target platforms.
Входит ли библиотека компонентов в коде?|Does this include a coded component library?
Базовый результат — библиотека в Figma с документацией. Разработку компонентов в коде оценим отдельно.|The core delivery is a Figma library with documentation. Coded components are estimated separately.
`)],
packages:[
topic('product','sloi','sloi','sloi-campaign',`
Упаковка одного продукта|Single product packaging
Спроектируем упаковку для одного продукта, от выбора главной надписи до файла на развёртке типографии.|Design a pack for one product, from the front panel message to print artwork on a dieline.
Композиция лицевой стороны с названием и ключевыми свойствами.|Front panel with the name and key product attributes.
Раскладка текстов и штрихкода с учётом швов и сгибов.|Copy and barcode placement around seams and folds.
Макет с проверенными вылетами, красками и слоями для печати.|Print artwork with verified bleed, colours and layers.
В концепции SLOI волны с пачки переходят на уличный плакат. Так можно проверить, узнаётся ли продукт в рекламе.|In the SLOI concept, the waves on the pack continue onto a poster to test recognition in advertising.
Нужны размеры, материал, тексты и требования типографии. Если развёртки ещё нет, укажите, какую форму рассматриваете.|We need dimensions, material, approved copy and print specifications. If you have no dieline yet, describe the pack shape.
Можно начать, пока типография не выбрана?|Can we begin before choosing a printer?
Да. Сначала согласуем идею и порядок чтения. Финальный файл подготовим после получения точной развёртки.|Yes. We can agree on the concept and reading order first and finish the artwork once we have a confirmed dieline.
`),
topic('range','sloi','sloi-campaign','sloi',`
Линейка товаров|Product range
Зададим общий вид серии и различия, по которым покупатель быстро найдёт свой вкус, состав или объём.|Create a recognisable range and help shoppers spot the right flavour, formula or size.
Матрица вариантов с размерами и текстами.|An overview of variants, sizes and copy.
Общий шаблон с правилами выбора цвета и графики.|A shared template with rules for colour and illustration.
Печатный макет для каждой позиции из согласованного списка.|Print artwork for each item in the agreed range.
В концепции SLOI три пачки кофе объединены знаком и рисунком волн. На общей фотографии видно, что меняется от сорта к сорту.|The SLOI concept connects three coffee packs through a wordmark and wave pattern. The lineup shows which elements change for each variety.
Пришлите таблицу товаров и развёртки по форматам. Отметьте, какие позиции выходят первыми.|Send a product list and dielines for each size. Highlight the launch items.
Как добавить новый вкус после запуска?|How do we add a new flavour later?
Оставим шаблон и правила выбора цвета и подписи. Новый вариант сначала проверим в общей выкладке.|We provide a template and rules for colours and naming. The new variant is checked in the full lineup.
`),
topic('label','sloi','sloi','sloi-palette',`
Дизайн этикетки|Label design
Разместим название, состав и служебную информацию так, чтобы их было удобно читать на банке, бутылке или пакете.|Make the name, ingredients and product information easy to read on a jar, bottle or pouch.
Размер и форма этикетки с учётом изгиба поверхности.|Label size and shape adjusted to the curvature of the container.
Проверка читаемости самого длинного названия в реальном масштабе.|A legibility check using the longest name at print size.
Готовый макет с контуром реза на отдельном слое.|Production artwork with the cut line on a separate layer.
Варианты цвета и графики из концепции SLOI. Для небольшой этикетки проверяем, различаются ли они при уменьшении.|Colour and pattern variations from the SLOI concept. For a small label we test whether they remain distinct at a reduced size.
Пришлите фото тары с размерами, контур этикетки и утверждённые тексты. Уточните материал и способ печати.|Send photos and dimensions of the container, the label outline and approved copy. Specify the material and printing process.
Вы работаете с готовой формой этикетки?|Can you use an existing label shape?
Да. Запросим у типографии рабочий контур и сохраним согласованные размеры.|Yes. We request the cutting template from your printer and keep the approved dimensions.
`)],
automation:automationTopics(topic)};
const order={websites:[3,4,2,0,1],style_logo:[0,1,2],ux_ui:[0,1,2],packages:[0,2,1],automation:[0,1,2,3,4]};
const path=(k,i)=>'/'+k+'/'+groups[k][i].slug+'/';
const quote=(k,i)=>'/contacts/?service='+k+'&amp;scope='+i;
const plus='<i aria-hidden="true" class="case-more"></i>';
export const presets=Object.fromEntries(Object.entries(groups).map(([k,a])=>[k,a.map(o=>[o.title])]));


// In-frame previews use the original full-height layouts when available.
export function motion(id,media){
 const image=file=>`<img loading="lazy" decoding="async" alt="" src="/pyx-assets/${file}">`;
 const contents={
  talve:()=>siteStrip('talve',media),bend:()=>siteStrip('bend',media),
  arh:()=>image('arh.avif'),xport:()=>image('xport.avif'),
  miracon:()=>hero()+realty(false).replace(/<a [^>]+>(.*?)<\/a>/g,'<span class="m-link">$1</span>')+image('mir-hero.webp'),
  'mario-mikke':()=>image('mm-range.webp')+image('catalog.webp')+image('product.webp')
 };
 if(!contents[id])return '';
 return `<div class="page-scroll run-${id}" aria-hidden="true"><div class="page-strip">${contents[id]()}</div></div>`
}
const coverMap={websites:'xp-display',style_logo:'iceflow',ux_ui:'xp-mobile',packages:'sloi',automation:'lumo'};
const caseMap={websites:'xport',style_logo:'iceflow',ux_ui:'xport',packages:'sloi',automation:'lumo'};
const open=(key,media,i)=>`<a class="open-group" href="/${key}/">
 <div class="tile-visual">${media(coverMap[key],{eager:i<2,small:true})}${key==='websites'?motion('xport',media):''}</div>
 <div><h2>${services[key].name}</h2>${plus}</div></a>`;
export function catalogue(media){
 return `<div class="catalogue-title"><h1>Услуги</h1><p>Выберите направление или перейдите сразу к конкретной услуге.</p></div>
 <div class="service-catalogue">${Object.keys(groups).map((key,i)=>`<section class="service-group" id="${key}">
  ${open(key,media,i)}
  <div class="topic-links">${order[key].map(j=>`<a href="${path(key,j)}">${groups[key][j].title}</a>`).join('')}</div>
 </section>`).join('')}</div>`
}
function crumb(key,detail=false){
 return `<nav class="crumb" aria-label="Навигация по услугам"><a href="/services/">Услуги</a><span aria-hidden="true">/</span>${detail?`<a href="/${key}/">${services[key].name}</a>`:`<span aria-current="page">${services[key].name}</span>`}</nav>`
}
const sites=[['arh','ARH','arh-cover','arh-first'],['xport','XPORT',null,'xport-top'],['miracon','Miracon','mir-beach','mir-hero']];
const phone=(id,media)=>{
 if(id==='miracon')return `<div class="handset villa">${media('mir-villa')}${brandTitle}<div lang="en">Kriopigi<br>Villas<small>Halkidiki, Greece</small></div></div>`;
 if(id==='arh')return `<div class="handset arch"><strong>ARH</strong>${media('arh-gallery')}</div>`;
 return `<div class="handset buyer">${media('xp-mobile')}</div>`
};
function webCover(media,go){
 return `<div class="web-intro" data-showcase>
  <div class="web-backdrop" aria-hidden="true">${sites.map(([id,,bg],i)=>`<div class="ambience bg-${id}" data-ambient="${id}" ${i?'hidden':''}>${bg?media(bg,{eager:!i}):''}</div>`).join('')}</div>
  <div class="pitch">
   ${crumb('websites')}
   <h1 class="service-heading"><span>Разработка</span> <span>сайтов</span></h1>
   <p>Создаём сайты с удобной админ-панелью. Показываем, как обновлять контент, и бесплатно поддерживаем сайт первый месяц после запуска.</p>
   <div class="pitch-actions">${go('/contacts/?service=websites','Обсудить сайт','accent')}<a class="quiet-action" href="#scope">Выбрать формат</a></div>
  </div>
  <div class="web-demos">
   <div class="web-previews" aria-live="polite">
   ${sites.map(([id,name,,art],i)=>`<a id="show-${id}" class="web-mockup" data-scene="${id}" href="/projects/${id}/" ${i?'hidden':''}>
    <div class="interface-study" aria-hidden="true">
     <div class="web-window"><div class="window-glass">${id==='miracon'?hero(false,false):media(art,{small:id==='xport'})}${motion(id,media)}</div></div>
     ${phone(id,media)}
    </div>
    <div class="open-case"><span>Смотреть кейс</span><span class="case-caption">${name}</span>${plus}</div>
   </a>`).join('')}
   </div>
   <div class="work-tabs" role="group" aria-label="Выбрать сайт">${sites.map(([id,name],i)=>`<button type="button" aria-controls="show-${id}" aria-pressed="${!i}" data-choose="${id}">${name}</button>`).join('')}</div>
  </div>
 </div>`;
}
const leads={
 automation:[services.automation.name,services.automation.headline,'Обсудить задачу'],
 style_logo:['Брендинг','Создаём логотип, подбираем шрифты и цвет. Показываем, как стиль работает на упаковке, вывеске и экране.','Обсудить бренд'],
 ux_ui:['Дизайн интерфейсов','Проверяем, где люди теряются в продукте. Проектируем сценарии и собираем экраны для разработки.','Обсудить интерфейс'],
 packages:[t('Дизайн упаковки|Packaging design'),'Помогаем заметить товар на полке и отличить один вариант от другого. Готовим макеты под требования типографии.','Обсудить упаковку']
};
function artwork(id,cover,media,scroll=true){
 return `<a class="lead-work" href="/projects/${id}/">
  <div class="sample-art art-${cover}">${media(cover,{eager:true,small:true})}${scroll?motion(id,media):''}</div>
  <div class="sample-credit"><span>${projects[id].concept?'Концепт':'Проект'} <strong>${projects[id].name}</strong></span>${plus}</div></a>`
}
export function introduction(key,media,go){
 if(key==='websites')return webCover(media,go);
 const [title,desc,label]=leads[key];
 return `<div class="category-lead lead-${key}"><div class="pitch">${crumb(key)}
  <h1 class="service-heading">${title}</h1><p>${desc}</p>
  <div class="pitch-actions">${go('/contacts/?service='+key,label,'accent')}${key==='automation'?'<a class="quiet-action" href="#example">Попробовать демо</a>':'<a class="quiet-action" href="#scope">Все варианты</a>'}</div>
 </div>${artwork(caseMap[key],coverMap[key],media)}</div>`
}
export function formatList(key){
 return `<section class="section split formats" id="scope"><h2>${({websites:'Какой сайт вам нужен?',style_logo:'Что нужно бренду?',ux_ui:'Какую задачу решаем?',packages:'Что будем оформлять?',automation:'Что автоматизируем?'})[key]}</h2>
  <div class="format-options" data-rail="formats">${order[key].map(i=>{
   const o=groups[key][i];
   return `<div data-package="${key}-${i}" class="format-entry">
    <a class="open-format" href="${path(key,i)}">${topicArt(o.slug)}<h3>${o.title}</h3>${plus}<p>${o.lead}</p></a>
    <strong class="quote-data" hidden></strong>
    <div class="format-actions"><a class="under" href="${path(key,i)}">Подробнее</a><a href="${quote(key,i)}">Узнать стоимость</a></div>
   </div>`
  }).join('')}</div></section>`
}
function example(o,media,light){
 switch(o.demo){
 case 'plans':return floorPlans();
 case 'shopping':return choice('Путь покупателя',['Коллекция','Каталог','Карточка товара'],['mm-range','catalog','product'].map(img=>light(img)));
 default:return automationDemo(o.demo)||caseFigure(o.demo,media,light)
 }
}
export function websiteExtras(key){
 if(key!=='websites')return '';
 return `<section class="section split web-extras">
  <h2>Управление сайтом</h2>
  <div class="phone-only support-stamp"><strong>1 месяц</strong><span>бесплатной поддержки после запуска</span></div>
  <div class="step-list">
   <div><h3><span class="long-label">В каждом проекте</span><span class="phone-only">Админ-панель для каждого сайта</span></h3><p>Настраиваем админ-панель и показываем, как менять тексты и фотографии без разработчика. Первый месяц после запуска поддерживаем сайт бесплатно.</p></div>
   <div><h3><span class="long-label">Интеграции по запросу</span><span class="phone-only">1С, чаты и ИИ-ассистенты</span></h3><p>Подключаем и настраиваем 1С и другие системы учёта для обмена заказами, ценами и остатками. Можем добавить онлайн-чат или ИИ-ассистента для ответов на вопросы клиентов. <a class="under" href="/automation/">Посмотреть варианты автоматизации</a></p></div>
  </div>
 </section>`
}
export function detail(key,i,api){
 const {media,light,nextRows,faqs,go}=api;
 const o=groups[key][i],s=services[key],contact=quote(key,i),p=projects[o.id];
 const others=order[key].filter(j=>j!==i).map(j=>[path(key,j),groups[key][j].title]);
 return `<article class="sub-service" data-offer="${key}-${i}" data-package="${key}-${i}">
  <div class="category-lead topic-${o.slug}">
   <div class="pitch">
    ${crumb(key,true)}<h1 class="service-heading">${o.title}</h1><p>${o.lead}</p>
    <strong class="quote-data" hidden></strong>
    <div class="pitch-actions">${go(contact,'Узнать стоимость','accent')}<a href="#included" class="quiet-action">Что входит</a></div>
   </div>
   ${artwork(o.id,o.cover,media)}
  </div>
  <section class="section split included" id="included" data-fold><h2>Что вы получите</h2>
   <ul>${o.items.map(item=>`<li>${item}</li>`).join('')}</ul>
  </section>
  ${websiteExtras(key)}
  <section class="section study-case">
   <div class="example-copy"><h2>${p.name}</h2><p>${o.story}</p><a class="under" href="/projects/${o.id}/">${p.concept?'Смотреть концепт':'Смотреть проект'}</a></div>
   <div class="service-example">${example(o,media,light)}</div>
  </section>
  <section class="section split brief-input"><div class="section-aside"><h2>Что нужно для расчёта</h2><div class="question-actions">${go(contact,'Обсудить проект','accent')}</div></div>
   <div><p>${o.prep}</p>${faqs([[o.q,o.answer]],'question')}</div>
  </section>
 </article>
 ${api.related(key,o.id,true,o.slug)}
 ${nextRows('Другие услуги',others.concat([['/'+key+'/',s.name],['/services/','Все услуги']]))}`;
}
