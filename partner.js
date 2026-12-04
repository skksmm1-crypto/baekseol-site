// Global Partnership page: the whole Business menu of baekseol.kr as four chapters.
// Every text is [Korean, Russian, English], the same order as T in site.js.
// Source: baekseol.kr business_rd.php (R&D center), business_patent.php (patents), business_global.php (global, ODM, OGM)
// and its order-inquiry form (members only, so only its purpose is used). "선교사님" is written "현지 전문가" (client's rule).
const P = {
  hero_eb: ["글로벌 파트너십", "Глобальное партнёрство", "Global Partnership"],
  hero_h: ["비즈니스를 함께 세워갑니다", "Строим бизнес вместе", "We build the business together"],
  decl_eb: ["백설의 비즈니스", "Бизнес с Baekseol", "Business with Baekseol"],
  decl_h: ["제품만 보내지 않습니다.\n비즈니스가 세워지는 모든 과정에 함께합니다.", "Мы не просто отправляем товар.\nМы рядом на каждом этапе становления бизнеса.", "We don't just ship products.\nWe stay through every step of building the business."],
  decl_p: ["현지에 맞는 제품을 개발하고 지역 비즈니스를 세우기 위해, 현장 방문부터 샘플 개발, 제품 선적까지 세심하게 참여합니다.\n특히 인도와 중앙아시아 바이어와 더 많이 협업할 수 있도록 다양한 길을 준비하고 있습니다.",
    "Чтобы создать продукт для вашего рынка и выстроить бизнес в регионе, мы участвуем во всём: от визита на место и разработки образцов до отгрузки.\nОсобое внимание — сотрудничеству с партнёрами из Индии и Центральной Азии.",
    "To develop products that fit your market and build a business in your region, we take part in everything, from the first site visit and sample development to shipment.\nWe are opening more routes for buyers in India and Central Asia in particular."],
  rd_h: ["현지의 기후, 피부 타입, 소비자 선호까지 고려한 현지 맞춤형 화장품을 개발합니다.", "Мы создаём косметику для конкретного региона: с учётом климата, типа кожи и предпочтений покупателей.", "We develop skincare for each region, shaped by its climate, skin types and what its customers prefer."],
  rd_p: ["‘오랫동안 꾸준히 사용할 수 있는 화장품을 만든다’는 철학을 제품에 고스란히 담기 위해, 백설은 더 많은 시간과 수고를 들입니다.\n제품을 개발하기까지 여러 차례 현지를 직접 찾아가, 현지 전문가와 함께 기후와 피부 타입, 시장과 소비자 선호를 살핍니다.\n이렇게 만든 현지 맞춤형 화장품이 ‘오랫동안 꾸준히 쓰는 화장품’의 비결입니다.",
    "Чтобы воплотить нашу философию — «косметика, которой можно пользоваться долгие годы», — Baekseol вкладывает больше времени и труда.\nДо запуска продукта мы много раз приезжаем в регион и вместе с местными специалистами изучаем климат, типы кожи, рынок и предпочтения покупателей.\nТак появляется косметика, созданная для региона, — ею и пользуются годами.",
    "To put our philosophy, skincare you can keep using for years, into every product, Baekseol spends more time and effort.\nBefore a product is developed we visit the region many times and study its climate, skin types, market and customer preferences with local experts.\nSkincare built for the region this way is the reason people keep using it."],
  lab_h: ["25년 발효과학을 담는 최고 수준의 R&D 시설과 코스메틱 전문 연구 인력", "Лаборатория высшего уровня и исследователи-косметологи: 25 лет науки о ферментации", "A top-level R&D facility and specialist cosmetic researchers, carrying 25 years of fermentation science"],
  lab_p: ["세포 연구와 효과 분석이 모두 가능한 연구소", "Лаборатория, где возможны и клеточные исследования, и анализ эффективности", "A laboratory equipped for both cell research and efficacy analysis"],
  pol_h: ["센터 운영 방침", "Принципы работы центра", "How the center works"],
  pol_p: ["최고의 연구진이 최고의 제품을 개발하기 위해 노력하는 곳, 중앙 연구소입니다.", "Центральная лаборатория — место, где лучшие исследователи создают лучшие продукты.", "The central laboratory: where the best researchers work to develop the best products."],
  pt_h: ["25년 발효과학이 만든 세 가지 원료", "Три вида сырья, созданные 25 годами науки о ферментации", "Three raw materials from 25 years of fermentation science"],
  pt_p: ["백설 화장품에는 25년의 발효과학 기술이 고스란히 담겨 있습니다.\n원료 추출 기술은 세계 최초로 특허 출원되었고, 미국 FDA 승인과 일본 후생성 허가, 중국 위생허가를 받아 세계 각국으로 수출됩니다.",
    "В косметике Baekseol — 25 лет технологий ферментации.\nТехнология экстракции сырья первой в мире заявлена на патент; продукция одобрена FDA (США), Минздравом Японии и санитарными органами Китая и экспортируется по всему миру.",
    "Baekseol skincare carries 25 years of fermentation technology.\nThe extraction technology was the first of its kind filed for a patent; the products hold US FDA approval, Japanese health-ministry approval and Chinese hygiene permits, and are exported worldwide."],
  world: ["전 세계 %d개 나라와 지역에서 비즈니스를 함께 세워갑니다", "Строим бизнес вместе в %d странах и регионах мира", "Building business together in %d countries and regions"],
  world_p: ["미주, 유럽, 아시아, 중앙아시아까지. 한국에서 출발한 백설이 닿는 곳입니다.", "Америка, Европа, Азия и Центральная Азия: куда приходит Baekseol из Кореи.", "The Americas, Europe, Asia and Central Asia: where Baekseol travels from Korea."],
  legend: ["백설 진출국", "Рынки Baekseol", "Baekseol markets"],
  korea: ["한국", "Корея", "Korea"],
  way_h: ["두 가지 협업 방식", "Два формата сотрудничества", "Two ways to work with us"],
  way_p: ["만들어 보내 드리는 ODM, 현지 마케팅과 기술교육까지 함께하는 OGM.", "ODM — разрабатываем и производим. OGM — ещё и маркетинг с обучением на месте.", "ODM: we develop and make it. OGM: we also join your local marketing and training."],
  fits: ["추천", "Кому подходит", "Best for"], yes: ["포함", "включено", "included"], no: ["미포함", "не включено", "not included"],
  od_h: ["발주 문의", "Запрос на заказ", "Order inquiry"],
  od_p: ["아래 세 가지를 알려 주시면 더 빠르게 안내해 드립니다.", "Сообщите нам три вещи — и мы ответим быстрее.", "Tell us these three things and we can answer faster."],
  end_h: ["새로운 시장을 함께 열 파트너를 찾습니다.", "Мы ищем партнёров, чтобы вместе открывать новые рынки.", "We are looking for partners to open new markets with."],
  end_btn: ["발주 문의하기", "Отправить запрос", "Send an order inquiry"],
};

