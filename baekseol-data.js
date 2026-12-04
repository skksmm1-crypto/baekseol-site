// Product-page content of the Baekseol products, in the three site languages (ko, ru, en).
//
// Where the facts come from:
// - the print on the real boxes and containers (photos in "아마르떼 화장품사진/홈페이지용촬영"): product names, the
//   functions stated ("Whitening / Anti-Wrinkle", SPF50+ PA+++), the sizes;
// - the client's formula sheets ("OPUSLIFE/1 백설/화장품성분", 2026-11-25): the full ingredient lists
//   (baekseol-ingredients.js) and, on the second page of each sheet, which ingredients stand for hydration,
//   brightening, firming and regeneration. The ingredient panel follows that grouping (the client: "보습/미백/탄력/재생
//   에 관한 성분이 가장 중요"), each ingredient under one function; silicones and solvents that a sheet lists under a
//   function are left out. The bio-peptides (EGF, PDGF, FGF) are named as the sheets name them.
// What an ingredient is "used for" is general cosmetic knowledge, worded as care, not as a result.
// Open, reported to the client:
// - ampoule: the client gave two sheets, "ACTIVE ALL IN ONE AMPOULE" (17 ingredients, no niacinamide or adenosine) and
//   "ALL IN ONE AMPOULE" (33, with both), and says they are the same product ("올인원 앰플이 액티브올인원 앰플이야").
//   The page follows the second: it holds everything the box prints. Which formula is the current one was asked.
// - cream: the box prints Ascorbyl Glucoside, the sheet does not list it; shown the same way, on the client's word.
// - Oligopeptide-2 is "PDGF" on the sheet (the client spoke of IGF).
// - how the oil of the cream set is used is assumed; the cushion's size and shade are not known.
//
// bsContent(id, lang) returns the same shape as an entry of PDP in product-data.js, so product.js draws both alike.

// the card that stands where the Amarte pages show their dermatologist: the brand, with the picture of the line
const BS_BRAND = {
  img: "img2/p_brand_bs.jpg",
  eb: ["브랜드 소개", "О бренде", "About the brand"],
  h: ["본질을 담은 미니멀 스타일", "Суть ухода в минималистичном стиле", "Essentials, in a minimal style"],
  p: ["백설(Baekseol)은 ‘단계는 줄이고, 한 단계가 하는 일은 늘린다’는 생각에서 출발한 한국의 올인원 스킨케어 라인입니다. 미백, 주름 개선, 자외선 차단처럼 꼭 필요한 기능을 한 제품에 담아, 세안부터 베이스 메이크업까지의 루틴을 몇 가지 제품으로 완성합니다. 이제 중앙아시아에서 공식으로 만나 보실 수 있습니다.",
    "Baekseol — корейская линия ухода «всё в одном», в основе которой простая идея: меньше шагов, но каждый делает больше. Самые нужные функции — осветление, уход против морщин, защита от солнца — собраны в одном средстве, поэтому весь уход, от умывания до тональной основы, умещается в нескольких флаконах. Теперь линия официально представлена в Центральной Азии.",
    "Baekseol is a Korean all-in-one skin care line built on a simple idea: fewer steps, each one doing more. The functions that matter most (whitening, wrinkle care, sun protection) are combined in a single product, so a complete routine, from cleansing to base makeup, fits into a few bottles. Now officially available in Central Asia."],
};

// headings of the ingredient lists: a full list per formula sheet (the cream set has two), or the print of the package
const BS_FULL_T = { ko: "전성분", ru: "Полный состав", en: "Full ingredient list" };
const BS_PART_T = {
  cream: { ko: "리프트 크림 전성분", ru: "Лифтинг-крем: полный состав", en: "Lift Cream: full ingredient list" },
  oil: { ko: "리프트 오일 전성분", ru: "Лифтинг-масло: полный состав", en: "Lift Oil: full ingredient list" },
};
const BS_PRINT_T = { ko: "패키지 표기 성분", ru: "Состав, указанный на упаковке", en: "Ingredients listed on the package" };
// the product video (the client's own clips, cream and ampoule so far): labels of its sound button [off -> on, on -> off]
const BS_SOUND_T = { ko: ["소리 켜기", "소리 끄기"], ru: ["Включить звук", "Выключить звук"], en: ["Unmute", "Mute"] };
// the functions the key ingredients are grouped under (each product lists its groups in its own order)
const BS_FN = {
  hyd: { ko: "보습", ru: "Увлажнение", en: "Hydration" },
  bright: { ko: "미백", ru: "Осветление", en: "Brightening" },
  firm: { ko: "탄력", ru: "Упругость", en: "Firming" },
  regen: { ko: "재생", ru: "Восстановление", en: "Regeneration" },
  uv: { ko: "자외선 차단", ru: "Защита от солнца", en: "UV protection" },
};
const BS_HOW_T = { ko: ["사용 방법", "사용 시기"], ru: ["Как наносить", "Когда использовать"], en: ["How to use", "When to use"] };
// the two functions printed on the toner, ampoule, sun cream and BB cream
const BS_LABEL = {
  ko: "라벨 표기: 미백(Whitening) · 주름 개선(Anti-Wrinkle)",
  ru: "На упаковке указано: Whitening (осветление) · Anti-Wrinkle (против морщин)",
  en: "Stated on the label: Whitening · Anti-Wrinkle",
};
// the last question of every product: the site sells by inquiry
const BS_ORDER = {
  ko: ["어떻게 주문하나요?", "이 사이트는 문의를 통해 주문을 받습니다. 이 페이지의 ‘문의하기’ 버튼을 눌러 원하는 제품과 수량을 알려 주시면, 가격과 배송 · 결제 방법을 안내해 드립니다."],
  ru: ["Как оформить заказ?", "Заказы на этом сайте принимаются по запросу. Нажмите кнопку «Написать нам» на этой странице и укажите средство и количество — мы сообщим цену, условия доставки и способы оплаты."],
  en: ["How do I order?", "This site takes orders by inquiry. Press “Send an inquiry” on this page and tell us the product and quantity you need. We will reply with the price, delivery and payment details."],
};

// texts shared by two entries of BS_ING
const BS_EGF = {
  ko: ["EGF · 바이오 펩타이드", "EGF(상피세포 성장인자)로 알려진 바이오 펩타이드입니다. 피부 컨디션을 가꾸고 매끄러운 피부결을 위한 케어에 쓰입니다."],
  ru: ["EGF · биопептид", "Биопептид, известный как EGF (эпидермальный фактор роста). Его используют в уходе за состоянием кожи и её гладкостью."],
  en: ["EGF · bio-peptide", "A bio-peptide known as EGF (epidermal growth factor), used in care that conditions skin and keeps its surface looking smooth."] };
const BS_LICO = {
  ko: ["감초뿌리 추출물", "브라이트닝 케어에 널리 쓰이는 감초 성분으로, 피부 톤을 맑고 고르게 가꾸는 데 도움을 줍니다."],
  ru: ["Экстракт корня солодки", "Солодка широко применяется в уходе для сияния кожи: помогает тону выглядеть чище и ровнее."],
  en: ["Licorice root", "Licorice is widely used in brightening care; it helps skin tone look clearer and more even."] };

