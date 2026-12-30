// Изображения и интерактивные фрагменты кейсов.
const a='/pyx-assets/';
export const sources={
 'arh-cover':'arh-be.webp', 'arh-room':'arh-be.webp', 'arh-letters':'arh-be.webp',
 'arh-interiors':'arh-be.webp', 'arh-pages':'arh-be.webp', 'arh-pad':'arh-be.webp',
 'arh-gallery':'arh-be.webp', 'arh-service':'arh-be.webp',
 'mir-cover':'mir-beach.avif', 'mir-beach':'mir-beach.avif', 'mir-hero':'mir-hero.webp', 'mir-room':'mir-room.avif','mir-lounge':'mir-lounge.avif',
 'arh-system':'arh.webp', 'arh-journal':'arh.webp','arh-form':'arh.webp','arh-first':'arh.webp',
 'positive':'positive.svg','positive-icon':'positive-icon.svg'
};
export const labels={
 'arh-cover':'Логотип ARH на фоне загородного дома с бассейном',
 'arh-room':'Главная страница бюро ARH на ноутбуке в интерьере гостиной',
 'arh-letters':'Шрифты TT Autonomous и Exo 2, палитра ARH',
 'arh-interiors':'Вкладка «Интерьеры» с восемью фотографиями в галерее ARH',
 'arh-pages':'Страницы каталога проектов и архитектурного проектирования ARH',
 'arh-gallery':'Коммерческие объекты в каталоге бюро ARH',
 'arh-service':'Раздел архитектурного проектирования на сайте ARH',
 'arh-pad':'Форма связи с архитекторами ARH на экране планшета',
 'xp-display':'Главный экран XPORT и разделы сайта на трёх мониторах',
 'xp-catalog':'Каталог байеров и рекомендации в личном кабинете XPORT',
 'xp-mobile':'Вход и регистрация в XPORT на экранах смартфонов',
 'mir-cover':'Побережье и виллы Kriopigi в Халкидики', 'mir-hero':'Вид из дома на террасу у бассейна', 'mir-lounge':'Интерьер гостиной Kriopigi Villas',
 'mir-beach':'Виллы у пляжа в Халкидики','mir-city':'Дом Monastiriou 4 в Салониках','mir-cityin':'Спальня городской квартиры','mir-villa':'Фасад у бассейна','mir-room':'Гостиная с видом на террасу',
 'positive':'Логотип «Настоящий позитив»', 'positive-icon':'Белый пакет с улыбкой и плюсом на оранжевом фоне',
 'positive-bag':'Визуализация пакета со знаком «Настоящего позитива» рядом с наушниками',
 'arh-first':'Первый экран ARH с фотографией фасада дома','arh-system':'О бюро. Контрастный раздел с рассказом об ARH',
 'arh-journal':'Статьи об интерьерах и выборе дома в журнале ARH', 'arh-form':'Завершающая форма связи с архитекторами ARH'
};
export const outside=(link,title,css='under')=>`<a class="${css}" href="${link}" target="_blank" rel="noopener noreferrer">${title}</a>`;
export function choice(title,labels,displays,active=0,style=''){
 return `<div class="variations ${style}" data-example>
    <div class="pills" role="group" aria-label="${title}">${labels.map((v,i)=>`<button type="button" class="pill" data-pick="${i}" aria-pressed="${i===active}">${v}</button>`).join('')}</div>
    <div class="variants" aria-live="polite">${displays.map((v,i)=>`<div data-variant="${i}" ${style==='arh-details'&&i>0?'tabindex="0" role="region" aria-label="'+labels[i]+'"':''} ${active!==i?'hidden':''}>${v}</div>`).join('')}</div>
 </div>`;
}
const mMark=`<span class="m-logo"><img src="${a}mir-mark.svg" alt="" width="47" height="38">MIRACON</span>`;
export const hero=(gr=false,priority=false)=>`<div class="m-frame" lang="${gr?'el':'en'}">
  <img ${priority?'fetchpriority="high"':'loading="lazy"'} src="${a}mir-hero.webp" alt="">
  <div class="m-head">${mMark}<span class="m-nav">${gr?'Έργα　 Golden Visa　 Σχετικά με εμάς':'Projects　  Golden Visa　  About us　  Contacts'}</span><span class="m-lang">${gr?'EN':'ΕΛ'}</span><span class="m-contact">${gr?'Επικοινωνία':'Contact'}</span></div>
  <div class="m-body"><span>${gr?'Θεσσαλονίκη · Χαλκιδική · Ελλάδα':'Thessaloniki · Halkidiki · Greece'}</span><strong>${gr?'Πολυτελείς Κατοικίες<br>Προνομιακές Τοποθεσίες':'Premium Residences<br>Prime Locations'}</strong>
  <span class="m-cta">${gr?'Εξερευνήστε τα έργα':'Explore projects'}</span>
  <span class="m-more">${gr?'Δείτε τη Golden Visa':'Explore Golden Visa'}</span></div>
 </div>`;