// the five chapters (ids of the sections)
const NAV = [["rd", ["R&D 센터", "R&D-центр", "R&D Center"]], ["patent", ["특허 기술", "Патенты и технологии", "Patents & Technology"]], ["global", ["글로벌", "Мир", "Global"]], ["ways", ["협업 방식", "Форматы работы", "Ways to Work"]], ["order", ["발주 문의", "Заказ", "Order Inquiry"]]];
// the page in numbers: [figure (null: the number of markets), what it counts]
const FACTS = [
  [null, ["수출 국가와 지역", "стран и регионов экспорта", "export countries and regions"]],
  [7, ["백설 진출국", "рынков Baekseol", "Baekseol markets"]],
  [25, ["년 발효과학", "лет науки о ферментации", "years of fermentation science"]],
  [15, ["특허 · 인증 서류", "патентов и сертификатов", "patents and certificates shown"]],
];
// what the laboratory can analyse: [method, what]
const CAPS = [
  ["PCR", ["DNA 분석", "Анализ ДНК", "DNA analysis"]],
  [["항원항체", "Антиген–антитело", "Antigen–antibody"], ["단백질 분석", "Анализ белков", "Protein analysis"]],
  [["세포", "Клетки", "Cells"], ["효과 및 안전성 분석", "Эффективность и безопасность", "Efficacy and safety analysis"]],
  [["미생물", "Микроорганизмы", "Microorganisms"], ["안전성 분석", "Анализ безопасности", "Safety analysis"]],
];
const POLICY = [
  [["현지 맞춤 화장품 개발", "Косметика, созданная для региона", "Skincare built for the region"], ["백설의 발효 기술을 바탕으로 현지 전문가와 협업해 제품을 기획하고, 그에 맞는 최적의 화장품을 개발합니다.", "На основе технологий ферментации Baekseol мы планируем продукты вместе с местными специалистами и разрабатываем под них лучшие формулы.", "On Baekseol's fermentation technology, we plan products with local experts and develop the best formulas to match."]],
  [["최고 수준의 R&D 시설과 전문 연구 인력", "Лаборатория высшего уровня и исследователи-косметологи", "A top-level R&D facility and specialist researchers"], ["최고 수준의 R&D 시설에서 발효 화장품 25년 장인의 기술과 노하우를 그대로 담아냅니다.", "В лаборатории высшего уровня воплощается опыт 25 лет работы с ферментированной косметикой.", "A quarter century of fermented-skincare craft and know-how, put to work in a top-level facility."]],
  [["현지 교육과 기술 시연", "Обучение и демонстрации на месте", "On-site training and demonstrations"], ["현지 소비자가 최고의 만족감을 느낄 수 있도록, 현지를 방문해 제품 교육과 기술 시연 행사를 직접 진행합니다.", "Чтобы покупатели в регионе остались довольны, мы сами приезжаем, обучаем работе с продуктами и показываем технологии.", "So that local customers are fully satisfied, we visit the region and run product training and technology demonstrations ourselves."]],
];
// the three raw materials: [badge, name, what it is]
const RAWS = [
  [["세계 특허", "Мировой патент", "World patent"], ["25년 발효 은행 추출물", "Экстракт гинкго 25-летней ферментации", "25-year fermented ginkgo extract"], ["피부 재생과 항산화를 위해 은행을 25년 이상 발효하고 추출합니다. 이 원료 기술은 세계 최초로 특허 출원되었습니다.", "Гинкго ферментируют и экстрагируют более 25 лет — для восстановления кожи и антиоксидантной защиты. Технология первой в мире заявлена на патент.", "Ginkgo is fermented and extracted for more than 25 years, for skin renewal and antioxidant care. The technology was the first of its kind filed for a patent."]],
  [["국내 최초", "Впервые в Корее", "First in Korea"], ["무독성 식물성 유황", "Нетоксичная растительная сера", "Non-toxic plant-derived sulfur"], ["국내 최초로 무독성 식물성 유황을 제품의 원재료로 사용합니다.", "Впервые в Корее нетоксичная растительная сера используется как сырьё для косметики.", "The first non-toxic plant-derived sulfur used as a product raw material in Korea."]],
  [["프리미엄 원료", "Премиальное сырьё", "Premium material"], ["황금 누에고치 실크 추출물", "Экстракт шёлка золотого кокона", "Golden cocoon silk extract"], ["황금 누에고치에서 얻은 실크 추출물을 담았습니다.", "Экстракт шёлка, полученный из золотых коконов шелкопряда.", "Silk extract drawn from golden silkworm cocoons."]],
];
// the documents, in the two groups of the client's patent page: [picture in img2/rd (the blurred copies made for the Science page), caption]
const DOCS = [
  [["특허 · 기술력 인증", "Патенты и технологии", "Patents and technology"], [
    ["p10", ["특허증 · 은행식초 제조 방법", "Патент · способ получения уксуса гинкго", "Patent · ginkgo vinegar production method"]],
    ["p11", ["특허증 · 액즙 수거 과육 탈피기", "Патент · устройство для очистки плодов гинкго", "Patent · ginkgo fruit peeler"]],
    ["p02", ["시험성적서 · 2nm 입자 크기", "Протокол испытаний · частицы 2 нм", "Test report · 2nm particle size"]],
    ["p03", ["시험성적서 · 생분해도 97.3%", "Протокол испытаний · биоразлагаемость 97,3 %", "Test report · 97.3% biodegradable"]],
    ["p04", ["시험성적서 · 스테로이드 미검출", "Протокол испытаний · стероиды не обнаружены", "Test report · no steroids detected"]],
    ["p27", ["기업부설연구소 인정서", "Свидетельство о корпоративной лаборатории", "Corporate R&D center certificate"]],
    ["p05", ["국제 화장품 원료 등재 (CTFA)", "Международный реестр ингредиентов (CTFA)", "International ingredient listing (CTFA)"]],
    ["p01", ["미국 FDA 등록 정보", "Запись о регистрации в FDA (США)", "US FDA registration record"]],
    ["iso22716", ["ISO 22716 화장품 GMP", "ISO 22716: GMP для косметики", "ISO 22716 cosmetics GMP"]],
    ["p17", ["ISO 9001 품질경영", "ISO 9001: менеджмент качества", "ISO 9001 quality management"]],
    ["p18", ["ISO 14001 환경경영", "ISO 14001: экологический менеджмент", "ISO 14001 environmental management"]],
  ]],
  [["벤처 · 수출 혁신", "Венчур и экспорт", "Venture and export"], [
    ["p31", ["벤처기업 확인서", "Свидетельство венчурной компании", "Venture company certificate"]],
    ["p23", ["수출유망중소기업 지정증", "Статус перспективного экспортёра", "Promising exporter designation"]],
    ["p21", ["New Exporters 300 인증서", "Сертификат New Exporters 300", "New Exporters 300 certificate"]],
    ["p24", ["산업자원부 장관 표창", "Грамота министра промышленности", "Minister of Industry commendation"]],
  ]],
];

