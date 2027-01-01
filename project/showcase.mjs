import {conceptProof} from './concepts.mjs';
import {posts} from './journal.mjs';
import {projects,articles,services} from './content.mjs';
import {choice} from './details.mjs';

const highlights=['arh','mario-mikke','nastoyashchiy-pozitiv','xport'];
const selection=['mario-mikke','medstandart','iskra','volna','echo','arh','iceflow','nastoyashchiy-pozitiv','xport','sloi','miracon','skobki'];
const captions={
 medstandart:['Веб-разработка · Концепт','Редизайн сайта клиники с поиском услуг и выбором центра МРТ'],
 skobki:['Веб-разработка · Концепт','Сайт стоматологии с выбором врача и времени приёма'],
 mys:['Веб-разработка · Концепт','Планировка и виды из комнат дома на скалах'],
 iskra:['Упаковка · Концепт','Семейство этикеток с вулканом и шкалой остроты'],
 volna:['Брендинг · Концепт','Графика фестиваля на афишах и пропусках'],
 echo:['Автоматизация · Концепт','Редактор глав подкаста с таймкодами'],
 'mario-mikke':['Интернет-магазин','Выбор трикотажа по цвету, размеру и составу'],
 arh:['Веб-разработка','Портфолио архитектурного бюро'],
 'nastoyashchiy-pozitiv':['Брендинг','Логотип и аватар магазина электроники'],
 xport:['Дизайн сервиса','Каталог байеров и расчёт комиссии'],
 iceflow:['Брендинг','Фирменный стиль фитнес-студии'],
 sloi:['Упаковка · Концепт','Дизайн упаковки кофе'],
 miracon:['Веб-разработка','Сайт застройщика в Греции'],
 talve:['Веб-разработка · Концепт','Сайт лесного отеля']
};
export const cornerMark='<svg class="corner-mark" width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.1" aria-hidden="true"><path d="M3 17 17 3M4 3h13v13"/></svg>';