// key ingredients: the name as on the formula sheet, then per language [what it is, what it is used for]
const BS_ING = {
  ascorbyl: { t: "Ascorbyl Glucoside",
    ko: ["아스코빌글루코사이드 · 비타민 C 유도체", "안정화된 비타민 C 유도체로, 맑고 고른 피부 톤을 위한 브라이트닝 케어에 쓰이는 성분입니다."],
    ru: ["Аскорбил глюкозид · производное витамина C", "Стабильная форма витамина C. Используется в уходе для сияния кожи и помогает сделать тон более ровным."],
    en: ["Vitamin C derivative", "A stable form of vitamin C used in brightening care; it helps skin look clearer and more even."] },
  asiaticoside: { t: "Asiaticoside",
    ko: ["아시아티코사이드 · 병풀 유래 성분", "병풀에서 얻은 성분으로, 피부를 편안하게 가꾸는 진정 케어에 널리 쓰입니다."],
    ru: ["Азиатикозид · компонент центеллы", "Компонент, получаемый из центеллы азиатской; широко применяется в успокаивающем уходе."],
    en: ["From centella", "An ingredient obtained from centella asiatica, widely used in soothing care."] },
  panthenol: { t: "Panthenol",
    ko: ["판테놀 · 프로비타민 B5", "피부를 촉촉하고 편안하게 유지하는 데 널리 쓰이는 성분입니다."],
    ru: ["Пантенол · провитамин B5", "Компонент, который широко используют, чтобы кожа оставалась увлажнённой и комфортной."],
    en: ["Provitamin B5", "An ingredient widely used to keep skin moisturised and comfortable."] },
  spilanthes: { t: "Spilanthes Acmella Flower Extract",
    ko: ["파라크레스꽃 추출물", "탄력 케어에 쓰이는 식물 추출물로, 피부를 매끄럽고 탄탄해 보이게 가꾸는 데 쓰입니다."],
    ru: ["Экстракт цветков спилантеса", "Растительный экстракт, который используют в уходе для упругости: помогает коже выглядеть гладкой и подтянутой."],
    en: ["Paracress flower", "A plant extract used in firming care, for skin that looks smooth and firm."] },
  egf: { t: "Oligopeptide-1 (EGF)", ...BS_EGF },
  egfsh: { t: "sh-Oligopeptide-1 (EGF)", ...BS_EGF },
  pdgf: { t: "Oligopeptide-2 (PDGF)",
    ko: ["PDGF · 바이오 펩타이드", "PDGF(혈소판 유래 성장인자)로 알려진 바이오 펩타이드입니다. 탄력 있어 보이는 피부를 위한 케어에 쓰입니다."],
    ru: ["PDGF · биопептид", "Биопептид, известный как PDGF (тромбоцитарный фактор роста). Его используют в уходе для упругости кожи."],
    en: ["PDGF · bio-peptide", "A bio-peptide known as PDGF (platelet-derived growth factor), used in care for skin that looks firm."] },
  fgf: { t: "Oligopeptide-3 (FGF)",
    ko: ["FGF · 바이오 펩타이드", "FGF(섬유아세포 성장인자)로 알려진 바이오 펩타이드입니다. 탄탄하고 매끄러워 보이는 피부를 위한 탄력 케어에 쓰입니다."],
    ru: ["FGF · биопептид", "Биопептид, известный как FGF (фактор роста фибробластов). Его используют в уходе для упругости, чтобы кожа выглядела плотной и гладкой."],
    en: ["FGF · bio-peptide", "A bio-peptide known as FGF (fibroblast growth factor), used in firming care for skin that looks firm and smooth."] },
  hexa11: { t: "Hexapeptide-11",
    ko: ["헥사펩타이드-11 · 탄력 케어", "탄력 케어 제품에 널리 쓰이는 펩타이드로, 피부를 탄탄하게 가꾸는 데 도움을 줍니다."],
    ru: ["Гексапептид-11 · упругость", "Пептид, который широко применяют в средствах для упругости: он помогает коже выглядеть более плотной и эластичной."],
    en: ["Peptide", "A peptide widely used in firming care; it helps skin feel firmer and more elastic."] },
  houttuynia: { t: "Houttuynia Cordata Extract",
    ko: ["어성초(약모밀) 추출물", "한국 스킨케어에서 오래 쓰여 온 허브로, 예민해지기 쉬운 피부를 편안하게 가꾸는 데 쓰입니다."],
    ru: ["Экстракт хауттюйнии", "Трава, давно известная в корейском уходе: помогает успокаивать кожу, склонную к раздражению."],
    en: ["Houttuynia (heartleaf)", "A herb long used in Korean skin care to help calm skin that is easily irritated."] },
  ginkgoleaf: { t: "Ginkgo Biloba Leaf Extract",
    ko: ["은행잎 추출물", "항산화 식물 추출물로, 피부를 생기 있고 건강해 보이게 가꾸는 데 쓰입니다."],
    ru: ["Экстракт листьев гинкго", "Антиоксидантный растительный экстракт: помогает коже выглядеть свежей и здоровой."],
    en: ["Ginkgo leaf", "An antioxidant plant extract used to help skin look fresh and healthy."] },
  ginkgonut: { t: "Ginkgo Biloba Nut Extract",
    ko: ["은행 추출물", "은행나무 열매에서 얻은 식물 추출물로, 피부를 건강하게 가꾸는 데 쓰입니다."],
    ru: ["Экстракт орехов гинкго", "Растительный экстракт из плодов гинкго, который используют для ухода за кожей."],
    en: ["Ginkgo nut", "A plant extract from the fruit of the ginkgo tree, used to condition skin."] },
  saururus: { t: "Saururus Chinensis Extract",
    ko: ["삼백초 추출물", "한국 스킨케어에 쓰이는 허브로, 피부를 맑고 편안하게 가꾸는 데 쓰입니다."],
    ru: ["Экстракт сауруруса", "Трава, которую используют в корейском уходе, чтобы кожа выглядела чистой и чувствовала себя комфортно."],
    en: ["Saururus (lizard's tail)", "A herb used in Korean skin care to help skin look clear and feel comfortable."] },
  niacinamide: { t: "Niacinamide",
    ko: ["나이아신아마이드 · 비타민 B3", "브라이트닝 케어에 널리 쓰이는 성분으로, 피부 톤을 맑고 고르게 가꾸는 데 도움을 줍니다."],
    ru: ["Ниацинамид · витамин B3", "Широко применяется в уходе для сияния кожи: помогает сделать тон более чистым и ровным."],
    en: ["Vitamin B3", "Widely used in brightening care; it helps skin tone look clearer and more even."] },
  adenosine: { t: "Adenosine",
    ko: ["아데노신 · 주름 케어", "주름 케어에 널리 쓰이는 성분으로, 피부를 매끄럽게 가꾸는 데 도움을 줍니다."],
    ru: ["Аденозин · уход против морщин", "Ингредиент, широко применяемый в уходе против морщин: помогает коже выглядеть более гладкой."],
    en: ["Wrinkle care", "An ingredient widely used in anti-wrinkle care; it helps skin look smoother."] },
  hyaluronate: { t: "Sodium Hyaluronate",
    ko: ["소듐하이알루로네이트 · 히알루론산", "수분을 끌어당겨 붙잡는 보습 성분으로, 피부를 촉촉하고 유연하게 유지하는 데 도움을 줍니다."],
    ru: ["Гиалуронат натрия · гиалуроновая кислота", "Увлажняющий компонент, который притягивает и удерживает воду, помогая коже оставаться увлажнённой и эластичной."],
    en: ["Hyaluronic acid salt", "A humectant that binds water, helping skin stay hydrated and supple."] },
  peptides2: { t: "Acetyl Hexapeptide-8 · Palmitoyl Pentapeptide-4",
    ko: ["펩타이드 2종 · 탄력 케어", "탄력 케어에 널리 쓰이는 두 가지 펩타이드로, 매끄럽고 탄탄해 보이는 피부를 가꾸는 데 쓰입니다."],
    ru: ["Два пептида · упругость", "Пептиды, которые широко применяют в уходе для упругости: помогают коже выглядеть гладкой и подтянутой."],
    en: ["Peptides", "Two peptides widely used in firming care, for skin that looks smooth and resilient."] },
  uvb2: { t: "Ethylhexyl Methoxycinnamate · Ethylhexyl Salicylate",
    ko: ["자외선 차단 성분", "햇볕에 타게 하는 UVB를 흡수하는 자외선 차단 성분입니다."],
    ru: ["УФ-фильтры", "Фильтры, поглощающие UVB-лучи — те, что вызывают солнечные ожоги."],
    en: ["UV filters", "Filters that absorb UVB rays, the rays that cause sunburn."] },
  uvb1: { t: "Ethylhexyl Methoxycinnamate",
    ko: ["에틸헥실메톡시신나메이트 · 자외선 차단 성분", "햇볕에 타게 하는 UVB를 흡수하는 자외선 차단 성분입니다."],
    ru: ["УФ-фильтр", "Фильтр, поглощающий UVB-лучи — те, что вызывают солнечные ожоги."],
    en: ["UV filter", "A filter that absorbs UVB rays, the rays that cause sunburn."] },
  mineral: { t: "Titanium Dioxide · Zinc Oxide",
    ko: ["무기 자외선 차단 성분", "자외선을 반사 · 산란시키는 두 가지 무기 차단 성분으로, 피부 톤 보정에도 기여합니다."],
    ru: ["Минеральные УФ-фильтры", "Два минеральных фильтра, которые отражают и рассеивают ультрафиолет; они же участвуют в выравнивании тона."],
    en: ["Mineral UV filters", "Two mineral filters that reflect and scatter UV light; they also contribute to the tone-correcting effect."] },
  arbutin: { t: "Arbutin",
    ko: ["알부틴 · 브라이트닝 케어", "브라이트닝 케어에 널리 쓰이는 성분으로, 피부 톤을 맑고 고르게 가꾸는 데 도움을 줍니다."],
    ru: ["Арбутин · уход для сияния", "Ингредиент, широко применяемый в осветляющем уходе: помогает сделать тон кожи более чистым и ровным."],
    en: ["Brightening care", "An ingredient widely used in brightening care; it helps skin tone look clearer and more even."] },
  ferment: { t: "Bacillus/Soybean Ferment Extract",
    ko: ["바실러스/소이빈 발효 추출물", "콩을 발효해 얻은 추출물로, 피부를 촉촉하고 탄력 있게 가꾸는 데 쓰입니다."],
    ru: ["Фермен­тированный экстракт сои", "Экстракт, полученный ферментацией сои; помогает сохранять кожу увлажнённой и упругой."],
    en: ["Fermented soybean", "An extract obtained by fermenting soybeans, used to help keep skin moisturised and supple."] },
  allantoin: { t: "Allantoin",
    ko: ["알란토인", "피부를 진정시키고 편안하게 가꾸는 데 널리 쓰이는 성분입니다."],
    ru: ["Аллантоин", "Компонент, который широко используют, чтобы успокаивать кожу и поддерживать её комфорт."],
    en: ["Soothing care", "An ingredient widely used to soothe skin and keep it comfortable."] },
  msm: { t: "Dimethyl Sulfone",
    ko: ["다이메틸설폰 · MSM", "MSM으로도 불리는 성분으로, 피부를 편안하고 매끄럽게 가꾸는 데 쓰입니다."],
    ru: ["Диметилсульфон · MSM", "Компонент, известный как MSM; его используют, чтобы кожа оставалась комфортной и гладкой."],
    en: ["MSM", "Also known as MSM; used to help keep skin comfortable and smooth."] },
  terminalia: { t: "Terminalia Chebula Fruit Extract",
    ko: ["가자열매 추출물", "항산화 식물 추출물로, 탄력 있어 보이는 피부를 위한 케어에 쓰입니다."],
    ru: ["Экстракт плодов терминалии", "Антиоксидантный растительный экстракт, который используют в уходе для упругости кожи."],
    en: ["Chebula fruit", "An antioxidant plant extract used in care for skin that looks firm."] },
  licoriceU: { t: "Glycyrrhiza Uralensis (Licorice) Root Extract", ...BS_LICO },
  licoriceG: { t: "Glycyrrhiza Glabra (Licorice) Root Extract", ...BS_LICO },
  dpg: { t: "Dipotassium Glycyrrhizate",
    ko: ["다이포타슘글리시리제이트 · 감초 유래 성분", "감초에서 얻은 성분으로, 피부를 진정시키고 톤을 맑게 가꾸는 데 쓰입니다."],
    ru: ["Глицирризинат дикалия · производное солодки", "Компонент, получаемый из солодки; помогает успокаивать кожу и делает тон более ровным."],
    en: ["Licorice derivative", "An ingredient derived from licorice, used to soothe skin and help its tone look clearer."] },
  glycerin: { t: "Glycerin",
    ko: ["글리세린", "피부에 수분을 끌어당겨 촉촉하게 유지하는 대표적인 보습 성분입니다."],
    ru: ["Глицерин", "Классический увлажняющий компонент: притягивает влагу и помогает коже оставаться увлажнённой."],
    en: ["Humectant", "A classic humectant that draws moisture to the skin and helps keep it hydrated."] },
  algin: { t: "Algin",
    ko: ["알진 · 해조류 유래 성분", "해조류에서 얻은 성분으로, 피부 표면에 수분을 머금게 하는 데 쓰입니다."],
    ru: ["Альгин · компонент из водорослей", "Компонент, получаемый из морских водорослей; помогает удерживать влагу на поверхности кожи."],
    en: ["Seaweed-derived", "An ingredient obtained from seaweed, used to help hold moisture on the skin's surface."] },
  eleuthero: { t: "Acanthopanax Senticosus (Eleuthero) Stem Extract",
    ko: ["가시오갈피줄기 추출물", "항산화 식물 추출물로, 피부를 건강하고 생기 있어 보이게 가꾸는 데 쓰입니다."],
    ru: ["Экстракт стеблей элеутерококка", "Антиоксидантный растительный экстракт: помогает коже выглядеть здоровой и свежей."],
    en: ["Eleuthero stem", "An antioxidant plant extract used to help skin look healthy and fresh."] },
  rice: { t: "Oryza Sativa (Rice) Extract",
    ko: ["쌀 추출물", "예부터 세안에 쓰여 온 쌀에서 얻은 추출물로, 피부를 맑고 부드럽게 가꾸는 데 쓰입니다."],
    ru: ["Экстракт риса", "Экстракт риса, который издавна используют для умывания; помогает коже выглядеть свежей и мягкой."],
    en: ["Rice", "An extract of rice, long used for washing the face; it helps skin look clear and feel soft."] },
  scutellaria: { t: "Scutellaria Baicalensis Root Extract",
    ko: ["황금 추출물", "한국 스킨케어에 쓰이는 식물 추출물로, 맑고 편안한 피부를 위한 케어에 쓰입니다."],
    ru: ["Экстракт корня шлемника байкальского", "Растительный экстракт, известный в корейском уходе; его используют, чтобы кожа выглядела чистой и чувствовала себя комфортно."],
    en: ["Baikal skullcap root", "A plant extract used in Korean skin care for skin that looks clear and feels comfortable."] },
  caviar: { t: "Caviar Extract",
    ko: ["캐비아 추출물", "영양감 있는 케어에 쓰이는 추출물로, 피부를 탄력 있고 윤기 있게 가꾸는 데 쓰입니다."],
    ru: ["Экстракт икры", "Экстракт для питательного ухода; помогает коже выглядеть упругой и сияющей."],
    en: ["Caviar", "An extract used in nourishing care, for skin that looks supple and radiant."] },
  rooibos: { t: "Aspalathus Linearis Extract",
    ko: ["루이보스 추출물", "항산화 식물 추출물로, 피부를 건강하고 탄력 있어 보이게 가꾸는 데 쓰입니다."],
    ru: ["Экстракт ройбоса", "Антиоксидантный растительный экстракт: помогает коже выглядеть здоровой и упругой."],
    en: ["Rooibos", "An antioxidant plant extract used to help skin look healthy and firm."] },
  phellinus: { t: "Phellinus Linteus Extract",
    ko: ["진흙버섯(상황버섯) 추출물", "동아시아에서 오래 쓰여 온 버섯 추출물로, 피부 컨디션을 가꾸는 데 쓰입니다."],
    ru: ["Экстракт трутовика (санхван)", "Экстракт гриба, издавна известного в Восточной Азии; его используют для ухода за состоянием кожи."],
    en: ["Sanghwang mushroom", "A mushroom extract long used in East Asia, used to condition skin."] },
  centella: { t: "Centella Asiatica Extract",
    ko: ["병풀 추출물", "진정 케어에 널리 쓰이는 식물 추출물로, 피부를 편안하게 가꾸는 데 쓰입니다."],
    ru: ["Экстракт центеллы азиатской", "Растительный экстракт, широко применяемый в успокаивающем уходе; помогает поддерживать комфорт кожи."],
    en: ["Centella (cica)", "A plant extract widely used in soothing care to help keep skin comfortable."] },
};