// the two ways of working: [short name, full name, the one-line difference, what it is, who it suits, scope (which of SCOPE it covers), steps];
// a step with a 2nd value true is one only this way has. OGM = ODM plus local marketing and training (the client's definition, 2026-12-03).
const SCOPE = [["제품 개발", "Разработка продукта", "Product development"], ["제조 · 선적", "Производство и отгрузка", "Manufacturing & shipment"], ["현지 마케팅", "Маркетинг на месте", "Local marketing"], ["기술교육", "Обучение", "Technical training"]];
const S = {
  meet: ["비즈니스 요청 및 초기 미팅", "Запрос и первая встреча", "Business request and first meeting"],
  sample: ["샘플 개발 및 현지 전달", "Разработка образцов и доставка на место", "Sample development and delivery to you"],
  deal: ["계약", "Контракт", "Contract"],
  order: ["주문 및 제조", "Заказ и производство", "Order and manufacturing"],
  ship: ["선적", "Отгрузка", "Shipment"],
};
const WAYS = [
  ["ODM", "Original Development Manufacturing",
    ["개발과 제조까지", "Разработка и производство", "Development and manufacturing"],
    ["현지에 맞춘 제품을 개발하고 제조해 선적까지 책임집니다. 현지 판매와 마케팅은 파트너가 직접 진행합니다.", "Мы разрабатываем продукт под ваш рынок, производим и отгружаем его. Продажи и маркетинг на месте ведёт партнёр.", "We develop a product for your market, manufacture it and ship it. Local sales and marketing are run by the partner."],
    ["자체 판매망과 마케팅 역량이 있는 파트너", "Партнёрам со своей сетью продаж и маркетингом", "Partners with their own sales network and marketing"],
    [1, 1, 0, 0],
    [[S.meet], [S.sample], [S.deal], [["마케팅 전략 및 제품 컨셉 수립", "Маркетинговая стратегия и концепция продукта", "Marketing strategy and product concept"]], [S.order], [S.ship]]],
  ["OGM", "Original Global Standard & Good Manufacturing",
    ["현지 마케팅과 기술교육까지", "Плюс маркетинг и обучение на месте", "Plus local marketing and training"],
    ["개발과 제조에 더해, 글로벌 트렌드를 반영한 현지 마케팅을 함께 준비합니다. 선적 뒤에는 현지를 직접 찾아가 제품 시연과 기술교육을 진행합니다.", "Помимо разработки и производства, мы вместе готовим маркетинг на месте с учётом мировых трендов. После отгрузки приезжаем к вам: показываем продукт и обучаем.", "On top of development and manufacturing, we prepare local marketing with you, shaped by global trends. After shipment we visit you to demonstrate the products and train your team."],
    ["새 시장에 처음 진출하거나 현지 교육이 필요한 파트너", "Партнёрам, которые выходят на новый рынок или нуждаются в обучении", "Partners entering a new market, or who need on-site training"],
    [1, 1, 1, 1],
    [[S.meet], [S.sample], [S.deal], [["글로벌 트렌드를 반영한 현지 마케팅 전략 및 제품 컨셉 수립", "Маркетинг на месте и концепция продукта с учётом мировых трендов", "Local marketing strategy and product concept, shaped by global trends"], true], [S.order], [S.ship],
      [["현지 방문 제품 시연 및 기술교육", "Визит к вам: демонстрация продукта и обучение", "On-site product demonstration and training"], true]]],
];

