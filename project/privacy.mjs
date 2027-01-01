import {email} from './content.mjs';

export const privacyCopy={};
const t=(ru,en)=>{privacyCopy[ru]=en;return ru};
export const policyTitle=t('Политика конфиденциальности','Privacy policy');
privacyCopy[policyTitle+' — PYX Studio']='Privacy policy — PYX Studio';
export const summary=t('Как PYX Studio обрабатывает заявки, какие данные сохраняет браузер и как изменить свои данные или отозвать согласие на обработку.','How PYX Studio handles enquiries, what your browser stores and how to correct your data or withdraw your consent to processing.');
const mail=(label=email,subject='')=>'<a class="under" href="mailto:'+email+subject+'">'+label+'</a>';

const sections=[
 ['operator',t('Кто обрабатывает данные','Who handles your data'),[
  t('За обработку персональных данных на сайте pyxstudio.ru отвечает Рахматуллин Радим Ирекович, плательщик налога на профессиональный доход. В этом документе мы называем его оператором или студией PYX Studio.','The data controller for pyxstudio.ru is Radim Irekovich Rakhmatullin, a self-employed professional registered under the Russian professional income tax regime. We refer to the controller as PYX Studio or the studio.'),
  t('Политика касается посетителей сайта и тех, кто обращается в студию через бриф, по почте или в Telegram. Мы обрабатываем данные в соответствии с Федеральным законом от 27.07.2006 № 152-ФЗ «О персональных данных».','This policy covers visitors and anyone who contacts the studio through the project brief, email or Telegram. We handle data in accordance with Russian Federal Law No. 152-FZ of 27 July 2006 on personal data.'),
  mail()
 ]],
 ['enquiry-data',t('Что мы получаем и зачем','What we collect and why'),[
  t('Чтобы ответить на заявку и договориться о встрече, мы используем ваше имя и способ связи, который вы указали. Это может быть телефон, имя пользователя в Telegram или адрес электронной почты.','To reply to your enquiry and arrange a meeting, we use your name and the contact details you provide. These can be a phone number, a Telegram username or an email address.'),
  t('Чтобы оценить объём работы и подготовить предложение, мы читаем описание задачи, выбранные услуги и примеры работ. Бюджет и срок учитываем, если вы их указали. При прямой переписке мы также получаем содержание сообщений и вложения.','To estimate the work and prepare a proposal, we review the project description, the services you selected and any references. We consider your budget and deadline if provided. When you write to us directly, we also receive your messages and attachments.'),
  t('Для первого разговора достаточно кратко описать задачу. Пожалуйста, не присылайте пароли, паспортные данные, сведения о здоровье или чужие контакты без разрешения.','A short project description is enough to get started. Please leave out passwords, identity documents, health information and other people’s contact details without their permission.')
 ]],
 ['grounds',t('Основания обработки','Legal grounds'),[
  t('Перед отправкой брифа вы отдельно даёте согласие на обработку данных. Вместе с заявкой сайт передаёт отметку о согласии и версию его текста. Выбор в уведомлении о cookie на это согласие не влияет.','You give separate consent before submitting a brief. The site sends a record of your consent and the version of the consent text with your enquiry. Your cookie choice is independent of that consent.'),
  t('Если вы просите подготовить договор или уже заключили его со студией, мы используем необходимые для этого данные. Отдельные документы мы обязаны хранить по закону. Данные из брифа не используем для рекламных рассылок.','If you ask us to prepare a contract or already have one with us, we process the data needed to enter into or perform that contract. The law requires us to keep certain records. We do not use brief details for marketing emails.')
 ]],
 ['cookies',t('Cookie и память браузера','Cookies and browser storage'),[
  t('Если нажать «Сохранить», сайт запишет один технический файл cookie pyx_notice на 180 дней. Его значение одинаково у всех посетителей. Оно сообщает сайту, что уведомление можно скрыть. В cookie нет имени, контактов или текста заявки.','If you choose “Save”, the site sets one functional cookie, pyx_notice, for 180 days. It has the same value for everyone and tells the site to hide the notice. It contains no name, contact details or project information.'),
  t('Кнопка «Без cookie» скроет уведомление до закрытия вкладки. Для этого мы используем временную память браузера. Если браузер запрещает хранение данных, плашка может появиться снова. Обе кнопки оставляют доступ ко всему сайту.','“No cookie” hides the notice until you close the tab using session storage. If your browser blocks storage, the notice may reappear. Both choices give you full access to the site.'),
  t('В памяти вкладки сайт также отмечает показ заставки и переход между страницами. Локальные черновики редактора студии хранятся на устройстве до сброса или очистки данных сайта. Счётчики аналитики, запись сеансов и рекламные cookie в этой версии сайта не подключены.','The tab also remembers whether the intro has played and keeps a short-lived navigation marker. The studio editor saves local drafts on the device until they are reset or site data is cleared. This version of the site uses no analytics trackers, session recording or advertising cookies.'),
  t('Удалить cookie можно в настройках браузера. Чтобы сбросить выбор на этом сайте и заново открыть уведомление, нажмите кнопку ниже.','You can delete cookies in your browser settings. Use the button below to clear your choice on this site and reopen the notice.'),
  '<button class="under" id="notice-reset" type="button" aria-controls="cookie-notice" hidden>'+t('Изменить выбор cookie','Change cookie preference')+'</button>'
 ]],
 ['access',t('Доступ и передача данных','Access and sharing'),[
  t('Мы получаем, записываем, храним и используем данные, при необходимости уточняем, блокируем или удаляем их. Обработка возможна вручную и с помощью программ. Доступ получают только те, кому он нужен для работы с обращением или выполнения договора.','We receive, record, store and use data. We correct, restrict or erase it when needed. Processing may be manual or automated. Access is limited to those who need it to handle your enquiry or perform the contract.'),
  t('Для доставки заявки и ответа могут потребоваться услуги хостинга и почты. При обращении к сайту сервер получает технические сведения, включая IP-адрес, время запроса и сведения о браузере. Они нужны для передачи страниц, диагностики ошибок и защиты сайта.','Hosting and email providers may help deliver your enquiry and our reply. The web server receives technical details including your IP address, request time and browser information to deliver pages, diagnose errors and protect the site.'),
  t('Мы не публикуем ваши данные без отдельного разрешения. Передача третьим лицам возможна при наличии законного основания. Если вы переходите в Telegram или открываете почтовый сервис, там действуют правила выбранного сервиса.','We do not publish your details without separate permission. We share data only where there is a lawful basis. If you open Telegram or an email service, that service’s own privacy terms apply.')
 ]],
 ['retention',t('Хранение и удаление','Storage and deletion'),[
  t('При сборе данных граждан России через сайт оператор обязан использовать базы данных на территории России. До начала трансграничной передачи оператор должен выполнить требования статьи 12 закона № 152-ФЗ, включая уведомление Роскомнадзора в предусмотренных законом случаях.','When collecting Russian citizens’ data through the site, the controller must use databases in Russia. Before transferring data abroad, the controller must meet the requirements of Article 12 of Law No. 152-FZ, including notifying Roskomnadzor where required.'),
  t('Данные заявки нужны, пока мы обсуждаем задачу и готовим предложение. Когда цель достигнута или вы отозвали согласие, мы прекращаем обработку и уничтожаем данные в течение 30 дней, если для дальнейшей обработки нет другого законного основания.','We need your enquiry details while we discuss the project and prepare a proposal. Once that purpose is fulfilled or you withdraw consent, we stop processing and destroy the data within 30 days unless another legal basis permits further processing.'),
  t('Если мы заключили договор, необходимые для его исполнения данные храним в течение срока договора. Для документов, которые закон требует сохранять дольше, действует установленный законом срок.','If we enter into a contract, we keep the information needed to perform it for its duration. Where the law requires us to retain records for longer, the statutory period applies.')
 ]],
 ['rights',t('Ваши права','Your rights'),[
  t('Вы можете узнать, какие данные мы обрабатываем, откуда их получили, кому передали и как долго будем хранить. Можно потребовать исправить неточности, заблокировать или удалить данные, прекратить обработку, а также отозвать согласие.','You can ask what information we process, where it came from, who received it and how long we will keep it. You can request correction, restriction, deletion or an end to processing. You can also withdraw consent.'),
  t('Напишите с адреса, который оставляли в заявке, или укажите, как найти ваше обращение. Если потребуется подтвердить личность или уточнить запрос, мы свяжемся с вами. Вы вправе обратиться с жалобой в Роскомнадзор или в суд.','Write from the address used for your enquiry or tell us how to find it. We may contact you to verify your identity or clarify your request. You can also lodge a complaint with Roskomnadzor or apply to a court.'),
  mail(t('Отозвать согласие','Withdraw consent'),'?subject=Отзыв%20согласия')
 ]],
 ['policy-contact',t('Вопросы о политике','Questions about this policy'),[
  t('По вопросам обработки данных и для исправления сведений пишите на почту студии. Актуальная редакция политики всегда доступна на этой странице и действует до замены новой.','Email the studio with any questions about processing or requests to correct your details. The current policy is always available on this page and remains in effect until it is replaced.'),
  mail()
 ]]
];

