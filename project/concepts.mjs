import {workshop} from './workshop.mjs';
import {collection,applications} from './collection.mjs';
// The brief, presentation and result share a single bilingual case record.
export const dictionary={},concepts={},conceptProof={},conceptAlts={},conceptDims={};
const t=s=>{
 const [ru,en]=s.split('|');
 if(!ru||!en)throw Error('Missing translation: '+s);
 dictionary[ru]=en;
 return ru
};
function add(id,tag,heights,visuals,body){
 const name=id.toUpperCase();
 const [label,industry,question,intro,story,first,a,second,b,role,result,cta,alt,detail]=body.trim().split('\n').map(t);
 if(!detail)throw Error('Incomplete case '+id);
 dictionary[name+' · '+label+' — PYX Studio']=name+' · '+dictionary[label]+' — PYX Studio';
 concepts[id]={name,label,industry,tags:[tag],cover:id,hero:id,concept:true,intro:[intro,story],
  sections:[[first,a,visuals[0]],[second,b,visuals[1]]]};
 conceptProof[id]=[question,role,result,cta];
 [alt,detail].forEach((value,i)=>{
  const key=id+(i?'-detail':'');
  conceptAlts[key]=value;
  conceptDims[key+'.webp']=heights?[1086,heights[i]]:[1440,960];
  dictionary['Увеличить изображение. '+value]='Enlarge image. '+dictionary[value]
 })
}
add('talve','websites',[717,725],['talve-detail','talve-book'],`
Сайт лесного отеля|Woodland retreat website
Загородный отдых|Hospitality
Что видно из окна, когда просыпаешься?|What do you wake up to?
В TALVE три домика у озера. Двое гостей ищут тихое место на выходные. Им хочется увидеть берег с кровати, растопить печь и заранее понять, сколько будет стоить поездка.|TALVE has three cabins by a lake. Two guests are planning a quiet weekend. They want to see the water from bed, light a fire and know what the stay will cost.
На первом экране показываем дом с противоположного берега. Следующий кадр снят изнутри. Так можно прикинуть, где проходит тропа и насколько близко к окну подходят сосны.|The site opens with a view from the opposite bank. The next frame takes us indoors. Guests can see where the path runs and how close the pines stand to the glass.
Утро у воды|Morning by the lake
Стеклянный фасад повторяет форму крыши. В карточке дома оставили весь кадр, от печи слева до края кровати. Под ним собрали то, о чём обычно спрашивают перед поездкой, от дров до завтрака.|The glass front follows the pitch of the roof. The cabin page keeps the whole scene in view, from the stove on the left to the edge of the bed. The details below answer everyday questions about firewood and breakfast.
Выходные на двоих|A weekend for two
В прототипе можно продлить поездку или добавить завтрак на двоих. Сумма за весь отдых меняется сразу. Дрова уже включены в стоимость дома.|Try extending the stay or adding breakfast for two. The total updates with every change. Firewood is included in the cabin rate.
Главная, карточка дома и расчёт проживания|Home page, cabin details and a stay calculator
На одной странице гость видит дом с двух сторон и собирает свой вариант поездки. Расчёт показывает, сколько стоит каждая дополнительная ночь.|Guests can see the cabin from both sides and plan their stay on one page. The estimate shows the cost of each extra night.
Обсудить сайт отеля|Discuss a hotel website
TALVE, лесной дом со светящимися окнами на берегу озера|TALVE, a lakeside cabin with warmly lit windows in the trees
Кровать и печь у панорамного окна с видом на озеро|A bed and a stove beside a picture window overlooking the lake
`);
add('bend','websites',[719,723],['bend-detail','bend-plan'],`
Интернет-магазин мебели|Furniture shop
Мебель и предметный дизайн|Furniture and product design
Поместятся ли у окна два кресла?|Will two chairs fit by the window?
Первый предмет мастерской BEND — низкое кресло B01 на гнутой стальной раме. В шоуруме его хочется потрогать, а дома первым делом берёшь в руки рулетку.|The BEND workshop starts with a single piece, a low B01 lounge chair on a bent steel frame. In the showroom you reach for the upholstery. At home you reach for the tape measure.
Для магазина придумали карточку с двумя масштабами. Крупный план показывает характер материала. Чертёж рядом отвечает на вопрос, сколько места займёт кресло в комнате.|The product page works at two scales. A close-up captures the texture of the fabric. A plan view shows exactly how much space the chair takes up.
Букле и сталь|Bouclé and steel
На общем плане почти не видно, как спинка держится над сиденьем. Во втором кадре показали изгиб трубы, шов и петли ткани. Кобальтовый цвет обивки повторяется в элементах магазина.|From a distance it is hard to see how the back floats above the seat. The second frame shows the bend in the tube, the seam and the curled yarn. The shop borrows its accent colour from the cobalt fabric.
Примерка по размеру|Measure the fit
Вид сверху помогает проверить расстановку. Поставьте рядом второе кресло и подберите расстояние между ними. Под чертежом появится общая ширина пары.|Use the plan view to try a layout. Add a second chair and adjust the gap between the two. The dimension line updates to show the full width of the pair.
Витрина, страница модели и схема расстановки|Storefront, product page and layout tool
Покупатель переходит от фотографии к схеме той же модели. До заказа можно сравнить ширину композиции с длиной свободной стены.|Shoppers move from a product photograph to a plan of the same model. They can compare the total width with a free wall before placing an order.
Обсудить магазин мебели|Discuss a furniture shop
Синее кресло B01 на хромированной раме в витрине BEND|A cobalt B01 lounge chair on a chrome frame in the BEND storefront
Фактура синего букле и изгиб стальной опоры|The texture of blue bouclé and the curve of the steel support
`);
add('ritm','style_logo',[720,722],['ritm-detail','ritm-bib'],`
Айдентика бегового клуба|Running club identity
Любительский спорт|Amateur sport
Как узнать своих на старте?|How do you spot your group at the start?
Участники RITM встречаются на стадионе до работы. В день городского забега они расходятся по разным стартовым коридорам. Издалека видны только спины и пятна цвета.|RITM runners meet at the track before work. On race day they split up across the starting pens. From a distance all they can see are backs and flashes of colour.
В основу знака легли три штриха дорожной разметки. Наклонили их вместе с буквами и растянули короткое имя клуба на всю ширину майки.|Three lane markings form the start of the club logo. The strokes lean with the letters, and the short name spans the width of a singlet.
Узнать за поворотом|Around the bend
Кислотный жёлтый оставили для формы и номера. На чёрной майке достаточно небольшой бирки. Если номер частично закрыт рукой, на нижнем крае всё ещё виден ритм полос.|The fluorescent yellow runs through singlets and bibs. A small label carries it onto a black shirt. Even when an arm covers part of the number, the bars at the bottom are still visible.
Свой номер|Your race number
Номер печатается в три знака. Цифры занимают одинаковую ширину, поэтому даже три единицы остаются по центру. Введите свой номер и посмотрите, как он выглядит на форме.|Each bib has three digits of equal width. Even three ones stay centred. Enter a number to see it set in the race layout.
Логотип, клубная форма, бирка и стартовый номер|Wordmark, club kit, garment label and race bib
У клуба появился знак для двух дистанций. Полное название видно через стадион, три наклонные полосы помещаются на узкой кромке номера.|The identity works at two distances. The name spans the back of a runner, while the three slanted bars fit along the narrow edge of a bib.
Обсудить айдентику клуба|Discuss a club identity
Чёрный логотип RITM на яркой беговой майке|The black RITM wordmark on a fluorescent running singlet
Стартовый номер 048, бирка и булавки на форме клуба|Race bib 048, a label and pins on the club kit
`);
add('lino','style_logo',[721,721],['lino-detail','lino-note'],`
Фирменный стиль цветочной мастерской|Flower studio identity
Флористика|Floristry
Что останется, когда букет распакуют?|What stays after the flowers are unwrapped?
В мастерской LINO к каждому букету можно приложить несколько слов от руки. Цветы поставят в воду, упаковку снимут, а маленькую открытку, возможно, оставят между страницами книги.|At LINO, every bouquet can carry a few handwritten words. The flowers go into water and the wrapping comes off. A little card might stay between the pages of a book.
Начали с открытки. Четыре тёмных лепестка собрали в знак, который можно поставить под подписью. К нему подобрали тонкие буквы с засечками.|We started with the card. Four dark petals form a small mark that sits below a signature. A fine serif wordmark follows its shape.
Один оттиск|A single impression
На бумаге для букета название читается по диагонали сгиба. На карточке оно занимает одну сторону, чтобы на обороте осталось место для нескольких строк. На сургуч перенесли только цветок.|The name follows the fold of the bouquet wrap. On the card it takes one side, leaving the reverse free for a personal note. The flower alone makes the wax seal.
Записка к букету|A note with the flowers
У бумаги два варианта цвета — пыльная роза и тёмная вишня. Выберите фон и напишите короткое пожелание. Знак останется внизу, как маленькая подпись мастерской.|The stationery comes in dusty rose and dark cherry. Choose a colour and write a short message. The flower stays at the bottom like a small signature from the studio.
Логотип, цветочный знак, обёртка и открытка|Wordmark, floral symbol, wrapping paper and stationery
Упаковка знакомит получателя с LINO, а на обороте открытки мастерская уступает главное место словам дарителя.|The wrap introduces LINO. On the reverse of the card, the sender’s words take centre stage.
Обсудить фирменный стиль|Discuss a visual identity
Бордовые каллы в розовой бумаге с логотипом LINO|Burgundy calla lilies in pink wrapping paper bearing the LINO name
Рельефная печать на открытках и тёмно-вишнёвый сургуч|Letterpress stationery with a dark cherry wax seal
`);
add('ryad','ux_ui',null,['ryad-seats','ryad-detail'],`
Выбор мест в кинотеатре|Cinema seat selection
Кино и развлечения|Cinema and entertainment
На какой сеанс остались места рядом?|Which screening still has seats together?
Друзья идут на вечерний показ в однозальный кинотеатр RYAD. У них есть два варианта по времени. Главное — сидеть рядом, желательно в середине зала.|Two friends are heading to an evening show at RYAD, a single-screen cinema. They can make either of two screenings. They want to sit together, preferably in the middle.
Перенесли время сеанса прямо на схему зала. Чтобы проверить соседний показ, достаточно одного касания. Изгиб экрана сверху подсказывает, какой ряд ближе к фильму.|We put the showtimes directly above the seating plan. One tap reveals the next screening. The screen at the top curves towards the front row.
Ряд и место|Row and seat
Выберите одно или несколько кресел. Внизу видны номера и сумма за билеты. У каждого сеанса своя схема занятых мест. Если переключить время и вернуться, выбор сохранится.|Pick one or more seats. Seat numbers and the total appear below. Each screening has its own availability. Switch back to a previous time and your selection will still be there.
После выбора|After selection
Для входа нужен код, а в темноте зритель ищет глазами две цифры. Поэтому на билете крупнее всего ряд и место. На втором билете они стоят точно там же.|At the door, staff need a code. Inside a dark auditorium, viewers look for two numbers. Row and seat are the largest elements on each ticket and stay in the same position on the next one.
Афиша, выбор сеанса, схема зала и электронный билет|Film listing, showtimes, seating plan and digital tickets
Прототип позволяет сравнить два показа без возврата к афише. Для выбранных мест можно открыть комплект демонстрационных билетов.|The prototype compares two screenings without leaving the seating plan. Each group can open a set of sample tickets for its chosen seats.
Обсудить приложение|Discuss an app
RYAD, афиша фильма и выбор мест на двух телефонах|RYAD film listing and seat selection on two mobile screens
Два электронных билета на соседние места с крупными номерами ряда|Two digital tickets for adjacent seats with prominent row numbers
`);
add('reys','ux_ui',null,['reys-route','reys-detail'],`
Пульт диспетчера доставки|Delivery dispatch dashboard
Городская логистика|Urban logistics
Кто успеет к закрытию мастерской?|Who can get to the workshop before it closes?
У курьера REYS три остановки по разные стороны реки. В последней точке заказ примут только до полудня. Диспетчеру звонят с вопросом, когда подъедет машина.|A REYS driver has three stops on opposite banks of the river. The last delivery is due by noon. The dispatcher takes a call asking when the van will arrive.
Поставили список адресов рядом с картой. Один и тот же номер отмечает заказ в очереди и точку на маршруте. Время прибытия сразу видно рядом с адресом.|The stop list sits beside the map. Matching numbers connect each address to a point on the route. An arrival estimate is always visible next to the destination.
Три остановки|Three stops
Нажмите на адрес или на номер на карте. В карточке появятся интервал доставки и подсказка для курьера. На телефоне список уходит под карту, порядок остановок сохраняется.|Tap an address or a numbered stop on the map. Its card reveals the delivery window and a note for the driver. On a phone the list moves below the map in the same order.
Запас до полудня|Time until noon
В обычном режиме машина приедет в 11:40. Если на мосту потерять полчаса, последний заказ выйдет за отведённое время. В строке сразу появятся величина опоздания и подпись с причиной.|The van normally arrives at 11:40. A half-hour wait on the bridge would push the last delivery past its window. The affected row shows both the delay and its cause.
Карта маршрута, очередь адресов и состояния доставки|Route map, stop list and delivery states
Диспетчер может проверить ответ для клиента, не сверяя номера заказов в разных окнах. Даже без цвета видно, какую доставку придётся перенести.|Dispatchers can answer a customer without comparing order numbers across windows. The schedule shows which delivery needs a new time even without colour cues.
Обсудить рабочий интерфейс|Discuss a dashboard
Маршрут REYS с тремя адресами на карте и панелью диспетчера|REYS dispatch panel and a city route with three delivery stops
Расписание REYS до и после задержки машины на мосту|REYS schedule before and after a delay on the bridge
`);
add('solta','packages',[721,721],['solta-detail','solta-flavour'],`
Серия банок для лимонада|Lemonade can series
Безалкогольные напитки|Soft drinks
Как найти ревень в ведёрке со льдом?|How do you find rhubarb in an ice bucket?
SOLTA — летняя серия газированных напитков для уличных кафе. В холодильнике банки стоят рядом, а на веранде изо льда выглядывает только половина каждой.|SOLTA is a summer soda range for pavement cafés. The cans stand together in the fridge. Out on the terrace, only half of each one peeks out of an ice bucket.
Нарисовали ингредиенты крупно, с грубым краем печатного оттиска. Лимон и лайм легко различить по цвету, а у ревеня свой силуэт из двух стеблей.|Oversized ingredients have the rough edges of a block print. Lemon and lime are told apart by colour. Rhubarb has the unmistakable silhouette of two stalks.
На уровне льда|At the ice line
Плотная чёрная надпись уходит к верхней кромке. Лист лимона почти касается букв. Даже на холодной банке, покрытой каплями, видны и название, и часть фрукта.|The heavy black wordmark sits just below the rim. A lemon leaf almost touches the letters. Even on a can covered in condensation, the name and part of the fruit remain visible.
Лимон, ревень, лайм|Lemon, rhubarb, lime
Переключите вкус, чтобы сравнить три этикетки в одном масштабе. У каждой своя пара красок для фона и рисунка. Надпись остаётся на одной высоте по всему ряду.|Switch flavours to compare the three labels at the same scale. Each uses a different pair of inks for the ground and the illustration. The name lines up across the shelf.
Логотип, иллюстрации и три варианта упаковки|Wordmark, illustrations and three packaging designs
Серию объединяет полоса чёрных букв. Для нового вкуса можно выбрать другую пару цветов и вырезать новый силуэт плода.|A band of black lettering ties the range together. A fresh colour pair and a new fruit silhouette can extend the line.
Обсудить упаковку напитка|Discuss beverage packaging
Жёлтая, розовая и зелёная банки лимонада SOLTA|Yellow, pink and green SOLTA soda cans
Крупный план лимонной банки SOLTA в колотом льду|Close-up of the SOLTA lemon can in crushed ice
`);
add('mera','packages',[720,722],['mera-detail','mera-cocoa'],`
Упаковка шоколада|Chocolate packaging
Шоколад и кондитерские изделия|Chocolate and confectionery
Как передать насыщенность шоколада без фотографии?|How can a wrapper convey intensity without a photograph?
В дегустационном наборе MERA три плитки. Хочется двигаться от мягкого вкуса к насыщенному, даже если коробка уже открыта и плитки перемешали.|A MERA tasting box contains three bars. The idea is to move from mild to intense even after the box is open and the bars have been mixed up.
Для каждого процента какао выбрали свой оттенок бумаги. Чем насыщеннее вкус, тем плотнее собираются медные линии в нижней части обёртки.|Each cocoa percentage has its own paper colour. The richer the bar, the more closely copper lines gather across the bottom of the sleeve.
Медь под бумагой|Copper beneath the paper
На тёмно-синей обёртке тонкие линии ловят боковой свет. Внутреннюю фольгу задумали того же оттенка. Когда бумага сдвигается, узкий штрих превращается в блестящую плоскость.|Fine lines catch the light on the deep blue wrapper. The inner foil echoes the same copper tone. As the sleeve slides back, a thin stroke becomes a broad reflective surface.
От 64 до 80%|From 64 to 80%
Сравните три лицевые стороны. На кремовой бумаге расстояние между линиями самое большое. На тёмно-коричневой обёртке рисунок становится плотнее. Процент какао всегда стоит под названием.|Compare the three fronts. The cream paper leaves more space between lines. On the dark brown sleeve the pattern grows denser. The cocoa percentage always sits below the name.
Дизайн серии, графика и подбор материалов|Range design, graphic system and material studies
Плитки можно разложить по насыщенности тремя способами — по цифрам, оттенку бумаги или плотности рисунка. Вместе они складываются в одну дегустационную серию.|The bars can be ordered by percentage, paper colour or line density. Together they form a single tasting sequence.
Обсудить дизайн серии|Discuss a packaging range
Три плитки MERA в цветной бумаге с медными линиями|Three MERA bars in coloured paper with copper contour lines
Тёмный шоколад, синяя бумага и отогнутый край медной фольги|Dark chocolate, blue paper and a folded edge of copper foil
`);
add('lumo','automation',null,['lumo-chat','lumo-detail'],`
ИИ-ассистент магазина света|Lighting shop AI assistant
Свет и интерьер|Lighting and interiors
Как выбрать лампу, если знаешь только, где будешь читать?|How do you choose a lamp when you only know where you’ll read?
У покупателя LUMO простая задача. Он читает перед сном и хочет осветить книгу, пока рядом спит ребёнок. В каталоге десятки моделей, а в фильтрах просят выбрать тип цоколя и мощность.|A LUMO shopper wants to read in bed while their child sleeps nearby. There are dozens of lamps to choose from, and the filters ask for a socket type and wattage.
Начали диалог с привычного вопроса о том, где нужен свет. Ассистент сопоставляет ответ с описанием моделей и уточняет бюджет. Характеристики и цены берёт из карточек товаров.|We started the conversation with a familiar question about where the light is needed. The assistant matches the reply against product descriptions and checks the budget. Features and prices come from product records.
Вопрос своими словами|In the shopper’s words
Выберите подсказку или напишите, для чего нужна лампа. Попробуйте уменьшить бюджет. Если подходящей модели нет, помощник объяснит почему и предложит подключить консультанта.|Choose a prompt or describe what the lamp is for. Try lowering the budget. If no lamp matches, the assistant explains why and offers a handoff.
Когда нужен человек|When a person takes over
Вместе с обращением консультант получает назначение светильника, бюджет и модель, которую уже смотрел покупатель. Если в каталоге нет ответа, в карточке остаётся открытый вопрос.|The consultant receives the intended use, budget and model the customer has seen. Questions that cannot be answered from the catalogue stay open in the enquiry.
Диалог, подбор по каталогу и передача заявки в CRM|Conversation design, catalogue search and CRM handoff
В прототипе покупатель проходит от бытового вопроса до конкретной модели. Можно посмотреть, с какими данными продолжит разговор консультант.|The prototype turns an everyday question into a product suggestion. Shoppers can also see exactly what information the consultant will receive.
Обсудить ИИ-ассистента|Discuss an AI assistant
Красная лампа и подбор света в мобильном чате LUMO|A red reading lamp and the LUMO mobile shopping assistant
Карточка консультации LUMO с моделью светильника, задачей и бюджетом|LUMO advisor view with the lamp, intended use and budget
`);
add('pulp','automation',null,['pulp-order','pulp-detail'],`
Интеграция интернет-магазина с CRM и 1С|Online shop, CRM and 1C integration
Бумага и полиграфия|Paper and print
Что делать, когда типографии нужно больше бумаги, чем есть на складе?|What if a printer needs more paper than is in stock?
Дизайнер заказал в PULP синюю бумагу для обложек. В последний момент тираж вырос. Менеджеру нужно успеть проверить склад и предупредить типографию, пока там не назначили печать.|A designer has ordered blue cover stock from PULP. The print run increases at the last minute. The sales team needs to check stock and notify the printer before the job is scheduled.
Для магазина придумали один маршрут заказа. Сайт передаёт артикул и количество в CRM, 1С сверяет остаток. Если бумаги мало, менеджер видит, сколько пачек не хватает.|We designed a single order workflow. The shop sends the SKU and quantity to the CRM, and 1C checks availability. If there is a shortage, the sales rep sees the exact number of missing packs.
Один заказ, два исхода|One order, two outcomes
На складе 12 пачек. Оформите пробный заказ на восемь, а затем измените количество на 15. Сравните, что увидит менеджер и на каком шаге остановится резервирование.|There are 12 packs in stock. Run a test order for eight, then change the quantity to 15. Compare the sales rep’s view and see where the reservation stops.
Если запрос пришёл снова|When a request arrives twice
Сайт может отправить одно событие дважды после обрыва связи. В прототипе повтор узнаётся по номеру заказа и версии. Количество меняется только при новой редакции заказа.|After a connection drops, the site may send the same event twice. The prototype identifies a retry by order number and revision. Only a new revision changes the quantity.
Схема обмена, проверка остатков и уведомления менеджеру|Data exchange, stock checks and staff notifications
Достаточный остаток позволяет зарезервировать бумагу. При нехватке товара менеджер получает задачу согласовать новую поставку или подобрать другую бумагу. В CRM остаётся одна сделка.|When stock is sufficient, the paper can be reserved. A shortage prompts a team member to arrange another delivery or agree on alternative paper. The CRM keeps a single deal.
Обсудить интеграцию|Discuss an integration
Синяя бумага PULP и карточка заказа с проверкой остатка в 1С|Blue PULP stock and an order preview showing a 1C inventory check
Две записи журнала PULP для одного заказа без повторного резервирования|Two PULP log entries for one order with no duplicate reservation
`);