// export markets by region: [name, longitude, latitude, Baekseol's own market].
// The list of baekseol.kr, plus Kyrgyzstan (a Baekseol market on the Brand Story map).
const HOME_AT = [127.8, 36.3];
const REGIONS = [
  [["중앙아시아", "Центральная Азия", "Central Asia"], [
    [["우즈베키스탄", "Узбекистан", "Uzbekistan"], 64, 41.5, true], [["카자흐스탄", "Казахстан", "Kazakhstan"], 67, 48.5, true], [["키르기스스탄", "Кыргызстан", "Kyrgyzstan"], 75.5, 42, true],
    [["타지키스탄", "Таджикистан", "Tajikistan"], 70.5, 38, true], [["투르크메니스탄", "Туркменистан", "Turkmenistan"], 59, 39.5]]],
  [["남아시아 · 중동", "Южная Азия и Ближний Восток", "South Asia & Middle East"], [
    [["인도", "Индия", "India"], 79, 22, true], [["파키스탄", "Пакистан", "Pakistan"], 69, 29.5, true], [["이란", "Иран", "Iran"], 53.5, 32.5], [["사우디아라비아", "Саудовская Аравия", "Saudi Arabia"], 45, 24],
    [["UAE", "ОАЭ", "UAE"], 54.5, 23.5], [["카타르", "Катар", "Qatar"], 51.2, 25.6], [["튀르키예", "Турция", "Türkiye"], 35, 39]]],
  [["동아시아", "Восточная Азия", "East Asia"], [
    [["몽골", "Монголия", "Mongolia"], 104, 47, true], [["중국", "Китай", "China"], 106, 33], [["일본", "Япония", "Japan"], 138.5, 36.5], [["대만", "Тайвань", "Taiwan"], 121, 23.7],
    [["홍콩", "Гонконг", "Hong Kong"], 114.5, 22.5], [["마카오", "Макао", "Macau"], 112.8, 21.8]]],
  [["동남아시아 · 오세아니아", "Юго-Восточная Азия и Океания", "Southeast Asia & Oceania"], [
    [["싱가포르", "Сингапур", "Singapore"], 103.8, 1.3], [["베트남", "Вьетнам", "Vietnam"], 108.2, 16], [["태국", "Таиланд", "Thailand"], 100.8, 15], [["말레이시아", "Малайзия", "Malaysia"], 102, 4.5],
    [["인도네시아", "Индонезия", "Indonesia"], 114, -1], [["필리핀", "Филиппины", "Philippines"], 122, 13], [["미얀마", "Мьянма", "Myanmar"], 96, 21], [["캄보디아", "Камбоджа", "Cambodia"], 105, 12.5],
    [["호주", "Австралия", "Australia"], 134, -25]]],
  [["유럽", "Европа", "Europe"], [
    [["러시아", "Россия", "Russia"], 40, 56], [["우크라이나", "Украина", "Ukraine"], 31, 49], [["벨라루스", "Беларусь", "Belarus"], 28, 53.5], [["스페인", "Испания", "Spain"], -3.7, 40],
    [["이탈리아", "Италия", "Italy"], 12.5, 42.5], [["핀란드", "Финляндия", "Finland"], 26, 62], [["에스토니아", "Эстония", "Estonia"], 25.5, 58.8], [["라트비아", "Латвия", "Latvia"], 25, 57],
    [["불가리아", "Болгария", "Bulgaria"], 25.3, 42.7], [["루마니아", "Румыния", "Romania"], 25, 46], [["세르비아", "Сербия", "Serbia"], 21, 44], [["슬로바키아", "Словакия", "Slovakia"], 19.5, 48.7]]],
  [["미주", "Америка", "Americas"], [
    [["미국", "США", "United States"], -98, 39], [["캐나다", "Канада", "Canada"], -106, 56], [["파라과이", "Парагвай", "Paraguay"], -58, -23], [["에콰도르", "Эквадор", "Ecuador"], -78.5, -1.5]]],
];
const MARKETS = REGIONS.flatMap(r => r[1]);   // in list order: a pin, a line and a chip share the index
console.assert(MARKETS.length === 43 && MARKETS.filter(m => m[3]).length === FACTS[1][0], "market counts changed: check the list and the figures");
// what to tell us when asking (proposed by the designer: the client's form is for members only and could not be read)
const ORDER = [
  [["나라와 판매 채널", "Страна и каналы продаж", "Country and sales channels"], ["어느 나라에서, 어떤 채널(매장, 온라인, 클리닉 등)로 판매하실지 알려 주세요.", "В какой стране и через какие каналы (магазины, онлайн, клиники) вы планируете продавать.", "Where you plan to sell, and through which channels (stores, online, clinics)."]],
  [["관심 제품과 예상 수량", "Продукты и объём", "Products and quantity"], ["관심 있는 제품과 첫 발주 예상 수량을 알려 주세요.", "Какие продукты вас интересуют и какой объём первого заказа вы ожидаете.", "Which products interest you, and the quantity you expect for a first order."]],
  [["원하는 협업 방식", "Формат сотрудничества", "How you want to work"], ["완제품 수입, ODM, OGM 중 원하는 방식을 알려 주세요.", "Импорт готовой продукции, ODM или OGM — какой формат вам подходит.", "Finished-product import, ODM or OGM: the way that suits you."]],
];