export const realty=(city)=>`<div class="m-realty" lang="en"><div class="m-title">Our projects</div><p>Thessaloniki city center. Coastal residences. Premium sea view villas</p>
  <div class="m-options"><span>All</span><span class="${!city?'is-on':''}">Coastal</span><span class="${city?'is-on':''}">City</span><span>Golden Visa</span></div>
  <div class="m-product"><div><strong>${city?'Monastiriou 4 Residences':'Kriopigi Villas'}</strong><p>${city?'Thessaloniki City Center':'Kriopigi Beach, Halkidiki'}</p><p>${city?'Contemporary apartments in the centre of Thessaloniki.':'Four private villas on the coastline of Halkidiki.'}</p>
  ${outside('https://miracon.gr/projects/'+(city?'monastiriou-4-residences':'kriopigi-villas')+'/','Learn more','m-link')}</div>
  <img src="${a}mir-${city?'city':'villa'}.webp" loading="lazy" alt="${city?'Monastiriou 4':'Kriopigi Villas'}">
  <img src="${a}mir-${city?'cityin.webp':'beach.avif'}" loading="lazy" alt="${city?'Apartment':'Coastline'}"></div></div>`;
export const brandTitle=mMark;
export function caseFigure(id,media,light){
 switch(id){
  case 'mir-languages':return choice('Язык первого экрана',['English','Ελληνικά'],[hero(),hero(true)]);
  case 'mir-selector':return choice('Расположение объекта',['У моря','В городе'],[realty(false),realty(true)]);
  case 'mir-detail':return `<div class="m-split">${light('mir-villa')}${light('mir-room')}</div><div class="caption-link">${outside('https://miracon.gr/projects/kriopigi-villas/','Посмотреть Kriopigi Villas')}</div>`;
  case 'arh-grid':return choice('Галерея бюро',['Жилые здания','Интерьеры'],[media('arh-grid'),media('arh-interiors')]);
  case 'arh-pages':return choice('Внутренние страницы ARH',['Обзор','Проекты','Услуги'],[media('arh-pages'),media('arh-gallery'),media('arh-service')],0,'arh-details');
  case 'arh-letters':case 'arh-pad':return media(id);
  case 'arh-system':return `<div class="arh-scheme">${media('arh-system')}<div aria-hidden="true"><i></i><i></i><i></i></div></div>`;
  case 'arh-index':return `<div data-doc><div class="pills" role="group" aria-label="Перейти к разделу макета">${[['Начало',0],['Проекты',0.994],['Услуги',1.755],['Новости',2.308],['Связь',3.04]].map(([name,y],i)=>`<button type="button" class="pill" data-top="${y}" aria-pressed="${i===0}">${name}</button>`).join('')}</div>${media('arh-page')}</div>`;
  case 'arh-first':case 'arh-journal':case 'arh-form':return media(id);
  case 'positive-lockup':return `<div class="lockups">${light('positive')}${light('positive-icon')}</div>`;
  case 'positive-sizes':return choice('Размер аватара',['32 пикселя','64 пикселя','128 пикселей'],[32,64,128].map(s=>`<div class="positive-sample"><img src="${a}positive-icon.svg" width="${s}" height="${s}" alt="Аватар магазина шириной ${s} пикселей"><span>Настоящий позитив<small>Магазин электроники</small></span></div>`),1);
  default:return light(id);
 }
}