collection(add);

for(const [id,pair] of Object.entries(applications)){
 const wide=['velin','brum'].includes(id);
 const physical=['volna','kern','nori','tala'].includes(id);
 const scene=id+'-scene';
 if(physical)conceptDims[id+'.webp']=[1080,720];
 if(physical||wide)conceptDims[id+'-detail.webp']=[1080,720];
 conceptDims[scene+'.webp']=wide?[1440,538]:[1080,718];
 const [alt,caption]=pair.map(t);
 conceptAlts[scene]=alt;
 dictionary['Увеличить изображение. '+alt]='Enlarge image. '+dictionary[alt];
 Object.assign(concepts[id],{scene,caption});
}
Object.assign(dictionary,{
 'Брендинг · Концепт':'Branding · Concept',
 'Автоматизация · Концепт':'Automation · Concept',
 'Графика фестиваля на афишах и пропусках':'Festival graphics for posters and passes',
 'Редактор глав подкаста с таймкодами':'Podcast chapter editor with timestamps'
});

// These plates retain their original framing. Store their true sizes for layout and srcset.
workshop(add,(id,description,credit)=>{
 const scene=id+'-scene',alt=t(description);
 conceptAlts[scene]=alt;
 dictionary['Увеличить изображение. '+alt]='Enlarge image. '+dictionary[alt];
 Object.assign(concepts[id],{scene,caption:t(credit),workshop:true});
});
Object.assign(conceptDims,{
 "katok.webp": [941, 549
],
 "katok-detail.webp": [941, 552
],
 "katok-scene.webp": [941, 553
],
 "krosh.webp": [941, 551
],
 "krosh-detail.webp": [941, 551
],
 "krosh-scene.webp": [941, 552
],
 "iskra.webp": [941, 551
],
 "iskra-detail.webp": [941, 552
],
 "iskra-scene.webp": [941, 551
],
 "pik.webp": [941, 551
],
 "pik-detail.webp": [941, 551
],
 "pik-scene.webp": [941, 552
],
 "mys.webp": [1440, 852
],
 "mys-detail.webp": [941, 549
],
 "mys-scene.webp": [941, 553
],
 "spur.webp": [1440, 852
],
 "spur-detail.webp": [941, 552
],
 "spur-scene.webp": [941, 552
],
 "depo.webp": [1440, 852
],
 "depo-detail.webp": [941, 552
],
 "depo-scene.webp": [941, 553
],
 "flux.webp": [1440, 852
],
 "flux-detail.webp": [941, 551
],
 "flux-scene.webp": [941, 552
],
 "rama.webp": [1440, 852
],
 "rama-detail.webp": [941, 552
],
 "rama-scene.webp": [941, 552
],
 "loft.webp": [1440, 852
],
 "loft-detail.webp": [941, 551
],
 "loft-scene.webp": [941, 553
]
});
Object.assign(dictionary,{
 'Семейство этикеток с вулканом и шкалой остроты':'A family of labels with a volcano and heat scale',
 'Планировка и виды из комнат дома на скалах':'Floor plan and views from a cliff house'
});