// built once; a language change only swaps the texts
const $ = id => document.getElementById(id);
const pick = v => typeof v === "string" ? v : v[lang];
$("pNav").innerHTML = NAV.map(([id], i) => `<a href="#${id}"><i>0${i + 1}</i><span></span></a>`).join("");
$("pFacts").innerHTML = FACTS.map(([n]) => `<div><b data-count="${n ?? MARKETS.length}">0</b><span></span></div>`).join("");
$("pCaps").innerHTML = CAPS.map(() => "<li><b></b><span></span></li>").join("");
$("pPol").innerHTML = POLICY.map((_, i) => `<div><i>0${i + 1}</i><b></b><span></span></div>`).join("");
$("pOrder").innerHTML = ORDER.map((_, i) => `<div><i>0${i + 1}</i><b></b><span></span></div>`).join("");
$("pRaws").innerHTML = RAWS.map(() => '<div class="praw"><i></i><b></b><span></span></div>').join("");
$("pWays").innerHTML = WAYS.map(([short, full, , , , scope, steps], i) => `<article class="pway${i ? " full" : ""}"><h3>${short}</h3><small>${full}</small><strong></strong><p></p><ul class="pscope">${scope.map(on => `<li${on ? "" : ' class="off"'}></li>`).join("")}</ul><p class="pfor"><b></b><span></span></p><ol>${steps.map(s => `<li${s[1] ? ' class="new"' : ""}></li>`).join("")}</ol></article>`).join("");
$("pAsk").href = "order.html";   // the order inquiry form