// per product: size or shades; full: the formula sheets whose lists are shown (keys of BS_FULL); print: the
// ingredients printed on the package, letter for letter, shown under them (cream); groups: the key ingredients
// under their function (keys of BS_FN -> keys of BS_ING); the four products of "Complete Your Routine";
// and per language: desc, details (paragraphs), facts (bullet list), how [how to use, when to use], faq [[q, a], ...]
const BS_SRC = {
  b_cream_main: {
    opt: { kind: "size", items: [{ name: "Cream 80 ml / 2.7 fl oz + Oil 10 ml / 0.3 fl oz" }] },
    full: ["cream", "oil"],
    print: ["Ascorbyl Glucoside", "Oligopeptide-1", "Oligopeptide-2", "Oligopeptide-3", "Hexapeptide-11"],
    video: { src: "media/b_cream.mp4", poster: "media/b_cream.jpg" },
    // the client's order for the cream: firming and regeneration first ("탄력 재생 미백 보습 순서로")
    groups: { firm: ["pdgf", "fgf", "hexa11", "ferment"], regen: ["egf", "allantoin"], bright: ["ascorbyl", "licoriceU", "ginkgoleaf"], hyd: ["hyaluronate"] },
    related: ["b_toner_main", "b_ampoule_main", "b_sun_main", "b_bb_light_a"],
    ko: {
      desc: "탄력이 필요한 피부를 위한 리프트 크림(80ml)과 리프트 오일(10ml) 세트입니다. EGF · PDGF · FGF 세 가지 바이오 펩타이드와 헥사펩타이드-11, 비타민 C 유도체를 담은 흰색 크림이 스킨케어의 마지막 단계를 맡습니다.",
      details: ["<strong>PREMIUM ALL IN ONE LIFT CREAM</strong>은 백설 라인의 대표 제품입니다. 스킨케어 마지막 단계에 바르는 흰색 크림으로, 세 가지 바이오 펩타이드인 올리고펩타이드-1(EGF) · 올리고펩타이드-2(PDGF) · 올리고펩타이드-3(FGF)과 헥사펩타이드-11, 안정화된 비타민 C 유도체인 아스코빌글루코사이드를 함께 담았습니다.",
        "편백수를 바탕으로 바실러스/소이빈 발효 추출물과 소듐하이알루로네이트, 그리고 감초뿌리 · 은행잎 · 복령 등 일곱 가지 식물 추출물을 더했습니다.",
        "세트의 <strong>PREMIUM ALL IN ONE LIFT OIL</strong> 10ml는 마카다미아씨 오일, 오존화 아르간 오일, 사향장미 오일의 세 가지 오일로만 이루어져 있습니다."],
      facts: ["리프트 크림 80 ml / 2.7 fl oz", "리프트 오일 10 ml / 0.3 fl oz"],
      how: ["토너와 앰플을 바른 뒤, 크림을 적당량 덜어 얼굴과 목에 안에서 바깥으로, 아래에서 위로 펴 바릅니다. 오일은 크림에 1~2방울 섞어 바르거나, 건조한 부위에 마지막으로 가볍게 눌러 바릅니다.",
        "아침과 저녁, 스킨케어의 마지막 단계에 사용합니다. 아침에는 이어서 선크림을 바릅니다."],
      faq: [["어느 단계에 사용하나요?", "아침 · 저녁 스킨케어의 마지막 단계입니다. 올인원 토너 → 액티브 올인원 앰플 → 리프트 크림 순서로 바르고, 아침에는 마일드 톤업 선크림으로 마무리합니다."],
        ["세트의 오일은 어떻게 쓰나요?", "손바닥에 크림을 덜고 오일 1~2방울을 섞어 함께 바르거나, 크림을 바른 뒤 건조한 부위에 가볍게 눌러 바릅니다."],
        ["상자에는 무엇이 들어 있나요?", "프리미엄 올인원 리프트 크림 80ml(2.7 fl oz) 1개와 프리미엄 올인원 리프트 오일 10ml(0.3 fl oz) 1개가 들어 있습니다."],
        ["EGF · PDGF · FGF는 어떤 성분인가요?", "아미노산이 이어져 만들어진 바이오 펩타이드 성분으로, 화장품에서는 피부 컨디션과 탄력 케어를 위해 쓰입니다. 리프트 크림에는 올리고펩타이드-1(EGF), 올리고펩타이드-2(PDGF), 올리고펩타이드-3(FGF)이 함께 들어 있습니다."]],
    },
    ru: {
      desc: "Набор для упругости кожи: лифтинг-крем (80 мл) и лифтинг-масло (10 мл). Белый крем с тремя биопептидами (EGF, PDGF, FGF), гексапептидом-11 и производным витамина C завершает ежедневный уход.",
      details: ["<strong>PREMIUM ALL IN ONE LIFT CREAM</strong> — главное средство линии Baekseol. Это белый крем для завершающего этапа ухода: в его формуле три биопептида — олигопептид-1 (EGF), олигопептид-2 (PDGF) и олигопептид-3 (FGF), — а также гексапептид-11 и аскорбил глюкозид, стабильная форма витамина C.",
        "Основа формулы — вода кипарисовика (хиноки). Её дополняют ферментированный экстракт сои, гиалуронат натрия и семь растительных экстрактов, среди которых корень солодки, листья гинкго и пория.",
        "В набор входит <strong>PREMIUM ALL IN ONE LIFT OIL</strong> (10 мл). Оно состоит только из трёх масел: макадамии, озонированного арганового и масла мускусной розы."],
      facts: ["Лифтинг-крем: 80 мл / 2.7 fl oz", "Лифтинг-масло: 10 мл / 0.3 fl oz"],
      how: ["После тонера и ампульной сыворотки распределите небольшое количество крема по лицу и шее — от центра к краям и снизу вверх. Масло можно смешать с кремом (1–2 капли) или нанести последним на сухие участки лёгкими прижимающими движениями.",
        "Утром и вечером, на последнем этапе ухода. Утром после крема нанесите солнцезащитный крем."],
      faq: [["На каком этапе ухода использовать?", "Это последний этап ухода утром и вечером: сначала All In One Toner, затем Active All In One Ampoule, затем крем. Утром завершите уход кремом Mild Tone Up Sun Cream."],
        ["Как использовать масло из набора?", "Добавьте 1–2 капли масла в порцию крема на ладони и нанесите вместе либо нанесите масло после крема на сухие участки лёгкими прижимающими движениями."],
        ["Что входит в набор?", "Один Premium All In One Lift Cream (80 мл / 2.7 fl oz) и одно Premium All In One Lift Oil (10 мл / 0.3 fl oz)."],
        ["Что такое EGF, PDGF и FGF?", "Это биопептиды — компоненты, построенные из аминокислот. В косметике их используют в уходе за состоянием и упругостью кожи. В лифтинг-креме вместе работают олигопептид-1 (EGF), олигопептид-2 (PDGF) и олигопептид-3 (FGF)."]],
    },
    en: {
      desc: "A set for skin that needs firmness: a lift cream (80 ml) and a lift oil (10 ml). The white cream, with three bio-peptides (EGF, PDGF, FGF), hexapeptide-11 and a vitamin C derivative, is the last step of skin care.",
      details: ["<strong>PREMIUM ALL IN ONE LIFT CREAM</strong> is the centrepiece of the Baekseol line: a white cream for the last step of skin care. Its formula brings together three bio-peptides, oligopeptide-1 (EGF), oligopeptide-2 (PDGF) and oligopeptide-3 (FGF), with hexapeptide-11 and ascorbyl glucoside, a stable form of vitamin C.",
        "It is built on hinoki cypress water, with fermented soybean extract, sodium hyaluronate and seven plant extracts, among them licorice root, ginkgo leaf and poria.",
        "The set includes <strong>PREMIUM ALL IN ONE LIFT OIL</strong> (10 ml), made of three oils only: macadamia seed oil, ozonized argan oil and musk rose oil."],
      facts: ["Lift Cream: 80 ml / 2.7 fl oz", "Lift Oil: 10 ml / 0.3 fl oz"],
      how: ["After toner and ampoule, smooth a suitable amount of cream over the face and neck, working outward and upward. Mix one or two drops of the oil into the cream, or press the oil over dry areas as the very last step.",
        "Morning and evening, as the last step of skin care. In the morning, follow with sun cream."],
      faq: [["Where does it fit in my routine?", "It is the last step of skin care, morning and evening: All In One Toner, then Active All In One Ampoule, then the cream. In the morning, finish with Mild Tone Up Sun Cream."],
        ["How do I use the oil in the set?", "Mix one or two drops into the cream in your palm and apply them together, or press the oil over dry areas after the cream."],
        ["What comes in the box?", "One Premium All In One Lift Cream (80 ml / 2.7 fl oz) and one Premium All In One Lift Oil (10 ml / 0.3 fl oz)."],
        ["What are EGF, PDGF and FGF?", "They are bio-peptides, ingredients built from amino acids. In cosmetics they are used in care for the condition and firmness of skin. The lift cream combines oligopeptide-1 (EGF), oligopeptide-2 (PDGF) and oligopeptide-3 (FGF)."]],
    },
  },

  b_toner_main: {
    opt: { kind: "size", items: [{ name: "120 ml / 4.06 fl oz" }] },
    full: ["toner"],
    // the only mist clip the client has carries Korean captions (its own claims and the name "Hydra Active All in One Mist")
    video: { src: "media/b_toner.mp4", poster: "media/b_toner.jpg" },
    groups: { hyd: ["hyaluronate"], bright: ["licoriceG", "dpg"], firm: ["peptides2", "terminalia", "ginkgoleaf"], regen: ["allantoin", "msm", "houttuynia"] },
    related: ["b_wash_main", "b_ampoule_main", "b_cream_main", "b_sun_main"],
    ko: {
      desc: "세안 후 첫 단계에 쓰는 미스트 타입 토너입니다. 편백수를 바탕으로 두 가지 펩타이드와 히알루론산, 열한 가지 식물 추출물을 담았고, 라벨에 미백과 주름 개선이 표기되어 있습니다.",
      details: ["<strong>ALL IN ONE TONER</strong>는 세안 직후의 피부를 정돈합니다. 고운 미스트로 분사되어 화장솜 없이도 얼굴 전체에 고르게 닿고, 낮 동안 피부가 건조하게 느껴질 때 덧뿌릴 수 있습니다.",
        "편백수와 프로방스장미꽃수를 바탕으로 두 가지 펩타이드(아세틸헥사펩타이드-8, 팔미토일펜타펩타이드-4), 소듐하이알루로네이트, 알란토인을 담았습니다. 여기에 감초뿌리, 녹차, 어성초, 들깻잎, 복령, 은행잎 등 열한 가지 식물 추출물을 더했습니다."],
      facts: [BS_LABEL.ko, "미스트 타입", "120 ml / 4.06 fl oz"],
      how: ["눈을 감고 얼굴에서 20cm 정도 떨어진 거리에서 뿌린 뒤, 깨끗한 손으로 가볍게 두드려 흡수시킵니다. 화장솜에 뿌려 피부결을 따라 닦아내듯 사용해도 됩니다.",
        "아침과 저녁 세안 후, 앰플과 크림을 바르기 전에 사용합니다. 낮 동안 건조할 때 덧뿌려도 좋습니다."],
      faq: [["어느 단계에 사용하나요?", "세안 직후, 스킨케어의 첫 단계입니다. 올인원 워시 → 토너 → 액티브 올인원 앰플 → 크림 순서로 사용합니다."],
        ["화장솜이 필요한가요?", "필요하지 않습니다. 고운 미스트로 분사되므로 얼굴에 직접 뿌리고 손으로 두드려 흡수시키면 됩니다. 원하시면 화장솜에 뿌려 사용해도 됩니다."],
        ["‘올인원’은 무슨 뜻인가요?", "하나의 제품이 여러 역할을 함께 한다는 뜻입니다. 세안 후 피부를 정돈하는 토너 본래의 역할에 더해, 라벨에 미백과 주름 개선이 표기되어 있습니다."]],
    },
    ru: {
      desc: "Тонер в виде мелкодисперсного спрея для первого этапа ухода после умывания. Вода кипарисовика, два пептида, гиалуронат натрия и одиннадцать растительных экстрактов; на упаковке указаны осветление и уход против морщин.",
      details: ["<strong>ALL IN ONE TONER</strong> подготавливает кожу сразу после умывания. Он распыляется мелким облаком, поэтому равномерно ложится на всё лицо без ватного диска, а в течение дня им можно освежить кожу, когда она кажется сухой.",
        "Основа формулы — вода кипарисовика (хиноки) и цветочная вода розы. В составе два пептида (ацетил гексапептид-8 и пальмитоил пентапептид-4), гиалуронат натрия и аллантоин, а также одиннадцать растительных экстрактов, среди которых корень солодки, зелёный чай, хауттюйния, перилла, пория и листья гинкго."],
      facts: [BS_LABEL.ru, "Мелкодисперсный спрей", "120 мл / 4.06 fl oz"],
      how: ["Закройте глаза и распылите тонер на лицо с расстояния около 20 см. Лёгкими похлопывающими движениями чистых рук помогите ему впитаться. Можно также нанести тонер на ватный диск и протереть кожу.",
        "Утром и вечером после умывания, перед ампульной сывороткой и кремом. В течение дня можно распылять повторно, когда кожа кажется сухой."],
      faq: [["На каком этапе ухода использовать?", "Сразу после умывания — это первый этап ухода: All In One Wash, затем тонер, затем Active All In One Ampoule и крем."],
        ["Нужен ли ватный диск?", "Нет. Тонер распыляется мелким облаком прямо на лицо, после чего его достаточно вбить ладонями. При желании можно использовать ватный диск."],
        ["Что значит «All In One»?", "Одно средство решает сразу несколько задач. Тонер не только подготавливает кожу после умывания: на упаковке также указаны осветление и уход против морщин."]],
    },
    en: {
      desc: "A toner in a fine mist for the first step after cleansing. Hinoki cypress water, two peptides, sodium hyaluronate and eleven plant extracts, in a formula labelled for whitening and anti-wrinkle care.",
      details: ["<strong>ALL IN ONE TONER</strong> prepares skin right after cleansing. It comes as a fine mist, so it covers the whole face evenly without a cotton pad and can be used again during the day whenever skin feels dry.",
        "The formula is built on hinoki cypress water and rose flower water, with two peptides (acetyl hexapeptide-8 and palmitoyl pentapeptide-4), sodium hyaluronate and allantoin, plus eleven plant extracts, among them licorice root, green tea, houttuynia, perilla, poria and ginkgo leaf."],
      facts: [BS_LABEL.en, "Fine mist spray", "120 ml / 4.06 fl oz"],
      how: ["Close your eyes and spray over the face from about 20 cm away. Pat gently with clean hands until absorbed. You can also spray it onto a cotton pad and sweep it over the skin.",
        "Morning and evening after cleansing, before ampoule and cream. Spray again during the day when skin feels dry."],
      faq: [["Where does it fit in my routine?", "Right after cleansing, as the first step of skin care: All In One Wash, then the toner, then Active All In One Ampoule and cream."],
        ["Do I need a cotton pad?", "No. The toner comes as a fine mist that you spray directly on the face and pat in with your hands. A cotton pad is optional."],
        ["What does “All In One” mean?", "One product covers several needs at once. Besides preparing skin after cleansing, the toner is labelled for whitening and anti-wrinkle care."]],
    },
  },

  b_ampoule_main: {
    opt: { kind: "size", items: [{ name: "30 ml / 1.01 fl oz" }] },
    full: ["ampoule"],
    groups: { hyd: ["hyaluronate", "glycerin"], bright: ["niacinamide", "dpg"], firm: ["peptides2", "adenosine", "spilanthes", "ginkgonut"], regen: ["asiaticoside", "panthenol", "allantoin", "msm"] },
    video: { src: "media/b_ampoule.mp4", poster: "media/b_ampoule.jpg" },
    related: ["b_toner_main", "b_cream_main", "b_sun_main", "b_bb_light_a"],
    ko: {
      desc: "유리 스포이트 병에 담은 맑은 앰플입니다. 나이아신아마이드, 아데노신, 히알루론산, 두 가지 펩타이드를 세럼 하나에 담았고, 라벨에 미백과 주름 개선이 표기되어 있습니다.",
      details: ["<strong>ACTIVE ALL IN ONE AMPOULE</strong>은 토너와 크림 사이에 한 방울씩 바르는 맑은 세럼 타입 앰플입니다.",
        "라벨에는 미백 · 주름 개선 케어에 널리 쓰이는 나이아신아마이드와 아데노신, 수분을 잡아 주는 소듐하이알루로네이트, 두 가지 펩타이드(아세틸헥사펩타이드-8, 팔미토일펜타펩타이드-4), 은행 추출물이 표기되어 있습니다.",
        "여기에 병풀 유래 아시아티코사이드, 판테놀, 알란토인, MSM과 포도씨 · 마카다미아씨 · 메도우폼씨 오일을 더했습니다."],
      facts: [BS_LABEL.ko, "스포이트가 달린 유리병", "30 ml / 1.01 fl oz"],
      how: ["토너를 바른 뒤 스포이트로 앰플을 덜어 손바닥이나 얼굴에 2~3방울 떨어뜨립니다. 얼굴 안쪽에서 바깥쪽으로 부드럽게 펴 바르고 가볍게 두드려 흡수시킵니다.",
        "아침과 저녁, 토너 다음 · 크림 전에 사용합니다."],
      faq: [["어느 단계에 사용하나요?", "아침 · 저녁, 토너와 크림 사이에 사용합니다. 올인원 토너 → 앰플 → 프리미엄 올인원 리프트 크림 순서입니다."],
        ["한 번에 얼마나 쓰나요?", "얼굴 전체에 2~3방울이면 충분합니다. 건조한 부위에는 한 방울을 더 덧바릅니다."],
        ["아침에도 써도 되나요?", "네. 아침에는 앰플 다음에 크림을 바르고 마일드 톤업 선크림으로 마무리합니다."]],
    },
    ru: {
      desc: "Ампульная сыворотка в стеклянном флаконе с пипеткой. Ниацинамид, аденозин, гиалуронат и два пептида в одной прозрачной сыворотке; на упаковке указаны осветление и уход против морщин.",
      details: ["<strong>ACTIVE ALL IN ONE AMPOULE</strong> — прозрачная сыворотка, которую наносят по капле между тонером и кремом.",
        "На упаковке указаны ниацинамид и аденозин — ингредиенты, широко применяемые в осветляющем уходе и уходе против морщин, — а также гиалуронат натрия для увлажнения, два пептида (ацетил гексапептид-8 и пальмитоил пентапептид-4) и экстракт орехов гинкго.",
        "Формулу дополняют азиатикозид из центеллы, пантенол, аллантоин и MSM, а также масла виноградных косточек, макадамии и пенника лугового."],
      facts: [BS_LABEL.ru, "Стеклянный флакон с пипеткой", "30 мл / 1.01 fl oz"],
      how: ["После тонера наберите сыворотку пипеткой и нанесите 2–3 капли на ладонь или прямо на лицо. Мягко распределите от центра лица к краям и лёгкими похлопываниями помогите впитаться.",
        "Утром и вечером, после тонера и перед кремом."],
      faq: [["На каком этапе ухода использовать?", "Между тонером и кремом, утром и вечером: All In One Toner, затем сыворотка, затем Premium All In One Lift Cream."],
        ["Сколько средства нужно?", "Для всего лица достаточно 2–3 капель. На сухие участки можно добавить ещё одну каплю."],
        ["Можно ли использовать утром?", "Да. Утром после сыворотки нанесите крем и завершите уход кремом Mild Tone Up Sun Cream."]],
    },
    en: {
      desc: "A clear ampoule in a glass dropper bottle. Niacinamide, adenosine, hyaluronate and two peptides in one serum, labelled for whitening and anti-wrinkle care.",
      details: ["<strong>ACTIVE ALL IN ONE AMPOULE</strong> is a clear serum applied drop by drop between toner and cream.",
        "Its label lists niacinamide and adenosine, ingredients widely used in whitening and anti-wrinkle care, together with sodium hyaluronate for moisture, two peptides (acetyl hexapeptide-8 and palmitoyl pentapeptide-4) and ginkgo nut extract.",
        "The formula also contains asiaticoside from centella, panthenol, allantoin and MSM, with grape seed, macadamia and meadowfoam seed oils."],
      facts: [BS_LABEL.en, "Glass bottle with a dropper", "30 ml / 1.01 fl oz"],
      how: ["After toner, draw the ampoule into the dropper and place 2–3 drops in your palm or directly on the face. Spread gently from the centre of the face outward and pat until absorbed.",
        "Morning and evening, after toner and before cream."],
      faq: [["Where does it fit in my routine?", "Between toner and cream, morning and evening: All In One Toner, then the ampoule, then Premium All In One Lift Cream."],
        ["How much should I use?", "2–3 drops are enough for the whole face. Add one more drop where skin feels dry."],
        ["Can I use it in the morning?", "Yes. In the morning, follow the ampoule with cream and finish with Mild Tone Up Sun Cream."]],
    },
  },

  b_wash_main: {
    opt: { kind: "size", items: [{ name: "200 ml / 6.76 fl oz" }] },
    full: ["wash"],
    video: { src: "media/b_wash.mp4", poster: "media/b_wash.jpg" },   // AI-made clip (model and scenes generated), no sound
    groups: { hyd: ["glycerin", "algin"], bright: ["saururus", "rice"], firm: ["ginkgoleaf", "eleuthero"], regen: ["houttuynia"] },
    related: ["b_toner_main", "b_ampoule_main", "b_cream_main", "b_sun_main"],
    ko: {
      desc: "펌프를 누르면 바로 거품으로 나오는 클렌저입니다. 편백수와 일곱 가지 식물 추출물을 담았습니다.",
      details: ["<strong>ALL IN ONE WASH</strong>는 스킨케어의 첫 단계입니다. 펌프가 내용물을 곱고 부드러운 거품으로 만들어 주어, 따로 거품을 낼 필요 없이 손바닥에서 바로 얼굴에 올릴 수 있습니다.",
        "편백수에 은행잎, 녹차, 어성초, 삼백초, 가시오갈피, 박하, 쌀의 일곱 가지 식물 추출물을 담았고, 아미노산계 세정 성분(포타슘코코일글리시네이트)을 함께 썼습니다."],
      facts: ["거품 펌프 용기", "200 ml / 6.76 fl oz"],
      how: ["미지근한 물로 얼굴을 적십니다. 손바닥에 1~2회 펌프한 뒤, 거품을 얼굴에 올려 가볍게 원을 그리며 마사지하고 깨끗이 헹굽니다.",
        "아침과 저녁, 스킨케어의 첫 단계에 사용합니다."],
      faq: [["거품을 따로 내야 하나요?", "아니요. 펌프에서 바로 거품으로 나오므로, 물에 적신 얼굴에 그대로 올리면 됩니다."],
        ["한 번에 몇 번 펌프하나요?", "얼굴 전체에 1~2회면 충분합니다."],
        ["어느 단계에 사용하나요?", "아침 · 저녁 스킨케어의 첫 단계입니다. 세안 후 올인원 토너, 액티브 올인원 앰플, 크림 순서로 이어 갑니다."]],
    },
    ru: {
      desc: "Очищающее средство, которое выходит из помпы уже готовой пенкой. В составе вода кипарисовика и семь растительных экстрактов.",
      details: ["<strong>ALL IN ONE WASH</strong> — первый этап ухода. Помпа превращает средство в мягкую мелкую пенку, поэтому его не нужно вспенивать: пенку наносят на лицо прямо с ладони.",
        "В составе вода кипарисовика (хиноки) и семь растительных экстрактов: листьев гинкго, зелёного чая, хауттюйнии, сауруруса, элеутерококка, мяты и риса, а также моющий компонент на основе аминокислоты (кокоилглицинат калия)."],
      facts: ["Флакон с пенообразующей помпой", "200 мл / 6.76 fl oz"],
      how: ["Смочите лицо тёплой водой. Сделайте 1–2 нажатия на помпу, нанесите пенку на лицо лёгкими круговыми движениями и тщательно смойте.",
        "Утром и вечером, на первом этапе ухода."],
      faq: [["Нужно ли вспенивать средство?", "Нет. Помпа выдаёт готовую пенку — её сразу наносят на влажное лицо."],
        ["Сколько нажатий нужно?", "Для всего лица достаточно 1–2 нажатий."],
        ["На каком этапе ухода использовать?", "Это первый этап утром и вечером. После умывания нанесите All In One Toner, Active All In One Ampoule и крем."]],
    },
    en: {
      desc: "A cleanser that comes out of the pump as ready-made foam, with hinoki cypress water and seven plant extracts.",
      details: ["<strong>ALL IN ONE WASH</strong> is the first step of the routine. The pump turns the cleanser into a soft, fine foam, so there is nothing to lather: the foam goes straight from your palm to your face.",
        "The formula contains hinoki cypress water and seven plant extracts (ginkgo leaf, green tea, houttuynia, saururus, eleuthero, mint and rice), together with an amino acid-based cleansing agent (potassium cocoyl glycinate)."],
      facts: ["Foaming pump bottle", "200 ml / 6.76 fl oz"],
      how: ["Wet your face with lukewarm water. Pump once or twice into your palm, massage the foam over the face with light circular motions, then rinse thoroughly.",
        "Morning and evening, as the first step of skin care."],
      faq: [["Do I need to lather it first?", "No. The pump dispenses ready-made foam, so you can apply it straight to a wet face."],
        ["How many pumps do I need?", "One or two pumps are enough for the whole face."],
        ["Where does it fit in my routine?", "It is the first step, morning and evening. Follow with All In One Toner, Active All In One Ampoule and cream."]],
    },
  },

  b_sun_main: {
    opt: { kind: "size", items: [{ name: "50 ml / 1.69 fl oz" }] },
    full: ["sun"],
    video: { src: "media/b_sun.mp4?v=2", poster: "media/b_sun.jpg?v=2" },   // the Amarte Ultra Veil Daily clip with the tube swapped (AI edit)
    groups: { hyd: ["hyaluronate", "glycerin"], bright: ["niacinamide", "scutellaria"], firm: ["adenosine", "ginkgonut", "caviar", "rooibos"], regen: ["egfsh", "phellinus"], uv: ["mineral", "uvb2"] },
    related: ["b_cream_main", "b_bb_light_a", "b_cushion", "b_wash_main"],
    ko: {
      desc: "SPF50+ PA+++의 데일리 선크림으로, 피부 톤을 자연스럽게 밝혀 줍니다. 나이아신아마이드, 아데노신과 함께 바이오 펩타이드 EGF를 담았고, 라벨에 미백과 주름 개선이 표기되어 있습니다.",
      details: ["<strong>MILD TONE UP SUN CREAM</strong>은 자외선 차단(SPF50+ PA+++), 미백, 주름 개선의 세 가지 기능을 한 튜브에 담아 아침 스킨케어를 마무리합니다.",
        "아주 옅은 노란빛 크림이 바르는 즉시 피부 톤을 자연스럽게 밝고 고르게 보이게 해 주어(톤업), 단독으로 쓰거나 BB 크림 전에 발라도 좋습니다.",
        "나이아신아마이드와 아데노신에 더해 바이오 펩타이드 EGF(에스에이치-올리고펩타이드-1), 소듐하이알루로네이트, 캐비아 · 루이보스 · 은행 추출물을 담았습니다. 자외선 차단 성분으로는 무기 성분(티타늄디옥사이드, 징크옥사이드)과 유기 성분을 함께 사용합니다."],
      facts: ["SPF50+ PA+++", BS_LABEL.ko, "50 ml / 1.69 fl oz"],
      how: ["아침 스킨케어의 마지막 단계에서 얼굴과 목, 노출되는 부위에 고르게 펴 바릅니다.",
        "매일 아침 사용합니다. 야외에서는 2~3시간마다, 땀을 흘리거나 얼굴을 닦은 뒤에는 덧바릅니다."],
      faq: [["얼마나 자주 덧발라야 하나요?", "야외에서는 2~3시간마다, 그리고 땀을 흘리거나 물놀이를 한 뒤, 얼굴을 닦은 뒤에 덧바릅니다."],
        ["메이크업 전에 발라도 되나요?", "네. 바른 뒤 잠시 두었다가 올인원 BB 크림이나 평소 쓰는 베이스를 바르면 됩니다."],
        ["‘톤업’은 무슨 뜻인가요?", "아주 옅은 노란빛 크림이 바르는 즉시 피부 톤을 자연스럽게 밝혀 준다는 뜻입니다. 얇게 펴 발라 잘 블렌딩하면 자연스럽게 마무리됩니다."]],
    },
    ru: {
      desc: "Солнцезащитный крем на каждый день с SPF50+ PA+++, который делает тон кожи визуально светлее и ровнее. С ниацинамидом, аденозином и биопептидом EGF; на упаковке указаны осветление и уход против морщин.",
      details: ["<strong>MILD TONE UP SUN CREAM</strong> завершает утренний уход и объединяет три функции в одном тюбике: защиту от солнца (SPF50+ PA+++), осветление и уход против морщин.",
        "Крем очень светлого жёлтого оттенка сразу после нанесения делает тон кожи чуть светлее и ровнее (эффект tone up), поэтому его можно носить отдельно или под BB-крем.",
        "Помимо ниацинамида и аденозина, в формуле биопептид EGF (sh-олигопептид-1), гиалуронат натрия, экстракты икры, ройбоса и гинкго. Защиту от солнца обеспечивают минеральные фильтры (диоксид титана и оксид цинка) вместе с органическими."],
      facts: ["SPF50+ PA+++", BS_LABEL.ru, "50 мл / 1.69 fl oz"],
      how: ["На последнем этапе утреннего ухода равномерно распределите крем по лицу, шее и другим открытым участкам кожи.",
        "Каждое утро. На улице обновляйте крем каждые 2–3 часа, а также после того, как вспотели или вытерли лицо."],
      faq: [["Как часто обновлять крем?", "На улице — каждые 2–3 часа, а также после того, как вы вспотели, искупались или вытерли лицо."],
        ["Можно ли наносить под макияж?", "Да. Дайте крему минуту, чтобы лечь на кожу, затем нанесите All In One BB Cream или привычную основу."],
        ["Что значит «tone up»?", "Крем очень светлого жёлтого оттенка при нанесении делает тон кожи чуть светлее. Наносите тонким слоем и хорошо растушёвывайте — так покрытие выглядит естественно."]],
    },
    en: {
      desc: "A daily sun cream with SPF50+ PA+++ that also brightens the look of skin tone. With niacinamide, adenosine and the bio-peptide EGF, labelled for whitening and anti-wrinkle care.",
      details: ["<strong>MILD TONE UP SUN CREAM</strong> finishes the morning routine with three functions in one tube: sun protection (SPF50+ PA+++), whitening and anti-wrinkle care.",
        "The very pale yellow cream gives skin a slightly brighter, more even look as soon as it is applied (tone up), so it can be worn alone or under BB cream.",
        "Alongside niacinamide and adenosine, the formula contains the bio-peptide EGF (sh-oligopeptide-1), sodium hyaluronate and extracts of caviar, rooibos and ginkgo. Sun protection comes from mineral filters (titanium dioxide and zinc oxide) together with organic ones."],
      facts: ["SPF50+ PA+++", BS_LABEL.en, "50 ml / 1.69 fl oz"],
      how: ["As the last step of morning skin care, spread an even layer over the face, neck and other exposed skin.",
        "Every morning. Outdoors, reapply every 2–3 hours and after sweating or wiping your face."],
      faq: [["How often should I reapply?", "Outdoors, every 2–3 hours, and again after sweating, swimming or wiping your face."],
        ["Can I wear it under makeup?", "Yes. Let it settle for a minute, then apply All In One BB Cream or your usual base."],
        ["What does “tone up” mean?", "The cream is a very pale yellow and brightens the look of skin tone slightly as you apply it. Spread a thin layer and blend well for a natural finish."]],
    },
  },

  b_bb_light_a: {
    opt: { kind: "shade", size: "40 ml / 1.35 fl oz", items: [{ name: "More Light" }, { name: "Light" }] },
    full: ["bb"],
    video: { src: "media/b_bb.mp4", poster: "media/b_bb.jpg" },   // the client's caption-free clip is only 406x720
    groups: { hyd: ["hyaluronate"], bright: ["arbutin"], firm: ["adenosine"], regen: ["centella"], uv: ["mineral", "uvb1"] },
    related: ["b_sun_main", "b_cushion", "b_cream_main", "b_wash_main"],
    ko: {
      desc: "피부 톤 보정과 자외선 차단을 한 번에 하는 BB 크림입니다. SPF50+ PA+++이며 라벨에 미백과 주름 개선이 표기되어 있습니다. 모어 라이트와 라이트, 두 가지 색상입니다.",
      details: ["<strong>ALL IN ONE BLEMISH BALM CREAM</strong>은 베이스 메이크업과 케어를 하나로 합쳤습니다. 피부 톤을 고르게 정돈하고 잡티를 가려 주며, SPF50+ PA+++의 자외선 차단 기능과 함께 알부틴, 아데노신, 소듐하이알루로네이트, 병풀 추출물을 담았습니다.",
        "색상은 두 가지입니다. <strong>More Light</strong>가 더 밝은 색이고, <strong>Light</strong>는 그보다 약간 어두운 색입니다."],
      facts: ["SPF50+ PA+++", BS_LABEL.ko, "40 ml / 1.35 fl oz"],
      how: ["스킨케어를 마친 뒤 이마, 양 볼, 코, 턱에 소량을 찍어 올립니다. 손끝이나 퍼프로 얼굴 안쪽에서 바깥쪽으로 펴 바르고, 커버가 더 필요한 부위에는 얇게 한 번 더 덧바릅니다.",
        "아침 스킨케어 다음에 사용합니다. 선크림을 쓴다면 선크림 다음입니다."],
      faq: [["어떤 색상을 골라야 하나요?", "모어 라이트가 두 색상 중 더 밝고, 라이트는 약간 더 어둡습니다. 피부가 밝거나 화사한 표현을 원하시면 모어 라이트를, 조금 더 차분한 톤을 원하시면 라이트를 고르세요."],
        ["선크림을 따로 발라야 하나요?", "BB 크림 자체에 SPF50+ PA+++의 자외선 차단 기능이 있습니다. 야외 활동이 길 때는 마일드 톤업 선크림을 먼저 바르고, 낮 동안 자외선 차단제를 덧발라 주세요."],
        ["어느 단계에 사용하나요?", "스킨케어를 마친 뒤 베이스 단계에 사용합니다. 크림 → (선크림) → BB 크림 순서입니다."]],
    },
    ru: {
      desc: "BB-крем, который выравнивает тон и защищает от солнца за один шаг: SPF50+ PA+++, на упаковке указаны осветление и уход против морщин. Два оттенка — More Light и Light.",
      details: ["<strong>ALL IN ONE BLEMISH BALM CREAM</strong> объединяет основу под макияж и уход: выравнивает тон кожи, скрывает несовершенства и защищает от солнца (SPF50+ PA+++). В формуле арбутин, аденозин, гиалуронат натрия и экстракт центеллы азиатской.",
        "Крем выпускается в двух оттенках. <strong>More Light</strong> — более светлый, <strong>Light</strong> — чуть темнее."],
      facts: ["SPF50+ PA+++", BS_LABEL.ru, "40 мл / 1.35 fl oz"],
      how: ["После ухода нанесите небольшое количество крема точками на лоб, щёки, нос и подбородок. Растушуйте от центра лица к краям кончиками пальцев или спонжем; там, где нужно более плотное покрытие, добавьте второй тонкий слой.",
        "Утром, после ухода — и после солнцезащитного крема, если вы им пользуетесь."],
      faq: [["Какой оттенок выбрать?", "More Light — более светлый из двух оттенков, Light — чуть темнее. Выбирайте More Light, если у вас светлая кожа или вам нравится более светлое покрытие, и Light — если предпочитаете чуть более тёмный тон."],
        ["Нужен ли отдельный солнцезащитный крем?", "У самого BB-крема есть SPF50+ PA+++. Если вы долго находитесь на улице, сначала нанесите Mild Tone Up Sun Cream и обновляйте защиту от солнца в течение дня."],
        ["На каком этапе использовать?", "После ухода, как основу: крем, затем солнцезащитный крем (если используете), затем BB-крем."]],
    },
    en: {
      desc: "A BB cream that evens skin tone and protects from the sun in one step: SPF50+ PA+++, labelled for whitening and anti-wrinkle care. In two shades, More Light and Light.",
      details: ["<strong>ALL IN ONE BLEMISH BALM CREAM</strong> brings base makeup and care together: it evens out skin tone, covers blemishes and carries SPF50+ PA+++, with arbutin, adenosine, sodium hyaluronate and centella extract in the formula.",
        "It comes in two shades. <strong>More Light</strong> is the lighter one; <strong>Light</strong> is slightly deeper."],
      facts: ["SPF50+ PA+++", BS_LABEL.en, "40 ml / 1.35 fl oz"],
      how: ["After skin care, dot a small amount on the forehead, cheeks, nose and chin. Blend outward from the centre of the face with fingertips or a puff, and add a thin second layer where you want more coverage.",
        "In the morning, after skin care, and after sun cream if you use one."],
      faq: [["Which shade should I choose?", "More Light is the lighter of the two shades and Light is slightly deeper. Choose More Light if your skin is fair or you like a brighter finish, and Light if you prefer a slightly deeper tone."],
        ["Do I still need sun cream?", "The BB cream itself has SPF50+ PA+++. For long hours outdoors, apply Mild Tone Up Sun Cream first and renew your sun protection during the day."],
        ["Where does it fit in my routine?", "After skin care, as the base step: cream, then sun cream if you use one, then BB cream."]],
    },
  },

  // the cushion: its case prints only the brand; the name is the one on its formula sheet. The figure is the client's
  // test result (also on its gallery picture). The sheet has no page of functions: the three below are its
  // ingredients with a known role; what it holds in traces (pearl and diamond powder, aloe) is not put forward.
  b_cushion: {
    full: ["cushion"],
    video: { src: "media/b_cushion.mp4?v=4", poster: "media/b_cushion.jpg" },   // AI-made clip (model and scenes generated), no sound
    groups: { hyd: ["hyaluronate"], bright: ["niacinamide"], firm: ["adenosine"] },
    related: ["b_bb_light_a", "b_sun_main", "b_cream_main", "b_wash_main"],
    ko: {
      desc: "컴팩트에 담은 쿠션 파운데이션입니다. 나이아신아마이드, 아데노신, 히알루론산을 담았고, 퍼프로 가볍게 두드려 고르고 매끈한 피부 표현을 완성합니다.",
      details: ["<strong>FOUNDATION FREE SNOW CUSHION</strong>은 리퀴드 파운데이션을 전용 퍼프와 함께 컴팩트에 담아, 어디서나 베이스 메이크업을 하고 수정할 수 있습니다.",
        "포뮬러에는 나이아신아마이드와 아데노신, 소듐하이알루로네이트를 담았습니다."],
      facts: ["사용 직후 모공 커버 효과 −76.7% (시험 결과)"],
      how: ["퍼프로 쿠션을 가볍게 눌러 소량을 묻힙니다. 얼굴 안쪽에서 바깥쪽으로 두드리듯 바르고, 커버가 더 필요한 부위에는 얇게 덧바릅니다.",
        "스킨케어와 선크림 다음에 사용합니다. 휴대하면서 낮 동안 수정 화장에 사용합니다."],
      faq: [["고르게 바르려면 어떻게 하나요?", "한 번에 조금씩 묻혀, 문지르지 말고 두드려 바릅니다. 두껍게 한 번 바르는 것보다 얇게 여러 번 바르는 편이 매끈하게 표현됩니다."],
        ["쿠션 전에 무엇을 바르나요?", "스킨케어를 마치고 마일드 톤업 선크림을 바른 뒤 쿠션을 두드려 바릅니다."]],
    },
    ru: {
      desc: "Тональный кушон в компактном футляре, с ниацинамидом, аденозином и гиалуронатом натрия. Наносится спонжем лёгкими похлопываниями и даёт ровное, гладкое покрытие.",
      details: ["<strong>FOUNDATION FREE SNOW CUSHION</strong> — это жидкая тональная основа в компактном футляре со своим спонжем: макияж можно нанести и поправить где угодно.",
        "В формуле ниацинамид, аденозин и гиалуронат натрия."],
      facts: ["Эффект сокрытия пор сразу после нанесения: −76.7% (результат теста)"],
      how: ["Слегка прижмите спонж к кушону, чтобы набрать немного средства. Наносите похлопывающими движениями от центра лица к краям; там, где нужно более плотное покрытие, добавьте тонкий слой.",
        "После ухода и солнцезащитного крема. Носите футляр с собой, чтобы поправлять макияж в течение дня."],
      faq: [["Как добиться ровного покрытия?", "Набирайте понемногу и наносите похлопываниями, не растирая. Несколько тонких слоёв ложатся ровнее, чем один плотный."],
        ["Что наносить перед кушоном?", "Завершите уход, нанесите Mild Tone Up Sun Cream, затем нанесите кушон."]],
    },
    en: {
      desc: "A cushion foundation in a compact, with niacinamide, adenosine and sodium hyaluronate. Pat it on with the puff for an even, smooth-looking finish.",
      details: ["<strong>FOUNDATION FREE SNOW CUSHION</strong> holds a liquid foundation in a compact with its own puff, so base makeup can be applied and touched up anywhere.",
        "Its formula contains niacinamide, adenosine and sodium hyaluronate."],
      facts: ["Pore coverage right after use: −76.7% (test result)"],
      how: ["Press the puff lightly onto the cushion to pick up a small amount. Pat it onto the skin from the centre of the face outward, and add a thin layer where you want more coverage.",
        "After skin care and sun cream. Carry the compact for touch-ups during the day."],
      faq: [["How do I get an even finish?", "Pick up a little at a time and pat rather than rub. Several thin layers give a smoother finish than one thick layer."],
        ["What should I apply before it?", "Finish your skin care, apply Mild Tone Up Sun Cream, then pat on the cushion."]],
    },
  },
};