// Short, task-specific links to the live part of each project.
dictionary['К подборке']='Back to selection';
for(const [id,prompt] of Object.entries({
 volna:'Выбрать пропуск|Pick a pass',
 kern:'Сравнить образцы камня|Compare stone samples',
 nori:'Посмотреть упаковку|Explore the packaging',
 tala:'Изменить освещение|Adjust the lighting',
 velin:'Примерить платок|Try a scarf style',
 brum:'Расставить колонки|Position the speakers',
 rif:'Сравнить прогнозы|Compare surf forecasts',
 kadr:'Собрать комплект|Build a camera kit',
 echo:'Разметить выпуск|Edit the chapters',
 inko:'Проверить макет|Check the print file',
 krosh:'Выбрать пакет для выпечки|Try the bag sizes',
 katok:'Проложить маршрут|Find your way',
 iskra:'Выбрать остроту|Choose a heat level',
 pik:'Рассчитать воду на двоих|Calculate water for two',
 mys:'Изучить план дома|Explore the floor plan',
 spur:'Собрать велосипед|Build a bike',
 depo:'Проверить пересадку|Check a connection',
 flux:'Рассчитать время зарядки|Estimate charging time',
 rama:'Подобрать раму|Choose a frame',
 loft:'Разобрать заявку гостя|Route a guest request'
}))concepts[id].action=t(prompt);