// documents: two tabs, one strip that slides sideways, a picture opens larger when pressed (the blocks of the Science page)
let docTab = 0;
$("pDocs").innerHTML = `<div class="stabs cdoc-tabs" role="tablist">${DOCS.map((_, g) => `<button type="button" role="tab" data-g="${g}"></button>`).join("")}</div>
<div class="cdoc-row"><button type="button" class="cdoc-arrow" data-dir="-1" aria-label="Previous">‹</button><div class="cdoc-track" tabindex="0" role="tabpanel"></div><button type="button" class="cdoc-arrow" data-dir="1" aria-label="Next">›</button></div>`;
function drawDocs() {
  $("pDocs").querySelectorAll("[data-g]").forEach((b, g) => { b.innerHTML = `${DOCS[g][0][lang]} <i>${DOCS[g][1].length}</i>`; b.setAttribute("aria-selected", String(g === docTab)); });
  const track = $("pDocs").querySelector(".cdoc-track");
  track.innerHTML = DOCS[docTab][1].map(([img, cap]) => `<figure><button type="button" class="cdoc-pic"><img src="img2/rd/${img}.jpg" alt="${cap[lang]}" loading="lazy"></button><b>${cap[lang]}</b></figure>`).join("");
  track.scrollLeft = 0;
}
$("pDocs").addEventListener("click", e => {
  const tab = e.target.closest("[data-g]"), nav = e.target.closest("[data-dir]"), pic = e.target.closest(".cdoc-pic");
  if (tab) { docTab = Number(tab.dataset.g); drawDocs(); }
  else if (nav) { const t = $("pDocs").querySelector(".cdoc-track"); t.scrollBy({ left: nav.dataset.dir * t.clientWidth * 0.8, behavior: "smooth" }); }
  else if (pic) { const img = pic.querySelector("img"), big = $("pZoom").querySelector("img"); big.src = img.src; big.alt = img.alt; $("pZoom").showModal(); }
});
$("pZoom").addEventListener("click", () => $("pZoom").close());   // pressing anywhere on the enlarged picture closes it

