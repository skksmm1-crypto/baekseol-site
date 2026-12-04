// Brand Story page: its texts, the five concern cards and the history timeline.
// Every text is [Korean, Russian, English], the same order as T in site.js.
// History source: the client's "Partnership-kor.pptx" (History of AMARTE, 1994 to now), kept in the deck's five-year bands
// because the deck gives no year per entry. Baekseol's own entries (4th value true) come from baekseol.kr.
const B = {
  hero_eb: ["브랜드 이야기", "История бренда", "Brand Story"],
  hero_h: ["중앙아시아인을 위해 특화된 K뷰티", "K-beauty, созданная для Центральной Азии", "K-beauty made for Central Asia"],
  decl_eb: ["백설의 시작", "С чего начинается Baekseol", "Where Baekseol begins"],
  decl_h: ["중앙아시아를 위한 K뷰티 브랜드, 백설", "Baekseol — бренд K-beauty для Центральной Азии", "Baekseol, the K-beauty brand for Central Asia"],
  decl_p: ["백설은 중앙아시아의 춥고 건조한 기후, 실내와 실외의 큰 온도차, 고기를 즐기는 식문화가 만드는 피부 고민에서 출발했습니다. 그 고민을 풀기 위한 화장품을 세계 최고 수준의 K뷰티 기술로 처음부터 새로 만들었습니다.",
    "Baekseol начался с проблем кожи, которые создают холодный сухой климат Центральной Азии, резкая разница температур в помещении и на улице и кухня, богатая мясом. Чтобы решить их, мы создали косметику с нуля — на технологиях K-beauty мирового уровня.",
    "Baekseol began with the skin concerns shaped by Central Asia's cold, dry climate, the sharp swing between indoor and outdoor temperatures, and a table rich in meat. To solve them, we built skincare from scratch with world-class K-beauty technology."],
  name_t: ["白雪, 눈처럼 맑게. 피부 속부터 바뀌는 변화.", "白雪 — «белый снег». Чистота, которая начинается изнутри кожи.", "白雪, white snow. A clarity that begins beneath the skin."],
  con_h: ["다섯 가지 환경, 다섯 가지 고민", "Пять условий — пять проблем кожи", "Five conditions, five skin concerns"],
  con_p: ["중앙아시아의 일상이 피부에 남기는 것들에 백설이 하나씩 답합니다.", "Baekseol отвечает на каждый след, который повседневная жизнь Центральной Азии оставляет на коже.", "Baekseol answers each mark that everyday life in Central Asia leaves on the skin."],
  st1: ["병 판매", "проданных флаконов", "bottles sold"],
  st2: ["건의 특허 · 인증 문서", "патентов и сертификатов", "patents and certificates"],
  st3: ["년, 연구의 시작", "год — начало исследований", "the year our research began"],
  claim: ["15만 병 판매로 입증된, 중앙아시아에 특화된 유일한 K뷰티 브랜드", "Единственный бренд K-beauty, созданный специально для Центральной Азии. Доказано 150 000 проданных флаконов.", "The only K-beauty brand made specifically for Central Asia, proven by 150,000 bottles sold."],
  phil_h: ["오랫동안 꾸준히, 평생 쓸 수 있는 화장품이 가장 좋은 화장품입니다.", "Лучшая косметика — та, которой можно пользоваться всю жизнь.", "The best skincare is the one you can use for a lifetime."],
  phil_p: ["유행을 따르지 않고, 피부의 근본적인 변화만 연구합니다.", "Мы не следуем моде. Мы изучаем глубокие изменения кожи.", "We don't chase trends. We study lasting change in the skin."],
  made_eb: ["만든 곳", "Кто создаёт", "Made by"],
  made_h: ["아마르떼의 아시아 브랜드", "Азиатский бренд Amarte", "The Asian brand of Amarte"],
  made_p: ["백설은 유황과 은행 추출물 연구로 미국과 일본에서 인정받은 화장품 기업 아마르떼가 만듭니다. 1994년부터 이어 온 연구와 발효 기술을 중앙아시아의 피부에 맞췄습니다.",
    "Baekseol создаёт Amarte — косметическая компания, признанная в США и Японии за исследования серы и экстракта гинкго. Исследования и технологии ферментации, которые мы ведём с 1994 года, адаптированы для кожи жителей Центральной Азии.",
    "Baekseol is made by Amarte, a skincare company recognised in the US and Japan for its research on sulfur and ginkgo extract. The research and fermentation know-how it has built since 1994 are tuned to Central Asian skin."],
  made_btn: ["백설 제품 보기", "Смотреть продукты Baekseol", "Shop Baekseol"],
  rd_btn: ["연구와 기술 보기", "Наука и R&D", "See the science & R&D"],
  his_h: ["백설을 만든 시간", "Годы, которые создали Baekseol", "The years behind Baekseol"],
  his_p: ["1994년 첫 연구부터 오늘까지", "От первых исследований 1994 года до сегодняшнего дня", "From the first research in 1994 to today"],
  now: ["현재", "сегодня", "today"],
  map_h: ["세계가 먼저 알아본 기술", "Технологии, которые первым оценил мир", "Technology the world noticed first"],
  map_p: ["아마르떼의 브랜드가 진출한 나라와 지역", "Страны и регионы, где представлены бренды Amarte", "Countries and regions where Amarte's brands are sold"],
};

