// Science & R&D page: its texts and the lists it draws (key ingredients, the answer to each concern, the R&D center, certificates).
// Every text is [Korean, Russian, English], the same order as T in site.js.
// Sources: baekseol.kr (R&D, R&D center, patent pages) and the client's "Partnership-kor.pptx" (patents, test reports).
// The two figures (85%, 90%) are the client's, from the journal named in sol_src; the client confirmed 85% on 2026-12-03.
const C = {
  hero_eb: ["연구와 기술", "Наука и R&D", "Science & R&D"],
  hero_h: ["임상으로 증명하는 25년 발효 과학", "25 лет науки ферментации, подтверждённые клинически", "25 years of fermentation science, proven in clinical studies"],
  pr_eb: ["백설의 원칙", "Принцип Baekseol", "Our principle"],
  pr_h: ["백설은 오직 임상 결과로 말합니다.", "Baekseol говорит только языком клинических результатов.", "Baekseol speaks only through clinical results."],
  pr_p: ["특허 성분인 25년 발효 은행 추출물의 혈행 개선과 항염 효과, 그리고 최고 등급 유효 성분이 만드는 진정·미백·재생 효과를 임상으로 입증했습니다.",
    "Клинические исследования подтвердили: запатентованный экстракт гинкго 25-летней ферментации улучшает микроциркуляцию и снимает воспаление, а активные компоненты высшего класса успокаивают кожу, придают ей сияние и обновляют её.",
    "Clinical studies confirm that our patented ginkgo extract, fermented for 25 years, improves circulation and calms inflammation, while top-grade actives soothe, brighten and renew the skin."],
  ing_h: ["핵심 성분", "Ключевые компоненты", "Key ingredients"],
  ing_p: ["25년 발효 은행 추출물을 중심으로 여덟 가지 유효 성분이 함께합니다.", "В центре — экстракт гинкго 25-летней ферментации, вокруг — восемь активных компонентов.", "Ginkgo extract fermented for 25 years at the centre, with eight actives around it."],
  pep_eb: ["가장 중요한 성분", "Самый важный компонент", "The most important ingredient"],
  pep_six: ["가지 바이오펩타이드", "биопептидов", "bio-peptides"],
  // three lines on purpose (the client's layout): the line breaks are part of the text
  pep_h: ["한 가지로는 부족합니다.\n재생과 탄력,\n여섯 가지 펩타이드가 맡습니다.", "Одного пептида мало.\nЗа обновление и упругость\nотвечают шесть.", "One peptide is not enough.\nSix take care of\nrenewal and firmness."],
  pep_p: ["펩타이드는 피부가 스스로 쓰는 신호 물질을 닮은 성분입니다. 백설은 EGF, FGF, PDGF를 비롯한 여섯 가지를 올인원 시리즈에 담았습니다.", "Пептиды похожи на сигнальные вещества самой кожи. В серии All In One их шесть, включая EGF, FGF и PDGF.", "Peptides resemble the skin's own signal molecules. The All In One series carries six of them, including EGF, FGF and PDGF."],
  pep_in: ["들어 있는 제품", "В продуктах", "Found in"],
  nano_eb: ["전달 기술", "Технология доставки", "Delivery technology"],
  nano_h: ["피부 속까지 채우는\n나노 리포좀 기술", "Технология нанолипосом,\nнаполняющая кожу изнутри", "Nano-liposome technology\nthat fills skin from within"],
  nano_lead: ["아무리 좋은 성분도\n피부 틈새(40nm)보다 크면 피부 표면에 머뭅니다.", "Даже лучший компонент остаётся на поверхности,\nесли он крупнее промежутков кожи (40 нм).", "Even the best ingredient stays on the surface\nif it is larger than the gaps in skin (40nm)."],
  nano_p: ["백설은 고농축 유효 성분을 2nm 크기로 만듭니다.\n피부 틈새의 20분의 1 크기입니다.\n그래서 주사 없이 바르는 것만으로 피부 깊이 전달됩니다.\n입자 크기는 공인 시험성적서로 확인했습니다.", "Baekseol уменьшает концентрированные активные компоненты до 2 нм.\nЭто в 20 раз меньше промежутков кожи.\nПоэтому они проникают вглубь без инъекций, при простом нанесении.\nРазмер частиц подтверждён официальным протоколом испытаний.", "Baekseol makes its concentrated actives 2nm in size.\nThat is one twentieth of the gap in skin.\nSo they reach deep into skin by application alone, with no injection.\nThe particle size is confirmed by an official test report."],
  nano_gap: ["피부 틈새", "Промежуток кожи", "Gap in skin"],
  nano_sm: ["백설 SM입자", "SM-частица Baekseol", "Baekseol SM particle"],
  nano_scale: ["실제 비율로 그렸습니다", "Показано в масштабе", "Drawn to scale"],
  tem_eb: ["전자현미경 사진", "Электронная микроскопия", "Electron micrograph"],
  tem1: ["일반 분자 구조 성분", "Обычная молекулярная структура", "Ordinary molecular structure"],
  tem2: ["2nm 재결합 분자 구조 성분", "Структура, пересобранная до 2 нм", "Structure recombined at 2nm"],
  egf_eb: ["크기 비교", "Сравнение размеров", "Size comparison"],
  egf_cap: ["EGF와 30분의 1 크기 smEGF의 피부 장벽 비교", "EGF и smEGF, который в 30 раз меньше, у кожного барьера", "EGF and smEGF, one thirtieth its size, at the skin barrier"],
  lab1: ["세포 연구와 효과 분석", "Клеточные исследования", "Cell research"],
  lab1_p: ["세포를 이용해 효과와 안전성을 분석합니다.", "Оцениваем эффективность и безопасность на клетках.", "Efficacy and safety are tested on cells."],
  lab2: ["DNA · 단백질 분석", "Анализ ДНК и белков", "DNA and protein analysis"],
  lab2_p: ["PCR로 DNA를, 항원·항체로 단백질을 분석합니다.", "ДНК — методом ПЦР, белки — методом антиген–антитело.", "DNA by PCR, proteins by antigen–antibody assays."],
  lab3: ["미생물 안전성 시험", "Микробиологическая безопасность", "Microbial safety testing"],
  lab3_p: ["미생물을 이용해 제품의 안전성을 확인합니다.", "Проверяем безопасность продуктов микробиологическими методами.", "Product safety is checked with microbial tests."],
  sol_h: ["다섯 가지 고민, 다섯 가지 해법", "Пять проблем — пять решений", "Five concerns, five answers"],
  sol_p: ["중앙아시아의 피부 고민마다 맡은 성분이 있습니다.", "Для каждой проблемы кожи в Центральной Азии — свои компоненты.", "Each concern of Central Asian skin has its own ingredients."],
  sol_src: ["수치 출처: 대한피부미용학회지 「피부미용임상연구」", "Источник данных: журнал Корейского общества эстетики кожи, клиническое исследование ухода за кожей", "Figures from a clinical skin-care study in the Journal of the Korean Society of Skin Aesthetics"],
  sol_go: ["추천 제품 보기", "Рекомендуемые продукты", "See recommended products"],
  rd_h: ["최고 수준의 연구 시설과 코스메틱 전문 연구 인력", "Исследовательская база высшего уровня и специалисты по косметике", "Top-level research facilities and dedicated cosmetic scientists"],
  rd_p: ["백설 중앙연구소는 세포 단위의 연구와 효과 분석을 연구소 안에서 직접 합니다.", "Центральная лаборатория Baekseol сама проводит исследования на клеточном уровне и оценивает эффективность.", "Baekseol's central laboratory runs its own cell-level research and efficacy analysis in house."],
  cert_h: ["공인 기관이 확인한 기술", "Технологии, подтверждённые официальными организациями", "Verified by accredited bodies"],
  cert_p: ["분류를 고르고 옆으로 넘겨 보세요. 누르면 크게 볼 수 있습니다.", "Выберите раздел и листайте в сторону. Нажмите, чтобы увеличить.", "Choose a category and slide sideways. Press one to enlarge."],
  end_h: ["이 기술로, 비즈니스를 함께 세워갑니다.", "На этих технологиях мы строим бизнес вместе.", "On this science, we build the business together."],
  end_btn: ["글로벌 파트너십 보기", "Глобальное партнёрство", "Global Partnership"],
};