// map: the same dots and projection as the Brand Story map (x = (lon + 180) * 4, y = (78 - lat) * 4). A curved line runs from
// Korea to each market, one after another, and repeats; pointing at a pin or at a country in the list lights up both.
$("pMapDots").setAttribute("d", WORLD_DOTS);
const xy = (lon, lat) => [(lon + 180) * 4, (78 - lat) * 4];
const [hx, hy] = xy(...HOME_AT);
$("pArcs").innerHTML = MARKETS.map(([, lon, lat, bs], i) => {
  const [x, y] = xy(lon, lat), lift = Math.min(150, Math.hypot(x - hx, y - hy) * 0.24);
  return `<path class="parc${bs ? " bs" : ""}" pathLength="1" style="--d:${(i * 0.16).toFixed(2)}s" d="M${hx} ${hy}Q${(hx + x) / 2} ${((hy + y) / 2 - lift).toFixed(1)} ${x} ${y}"/>`;
}).join("");
const pinAt = (lon, lat) => `left:${((lon + 180) / 3.6).toFixed(2)}%;top:${((78 - lat) / 1.34).toFixed(2)}%`;
const mapEl = $("pMap"), regionsEl = $("pRegions");
mapEl.insertAdjacentHTML("beforeend", MARKETS.map(([, lon, lat, bs], i) => `<button type="button" class="bpin${bs ? " bs" : ""}" data-i="${i}" style="${pinAt(lon, lat)};animation-delay:${(i * 0.16).toFixed(2)}s"><span></span></button>`).join("")
  + `<div class="bpin home" style="${pinAt(...HOME_AT)}"><span></span></div>`);