// the five concerns: [icon paths, concern, where it comes from, Baekseol's answer]
const CONCERNS = [
  ['<path d="M3 9h11a3 3 0 1 0-3-3"/><path d="M3 14h15a3 3 0 1 1-3 3"/><path d="M3 19h7"/>',
    ["홍조", "Покраснение", "Redness"],
    ["강한 바람과 실내외 온도차", "Сильный ветер и перепады температуры", "Strong wind and indoor–outdoor temperature swings"],
    ["혈행 개선과 진정", "Микроциркуляция и успокоение", "Better circulation, calmer skin"]],
  ['<path d="M12 2v20M3.5 7l17 10M20.5 7l-17 10"/><path d="m9 4 3 2 3-2M9 20l3-2 3 2"/>',
    ["건조", "Сухость", "Dryness"],
    ["길고 건조한 겨울", "Долгая сухая зима", "Long, dry winters"],
    ["깊은 보습과 장벽 강화", "Глубокое увлажнение и защитный барьер", "Deep moisture, stronger barrier"]],
  ['<path d="M3 8c3-2 6 2 9 0s6-2 9 0"/><path d="M3 13c3-2 6 2 9 0s6-2 9 0"/><path d="M3 18c3-2 6 2 9 0s6-2 9 0"/>',
    ["잔주름", "Мелкие морщины", "Fine lines"],
    ["건조한 공기와 자외선", "Сухой воздух и ультрафиолет", "Dry air and UV light"],
    ["바이오펩타이드 재생", "Восстановление с биопептидами", "Bio-peptide renewal"]],
  ['<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
    ["잡티", "Пигментация", "Dark spots"],
    ["강렬한 햇살", "Яркое солнце", "Intense sunlight"],
    ["미백과 항산화", "Осветление и антиоксидантная защита", "Brightening and antioxidant care"]],
  ['<path d="M12 3c3 4 6 7 6 11a6 6 0 0 1-12 0c0-4 3-7 6-11Z"/><path d="M9.5 15a2.5 2.5 0 0 0 2.5 2.5"/>',
    ["트러블", "Высыпания", "Breakouts"],
    ["고기를 즐기는 식탁", "Кухня, богатая мясом", "A table rich in meat"],
    ["항염 케어", "Противо­воспалительный уход", "Anti-inflammatory care"]],
];

// where the brands are sold: [longitude, latitude, place, brands (a plain string is the same in every language), Baekseol's own market]
// From the partnership deck: the brand named in each export contract; where the deck names no brand, the contract itself is shown.
const PLACES = [
  [64, 41.5, ["우즈베키스탄", "Узбекистан", "Uzbekistan"], "BAEKSEOL", true],
  [67, 48.5, ["카자흐스탄", "Казахстан", "Kazakhstan"], "BAEKSEOL", true],
  [75.5, 42, ["키르기스스탄", "Кыргызстан", "Kyrgyzstan"], "BAEKSEOL", true],
  [70.5, 38, ["타지키스탄", "Таджикистан", "Tajikistan"], "BAEKSEOL", true],
  [104, 47, ["몽골", "Монголия", "Mongolia"], "BAEKSEOL", true],
  [69, 29.5, ["파키스탄", "Пакистан", "Pakistan"], "BAEKSEOL", true],
  [79, 22, ["인도", "Индия", "India"], "BAEKSEOL", true],
  [114, 2, ["동남아시아", "Юго-Восточная Азия", "Southeast Asia"], "BAEKSEOL", true],
  [127.8, 36.3, ["한국", "Корея", "Korea"], "AMARTE · ATOZIO · BELLAMA · SAN KRISTAR · BAEKSEOL"],
  [-98, 39, ["미국", "США", "United States"], "AMARTE · AVISELLE · SAN KRISTAR · MAUM"],
  [138.5, 36.5, ["일본", "Япония", "Japan"], "AMARTE · AVISELLE · MIOKI · BELLAMA · SAN KRISTAR"],
  [106, 33, ["중국", "Китай", "China"], "NOBLESSE · ATOZIO · SAN KRISTAR"],
  [114.2, 22.3, ["홍콩", "Гонконг", "Hong Kong"], "MIOGGI · KRISTAR"],
  [108.2, 16, ["베트남", "Вьетнам", "Vietnam"], ["다낭백화점 입점", "Универмаг в Дананге", "Da Nang department store"]],
  [100.8, 15, ["태국", "Таиланд", "Thailand"], ["CDIP 수출 계약", "Экспортный контракт с CDIP", "Export contract with CDIP"]],
  [134, -25, ["호주", "Австралия", "Australia"], ["Gold Rabbit 수출 계약", "Экспортный контракт с Gold Rabbit", "Export contract with Gold Rabbit"]],
  [53.5, 32.5, ["이란", "Иран", "Iran"], ["Tarashid Ziba 수출 계약", "Экспортный контракт с Tarashid Ziba", "Export contract with Tarashid Ziba"]],
  [45, 24, ["사우디아라비아", "Саудовская Аравия", "Saudi Arabia"], ["13종 수출 계약", "Экспортный контракт на 13 средств", "Export contract for 13 products"]],
];