// A complete, independently usable Russian demo linked from both case studies.
{
 const name=t('Скобки|Skobki');
 const label=t('Сайт стоматологической клиники|Dental clinic website');
 const intro=t('«Скобки» — вымышленная стоматология в Москве. Для неё мы придумали название, нарисовали знак и собрали сайт, на котором можно познакомиться с врачом до первой встречи.|Skobki is a fictional dental practice in Moscow. We named the clinic, drew its symbol and built a website where visitors can meet their dentist before the first appointment.');
 const story=t('Попробуйте выбрать время через карточку врача или список услуг. В демоверсии можно пройти весь путь без телефона и почты. Запись никуда не отправляется.|Start with a dentist or a service and choose a time. This Russian-language demo lets you explore the whole flow without entering contact details or booking a real appointment.');
 t('Открыть демоверсию|Open demo in Russian');
 t('Сайт стоматологии с выбором врача и времени приёма|A dental practice website with an appointment picker');
 dictionary[name+' · '+label+' — PYX Studio']='Skobki · Dental clinic website — PYX Studio';
 concepts.skobki={name,label,industry:t('Стоматология|Dentistry'),tags:['websites'],concept:true,cover:'skobki',hero:'skobki',
  demo:'skobki/demo.html',intro:[intro,story],sections:[
   [t('Сначала цена|Price at a glance'),t('У каждого направления есть строка с ценой. Если её раскрыть, видно, что входит в приём. При переходе к записи сайт запоминает выбранную услугу и показывает подходящих врачей.|Each service has its price on the right. Expand a row to see what the visit includes. The appointment picker keeps that service selected and shows the relevant dentists.'),'skobki-services'],
   [t('Знакомство с клиникой|A first look inside'),t('На первом экране — живой смех. За ним следуют стойка администратора и кабинет. Мы повторили в интерфейсе цвет кресла в зоне ожидания, а из круглой скобки сделали улыбку.|The opening portrait captures a laugh. The next two photographs take visitors from reception to the treatment room. The orange chair inspired the accent colour, and a rotated bracket became a smile.'),'skobki-space'],
   [t('От портрета к расписанию|From portrait to appointment'),t('На телефоне можно начать с врача. В окне записи уже выбрано его имя. Сначала посетитель выбирает день и время, затем проверяет стоимость и при желании возвращается к расписанию.|On a phone, visitors can start with a dentist. Their name is already selected when the picker opens. Visitors can choose a day and time, check the price and go back to adjust the visit.'),'skobki-mobile']
  ]};
 conceptProof.skobki=[t('Как показать, что ждёт на первом приёме?|What should a first visit feel like?'),
  t('Название, визуальный стиль, дизайн и разработка адаптивного сайта|Naming, visual identity, web design and responsive development'),
  t('Оба пути записи ведут к одной карточке. В ней собраны услуга, имя врача, дата, время и стоимость. Чтобы поменять один пункт, не приходится начинать заново.|Both routes end with one summary showing the service, dentist, date, time and price. Visitors can change a choice without starting over.'),
  t('Обсудить сайт клиники|Discuss a clinic website')];
 for(const [key,caption] of Object.entries({
  skobki:'Первый экран «Скобок» с портретом и кнопкой выбора времени|Skobki homepage with a portrait and appointment button',
  'skobki-services':'Список услуг и стоимость первого приёма|Services and first appointment pricing',
  'skobki-space':'Интерьер зоны ожидания и кабинета стоматолога|The reception area and a dental treatment room',
  'skobki-mobile':'Мобильные экраны главной, карточки врача и выбора времени|Mobile homepage, dentist profile and appointment picker'
 })){
  const alt=t(caption);conceptAlts[key]=alt;conceptDims[key+'.webp']=[1620,1080];
  dictionary['Увеличить изображение. '+alt]='Enlarge image. '+dictionary[alt];
 }
}