export function privacyPage(){
 const number=i=>'<span class="policy-number" aria-hidden="true">'+String(i+1).padStart(2,'0')+'</span>';
 return '<article class="policy-page">'+
  '<h1 class="display policy-title">'+policyTitle+'</h1>'+
  '<div class="policy-rule"><time datetime="2027-01-01">'+t('Редакция от 1 января 2027 года','Updated 1 January 2027')+'</time>'+mail()+'</div>'+
  '<div class="policy-body"><button type="button" id="policy-toggle" aria-expanded="false" aria-controls="policy-index" hidden>'+t('Содержание','Contents')+'</button>'+
  '<nav id="policy-index" aria-label="'+t('Разделы политики','Policy contents')+'">'+
  sections.map(([id,title],i)=>'<a href="#'+id+'">'+number(i)+title+'</a>').join('')+
  '</nav><div>'+sections.map(([id,title,copy],i)=>'<section id="'+id+'" tabindex="-1"><h2>'+number(i)+title+'</h2>'+
   copy.map(s=>'<p>'+s+'</p>').join('')+'</section>').join('')+'</div></div></article>';
}

export function cookieNotice(){
 return '<aside hidden id="cookie-notice" aria-label="'+t('Настройки cookie','Cookie preferences')+'" aria-describedby="cookie-question" data-nosnippet>'+
  '<p id="cookie-question">'+t('Сохранить cookie, чтобы не показывать это уведомление 180 дней?','Save a cookie to hide this notice for 180 days?')+
  ' <a class="under" href="/privacy/#cookies">'+t('О файлах cookie','About cookies')+'</a></p>'+
  '<div><button class="pill" id="notice-skip" type="button">'+t('Без cookie','No cookie')+'</button>'+
  '<button class="pill accent" id="notice-save" type="button">'+t('Сохранить','Save')+'</button></div></aside>';
}