const HISTORY = [
  { y: ["1994", "2000"], items: [
    ["유황한방필링을 이용한 피부개선 임상", "Клинические исследования улучшения кожи с серным травяным пилингом", "Clinical studies on skin improvement with sulfur herbal peeling"],
    ["유황한방필링 피부관리 화장품 개발", "Разработка уходовой косметики на основе серного травяного пилинга", "Developed skincare based on sulfur herbal peeling"],
  ] },
  { y: ["2001", "2005"], items: [
    ["피부관리샵 및 피부과에 유황한방필링 공급", "Поставки серного травяного пилинга в салоны и дерматологические клиники", "Supplied sulfur herbal peeling to skincare salons and dermatology clinics"],
    ["주식회사 아마르떼 법인 설립", "Основана компания Amarte Co., Ltd.", "Amarte Co., Ltd. incorporated"],
    ["브랜드 [WHINUS] 제품 출시 (모델: 이상아)", "Запуск бренда [WHINUS] (модель: Ли Сан А)", "Launched the [WHINUS] brand (model: Lee Sang-ah)"],
    ["브랜드 [MIOGGI] 홍콩 수출 계약 체결", "Контракт на экспорт [MIOGGI] в Гонконг", "Export contract for [MIOGGI] to Hong Kong"],
    ["화장품 제조공장 등록", "Зарегистрировано косметическое производство", "Registered a cosmetics manufacturing plant"],
  ] },
  { y: ["2006", "2010"], items: [
    ["유황한방필링을 대중적 상품화한 <Sulfur Plus> 출시 및 홈쇼핑 판매", "Выпуск <Sulfur Plus> — серного пилинга для домашнего ухода, продажи через телемагазин", "Launched <Sulfur Plus>, sulfur peeling for home use, sold on TV home shopping"],
    ["브랜드 [AMARTE] 미국(Dermatology & Dermatologic Surgery) 수출 계약(10년) 체결", "10-летний экспортный контракт [AMARTE] с США (Dermatology & Dermatologic Surgery)", "10-year US export contract for [AMARTE] (Dermatology & Dermatologic Surgery)"],
    ["서원대학교와 화장품 산학연 공동연구개발", "Совместные исследования с Университетом Совон", "Joint cosmetics R&D with Seowon University"],
    ["은행식초(은행추출물) 조성물 특허등록", "Патент на состав с уксусом гинкго (экстрактом гинкго)", "Patent registered: ginkgo vinegar (ginkgo extract) composition"],
    ["은행식초(은행추출물) 액즙 수거 과육 탈피기 특허등록", "Патент на устройство для очистки плодов гинкго и сбора сока", "Patent registered: ginkgo fruit peeler for juice collection"],
    ["제조공장 이전 (산업자원부 지정 BioRIC 입주)", "Производство переехало в государственный биоцентр BioRIC", "Plant moved into BioRIC, a government-designated bio centre"],
    ["벤처기업 선정 (중소기업청)", "Статус венчурной компании", "Certified as a venture company"],
    ["베트남 다낭백화점 입점", "Выход в универмаг Дананга, Вьетнам", "Entered a department store in Da Nang, Vietnam"],
    ["2006 수출업체 Package Tour 지원업체 선정 (중소기업청)", "Отбор в государственную программу поддержки экспортёров 2006 года", "Selected for the 2006 government exporter support programme"],
    ["제43회 무역의 날 산업자원부 표창", "Награда министра промышленности в 43-й День торговли", "Minister's commendation on the 43rd Trade Day"],
    ["미국 피부과 납품 개시", "Начало поставок дерматологическим клиникам США", "First deliveries to US dermatology clinics"],
    ["국내 피부관리실 및 병·의원 사업 진입", "Выход в салоны и клиники Кореи", "Entered Korean skincare salons and clinics"],
    ["미국 FDA 인증", "Сертификация FDA (США)", "US FDA certification"],
    ["수출유망중소기업 선정 (중소기업청)", "Статус перспективного экспортёра", "Named a promising export company"],
    ["앙드레김 패션쇼 메인 파트너 선정", "Главный партнёр показа Андре Кима", "Main partner of the André Kim fashion show"],
    ["브랜드 [AVISELLE] 미국(코리아홈쇼핑) 수출 계약 체결", "Экспортный контракт [AVISELLE] с США (Korea Home Shopping)", "US export contract for [AVISELLE] (Korea Home Shopping)"],
    ["은행식초(은행추출물)를 이용한 헤어제품 출시", "Средства для волос с уксусом гинкго", "Launched hair care with ginkgo vinegar"],
    ["무역협회 전문위원 선정", "Эксперт Корейской ассоциации международной торговли", "Appointed expert member of the Korea International Trade Association"],
    ["2008 미스코리아 충북선발대회 메인 파트너", "Главный партнёр отбора «Мисс Корея 2008» в провинции Чхунбук", "Main partner of Miss Korea 2008 Chungbuk"],
    ["중국 현지 제조공장 설립", "Открыт завод в Китае", "Opened a manufacturing plant in China"],
    ["은행식초(은행추출물) 생분해도 97.3% 인증", "Подтверждена биоразлагаемость уксуса гинкго: 97,3 %", "Ginkgo vinegar certified 97.3% biodegradable"],
    ["농림부장관상 금상 수상 (은행추출물과 쌀추출물로 만든 제품)", "Золотая награда министра сельского хозяйства (средства с экстрактами гинкго и риса)", "Gold prize from the Minister of Agriculture (ginkgo and rice extract products)"],
    ["미국 BEAUTYFIX 입점", "Выход на BEAUTYFIX (США)", "Listed on BEAUTYFIX (US)"],
    ["미국 DERMSTORE 입점", "Выход на DERMSTORE (США)", "Listed on DERMSTORE (US)"],
    ["브랜드 [NOBLESSE] 중국 수출 계약 체결", "Экспортный контракт [NOBLESSE] с Китаем", "China export contract for [NOBLESSE]"],
    ["ISO 9001:2000 인증", "Сертификат ISO 9001:2000", "ISO 9001:2000 certified"],
    ["KS A 9001:2007 인증", "Сертификат KS A 9001:2007", "KS A 9001:2007 certified"],
    ["미국 CTFA 은행식초(은행추출물) 원료 등재", "Уксус гинкго внесён в реестр ингредиентов CTFA (США)", "Ginkgo vinegar listed as an ingredient by CTFA (US)"],
    ["이란(Tarashid Ziba Co., Ltd.) 수출 계약 체결", "Экспортный контракт с Ираном (Tarashid Ziba Co., Ltd.)", "Export contract with Iran (Tarashid Ziba Co., Ltd.)"],
    ["한국 [AMARTE] 모델 선발대회 개최", "Конкурс моделей [AMARTE] в Корее", "[AMARTE] model contest held in Korea"],
    ["중국 [AMARTE] 모델 선발대회 개최", "Конкурс моделей [AMARTE] в Китае", "[AMARTE] model contest held in China"],
    ["브랜드 [AMARTE], [AVISELLE], [MIOKI] 일본(Japan Medix) 수출 계약 체결", "Экспортный контракт с Японией (Japan Medix): [AMARTE], [AVISELLE], [MIOKI]", "Japan export contract (Japan Medix) for [AMARTE], [AVISELLE] and [MIOKI]"],
    ["ISO 14001 인증", "Сертификат ISO 14001", "ISO 14001 certified"],
    ["은행식초 건강음료 [은행초] 생산", "Оздоровительный напиток с уксусом гинкго [Eunhaengcho]", "Ginkgo vinegar health drink [Eunhaengcho] produced"],
    ["은행식초 천연방부제 개발", "Натуральный консервант на основе уксуса гинкго", "Developed a natural preservative from ginkgo vinegar"],
    ["2009 무역의 날 충북 도지사 표창", "Награда губернатора Чхунбука в День торговли 2009 года", "Governor's commendation, Trade Day 2009"],
  ] },
  { y: ["2011", "2015"], items: [
    ["브랜드 [ATO HOUSE] 아토피성 피부를 위한 제품 출시", "[ATO HOUSE]: линия для кожи, склонной к атопии", "Launched [ATO HOUSE] for atopy-prone skin"],
    ["봉독 및 뱀독 화장품 제품 개발", "Косметика с пчелиным и змеиным ядом", "Developed bee-venom and snake-venom cosmetics"],
    ["유황한방필링 샵제품 리뉴얼", "Обновление салонной линии серного пилинга", "Renewed the salon sulfur peeling line"],
    ["[AMARTE] USA 제품 리뉴얼 및 미국 Sephora 입점", "Обновление [AMARTE] USA и выход в Sephora (США)", "[AMARTE] USA renewed and launched at Sephora (US)"],
    ["일본 지사 AMARTE JAPAN 법인 설립", "Основан японский филиал AMARTE JAPAN", "Founded AMARTE JAPAN"],
    ["일본 수출용 [AVISELLE] 제품 모델로 비스트 계약", "Группа BEAST — лицо [AVISELLE] в Японии", "K-pop group BEAST signed as the face of [AVISELLE] in Japan"],
    ["일본 Girls Award 매장(4,000개) 입점 및 제품 판매", "Выход в 4 000 магазинов Girls Award в Японии", "Entered 4,000 Girls Award stores in Japan"],
    ["일본 United Cube in Japan 메인 스폰서", "Главный спонсор United Cube in Japan", "Main sponsor of United Cube in Japan"],
    ["일본 Girls Award 2011 A/W Collection 참여 및 제품 홍보", "Участие в Girls Award 2011 A/W Collection", "Took part in Girls Award 2011 A/W Collection"],
    ["2011 무역의 날 300만불 수출탑 수상", "Награда «Экспорт на 3 млн долларов» в День торговли 2011 года", "$3 Million Export Tower award, Trade Day 2011"],
    ["실크추출물을 이용한 성형팩(실크톡스) 연구 개발 완료", "Завершена разработка моделирующей маски с экстрактом шёлка (Silktox)", "Completed R&D of the silk-extract contouring pack (Silktox)"],
    ["브랜드 [BELLAMA] 일본(Paltac) 수출 계약 체결", "Экспортный контракт [BELLAMA] с Японией (Paltac)", "Japan export contract for [BELLAMA] (Paltac)"],
    ["브랜드 [BELLAMA] <Escargot> 6종, <Honeybee> 4종 일본 출시", "[BELLAMA] в Японии: 6 средств <Escargot> и 4 средства <Honeybee>", "[BELLAMA] <Escargot> (6) and <Honeybee> (4) series launched in Japan"],
    ["일본 Paltac 전국 매장 납품 및 판매", "Поставки в магазины Paltac по всей Японии", "Supplied Paltac stores across Japan"],
    ["브랜드 [AMARTE] USA 홈페이지 오픈", "Открыт сайт [AMARTE] USA", "[AMARTE] USA website opened"],
    ["브랜드 [KRISTAR], [SAN KRISTAR] 출시 (한국, 미국, 일본, 홍콩, 중국 동시 출시)", "Запуск [KRISTAR] и [SAN KRISTAR] одновременно в Корее, США, Японии, Гонконге и Китае", "[KRISTAR] and [SAN KRISTAR] launched at once in Korea, the US, Japan, Hong Kong and China"],
    ["브랜드 [BELLAMA] 제품 국내 판매 개시", "Старт продаж [BELLAMA] в Корее", "[BELLAMA] sales began in Korea"],
    ["브랜드 [AMARTE] USA 아쿠아라인 제품(5종) 출시", "Линия Aqua от [AMARTE] USA (5 средств)", "[AMARTE] USA Aqua line launched (5 products)"],
    ["브랜드 [AMARTE] USA 미국 FDA 승인", "Одобрение FDA (США) для [AMARTE] USA", "US FDA approval for [AMARTE] USA"],
    ["유황한방필링프로그램 개발", "Разработана программа серного травяного пилинга", "Developed the sulfur herbal peeling programme"],
    ["유황한방필링시스템 3.3.5.5 제품 출시 (브랜드 [SAN KRISTAR])", "Система серного травяного пилинга 3.3.5.5 (бренд [SAN KRISTAR])", "Sulfur herbal peeling system 3.3.5.5 launched ([SAN KRISTAR])"],
    ["(주)아마르떼인터내셔널 홈페이지 오픈", "Открыт сайт Amarte International", "Amarte International website opened"],
    ["미국 Soft Surroundings 입점", "Выход в Soft Surroundings (США)", "Listed at Soft Surroundings (US)"],
    ["경제지 <포춘 Fortune>의 한국 화장품 유망브랜드 조사에서 [AMARTE] 2위 선정", "[AMARTE] — 2-е место среди перспективных корейских косметических брендов по версии Fortune", "[AMARTE] ranked 2nd among promising Korean beauty brands by Fortune"],
    ["유황한방필링시스템 3.3.5.5 일본 후생성 허가 등록 (56개 품목 허가)", "Система 3.3.5.5 зарегистрирована Министерством здравоохранения Японии (одобрено 56 наименований)", "System 3.3.5.5 registered with Japan's Ministry of Health (56 products approved)"],
    ["<Soft Surroundings>이 [AMARTE] USA 비비크림을 세계에서 가장 좋은 비비크림으로 선정", "Soft Surroundings назвал BB-крем [AMARTE] USA лучшим в мире", "Soft Surroundings named the [AMARTE] USA BB cream the world's best"],
    ["브랜드 [BELLAMA] 일본(Trial Company) 수출 계약 체결", "Экспортный контракт [BELLAMA] с Японией (Trial Company)", "Japan export contract for [BELLAMA] (Trial Company)"],
    ["은행식초(은행추출물)를 이용한 천연화장품 출시", "Натуральная косметика с уксусом гинкго", "Launched natural cosmetics with ginkgo vinegar"],
    ["한국무역협회 선정 New Exporters 300 인증", "Включение в список New Exporters 300 Корейской ассоциации международной торговли", "Named to the Korea International Trade Association's New Exporters 300"],
    ["호주(Gold Rabbit) 수출 계약 체결", "Экспортный контракт с Австралией (Gold Rabbit)", "Export contract with Australia (Gold Rabbit)"],
    ["피부과와 병원전용제품 생산 계약 체결", "Контракт с дерматологической клиникой на линию для клиник", "Contract with a dermatology clinic for a clinic-only line"],
    ["유황과 은행식초(은행추출물)를 이용한 여드름 제품 개발 완료", "Завершена разработка средств от акне с серой и уксусом гинкго", "Completed acne care with sulfur and ginkgo vinegar"],
    ["달팽이 점액질을 이용한 달팽이 화장품 출시", "Косметика с муцином улитки", "Launched snail mucin cosmetics"],
    ["피부과 학회 <Wonder 7-in-one> 제품 개발 및 임상", "<Wonder 7-in-one>: разработка и клинические испытания с дерматологическим обществом", "<Wonder 7-in-one> developed and clinically tested with a dermatology society"],
  ] },
  { y: ["2016", "2020"], items: [
    ["유황한방필링시스템 3.3.5.5 및 홈케어 기초 제품 중국 위생허가 검역 완료", "Система 3.3.5.5 и домашний уход прошли санитарный контроль Китая", "China hygiene-permit inspection completed for system 3.3.5.5 and home care"],
    ["미국 피부과 및 에스테틱에 유황한방시스템 3.3.5.5 런칭", "Запуск системы 3.3.5.5 в дерматологических и эстетических клиниках США", "System 3.3.5.5 launched in US dermatology and aesthetic clinics"],
    ["유황한방필링시스템 3.3.5.5 및 홈케어 기초 제품 중국 위생허가 승인 완료", "Получено санитарное разрешение Китая на систему 3.3.5.5 и домашний уход", "China hygiene permit approved for system 3.3.5.5 and home care"],
    ["미국 내 42개 백화점 입점", "42 универмага в США", "Entered 42 US department stores"],
    ["브랜드 [ATOZIO] 제품 출시", "Запуск бренда [ATOZIO]", "Launched the [ATOZIO] brand"],
    ["브랜드 [ATOZIO] 홈페이지 오픈", "Открыт сайт [ATOZIO]", "[ATOZIO] website opened"],
    ["브랜드 [AMARTE] USA 미국 FDA 의약품 등록 (BB크림, 선크림)", "BB-крем и солнцезащитный крем [AMARTE] USA зарегистрированы FDA как лекарственные средства", "[AMARTE] USA BB cream and sunscreen registered with the US FDA as drugs"],
    ["브랜드 [SAN KRISTAR] 제품 전세계 출시", "Мировой запуск [SAN KRISTAR]", "[SAN KRISTAR] launched worldwide"],
    ["신세계 면세점 입점", "Выход в магазины беспошлинной торговли Shinsegae", "Entered Shinsegae Duty Free"],
    ["KBS 월드 '더 뷰티' 프로그램 방영", "Эфир в программе The Beauty на KBS World", "Featured on KBS World's The Beauty"],
    ["브랜드 [AMARTE] USA 미국 에스테틱 제품 15종 출시", "15 профессиональных средств [AMARTE] USA для эстетических клиник США", "15 aesthetic-clinic products from [AMARTE] USA"],
    ["브랜드 [SAN KRISTAR] 일본 현지 홈페이지 오픈", "Открыт японский сайт [SAN KRISTAR]", "[SAN KRISTAR] Japanese website opened"],
    ["브랜드 [ATOZIO] 제품 신세계 면세점 입점", "[ATOZIO] в Shinsegae Duty Free", "[ATOZIO] entered Shinsegae Duty Free"],
    ["브랜드 [SAN KRISTAR] 제품 신세계 면세점 입점", "[SAN KRISTAR] в Shinsegae Duty Free", "[SAN KRISTAR] entered Shinsegae Duty Free"],
    ["몽골 독점 계약 체결", "Эксклюзивный контракт с Монголией", "Exclusive contract for Mongolia"],
    ["브랜드 [AMARTE] USA 미국 피부과 600여 곳 입점", "[AMARTE] USA более чем в 600 дерматологических клиниках США", "[AMARTE] USA in more than 600 US dermatology clinics"],
    ["브랜드 [SAN KRISTAR] 약손명가 코스메틱 계약 체결 (동안얼굴 프로그램)", "Контракт [SAN KRISTAR] с сетью Yakson House (программа молодости лица)", "[SAN KRISTAR] contract with Yakson House (youthful-face programme)"],
    ["유황한방필링프로그램 국내 한의원 입점", "Программа серного пилинга в клиниках корейской медицины", "Sulfur peeling programme entered Korean medicine clinics"],
    ["브랜드 [BELLAMA] 국내 방문판매 제품 출시", "Линия [BELLAMA] для прямых продаж в Корее", "[BELLAMA] direct-sales line launched in Korea"],
    ["브랜드 [BAEKSEOL] 탄생: 올인원 토너, 올인원 크림 출시", "Рождение [BAEKSEOL]: All In One Toner и All In One Cream", "[BAEKSEOL] is born: All In One Toner and All In One Cream", true],
  ] },
  { y: ["2021", null], items: [
    ["미국 Caravan Global과 브랜드 [MAUM] 기초제품 계약", "Контракт с Caravan Global (США) на уходовую линию [MAUM]", "Contract with Caravan Global (US) for [MAUM] skincare"],
    ["미국 Caravan Global에 손세정제 납품 (코스트코)", "Поставки антисептика для рук Caravan Global (Costco)", "Hand sanitiser supplied to Caravan Global (Costco)"],
    ["손세정제 미국 FDA 등록", "Антисептик для рук зарегистрирован FDA (США)", "Hand sanitiser registered with the US FDA"],
    ["일본 RI SOGY와 Two in one 손세정제 계약", "Контракт с RI SOGY (Япония) на антисептик Two in one", "Two-in-one hand sanitiser contract with RI SOGY (Japan)"],
    ["중국 피부협회 흰목이버섯(Tremella fuciformis) 제품(9종) 정식 수출", "Официальный экспорт 9 средств с тремеллой (Tremella fuciformis) для китайской ассоциации специалистов по коже", "Official export of 9 Tremella fuciformis products to a Chinese skin association"],
    ["브랜드 [AMARTE] USA 비비크림 신제품 7종 출시", "7 новых BB-кремов [AMARTE] USA", "7 new [AMARTE] USA BB creams"],
    ["브랜드 [ATOZIO] 필립스멀티와의 독점공급 계약 체결", "Эксклюзивный контракт на поставку [ATOZIO] с Philips Multi", "Exclusive supply contract for [ATOZIO] with Philips Multi"],
    ["브랜드 [BAEKSEOL] 올인원 앰플, BB크림, 워시 출시", "[BAEKSEOL]: All In One Ampoule, BB Cream и Wash", "[BAEKSEOL] All In One Ampoule, BB Cream and Wash launched", true],
    ["브랜드 [BAEKSEOL] 동남아시아, 중앙아시아 진출", "[BAEKSEOL] выходит в Юго-Восточную и Центральную Азию", "[BAEKSEOL] enters Southeast and Central Asia", true],
    ["브랜드 [ATOZIO] 프리미엄 헤어칼라(염색제) 블랙빗 출시", "Премиальная краска для волос [ATOZIO] Black Bit", "[ATOZIO] premium hair colour Black Bit launched"],
    ["브랜드 [ATOZIO] 중국 위생허가기관과 수출 계약 체결", "Экспортный контракт [ATOZIO] с китайским агентством санитарных разрешений", "[ATOZIO] export contract with a Chinese hygiene-permit agency"],
    ["브랜드 [AMARTE] 미국 Amazon 메인 상품으로 입점", "[AMARTE] среди главных товаров на Amazon (США)", "[AMARTE] featured on Amazon US"],
    ["브랜드 [AMARTE] USA 미국 에스테틱 제품 20종으로 확대 출시", "Профессиональная линия [AMARTE] USA расширена до 20 средств", "[AMARTE] USA aesthetic line expanded to 20 products"],
    ["브랜드 [ATOZIO OT] 8종 제품 출시", "8 средств [ATOZIO OT]", "8 [ATOZIO OT] products launched"],
    ["브랜드 [GLUCELL] 신제품 출시", "Новинки бренда [GLUCELL]", "New [GLUCELL] products launched"],
    ["실크톡스 신제품 개발", "Новое средство Silktox", "New Silktox product developed"],
    ["얼굴 해독 프로그램 개발", "Разработана программа детокса лица", "Face detox programme developed"],
    ["얼굴 해독 프로그램 한의원 공급", "Программа детокса лица в клиниках корейской медицины", "Face detox programme supplied to Korean medicine clinics"],
    ["당뇨 식품 [당백삼] 출시", "Продукт питания [Dangbaeksam] для людей с диабетом", "Launched [Dangbaeksam], a food for people managing diabetes"],
    ["사우디아라비아 13종 수출 계약 체결", "Экспортный контракт с Саудовской Аравией (13 средств)", "Export contract with Saudi Arabia (13 products)"],
    ["태국 CDIP 수출 계약 체결", "Экспортный контракт с CDIP (Таиланд)", "Export contract with CDIP (Thailand)"],
  ] },
];