{
 const name=t('Медстандарт|Medstandart');
 const label=t('Редизайн сайта клиники|Clinic website redesign');
 const intro=t('В Уфе на Комсомольской, 133/1 находятся и клиника «Медстандарт», и центр «МРТ Стандарт». Запись ведут по разным телефонам. Мы начали редизайн с вопроса, который возникает у пациента при выборе услуги.|Medstandart and an MRI centre share a building at 133/1 Komsomolskaya Street in Ufa. Each has a separate phone line. We started the redesign with a question patients face when choosing a service.');
 const story=t('Это независимый концепт PYX Studio. Мы взяли открытые данные с сайта клиники, разработали новый знак и собрали интерактивную версию главной. Иллюстрации созданы с помощью ИИ. Звонки по ссылкам ведут в настоящие регистратуры.|This independent PYX Studio concept uses public information from the clinic’s website. We designed a new mark and built an interactive homepage with AI-generated illustrations. The demo links to real reception phone numbers.');
 t('Редизайн сайта клиники с поиском услуг и выбором центра МРТ|A clinic website redesign with a service finder and MRI location selector');
 dictionary[name+' · '+label+' — PYX Studio']='Medstandart · Clinic website redesign — PYX Studio';
 concepts.medstandart={name,label,industry:t('Неврология и реабилитация|Neurology and rehabilitation'),tags:['websites'],concept:true,size:'9.65',cover:'medstandart',hero:'medstandart',
  demo:'medstandart/demo.html',intro:[intro,story],sections:[
   [t('Поиск по сокращению|Search by abbreviation'),t('В направлении на обследование часто стоит всего несколько букв. Введите «ЭНМГ», и каталог покажет полное название исследования и начальную стоимость. Если название неизвестно, можно начать с одного из четырёх разделов.|Visitors can enter the Russian abbreviation for electromyography to see the full test name and starting price. Visitors who prefer to browse can start with one of four categories.'),'medstandart-services'],
   [t('Перед визитом|Before the visit'),t('Вопросы о подготовке к приёму, ссылка на лицензию и адреса собраны рядом. У каждого адреса своя карточка с названием центра и ближайшей остановкой.|Practical questions, a link to the licence and the list of locations sit together. Each card pairs the centre’s name with its address and nearest public transport stop.'),'medstandart-patients'],
   [t('Два адреса МРТ|Two MRI locations'),t('В демоверсии выберите МРТ и переключитесь на Бабушкина, 17. Остановка и ссылка на карту изменятся. Можно скопировать телефон или вернуться к результатам поиска. Запрос и выбранный раздел сохранятся.|Choose MRI in the Russian demo and switch to 17 Babushkina Street. The stop and map link update together. Copy the number or go back to your results. The query and category stay in place.'),'medstandart-mobile']
  ]};
 conceptProof.medstandart=[t('Куда позвонить, если у двух центров один адрес?|Which number do I call when two centres share an address?'),
  t('Анализ сайта, навигация, айдентика и адаптивная разработка|Site review, navigation, visual identity and responsive development'),
  t('В каталоге 32 позиции. Выбор услуги определяет, какой телефон увидит посетитель. Для МРТ можно дополнительно выбрать адрес и открыть его на карте.|The directory has 32 entries. The selected service determines which phone number visitors see. For MRI, visitors can also select a location and open a map.'),
  t('Обсудить сайт клиники|Discuss a clinic website')];
 for(const [key,caption] of Object.entries({
  medstandart:'Главная страница «Медстандарта» с поиском и стеклянной моделью мозга|The Medstandart homepage with a search field and a glass brain illustration',
  'medstandart-services':'Четыре направления клиники и примеры цен|Four service categories and sample prices',
  'medstandart-patients':'Вопросы перед приёмом и контакты центров в Уфе|Patient questions and clinic contacts in Ufa',
  'medstandart-mobile':'Мобильная версия главной, каталога и карточки центра МРТ|The homepage, directory and MRI centre details on mobile'
 })){
  const alt=t(caption);conceptAlts[key]=alt;conceptDims[key+'.webp']=[1620,1080];
  dictionary['Увеличить изображение. '+alt]='Enlarge image. '+dictionary[alt];
 }
}
