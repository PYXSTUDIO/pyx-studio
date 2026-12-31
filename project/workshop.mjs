// A bilingual brief, three photographs and one local prototype per study.
export function workshop(add,finish){
 const story=(id,tag,copy)=>{
  const lines=copy.trim().split('\n');
  if(lines.length!==16)throw Error('Incomplete story '+id);
  add(id,tag,null,[id+'-detail',id+'-sample'],lines.slice(0,14).join('\n'));
  finish(id,lines[14],lines[15]);
 };
 story('krosh','style_logo',`
Айдентика пекарни|Bakery identity
Ремесленный хлеб|Artisan bread
Как узнать пекарню по свёрнутому пакету?|How do you recognise a bakery from a folded bag?
Из пекарни KROSH выходят с длинным багетом, парой булочек или одной слойкой. Продавец каждый раз заворачивает верх пакета на разную высоту. Иногда вместе с краем исчезает и название.|People leave KROSH with a baguette, two rolls or a single pastry. The baker folds each bag at a different height. Sometimes the fold takes the bakery name with it.
Поселили в нижней части пакета бегущий багет. У него короткие ноги, большой шаг и собственный пакет с покупками. На вывеске герой бежит к двери, на обёртке уходит за угол.|A running baguette lives at the foot of the bag. Short legs, a long stride and a shopping bag of its own. On the sign it runs towards the door. On the wrapper it disappears around a corner.
Один цвет для всей смены|One ink for the whole shift
Выбрали тёплую жёлтую бумагу и красную краску. Тот же рисунок можно поставить штампом на маленьком пакете. Убрали штриховку на корке и раздвинули ноги героя, чтобы он читался и в таком размере.|We chose butter-yellow paper and red ink. The smallest bag takes a rubber stamp. We removed the crust hatching and widened the stride so the runner would still read at that size.
Где проходит сгиб|Where the paper folds
Выберите выпечку и подверните пакет ещё на один оборот. Пунктир показывает сгиб, а на открытой части остаются название и герой.|Choose a pastry and fold the top over once more. A dashed rule marks the crease. The name and runner stay in sight.
Словесный знак, персонаж, вывеска и пакеты|Wordmark, mascot, shop sign and bags
Пекарю достаточно совместить нижнюю кромку штампа с линией на пакете. Тогда хлеб можно упаковать по-разному и сохранить подпись мастерской.|The baker needs one rule. Line up the bottom of the stamp with the mark on the bag. Each order can be wrapped differently and still carry the bakery signature.
Обсудить бренд пекарни|Discuss a bakery brand
Вывеска KROSH с бегущим багетом у полосатой маркизы|KROSH sign with a running baguette by a striped awning
Печатный рисунок на бумажных пакетах пекарни|Printed pattern on the bakery’s paper bags
Покупатель несёт багеты в пакете KROSH|A customer carrying baguettes in a KROSH bag
В руках прохожего пакет меняет форму. Красный рисунок остаётся виден даже на смятой бумаге.|The bag crumples in a passer-by’s hands. The red silhouette still comes through.
`);
 story('katok','style_logo',`
Навигация городского катка|Ice rink wayfinding
Городской спорт|Urban sport
Как дойти от проката до льда в коньках?|How do you get from the rental desk to the ice in skates?
У входа в KATOK посетитель смотрит на указатели над головой. После проката он чаще смотрит под ноги. Мы продублировали маршрут на полу двумя линиями, которые оставляют на льду лезвия.|Visitors look up at signs as they enter KATOK. Once they lace up, they tend to look down. A pair of blade tracks repeats the route on the floor.
На прямых линии идут вместе. Перед поворотом они расходятся дугой и собираются у номера следующей зоны. Так из одного движения получился рисунок для борта, билета и коридора.|The lines run together along straight sections. They fan out at a turn and meet at the next zone number. A single skating motion gives the boards, tickets and corridors their pattern.
Когда билет в перчатке|When a glove covers the ticket
Сеанс вынесли крупно к свободному краю. Вторая половина билета остаётся у контролёра. На обеих частях есть номер, чтобы сотруднику не пришлось разворачивать корешок.|The session number sits on the exposed edge. The attendant keeps the stub. A number appears on each half so staff can check either side at a glance.
От входа до выхода|From entrance to exit
Выберите точку назначения. Схема покажет, где сменить направление, а указатель повторит номер нужной зоны.|Pick a destination. The plan shows the turn and the sign repeats the number of the zone ahead.
Логотип, маршрут по зданию, билеты и указатели|Wordmark, indoor routes, tickets and signs
Для проката, льда и выхода есть три коротких маршрута. Каждый можно пройти по крупным цифрам или по линиям под ногами.|Rental, ice and exit each have a short route. Visitors can follow the large numbers above or the tracks below.
Обсудить навигацию|Discuss wayfinding
Надпись katok на борту ледовой арены|The katok wordmark on the rink boards
Голубые билеты на сеансы с крупными номерами|Pale blue admission tickets with large session numbers
Указатель зоны 02 и пара линий в коридоре катка|Zone 02 sign and a pair of lines in the rink corridor
Двойная линия переходит с пола на указатель. По этому стыку видно, где повернуть.|The twin line meets the overhead sign at the turn.
`);
 story('iskra','packages',`
Этикетки острых соусов|Hot sauce labels
Соусы и специи|Sauces and spices
Как выбрать остроту через стол?|How do you judge heat from across the table?
На столе три бутылки ISKRA. Гость уже взял в руки горячую лепёшку, и снимать крышку с каждой по очереди неудобно. Ему нужен короткий ответ на вопрос, какая из трёх острее.|There are three bottles of ISKRA on the table. With a warm tortilla in hand, opening each one is awkward. A diner wants to know which has the most heat.
Нарисовали один вулкан в трёх состояниях. Сначала над вершиной видна одна искра, затем короткая вспышка и целый столб огня. Под рисунком повторили шкалу точками.|We drew one volcano in three states. A single spark gives way to a short burst and then a column of fire. A row of dots repeats the scale below.
Гравюра на бумаге|Drawing with the grain
Для склона взяли резкие чёрные штрихи гравюры. На тёплой бумаге между ними видны небольшие просветы. Круги внизу оставили сплошными, чтобы их легко было сосчитать.|The slope uses the sharp black marks of a woodcut. Small gaps reveal the warm stock underneath. The dots remain solid for easy counting.
От искры до извержения|From spark to eruption
Выберите перец и посмотрите, как меняется верхняя часть рисунка. Переключитесь на маленький формат, чтобы проверить шкалу на этикетке пробника.|Choose a pepper and watch the top of the illustration change. Switch to a sample bottle to see how the scale works on a smaller label.
Иллюстрация, шкала остроты и два формата этикетки|Illustration, heat scale and two label sizes
На полноразмерной бутылке виден весь пейзаж. На пробнике остаются контур вершины, название и точки. Порядок вкусов одинаков в обоих наборах.|The full bottle shows the landscape. The sampler keeps the summit, name and dots. Both formats follow the same flavour order.
Обсудить дизайн этикеток|Discuss label design
Три стеклянные бутылки ISKRA с вулканом на этикетке|Three glass ISKRA bottles with volcanic labels
Крупный план печатных штрихов на этикетке соуса|Close-up of the engraved marks on the sauce label
Бутылка ISKRA на столе рядом с кукурузой и лаймом|ISKRA with grilled corn and lime on a restaurant table
Для проверки масштаба поставили бутылку рядом с тарелкой. Верхушка вулкана видна над краем посуды.|A plate gives a sense of scale. The top of the volcano sits above the rim.
`);
 story('pik','packages',`
Походные обеды|Trail meals
Еда для походов|Outdoor food
Сколько воды отмерить на двоих?|How much water do two hikers need?
На стоянке у пары туристов один котелок и два разных блюда PIK. Пока вода закипает, хочется сразу узнать общий объём, а затем разделить его между пакетами.|Two hikers share one pot and two different PIK meals. While the stove warms up, they need the total water volume and then the right amount for each pouch.
На верхней полосе оставили цвет, а под застёжкой предусмотрели место для объёма воды и времени ожидания. Цвет обозначает блюдо, а линия горного хребта повторяется на лицевой и обратной сторонах.|The zip sits between a colour band and space for water volume and waiting time. Colour identifies the meal. A ridgeline continues from the front around to the back.
Ниже линии отрыва|Below the tear line
На первом эскизе время приготовления оставалось на оторванной полоске. Перенесли цифры под застёжку. Теперь пакет можно закрыть и всё ещё видеть, когда открывать его снова.|On the first sketch the waiting time came off with the tear strip. We moved it below the zip. Hikers can seal a pouch and still see when to reopen it.
Один котелок на двоих|One pot for two
Соберите два обеда. На схеме видно, сколько воды приходится на каждую порцию и какое блюдо залить первым, чтобы оба были готовы одновременно.|Choose two meals. The diagram splits the water between pouches and shows which one to start first so both finish together.
Графика серии, маркировка и инструкция на пакете|Range graphics, labels and on-pack directions
В рюкзаке продукты различаются по цветному краю. У горелки главное место занимают две цифры. Они остаются на пакете до конца приготовления.|The coloured edge identifies each meal inside a pack. By the stove two numbers take priority and stay visible throughout preparation.
Обсудить линейку продуктов|Discuss a food range
Разноцветные пакеты PIK с горными пейзажами|PIK meal pouches with mountain landscapes
Воду наливают из походного чайника в открытый пакет|Water being poured into an open pouch from a camping kettle
Походное снаряжение и пакеты PIK в рюкзаке|Trail equipment and PIK pouches inside a backpack
Верхние полосы помогают найти нужный обед в рюкзаке, пока остальные вещи лежат на месте.|The bands help hikers find a meal without unpacking the rest of their kit.
`);
 story('mys','websites',`
Сайт дома у моря|Website for a coastal home
Жилая архитектура|Residential architecture
Из каких комнат видно воду?|Which rooms face the water?
Дом MYS вытянут вдоль скалистого берега. Со стороны моря он почти весь стеклянный. На плане покупателю нужно понять, где просыпаться с видом на залив, а где собираться всей семьёй в ветреный день.|MYS stretches along a rocky coast. Almost the entire seaward facade is glass. Looking at the plan, buyers want to know where they will wake up to the bay and where the family can gather on a windy day.
Собрали страницу как прогулку по одному этажу. От общего вида дома посетитель переходит в гостиную, а затем сам выбирает следующую комнату на плане.|The page follows a walk through a single storey. A view of the house leads into the living room. From there the visitor chooses the next room on the plan.
Вид с дивана|The view from the sofa
В кадре оставили низкую спинку, край камина и дальний мыс. Так легче представить, что видно из положения сидя и сколько стены действительно занимает окно.|The low backrest, fireplace and distant headland share the frame. It shows what a seated visitor sees and how much of the wall the window occupies.
Комнаты и террасы|Rooms and terraces
Выберите комнату. Схема выделит её границы и участок остекления. У каждой точки есть короткое пояснение о виде и выходе на улицу.|Choose a room. The plan highlights its footprint and window. Each stop describes the view and how to get outside.
Арт-дирекция, страница дома и интерактивный план|Art direction, property page and interactive plan
Покупатель может начать с вида на море или с планировки. Оба пути приводят к одной комнате с площадью, ориентацией окон и выходом на террасу.|Buyers can start with the sea view or the floor plan. Both lead to the same room with its area, window orientation and terrace access.
Обсудить сайт объекта|Discuss a property website
Главная страница MYS с панорамой дома на скалах|MYS landing page with a panorama of the cliff house
Гостиная со стеклянной стеной и видом на воду|A living room with sea views through a glass wall
Дом MYS и линия берега с высоты|MYS and the coastline from above
На последнем кадре хорошо видно, как дом тянется вдоль берега и где двор защищён от ветра.|The aerial view shows how the house follows the shore and shelters the courtyard from the wind.
`);
 story('spur','websites',`
Витрина городского велосипеда|City bicycle storefront
Велосипеды|Cycling
Сколько стоит велосипед с крыльями и багажником?|What does a bike with racks and guards cost?
SPUR собирает велосипеды вокруг одной рамы. Для будней к ней добавляют крылья и свет, для длинных поездок — багажник. На фотографии оба варианта выглядят почти одинаково, а вес и цена различаются.|SPUR builds its bikes around one frame. A weekday rider adds guards and lights. A touring rider needs a rack. Both builds look similar but differ in weight and price.
Поставили велосипед на первый экран, а комплектующие собрали в одну короткую форму. Человек видит, какое оборудование входит в сборку и сколько она весит целиком.|The bike opens the page. A compact builder lists the parts and shows the weight of the complete bike at every step.
Крупнее рамы|Beyond the silhouette
На общем плане почти не виден сварной шов. Приблизили соединение у каретки, чтобы показать переход от металла к глянцевой краске. Лиловый оттенок повторили на схеме сборки.|The weld is barely visible in a full profile. A close-up of the joint shows the transition from metal to glossy paint. The same lilac returns in the build diagram.
Сборка под маршрут|Build for the ride
Сравните три комплектации и добавьте багажник. На схеме появятся выбранные детали, а итоговая строка покажет вес и цену велосипеда.|Compare three builds and add a rack. The sketch adds the chosen parts and the summary shows the weight and price of the complete bike.
Лендинг модели, макросъёмка и конфигуратор|Product landing page, macro imagery and a build configurator
Комплектации отличаются конкретными предметами. На экране видно, сколько к весу базовой модели добавит повседневное оснащение.|Each option describes the actual equipment. A rider can see how much an everyday setup adds to the base bike.
Обсудить сайт с конфигуратором|Discuss a product configurator
Первый экран SPUR с лиловой велосипедной рамой|SPUR storefront with a lilac bicycle frame
Крупный план соединения труб и привода SPUR|Close-up of the frame joint and drivetrain
Велосипед SPUR на городской улице|SPUR bicycle on a city street
На студийном фоне видны детали, в движении — посадка и размер рамы относительно человека.|Studio shots show the parts. A rider in motion gives a sense of posture and frame size.
`);
 story('depo','ux_ui',`
Пересадка на электричку|Commuter rail connections
Железнодорожный транспорт|Rail travel
Хватит ли семи минут на соседнюю платформу?|Are seven minutes enough to change platforms?
В 08:33 электричка приходит на первую платформу. Следующая уходит в 08:40 с четвёртой. В приложении DEPO мы проверили, как меняется выбор рейса, если пассажир идёт с чемоданом и ему нужен лифт.|A train reaches platform one at 08:33. The connection leaves platform four at 08:40. In DEPO we explored how a suitcase and a lift change the choice of train.
Разделили интервал на время перехода и запас перед отправлением. Теперь две одинаковые на первый взгляд пересадки можно сравнить по минутам, которые остаются после перехода.|We split the interval into walking time and the margin left before departure. Two connections that look alike can now be compared by the minutes left on arrival.
Номер над путями|The platform overhead
Чёрный фон, белые цифры и жёлтая стрелка связывают экран с указателем на станции. Номер платформы остаётся в верхней части карточки, даже если изменилось время прибытия.|A black field, white digits and a yellow arrow connect the screen to the station sign. The platform number stays at the top even when the arrival time changes.
Переход с багажом|Changing trains with luggage
Переключитесь с лестницы на лифт и добавьте задержку. Если времени не хватает, прототип предложит следующий поезд. Расписание и время перехода вымышлены.|Switch from stairs to lift and add a delay. If the connection no longer works, the prototype suggests a later train. The times and services are fictional.
Аудит сценария пересадки, карточка рейса и шкала времени|Transfer flow audit, service card and timeline
Время перехода можно изменить, не начиная поиск заново. Если интервал слишком короткий, следующий рейс появляется рядом с исходным.|Travellers can change their walking time without repeating the search. If the connection is too tight, the next service appears alongside the first one.
Обсудить транспортный сервис|Discuss a transport app
Карточка пересадки DEPO на фоне пригородного поезда|DEPO connection card in front of a commuter train
Указатель четвёртой платформы на станции|Platform four sign at the station
Экран DEPO в руке пассажира у поезда|A passenger holding the DEPO screen beside the train
Два числа удобно сверить на ходу. Сверху остаётся время поезда, ниже — номер платформы.|Two numbers are easy to check on the move. The departure sits above the platform number.
`);
 story('flux','ux_ui',`
Планировщик зарядки электромобиля|EV charging planner
Электромобильность|Electric mobility
Когда возвращаться к машине?|When should I get back to the car?
Водитель поставил машину на зарядку и зашёл в кафе. На табло станции видна мощность в киловаттах. Чтобы решить, успеет ли он пообедать, нужна другая величина — минуты до выбранного уровня заряда.|A driver plugs in and walks into a café. The charger displays power in kilowatts. To decide whether there is time for lunch the driver needs minutes to a target charge.
В FLUX кольцо показывает текущий заряд и оставшуюся часть пути до цели. Рядом указываем, сколько энергии нужно получить. Для двух мощностей используем одну шкалу.|The FLUX ring separates the current charge from the amount left to reach the target. An energy figure sits alongside it. Both power settings share the same scale.
Цифры на расстоянии|Numbers at a distance
Взяли форму светового кольца вокруг разъёма и перенесли на экран. Разомкнутая дуга показывает разницу между текущим и целевым зарядом. В центре остаётся крупное число.|The ring around the charging port inspired the screen. An open arc shows the difference between current and target charge. The centre carries a large number.
Полчаса или час|Half an hour or an hour
Меняйте начальный заряд и мощность. Для батареи на 60 кВт·ч считаем время до 80% при постоянной мощности. Это условная модель без потерь и замедления зарядки.|Change the initial charge and power. The example uses a 60 kWh battery and constant power to reach 80%. It omits losses and charging taper.
Интерфейс станции, кольцевая шкала и расчёт времени|Charging interface, progress ring and time estimate
Одинаковый индикатор работает на экране станции и на телефоне. Проценты отвечают на вопрос о заряде, минуты помогают спланировать остановку.|The same indicator works on the charger and phone. Percentages describe the battery. Minutes help the driver plan the stop.
Обсудить интерфейс устройства|Discuss a device interface
Экран FLUX рядом с зарядным разъёмом автомобиля|FLUX interface beside a car charging port
Ряд зарядных станций под общей крышей|Charging stations under a shared canopy
Кольцо заряда FLUX на телефоне водителя|FLUX charge ring on the driver’s phone
На телефоне шкала остаётся той же ширины относительно экрана. Процент можно прочитать с вытянутой руки.|The ring keeps the same proportions on a phone. The percentage is legible at arm’s length.
`);
 story('rama','automation',`
Чат-бот багетной мастерской|Picture framing chatbot
Багет и печать|Custom framing
Что спросить у человека с постером в руках?|What do you ask someone holding a poster?
В RAMA приходит сообщение с фотографией и просьбой подобрать раму. Для первого расчёта мастеру нужны ещё три вещи. Размер листа, ширина паспарту и цвет багета.|RAMA receives a photograph and a request for a frame. A first estimate needs three more details. The print size, mat width and frame finish.
Собрали короткий диалог с наглядной схемой. Сначала человек указывает размер самой работы. Только после этого добавляет поле по краям и выбирает дерево. Мастер видит весь комплект в одной заявке.|A short conversation starts with the size of the print. A live drawing shows what happens as the customer adds a border and chooses a wood finish. The framer receives the choices together.
Три разных размера|Three sets of dimensions
Размер листа, видимое окно и внешний габарит рамы часто путают в переписке. На схеме окно на четыре миллиметра меньше листа по каждой оси. Это даёт перекрытие по два миллиметра с каждой стороны.|Print, opening and outer frame sizes often get mixed up in messages. The visible opening is four millimetres smaller than the sheet on each axis. That gives two millimetres of overlap on each edge.
Примерка паспарту|Try a mat
Выберите постер, ширину поля от края окна и отделку. Бот подготовит черновик с размерами в миллиметрах. В примере ширина профиля равна 20 мм. Заявка остаётся на экране.|Pick a print, a border measured from the opening and a finish. The bot drafts the dimensions in millimetres. This example uses a 20 mm moulding. Nothing gets sent.
Диалог, схема оформления и карточка заказа|Chat flow, framing preview and order card
Окно и внешний размер пересчитываются вместе. До согласования мастер сверяет фактические размеры работы, глубину профиля и толщину стекла.|The opening and outer size update together. The framer checks the actual artwork, profile depth and glazing before confirmation.
Обсудить чат-бота|Discuss a chatbot
Бот RAMA и угловые образцы деревянного багета|RAMA assistant and wooden frame corner samples
Мастер подбирает белое паспарту к синей графике|A framer aligning a white mat over a blue print
Готовый синий принт в раме в интерьере|The framed blue print in a room
В комнате широкое белое поле отделяет синюю форму от тёмной рамы. Его ширина задаётся ещё на этапе заявки.|The broad white border separates the blue shape from the dark wood. That width is part of the initial enquiry.
`);
 story('loft','automation',`
Заявки гостиничной службы|Hotel service requests
Гостиничный сервис|Hospitality operations
Кто принесёт полотенца в номер 204?|Who will bring towels to room 204?
Гость LOFT пишет в чат, что ему нужны полотенца, а из душа плохо уходит вода. Для гостя это одно сообщение. Для отеля это две задачи, которые могут выполнить разные сотрудники.|A LOFT guest sends one message about extra towels and a slow shower drain. The hotel needs two jobs handled by different people.
В прототипе ассистент выделяет каждую просьбу в отдельную карточку. В обеих остаются номер комнаты и исходное сообщение. Дежурный проверяет назначения до передачи в работу.|The assistant proposes a separate card for each request. Both retain the room number and original message. The duty manager reviews assignments before dispatch.
Одна дверь, две службы|One door, two teams
Горничной важны количество полотенец и номер. Технику нужно описание неисправности. Пожелание гостя о времени визита показываем обеим службам, чтобы никто не пришёл раньше.|Housekeeping needs the towel count and room number. Maintenance needs the fault description. Both receive the guest’s preferred visit time so nobody arrives early.
Что увидит дежурный|At the front desk
Выберите сообщение и время визита. Прототип разложит просьбы по службам или оставит вопрос дежурному, если данных мало. В примере с двумя задачами можно отметить каждую выполненной. Разбор трёх сообщений подготовлен заранее.|Choose a message and a visit time. The prototype routes requests or asks the duty manager to clarify missing information. In the two-task example, mark each job complete separately. All three messages use prepared responses.
Разбор обращений, маршрутизация и проверка заявок|Request parsing, routing and staff review
Каждая служба получает свою часть работы. Если гость просит просто зайти, в очередь попадает уточнение. Ассистент не придумывает причину визита.|Each team gets its part of the job. A vague request for a visit prompts a follow-up question. The assistant leaves the reason open.
Обсудить автоматизацию сервиса|Discuss service automation
Карточки заявок LOFT рядом с ключом от номера 204|LOFT request cards beside a room 204 key
Латунные цифры 204 на деревянной двери номера|Brass numerals on the wooden door of room 204
Сотрудник гостиницы готовит номер к заезду|A member of hotel staff preparing a room
Закрытие одной задачи не меняет статус второй. Дежурный видит, по какой просьбе ещё нужен ответ.|Closing one task leaves the other open. The duty manager can see which request still needs an answer.
`);
}