export function reel(full=false){
 const file=full?'pyx-film':'reel-preview';
 return `<div class="film-stage">
   <div class="film-cover">
    <img src="/pyx-assets/reel-cover.webp" alt="Концепция упаковки кофе SLOI в трёх цветах" width="1280" height="853" fetchpriority="high">
    <video data-film autoplay muted loop playsinline preload="none" disablepictureinpicture aria-hidden="true" tabindex="-1" data-wide="/pyx-assets/${file}.mp4?v=${full?22:21}" data-portrait="/pyx-assets/${file}-portrait.mp4?v=${full?22:21}"></video>
    <button class="film-toggle" hidden type="button" aria-label="Приостановить видео о проектах PYX Studio"></button>
   </div>
  </div>`;
}
export function feature(){
 return `<section class="opening" id="home" aria-labelledby="opening-title">
  <h1 id="opening-title"><span><span>Создаём бренды</span></span> <span><span>и сайты</span></span></h1>
  <div class="opening-note">
   <p>Разрабатываем цифровые продукты. Внедряем ИИ-ассистентов и чат-ботов, интегрируем CRM и 1С.</p>
   <a class="ai-link" href="/automation/">Автоматизация и ИИ ${cornerMark}</a>
  </div>
  ${reel()}
 </section>`
}
export function featured(media,motion,home=false){
 const works=home?selection:highlights;
 const count=Object.keys(projects).length;
 return `<section id="projects" class="featured gallery">
  <div class="section-top"><h2>Проекты</h2><a class="pill" href="/projects/">Все проекты${home?` <span class="portfolio-count">(${count})</span>`:''}</a></div>
  <div class="works">${works.map(k=>{
    const [tag,description]=captions[k];
    const wide=home&&['mario-mikke','sloi'].includes(k);
    return `<a class="work-tile${wide?' wide-work':''}" href="/projects/${k}/">
   <div class="tile-visual">${media(projects[k].cover,{small:true})}${wide?'':motion(k,media)}<span class="case-link">${projects[k].concept?'Смотреть концепт':'Смотреть кейс'}</span></div>
   <div class="tile-caption"><h3>${projects[k].name}</h3><span class="scope-tag">${tag}</span></div><p>${description}</p>
  </a>`;
  }).join('')}</div>
  ${home?`<div class="more-work"><a class="pill" href="/projects/">Смотреть все проекты <span class="portfolio-count">(${count})</span></a></div>`:''}
 </section>`;
}
export function reading(){
 return `<section class="section selected-reading"><div class="section-top"><h2>Статьи</h2><a class="pill" href="/articles/">Все статьи</a></div>
 <div class="reading" data-rail="articles">${[0,2,4].map(i=>{
  const [theme,title,slug,desc]=articles[i];
  return `<a href="/${slug}/"><img class="phone-only mobile-art" src="/pyx-assets/${posts[i].cover}" alt="" loading="lazy"><span class="topic">${theme}</span><div><h3>${title}</h3><p>${desc}</p></div><span class="under">Читать</span></a>`;
 }).join('')}</div></section>`
}
export const reviewBlock=`<section class="section split" hidden id="reviews"><h2>Отзывы</h2><div data-reviews></div></section>`;
export const proof={
 ...conceptProof,
 miracon:['Как выбрать дом из другой страны?','Каталог, интерфейс на двух языках и разработка сайта','Покупатель сравнивает городские квартиры и виллы у моря, изучает дом по этажам и открывает виртуальный тур. Для разговора с застройщиком у него под рукой брошюра с деталями проекта.','Обсудить сайт для моего объекта'],
 arh:['Как выбрать бюро по его работам?','Структура сайта, интерфейс и адаптивные макеты','В одном портфолио объединили три направления. Из галереи посетитель переходит к описанию работы бюро и может оставить контакты в конце страницы.','Обсудить сайт бюро'],
 xport:['Как найти специалиста для сделки?','Фирменный стиль, каталог байеров и личный кабинет','Один сценарий начинается с расчёта комиссии, второй — с подбора байера. Карточка специалиста сохраняет один формат в каталоге и персональных рекомендациях.','Обсудить дизайн сервиса'],
 'nastoyashchiy-pozitiv':['Как сохранить улыбку в 32 пикселях?','Знак, шрифтовая часть и аватар','Для вывески и пакета есть полное название со знаком. В маленькой иконке остался только пакет с улыбкой. Его можно узнать по плюсу вместо глаза.','Обсудить мой логотип'],
 iceflow:['Как соединить фитнес и образ льда?','Логотип и графический знак','Цветок можно использовать внутри названия и отдельно. В обоих вариантах тонкие грани складываются в привычный силуэт.','Обсудить фирменный стиль'],
 'mario-mikke':['Как помочь выбрать трикотаж онлайн?','Каталог, карточка товара, оформление заказа и связь с 1С','По составу и размеру можно отобрать подходящие модели. В карточке видно, как сидит вещь и в каких цветах она есть. Заказы поступают в 1С.','Обсудить интернет-магазин'],
 sloi:['Как различить сорта кофе на полке?','Концепция упаковки и серия плакатов','В трёх вариантах упаковки меняется цвет, а название и волны остаются на своих местах. Такой принцип позволяет добавлять новые сорта в линейку.','Обсудить дизайн упаковки']
};
export function outcome(id,p){
 const [title,role,result,label]=proof[id]
 return `<section class="case-result section" data-proof="${id}">
   <div><h2>${p.concept?'Итог концепции':'Что получилось'}</h2><p>${result}</p></div>
   <div><p class="meta">${p.concept?'Концепт':'Работа PYX'}</p><p>${role}</p><div data-case-facts></div>
   <a class="pill accent" href="/contacts/?service=${p.tags[0]}&amp;case=${id}#brief">${label}</a></div>
 </section>`;
}
export function floorPlans(){
 const view=(nums,area)=>`<div class="blueprints">${nums.map((n,i)=>`<button class="zoom" type="button" data-zoom="/pyx-assets/plan-${n}.jpg" aria-label="План виллы ${area} м², этаж ${i+1}"><img src="/pyx-assets/plan-${n}.jpg" alt="Вилла ${area} м², этаж ${i+1}" loading="lazy"><span>${i+1} этаж</span></button>`).join('')}</div>`;
 return choice('Площадь виллы',['110 м²','175 м²'],[view([1,2],110),view([3,4,5],175)])+
  `<div class="plan-links"><a class="under" href="https://storage.net-fs.com/hosting/8422073/52/" target="_blank" rel="noopener">Виртуальный тур</a><a class="under" href="https://miracon.gr/brochures/kriopigi-villas-compressed.pdf" target="_blank" rel="noopener">Брошюра PDF</a></div>`;
}