let seq = 0;
regionsEl.innerHTML = REGIONS.map(([, list]) => `<div class="pregion"><h3><span></span><i>${list.length}</i></h3><ul>${list.map(c => `<li data-i="${seq++}"${c[3] ? ' class="bs"' : ""}></li>`).join("")}</ul></div>`).join("");
const hot = (i, on) => document.querySelectorAll(`#global [data-i="${i}"]`).forEach(el => el.classList.toggle("hot", on));
[mapEl, regionsEl].forEach(box => ["pointerover", "pointerout", "focusin", "focusout"].forEach(ev => box.addEventListener(ev, e => {
  const el = e.target.closest("[data-i]"); if (el) hot(el.dataset.i, ev === "pointerover" || ev === "focusin");
})));

const two = (root, rows) => [...root.children].forEach((el, i) => { el.querySelector("b").textContent = pick(rows[i][0]); el.querySelector("span").textContent = pick(rows[i][1]); });
onRender(() => {
  document.querySelectorAll("[data-p]").forEach(el => { el.textContent = P[el.dataset.p][lang]; });
  document.title = P.hero_eb[lang] + " · Baekseol";
  $("pWorldH").textContent = P.world[lang].replace("%d", MARKETS.length);
  [...$("pNav").children].forEach((a, i) => { a.querySelector("span").textContent = NAV[i][1][lang]; });
  [...$("pFacts").children].forEach((el, i) => { el.querySelector("span").textContent = FACTS[i][1][lang]; });
  two($("pCaps"), CAPS); two($("pPol"), POLICY); two($("pOrder"), ORDER);
  [...$("pRaws").children].forEach((el, i) => { el.children[0].textContent = RAWS[i][0][lang]; el.children[1].textContent = RAWS[i][1][lang]; el.children[2].textContent = RAWS[i][2][lang]; });
  drawDocs();
  [...$("pWays").children].forEach((el, i) => {
    el.querySelector("strong").textContent = WAYS[i][2][lang];
    el.querySelector("p").textContent = WAYS[i][3][lang];
    el.querySelectorAll(".pscope li").forEach((li, k) => { li.textContent = SCOPE[k][lang]; li.setAttribute("aria-label", SCOPE[k][lang] + ": " + P[WAYS[i][5][k] ? "yes" : "no"][lang]); });
    el.querySelector(".pfor b").textContent = P.fits[lang];
    el.querySelector(".pfor span").textContent = WAYS[i][4][lang];
    el.querySelectorAll("ol li").forEach((li, k) => { li.textContent = WAYS[i][6][k][0][lang]; });
  });
  MARKETS.forEach(([name], i) => {
    mapEl.querySelector(`.bpin[data-i="${i}"]`).setAttribute("aria-label", name[lang]);
    mapEl.querySelector(`.bpin[data-i="${i}"] span`).textContent = name[lang];
    regionsEl.querySelector(`li[data-i="${i}"]`).textContent = name[lang];
  });
  mapEl.querySelector(".home span").textContent = P.korea[lang];
  [...regionsEl.children].forEach((el, i) => { el.querySelector("h3 span").textContent = REGIONS[i][0][lang]; });
  document.querySelectorAll(".clabs img").forEach(img => { img.alt = P.lab_p[lang]; });
});

if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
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
      el.textContent = Math.round(el.dataset.count * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    })(t0);
  }), { threshold: 0.6 });
  document.querySelectorAll("[data-count]").forEach(el => cnt.observe(el));
} else document.querySelectorAll("[data-count]").forEach(el => { el.textContent = el.dataset.count; });