// built once; a language change swaps the texts (the history is repacked, since text length changes how much fits on a page)
const cardsEl = document.getElementById("bCards");
// each card opens that concern in the All In One blocks of the Baekseol product list
cardsEl.innerHTML = CONCERNS.map(([ico], i) => `<a class="bcard" href="products.html?brand=baekseol#${["redness", "dryness", "lines", "spots", "breakouts"][i]}"><div class="ico"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${ico}</svg></div><h3></h3><p class="why"></p><p class="ans"></p></a>`).join("");
// history: the section pins to the screen while it is scrolled through; each scroll step turns one page of entries,
// and the dots on the right are the pages (a band of years can take several). Pages are packed by measuring, so no entry is cut off.
const tl = document.getElementById("tl");
tl.innerHTML = `<div class="tl-stage"><div class="tl-side"><div class="tl-head" id="tlHead"><h2 class="title" data-b="his_h"></h2><p class="subtitle" data-b="his_p"></p></div><div class="tl-year" id="tlYear"></div><div class="tl-count" id="tlCount"></div></div><div class="tl-pages" id="tlPages"></div><nav class="tl-dots" id="tlDots"></nav></div>`;
const tlPages = document.getElementById("tlPages"), tlDots = document.getElementById("tlDots"), tlYear = document.getElementById("tlYear"), tlCount = document.getElementById("tlCount");
let tlList = [], tlCur = -1, tlStep = 1;   // tlList: one { era, el } per page
const tlYears = e => `<span>${e.y[0]}</span><i>–</i><span${e.y[1] ? "" : ' class="now"'}>${e.y[1] || B.now[lang]}</span>`;
function tlBuild() {
  tlPages.innerHTML = ""; tlList = [];
  // measure with the side column at its tallest (the band that ends in a word, a full counter), so a later band cannot shrink the page
  tlYear.innerHTML = tlYears(HISTORY[HISTORY.length - 1]); tlCount.textContent = "00 / 00";
  const room = tlPages.clientHeight;
  HISTORY.forEach((e, era) => {
    let ol = null;
    e.items.forEach(it => {
      const li = document.createElement("li");
      li.className = "tl-item" + (it[3] ? " bs" : "");
      li.innerHTML = (it[3] ? "<span>baekseol</span>" : "") + esc(it[lang]);
      if (ol) ol.append(li);
      if (!ol || (ol.scrollHeight > room && ol.children.length > 1)) {   // first entry of the band, or the page is full
        li.remove();
        ol = document.createElement("ol"); ol.className = "tl-page"; ol.append(li); tlPages.append(ol);
        tlList.push({ era, el: ol });
      }
    });
  });
  tlList.forEach(p => [...p.el.children].forEach((li, k) => li.style.setProperty("--k", k)));
  tlDots.innerHTML = tlList.map((p, i) => `<button type="button" data-p="${i}" aria-label="${HISTORY[p.era].y[0]} – ${HISTORY[p.era].y[1] || B.now[lang]}"></button>`).join("");
  tlStep = Math.round(innerHeight * 0.7);   // scroll distance that turns one page
  tl.style.height = tl.firstElementChild.offsetHeight + (tlList.length - 1) * tlStep + "px";
  // where the heading waits before the section pins: centred at the top of the stage (it then glides to its place above the years)
  const stage = tl.firstElementChild, head = document.getElementById("tlHead");
  stage.style.setProperty("--hx", Math.round((stage.clientWidth - head.offsetWidth * 1.2) / 2 - head.offsetLeft) + "px");
  stage.style.setProperty("--hy", Math.round(24 - head.offsetTop) + "px");
  tlCur = -1; tlYear.dataset.era = ""; tlTurn();
}
function tlTurn() {   // shows the page that matches how far the pinned section has been scrolled
  tl.firstElementChild.classList.toggle("pinned", tl.getBoundingClientRect().top < innerHeight * 0.25);
  const i = Math.max(0, Math.min(tlList.length - 1, Math.round(-tl.getBoundingClientRect().top / tlStep)));
  if (i === tlCur) return;
  tlCur = i;
  tlList.forEach((p, k) => { p.el.classList.toggle("on", k === i); p.el.classList.toggle("past", k < i); });
  [...tlDots.children].forEach((d, k) => d.classList.toggle("on", k === i));
  const era = tlList[i].era, e = HISTORY[era];
  if (tlYear.dataset.era !== String(era)) {
    tlYear.dataset.era = era;
    tlYear.innerHTML = tlYears(e);
    tlYear.classList.remove("flip"); void tlYear.offsetWidth; tlYear.classList.add("flip");
  }
  tlCount.textContent = String(i + 1).padStart(2, "0") + " / " + String(tlList.length).padStart(2, "0");
}
let tlQueued = false;
addEventListener("scroll", () => { if (!tlQueued) { tlQueued = true; requestAnimationFrame(() => { tlQueued = false; tlTurn(); }); } }, { passive: true });
tlDots.addEventListener("click", e => {
  const b = e.target.closest("[data-p]"); if (!b) return;
  scrollTo({ top: scrollY + tl.getBoundingClientRect().top + b.dataset.p * tlStep, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
});
// repack when the screen really changes size (a phone's address bar sliding away is not one) and once the web font has loaded
let tlW = innerWidth, tlH = innerHeight, tlTimer;
addEventListener("resize", () => { clearTimeout(tlTimer); tlTimer = setTimeout(() => {
  if (innerWidth !== tlW || Math.abs(innerHeight - tlH) > 120) { tlW = innerWidth; tlH = innerHeight; tlBuild(); }
}, 200); });
document.fonts?.ready.then(() => tlBuild());
// map: one pin and one list row per place; pointing at either lights up both
document.getElementById("bMapDots").setAttribute("d", WORLD_DOTS);
const mapEl = document.getElementById("bMap"), placesEl = document.getElementById("bPlaces");
mapEl.insertAdjacentHTML("beforeend", PLACES.map(([lon, lat, , , bs], i) => `<button type="button" class="bpin${bs ? " bs" : ""}" data-i="${i}" style="left:${((lon + 180) / 3.6).toFixed(2)}%;top:${((78 - lat) / 1.34).toFixed(2)}%;animation-delay:${i * 0.18}s"><span></span></button>`).join(""));
placesEl.innerHTML = PLACES.map((p, i) => `<li data-i="${i}"${p[4] ? ' class="bs"' : ""}><b></b><span></span></li>`).join("");
const hot = (i, on) => document.querySelectorAll(`.bworld [data-i="${i}"]`).forEach(el => el.classList.toggle("hot", on));
[mapEl, placesEl].forEach(box => ["pointerover", "pointerout", "focusin", "focusout"].forEach(ev => box.addEventListener(ev, e => {
  const el = e.target.closest("[data-i]"); if (el) hot(el.dataset.i, ev === "pointerover" || ev === "focusin");
})));
const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
onRender(() => {
  document.querySelectorAll("[data-b]").forEach(el => { el.textContent = B[el.dataset.b][lang]; });
  document.title = B.hero_eb[lang] + " · Baekseol";
  cardsEl.querySelectorAll(".bcard").forEach((c, i) => { ["h3", ".why", ".ans"].forEach((s, k) => { c.querySelector(s).textContent = CONCERNS[i][k + 1][lang]; }); });
  tlBuild();
  PLACES.forEach(([, , name, brands], i) => {
    const b = typeof brands === "string" ? brands : brands[lang];
    mapEl.querySelector(`.bpin[data-i="${i}"]`).setAttribute("aria-label", name[lang] + ": " + b);
    mapEl.querySelector(`.bpin[data-i="${i}"] span`).textContent = name[lang];
    const li = placesEl.children[i]; li.children[0].textContent = name[lang]; li.children[1].textContent = b;
  });
  document.querySelectorAll("[data-count].done").forEach(showCount);
});

function showCount(el, part = 1) {
  const n = Math.round(Number(el.dataset.count) * part);
  el.textContent = (el.dataset.plain ? String(n) : n.toLocaleString(LANGS[lang])) + (el.dataset.suffix || "");
}
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window);
if (calm) {
  document.querySelectorAll("[data-count]").forEach(el => { el.classList.add("done"); showCount(el); });
} else {
  // sections fade up once, like the home page
  const rv = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("shown"); rv.unobserve(en.target); } }), { threshold: 0.08 });
  document.querySelectorAll("[data-rv]").forEach(el => { el.classList.add("mov"); rv.observe(el); });
  // numbers count up when they come into view
  const cnt = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return;
    cnt.unobserve(en.target);
    const el = en.target, t0 = performance.now();
    (function tick(t) {
      const p = Math.min(1, (t - t0) / 1400);
      showCount(el, 1 - Math.pow(1 - p, 3));
      if (p < 1) requestAnimationFrame(tick); else el.classList.add("done");
    })(t0);
  }), { threshold: 0.6 });
  document.querySelectorAll("[data-count]").forEach(el => cnt.observe(el));
}