// the content of one product in one language ("ko", "ru", "en"), shaped like an entry of PDP; null for an unknown id
function bsContent(id, l) {
  const s = BS_SRC[id];
  if (!s) return null;
  const c = s[l], p = x => `<p>${x}</p>`, names = l === "ko" ? "ko" : "en";   // Korean names, or INCI names
  const ing = k => ({ t: BS_ING[k].t, s: BS_ING[k][l][0], d: BS_ING[k][l][1] });
  return {
    desc: c.desc,
    details: c.details.map(p).join("") + `<ul>${c.facts.map(f => `<li>${f}</li>`).join("")}</ul>`,
    how: c.how.map((x, i) => p(`<strong>${BS_HOW_T[l][i]}:</strong> ${x}`)).join(""),
    // the key ingredients under their function, in the order the product lists its groups
    keyGroups: Object.keys(s.groups).map(f => ({ t: BS_FN[f][l], list: s.groups[f].map(ing) })),
    // one titled list per formula sheet, then what the package prints (cream and ampoule: the client asked for both)
    fullParts: [...s.full.map(k => ({ t: (BS_PART_T[k] || BS_FULL_T)[l], list: BS_FULL[k][names] })),
      ...(s.print ? [{ t: BS_PRINT_T[l], list: s.print }] : [])],
    faq: [...c.faq, BS_ORDER[l]].map(([q, a]) => [q, p(a)]),
    opt: s.opt || null,
    video: s.video ? { ...s.video, sound: BS_SOUND_T[l] } : null,   // a file of the site, not an embedded player
    related: s.related,
  };
}