const SVG = d => `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
// [icon paths, heading, text]
const POINTS = [
  ['<path d="M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 11c0 5.500-7 10-7 10Z"/>',
    ["혈행 개선", "Микроциркуляция", "Circulation"],
    ["맑은 피부의 바탕인 피부 속 혈행을 돕습니다.", "Поддерживает кровообращение в коже — основу её ясного тона.", "Supports the circulation beneath clear skin."]],
  ['<path d="M12 3l7 3v5c0 5-3.500 8-7 10-3.500-2-7-5-7-10V6l7-3Z"/><path d="m9 12 2 2 4-4"/>',
    ["항염 작용", "Против воспаления", "Anti-inflammatory"],
    ["염증 신호(IL-1β, IL-6)를 줄여 피부를 가라앉힙니다.", "Снижает сигналы воспаления (IL-1β, IL-6) и успокаивает кожу.", "Lowers inflammation signals (IL-1β, IL-6) to calm skin."]],
  ['<path d="M12 3v3M12 18v3M3 12h3M18 12h3M6 6l2 2M16 16l2 2M18 6l-2 2M8 16l-2 2"/><circle cx="12" cy="12" r="3"/>',
    ["진정 · 미백 · 재생", "Успокоение · сияние · обновление", "Soothe · brighten · renew"],
    ["유효 성분이 피부 톤과 탄력을 가꿉니다.", "Активные компоненты ухаживают за тоном и упругостью кожи.", "Actives care for tone and firmness."]],
];

const CORE = [["25년 발효\n은행 추출물", "Экстракт гинкго\n25-летней\nферментации", "Ginkgo extract\nfermented\n25 years"], ["항산화 · 혈행 개선", "Антиоксидант · микроциркуляция", "Antioxidant · circulation"]];
// the eight actives, clockwise from the top: [name, what it does]
const ACTIVES = [
  [["고농축 V2G", "V2G (концентрат)", "Concentrated V2G"], ["항산화 · 미백 · 재생", "Антиоксидант · сияние · обновление", "Antioxidant · brightening · renewal"]],
  [["바이오펩타이드", "Биопептиды", "Bio-peptides"], ["재생 · 탄력", "Обновление · упругость", "Renewal · firmness"]],
  [["화이트젠", "Whitegen", "Whitegen"], ["수분 · 탄력 · 미백", "Увлажнение · упругость · сияние", "Moisture · firmness · brightening"]],
  [["고분자 히알루론산", "Гиалуроновая кислота", "Hyaluronic acid"], ["수분 · 탄력 · 보습", "Увлажнение · упругость", "Moisture · firmness"]],
  [["MC-G", "MC-G", "MC-G"], ["항염 · 항산화 · 미백", "Против воспаления · антиоксидант · сияние", "Anti-inflammatory · antioxidant · brightening"]],
  [["아데노신", "Аденозин", "Adenosine"], ["탄력 · 재생", "Упругость · обновление", "Firmness · renewal"]],
  [["고농축 세라마이드", "Церамиды (концентрат)", "Concentrated ceramides"], ["수분 · 탄력 · 보습", "Увлажнение · упругость", "Moisture · firmness"]],
  [["나이아신아마이드", "Ниацинамид", "Niacinamide"], ["미백", "Сияние", "Brightening"]],
];
// the three actives the client wants seen first: [big figure or name, title, note]
const HILITE = [
  [["5%", "5 %", "5%"], ["초고함량 V2G", "V2G в сверхвысокой концентрации", "Ultra-high V2G"], ["미백과 피부 재생의 핵심 물질", "Ключевой компонент для сияния и обновления кожи", "The key active for brightening and renewal"]],
  [["화이트젠", "Whitegen", "Whitegen"], ["고농축 미백 핵심 물질", "Концентрированный компонент для сияния", "Concentrated brightening active"], ["수분 · 탄력 · 미백", "Увлажнение · упругость · сияние", "Moisture · firmness · brightening"]],
  [["+90%", "+90 %", "+90%"], ["콜라겐 생성", "Выработка коллагена", "Collagen production"], ["레티놀 대비, 발효 은행 추출물", "По сравнению с ретинолом, экстракт гинкго", "Versus retinol, fermented ginkgo extract"]],
];
// bio-peptides named in the products' formula sheets: [short name, INCI name, what it is, what it is used for, products that contain it]
const PRODUCT = { cream: ["b_cream_main", ["크림", "Крем", "Cream"]], sun: ["b_sun_main", ["선크림", "Солнцезащитный крем", "Sun cream"]], toner: ["b_toner_main", ["토너", "Тонер", "Toner"]], ampoule: ["b_ampoule_main", ["앰플", "Ампула", "Ampoule"]] };
const PEPTIDES = [
  ["EGF", "Oligopeptide-1", ["표피 성장 인자", "Эпидермальный фактор роста", "Epidermal growth factor"],
    ["매끄럽고 건강해 보이는 피부를 위한 재생 케어", "Уход за обновлением: кожа выглядит гладкой и здоровой", "Renewal care for skin that looks smooth and healthy"], ["cream", "sun"]],
  ["FGF", "Oligopeptide-3", ["섬유아세포 성장 인자", "Фактор роста фибробластов", "Fibroblast growth factor"],
    ["탄탄하고 매끄러워 보이는 피부를 위한 탄력 케어", "Уход за упругостью: кожа выглядит плотной и гладкой", "Firmness care for skin that looks firm and smooth"], ["cream"]],
  ["PDGF", "Oligopeptide-2", ["혈소판 유래 성장 인자", "Тромбоцитарный фактор роста", "Platelet-derived growth factor"],
    ["탄력 있어 보이는 피부를 위한 케어", "Уход для кожи, которая выглядит упругой", "Care for skin that looks resilient"], ["cream"]],
  ["Hexapeptide-11", "Hexapeptide-11", ["헥사펩타이드-11", "Гексапептид-11", "Hexapeptide-11"],
    ["피부를 탄탄하게 가꾸는 탄력 펩타이드", "Пептид для упругости кожи", "A firming peptide"], ["cream"]],
  ["Acetyl Hexapeptide-8", "Acetyl Hexapeptide-8", ["아세틸헥사펩타이드-8", "Ацетил гексапептид-8", "Acetyl hexapeptide-8"],
    ["매끄럽고 탄탄해 보이는 피부를 위한 탄력 펩타이드", "Пептид для гладкой и упругой на вид кожи", "A firming peptide for smooth-looking skin"], ["toner", "ampoule"]],
  ["Palmitoyl Pentapeptide-4", "Palmitoyl Pentapeptide-4", ["팔미토일펜타펩타이드-4", "Пальмитоил пентапептид-4", "Palmitoyl pentapeptide-4"],
    ["매끄럽고 탄탄해 보이는 피부를 위한 탄력 펩타이드", "Пептид для гладкой и упругой на вид кожи", "A firming peptide for smooth-looking skin"], ["toner", "ampoule"]],
];
const RAWS = [
  [["식물성 유황", "Растительная сера", "Plant-derived sulfur"], ["국내 최초로 화장품 원료로 쓴 무독성 식물성 유황", "Нетоксичная растительная сера, впервые в Корее использованная как косметическое сырьё", "Non-toxic plant-derived sulfur, the first used as a cosmetic raw material in Korea"]],
  [["황금 누에고치 실크", "Шёлк золотого кокона", "Golden cocoon silk"], ["황금 누에고치에서 얻은 실크 추출물", "Экстракт шёлка из золотых коконов шелкопряда", "Silk extract from golden silkworm cocoons"]],
];

// the answer to each concern: [id (the tab of the Baekseol product list), concern, answer, ingredients, figure or null]
const SOLS = [
  ["redness", ["홍조", "Покраснение", "Redness"],
    ["혈행을 돕고 염증 신호를 줄여 달아오른 피부를 가라앉힙니다.", "Поддерживает микроциркуляцию и снижает сигналы воспаления, успокаивая покрасневшую кожу.", "Supports circulation and lowers inflammation signals to calm flushed skin."],
    [["발효 은행 추출물", "Экстракт гинкго", "Fermented ginkgo extract"], ["MC-G", "MC-G", "MC-G"]],
    ["IL-1β · IL-6", ["염증 신호 감소 확인", "сигналы воспаления снижены", "inflammation signals reduced"]]],
  ["dryness", ["건조", "Сухость", "Dryness"],
    ["수분을 끌어당기고 장벽을 채워 긴 겨울에도 촉촉함을 지킵니다.", "Притягивает влагу и укрепляет барьер, сохраняя кожу увлажнённой долгой зимой.", "Draws in moisture and reinforces the barrier through long winters."],
    [["세라마이드", "Церамиды", "Ceramides"], ["고분자 히알루론산", "Гиалуроновая кислота", "Hyaluronic acid"], ["화이트젠", "Whitegen", "Whitegen"]],
    ["+131.54%", ["수분 보습력 향상", "улучшение увлажнения", "better moisture retention"]]],
  ["lines", ["잔주름", "Мелкие морщины", "Fine lines"],
    ["콜라겐 생성을 돕고 자외선에 손상된 콜라겐을 지켜 잔주름을 관리합니다.", "Поддерживает выработку коллагена и защищает его от ультрафиолета, ухаживая за мелкими морщинами.", "Supports collagen production and protects collagen from UV to care for fine lines."],
    [["EGF", "EGF", "EGF"], ["FGF", "FGF", "FGF"], ["PDGF", "PDGF", "PDGF"], ["헥사펩타이드-11", "Гексапептид-11", "Hexapeptide-11"], ["아세틸헥사펩타이드-8", "Ацетил гексапептид-8", "Acetyl Hexapeptide-8"], ["팔미토일펜타펩타이드-4", "Пальмитоил пентапептид-4", "Palmitoyl Pentapeptide-4"], ["아데노신", "Аденозин", "Adenosine"], ["발효 은행 추출물", "Экстракт гинкго", "Fermented ginkgo extract"]],
    ["+90%", ["레티놀 대비 콜라겐 생성", "выработка коллагена по сравнению с ретинолом", "collagen production vs retinol"]]],
  ["spots", ["잡티", "Пигментация", "Dark spots"],
    ["강한 항산화력으로 멜라닌 생성을 억제해 맑은 톤을 가꿉니다.", "Сильное антиоксидантное действие сдерживает выработку меланина и поддерживает ясный тон.", "Strong antioxidant power holds back melanin production for a clearer tone."],
    [["발효 은행 추출물", "Экстракт гинкго", "Fermented ginkgo extract"], ["V2G", "V2G", "V2G"], ["화이트젠", "Whitegen", "Whitegen"], ["나이아신아마이드", "Ниацинамид", "Niacinamide"]],
    ["+85%", ["비타민C 대비 항산화력", "антиоксидантная сила по сравнению с витамином C", "antioxidant power vs vitamin C"]]],
  ["breakouts", ["트러블", "Высыпания", "Breakouts"],
    ["염증 신호를 줄이고 피부를 진정시켜 트러블을 관리합니다.", "Снижает сигналы воспаления и успокаивает кожу, склонную к высыпаниям.", "Lowers inflammation signals and calms breakout-prone skin."],
    [["발효 은행 추출물", "Экстракт гинкго", "Fermented ginkgo extract"], ["식물성 유황", "Растительная сера", "Plant-derived sulfur"], ["MC-G", "MC-G", "MC-G"]],
    ["98%", ["트러블 진정 효과", "успокоение высыпаний", "breakout-calming effect"]]],
];

// the center in numbers: [figure, what it counts]. From the partnership deck (history, approval slides, certificates).
const FACTS = [
  ["1994", ["연구 시작", "начало исследований", "research began"]],
  ["2", ["은행 발효 원료 특허", "патента на сырьё из гинкго", "patents on ginkgo raw material"]],
  ["60", ["일본 후생성 허가 품목", "продуктов одобрено Минздравом Японии", "products cleared by Japan's health ministry"]],
  ["35", ["미국 FDA 승인 품목", "продуктов одобрено FDA США", "products approved by the US FDA"]],
];
// how the center works (numbered as on the client's site)
const POLICY = [
  [["현지 맞춤 화장품 개발", "Косметика, созданная для региона", "Skincare built for the region"], ["백설의 발효 기술을 바탕으로 현지 전문가와 제품을 기획하고, 그에 맞는 화장품을 개발합니다.", "На основе технологий ферментации Baekseol мы планируем продукты вместе с местными специалистами и разрабатываем под них формулы.", "On Baekseol's fermentation technology, we plan products with local experts and develop the formulas to match."]],
  [["25년 장인의 기술", "25 лет мастерства", "25 years of craft"], ["발효 화장품 25년의 기술과 노하우를 최고 수준의 연구 시설에서 그대로 담아냅니다.", "Опыт 25 лет работы с ферментированной косметикой воплощается в лаборатории высшего уровня.", "A quarter century of fermented-skincare know-how, put to work in a top-level laboratory."]],
  [["현지 교육과 기술 시연", "Обучение и демонстрации на месте", "On-site training and demonstrations"], ["현지 고객이 충분히 만족할 수 있도록, 직접 찾아가 제품 교육과 기술 시연을 진행합니다.", "Мы сами приезжаем в регион, обучаем работе с продуктами и показываем технологии.", "We travel to the region ourselves to train on the products and demonstrate the technology."]],
];
// certificates and filings, one row per country: [picture in img2/rd, kind (key of DOC_KIND), detail or ""]
// From the client's patent and certificate collection (PDF), its ISO 22716 certificate and the partnership deck (Japan filings).
// Every page of the collection is shown. Personal identifiers are blurred in the pictures: owners' details on two patents and
// two trademarks, resident numbers, a date of birth, a staff member's name.
const DOC_KIND = {
  patent: ["특허증", "Патент", "Patent"],
  test: ["시험성적서", "Протокол испытаний", "Test report"],
  lab: ["기업부설연구소 인정서", "Свидетельство о корпоративной лаборатории", "Corporate R&D center certificate"],
  venture: ["벤처기업 확인서", "Свидетельство венчурной компании", "Venture company certificate"],
  exporter: ["수출유망중소기업 지정증", "Статус перспективного экспортёра", "Promising exporter designation"],
  ne300: ["New Exporters 300 인증서", "Сертификат New Exporters 300", "New Exporters 300 certificate"],
  award: ["표창장", "Почётная грамота", "Commendation"],
  tm: ["상표등록증", "Свидетельство о товарном знаке", "Trademark registration"],
  jp: ["화장품 수입 신고서 (후생성)", "Уведомление об импорте косметики (Минздрав Японии)", "Cosmetics import notification (Japan MHLW)"],
  fda: ["FDA 등록 정보", "Запись о регистрации в FDA", "FDA registration record"],
  inci: ["국제 화장품 원료 등재", "Международный реестр косметических ингредиентов", "International cosmetic ingredient listing"],
  iso9001: ["ISO 9001 품질경영", "ISO 9001: менеджмент качества", "ISO 9001 quality management"],
  iso14001: ["ISO 14001 환경경영", "ISO 14001: экологический менеджмент", "ISO 14001 environmental management"],
  appoint: ["한국무역협회 전문위원 위촉장", "Назначение экспертом Корейской ассоциации международной торговли", "Korea International Trade Association expert appointment"],
  trade: ["무역업 고유번호 부여증", "Свидетельство о регистрации внешнеторговой деятельности", "Trade business registration"],
  maker: ["화장품 제조판매업 등록증", "Регистрация производителя и продавца косметики", "Cosmetics manufacturing and sales registration"],
  mailorder: ["통신판매업 신고증", "Регистрация дистанционной торговли", "Mail-order business registration"],
  member: ["한국무역협회 회원증", "Членство в Корейской ассоциации международной торговли", "Korea International Trade Association membership"],
  iso22716: ["ISO 22716 화장품 GMP", "ISO 22716: GMP для косметики", "ISO 22716 cosmetics GMP"],
};
const DOCS = [
  [["한국 · 특허와 연구", "Корея · патенты и исследования", "Korea · patents and research"], [
    ["p10", "patent", ["제0553344호 · 은행식초 제조 방법", "№ 0553344 · способ получения уксуса гинкго", "No. 0553344 · ginkgo vinegar production method"]],
    ["p11", "patent", ["제10-0926582호 · 액즙 수거 과육 탈피기", "№ 10-0926582 · устройство для очистки плодов гинкго", "No. 10-0926582 · ginkgo fruit peeler"]],
    ["p02", "test", ["2nm 입자 크기 (TEM)", "Размер частиц 2 нм (ПЭМ)", "2nm particle size (TEM)"]],
    ["p03", "test", ["생분해도 97.3%", "Биоразлагаемость 97,3 %", "97.3% biodegradable"]],
    ["p04", "test", ["스테로이드 미검출 (KIST)", "Стероиды не обнаружены (KIST)", "No steroids detected (KIST)"]],
    ["p27", "lab", "2010"],
  ]],
  [["한국 · 인증과 표창", "Корея · статусы и награды", "Korea · certifications and awards"], [
    ["p31", "venture", "2010"],
    ["p23", "exporter", "2009 – 2011"],
    ["p21", "ne300", "2012"],
    ["p24", "award", ["산업자원부 장관 · 2006", "Министр промышленности · 2006", "Minister of Industry · 2006"]],
    ["p25", "award", ["중소기업진흥공단 · 2008", "Корпорация малого и среднего бизнеса · 2008", "Small Business Corporation · 2008"]],
    ["p26", "award", ["충청북도지사 · 2009", "Губернатор провинции Чхунбук · 2009", "Governor of Chungbuk · 2009"]],
    ["p30", "appoint", "2009"],
    ["p32", "member", ""],
    ["p22", "trade", "2005"],
    ["p29", "maker", "2013"],
    ["p28", "mailorder", "2010"],
  ]],
  [["한국 · 상표", "Корея · товарные знаки", "Korea · trademarks"], [
    ["p14", "tm", "AMARTE"], ["p13", "tm", ""], ["p15", "tm", "avisélle"], ["p12", "tm", "MIOKI"], ["p16", "tm", "Atozio"],
  ]],
  // abroad, in the client's order: the United States, then Japan, then China
  [["미국 · 일본 · 중국", "США · Япония · Китай", "United States · Japan · China"], [
    ["p01", "fda", ["미국 · NDC", "США · NDC", "United States · NDC"]],
    ["p05", "inci", ["은행 추출물, 미국 CTFA (INCI)", "Экстракт гинкго, CTFA США (INCI)", "Ginkgo extract, US CTFA (INCI)"]],
    ["d56", "jp", ""], ["d60", "jp", ""], ["d62", "jp", ""], ["d66", "jp", ""], ["d70", "jp", ""], ["d77", "jp", ""],
    ["p06", "tm", ["일본 · MIOKI", "Япония · MIOKI", "Japan · MIOKI"]], ["p08", "tm", ["일본 · avisélle", "Япония · avisélle", "Japan · avisélle"]], ["p07", "tm", ["일본 · BELLAMA", "Япония · BELLAMA", "Japan · BELLAMA"]],
    ["p09", "tm", ["중국 · aviselle", "Китай · aviselle", "China · aviselle"]],
  ]],
  [["국제 표준", "Международные стандарты", "International standards"], [
    ["iso22716", "iso22716", ["제조 시설 · 2027년 7월까지 유효", "Производство · действует до июля 2027 г.", "Manufacturing site · valid to July 2027"]],
    ["p17", "iso9001", "ISO 9001:2008"], ["p19", "iso9001", "ISO 9001:2008"], ["p18", "iso14001", "ISO 14001:2004"], ["p20", "iso14001", "ISO 14001:2004"],
  ]],
];

// built once; a language change only swaps the texts
const $ = id => document.getElementById(id);
$("cPoints").innerHTML = POINTS.map(([d]) => `<div class="step"><div class="ico">${SVG(d)}</div><h3></h3><p></p></div>`).join("");
// orbit: chips on an ellipse around the core, each joined to it by a dashed line
const spot = i => { const a = (i * 45 - 90) * Math.PI / 180; return [50 + 38.5 * Math.cos(a), 50 + 39 * Math.sin(a)]; };
$("cOrbit").innerHTML = `<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${ACTIVES.map((_, i) => { const [x, y] = spot(i); return `<line x1="50" y1="50" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}"/>`; }).join("")}</svg><div class="orbit-core"><b></b><span></span></div>${ACTIVES.map((_, i) => { const [x, y] = spot(i); return `<div class="orbit-chip" style="left:${x.toFixed(1)}%;top:${y.toFixed(1)}%"><b></b><span></span></div>`; }).join("")}`;
$("cHl").innerHTML = HILITE.map(() => "<div><b></b><strong></strong><span></span></div>").join("");
$("cPeps").innerHTML = PEPTIDES.map(([abbr, inci, , , prods]) => `<div class="cpepc${abbr.length > 5 ? " long" : ""}"><b>${abbr}</b><i>${abbr === inci ? "" : inci}</i><strong></strong><p></p><div class="cpep-in"><span></span>${prods.map(k => `<a href="product.html?id=${PRODUCT[k][0]}" data-k="${k}"></a>`).join("")}</div></div>`).join("");
$("cRaw").innerHTML = RAWS.map(() => "<div><b></b><span></span></div>").join("");
$("cSols").innerHTML = SOLS.map(([id, , , ings, stat]) => `<a class="sol" href="products.html?brand=baekseol#${id}"><h3></h3><div><p></p><ul>${ings.map(() => "<li></li>").join("")}</ul></div>${stat ? `<div class="sol-stat"><b>${stat[0]}</b><span></span></div>` : "<span></span>"}<span class="sol-go"></span></a>`).join("");
$("cFacts").innerHTML = FACTS.map(([n]) => `<div><b data-count="${n}">${n}</b><span></span></div>`).join("");
$("cPol").innerHTML = POLICY.map((_, i) => `<div><i>0${i + 1}</i><b></b><span></span></div>`).join("");
// one category at a time: tabs choose it, its documents sit in one strip that slides sideways, and a picture opens larger when
// pressed. (Six stacked strips made the page very long on a phone.)
let docTab = 0;
$("cCerts").innerHTML = `<div class="stabs cdoc-tabs" role="tablist">${DOCS.map((_, g) => `<button type="button" role="tab" data-g="${g}"></button>`).join("")}</div>
<div class="cdoc-row"><button type="button" class="cdoc-arrow" data-dir="-1" aria-label="Previous">‹</button><div class="cdoc-track" tabindex="0" role="tabpanel"></div><button type="button" class="cdoc-arrow" data-dir="1" aria-label="Next">›</button></div>
<dialog class="cdoc-zoom" id="cZoom"><img alt=""></dialog>`;
function drawDocs() {
  $("cCerts").querySelectorAll("[data-g]").forEach((b, g) => { b.innerHTML = `${DOCS[g][0][lang]} <i>${DOCS[g][1].length}</i>`; b.setAttribute("aria-selected", String(g === docTab)); });
  const track = $("cCerts").querySelector(".cdoc-track");
  track.innerHTML = DOCS[docTab][1].map(([img, kind, detail]) => {
    const name = DOC_KIND[kind][lang], more = typeof detail === "string" ? detail : detail[lang];
    return `<figure><button type="button" class="cdoc-pic"><img src="img2/rd/${img}.jpg" alt="${name}${more ? ", " + more : ""}" loading="lazy"></button><b>${name}</b><span>${more}</span></figure>`;
  }).join("");
  track.scrollLeft = 0;
}
$("cCerts").addEventListener("click", e => {
  const tab = e.target.closest("[data-g]"), nav = e.target.closest("[data-dir]"), pic = e.target.closest(".cdoc-pic"), zoom = $("cZoom");
  if (tab) { docTab = Number(tab.dataset.g); drawDocs(); }
  else if (nav) { const t = $("cCerts").querySelector(".cdoc-track"); t.scrollBy({ left: nav.dataset.dir * t.clientWidth * 0.8, behavior: "smooth" }); }
  else if (pic) { const img = pic.querySelector("img"); zoom.querySelector("img").src = img.src; zoom.querySelector("img").alt = img.alt; zoom.showModal(); }
  else if (e.target.closest("dialog")) zoom.close();   // pressing anywhere on the enlarged picture closes it
});
const fill = (root, sel, rows, pick) => root.querySelectorAll(sel).forEach((el, i) => pick(el, rows[i]));
onRender(() => {
  document.querySelectorAll("[data-c]").forEach(el => { el.textContent = C[el.dataset.c][lang]; });
  document.title = C.hero_eb[lang] + " · Baekseol";
  const two = (el, r, a = 1, b = 2) => { el.querySelector("h3, b").textContent = r[a][lang]; el.querySelector("p, span").textContent = r[b][lang]; };
  fill($("cPoints"), ".step", POINTS, two);
  $("cOrbit").querySelector(".orbit-core b").textContent = CORE[0][lang];
  $("cOrbit").querySelector(".orbit-core span").textContent = CORE[1][lang];
  fill($("cOrbit"), ".orbit-chip", ACTIVES, (el, r) => two(el, r, 0, 1));
  fill($("cRaw"), "div", RAWS, (el, r) => two(el, r, 0, 1));
  fill($("cHl"), "div", HILITE, (el, r) => { el.children[0].textContent = r[0][lang]; el.children[1].textContent = r[1][lang]; el.children[2].textContent = r[2][lang]; });
  fill($("cPeps"), ".cpepc", PEPTIDES, (el, r) => {
    el.querySelector("strong").textContent = r[2][lang];
    el.querySelector("p").textContent = r[3][lang];
    el.querySelector(".cpep-in span").textContent = C.pep_in[lang];
    el.querySelectorAll("a").forEach(a => { a.textContent = PRODUCT[a.dataset.k][1][lang]; });
  });
  fill($("cPol"), "div", POLICY, (el, r) => two(el, r, 0, 1));
  fill($("cFacts"), "div", FACTS, (el, r) => { el.querySelector("span").textContent = r[1][lang]; });
  document.querySelectorAll(".nano-proof img, .clabs img").forEach(img => { img.alt = img.closest("figure").querySelector("figcaption span").textContent.trim(); });
  drawDocs();
  fill($("cSols"), ".sol", SOLS, (el, r) => {
    el.querySelector("h3").textContent = r[1][lang];
    el.querySelector("p").textContent = r[2][lang];
    el.querySelectorAll("li").forEach((li, k) => { li.textContent = r[3][k][lang]; });
    if (r[4]) el.querySelector(".sol-stat span").textContent = r[4][1][lang];
    el.querySelector(".sol-go").textContent = C.sol_go[lang] + " →";
  });
  $("cNanoFig").setAttribute("aria-label", C.nano_gap[lang] + " 40nm, " + C.nano_sm[lang] + " 2nm");
});

// sections fade up once, like the home page
if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const rv = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("shown"); rv.unobserve(en.target); } }), { threshold: 0.08 });
  document.querySelectorAll("[data-rv]").forEach(el => { el.classList.add("mov"); rv.observe(el); });
  // numbers count up when they come into view, like the brand page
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
}
