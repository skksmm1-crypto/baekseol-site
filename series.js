// All In One series blocks of the Baekseol product list (products.html?brand=baekseol): why one bottle, the products
// recommended for each of the five concerns, and the order of use.
// Every text is [Korean, Russian, English], the same order as T in site.js. Product names come from BS in site.js.
// Wrapped in a function: products.js, loaded on the same page, has its own draw().
(() => {
const box = document.getElementById("seriesBlocks");
if (!box || new URLSearchParams(location.search).get("brand") !== "baekseol") return;
box.hidden = false;
// on the Baekseol list the series comes first and the product grid follows it: page title, series blocks, then the grid under its own heading
{
  const main = document.querySelector("main.plp"), inner = main.querySelector(".in"), top = document.createElement("div");
  top.className = "in splp-top"; top.append(document.getElementById("plpTitle"));
  main.prepend(top); top.after(box);
  inner.insertAdjacentHTML("afterbegin", '<h2 class="title" data-s="all_h"></h2>');
}
const S = {
  all_h: ["백설 전체 제품", "Все продукты Baekseol", "All Baekseol products"],
  why_eb: ["왜 백설 올인원인가", "Почему Baekseol All In One", "Why Baekseol All In One"],
  why_h: ["바꾸지 않고, 오래 쓰는 한 병.", "Один флакон — надолго, без замен.", "One bottle you never need to switch."],
  why_p: ["하얗고 맑은 피부는 피부 아래 혈행이 좋고, 피부 속 염증이 없는 상태입니다.\n그래서 백설은 유행을 따르지 않고, 혈액순환과 염증 완화에 가장 탁월한 성분만 연구했습니다.\n그 결정체가 25년 발효 은행 추출물, 그리고 그것을 한 병에 담은 올인원입니다.",
    "Светлая и чистая кожа — это хорошая микроциркуляция и отсутствие воспалений в глубине кожи.\nПоэтому Baekseol не гонится за модой, а изучает только то, что лучше всего улучшает кровообращение и снимает воспаление.\nИтог этой работы — экстракт гинкго 25-летней ферментации и линия All In One, в которой он собран в одном флаконе.",
    "Bright, clear skin is skin with good circulation beneath it and no inflammation within.\nSo Baekseol ignores trends and studies only what improves circulation and calms inflammation best.\nThe result is ginkgo extract fermented for 25 years, and the All In One line that puts it in a single bottle."],
  // from the client's R&D pages (baekseol.kr R&D and R&D center)
  gk_eb: ["대한피부미용학회지 「피부미용임상연구」 결과", "Клиническое исследование · журнал Корейского общества эстетики кожи", "Clinical study · Journal of the Korean Society of Skin Aesthetics"],
  gk_h: ["25년 발효기술 특허와\n임상으로 증명하는\n중앙아시아를 위한 K뷰티", "K-beauty для Центральной Азии:\nпатент на 25-летнюю ферментацию\nи клинические доказательства", "K-beauty for Central Asia,\nproven by a patent on 25-year fermentation\nand by clinical studies"],
  gk_p: ["백설 특허 성분인 25년 발효 은행 추출물의 압도적인 혈행 개선 효과와 <mark>강력한 항염 작용 효과</mark>, 그리고 <mark>V2G, 화이트젠, MC-G, 나이아신아마이드, 세라마이드 등</mark> 최고 등급 유효 성분이 만들어내는 <mark>탁월한 피부 진정, 미백, 재생 효과</mark>를 임상을 통해 입증하였습니다.",
    "Клинически доказано: запатентованный экстракт гинкго 25-летней ферментации выраженно улучшает микроциркуляцию и оказывает <mark>мощное противовоспалительное действие</mark>, а <mark>V2G, Whitegen, MC-G, ниацинамид, церамиды</mark> и другие активные компоненты высшего класса дают <mark>успокоение, сияние и обновление кожи</mark>.",
    "Proven in clinical studies: our patented ginkgo extract, fermented for 25 years, brings an outstanding improvement in circulation and a <mark>powerful anti-inflammatory effect</mark>, while <mark>V2G, Whitegen, MC-G, niacinamide, ceramides</mark> and other top-grade actives deliver <mark>soothing, brightening and renewal</mark>."],
  pt_h: ["임상으로 증명되는 효능,\n백설은 오직 임상 결과로 말합니다.", "Эффективность, доказанная клинически.\nBaekseol говорит только языком клинических результатов.", "Efficacy proven in clinical studies.\nBaekseol speaks only through clinical results."],
  pt_p: ["25년 은행 발효 추출 특허기술 · Ginkgo biloba Leaf Extract Science", "Запатентованная технология ферментации гинкго · Ginkgo biloba Leaf Extract Science", "Patented ginkgo fermentation technology · Ginkgo biloba Leaf Extract Science"],
  loc_h: ["현지의 기후, 피부타입과 소비자 선호까지 고려한\n<mark>현지 맞춤형 화장품</mark>을 개발합니다.", "С учётом местного климата, типа кожи и предпочтений покупателей\nBaekseol создаёт <mark>косметику для конкретного региона</mark>.", "With the local climate, skin type and consumer preference in mind,\nBaekseol develops <mark>skincare made for the region</mark>."],
  loc_p: ["‘오랫동안 꾸준히 사용할 수 있는 화장품을 만든다’는 철학을 제품에 고스란히 담기 위해, 백설이 더 많은 시간과 수고를 더하는 것은 당연합니다.", "Чтобы вложить в продукт философию «косметики, которой можно пользоваться долго и постоянно», Baekseol не жалеет ни времени, ни труда.", "To put the philosophy of ‘skincare you can keep using for years’ into every product, it is only natural that Baekseol spends more time and effort."],
  set_h: ["고민별 추천", "Подбор по проблеме кожи", "Find yours by concern"],
  set_p: ["지금 가장 신경 쓰이는 고민을 골라 보세요.", "Выберите то, что беспокоит вас больше всего.", "Pick the concern that bothers you most."],
  rt_h: ["올인원 루틴", "Уход All In One по шагам", "The all-in-one routine"],
  rt_p: ["씻고, 채우고, 지키는 순서입니다.", "Очищение, наполнение, защита.", "Cleanse, replenish, protect."],
  both: ["아침 · 저녁", "Утро · вечер", "Morning · evening"],
  any: ["수시로", "В течение дня", "Anytime"],
};

// six reasons, in the words of the client's R&D page (baekseol.kr R&D: clinical study in the Korean Society of Skin & Beauty journal):
// [icon paths, or a figure shown large in place of the icon, heading, text]
const POINTS = [
  ['<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4A2 2 0 0 0 19 18l-5-9V3"/><path d="M7.5 15h9"/>',
    ["오직 임상 결과로 말합니다", "Говорим только результатами клинических исследований", "We speak only in clinical results"],
    ["대한피부미용학회지 ‘피부미용임상연구’로 확인했습니다. 25년 은행 발효기술 특허와 국내외 임상이 증명하는 효과입니다.", "Подтверждено клиническим исследованием в журнале Корейского общества косметологии. Эффект доказан патентом на 25-летнюю ферментацию гинкго и исследованиями в Корее и за рубежом.", "Confirmed by a clinical study in the journal of the Korean Society of Skin & Beauty. Proven by the patent on 25-year ginkgo fermentation and by studies in Korea and abroad."]],
  ["+85%",
    ["비타민C보다 85% 높은 항산화력", "Антиоксидантная сила на 85 % выше, чем у витамина C", "85% more antioxidant power than vitamin C"],
    ["은행 추출물의 강력한 항산화 효능이 멜라닌 생성을 억제합니다. 잡티와 칙칙함 없이 맑은 톤으로.", "Мощное антиоксидантное действие экстракта гинкго сдерживает выработку меланина. Ровный, ясный тон без пятен и тусклости.", "The strong antioxidant action of ginkgo extract holds back melanin production, for a clear tone without spots or dullness."]],
  ["+90%",
    ["레티놀보다 90% 높은 콜라겐 생성", "Выработка коллагена на 90 % выше, чем с ретинолом", "90% more collagen production than retinol"],
    ["자외선에 손상된 콜라겐을 회복시키고 피부 세포를 보호합니다. 잔주름과 탄력을 위한 재생.", "Восстанавливает коллаген, повреждённый ультрафиолетом, и защищает клетки кожи. Обновление для упругости и против мелких морщин.", "Restores collagen damaged by UV and protects skin cells: renewal for fine lines and firmness."]],
  ['<path d="M12 3c3 4 6 7 6 11a6 6 0 0 1-12 0c0-4 3-7 6-11Z"/><path d="M9 14h6M12 11v6"/>',
    ["혈행 개선과 염증 완화", "Микроциркуляция и снятие воспаления", "Better circulation, calmer inflammation"],
    ["사이토카인(IL-1β, IL-6)을 억제하는 강력한 항염 작용이 홍조와 트러블을 가라앉힙니다. 피부결의 근본적인 변화.", "Мощное противовоспалительное действие подавляет цитокины (IL-1β, IL-6) и успокаивает покраснения и высыпания. Глубокое изменение текстуры кожи.", "A strong anti-inflammatory action suppresses cytokines (IL-1β, IL-6) and calms redness and breakouts: change at the root of the skin's texture."]],
  ["2nm",
    ["바르는 것만으로 피부 깊숙이", "В глубину кожи — простым нанесением", "Deep into the skin, just by applying"],
    ["아무리 좋은 성분도 피부 틈새 40nm보다 크면 표면에서 증발합니다. 백설 SM입자는 그 1/20. 주사 같은 물리적 주입 없이 전달합니다.", "Даже лучший компонент испаряется с поверхности, если он крупнее промежутков кожи в 40 нм. Частицы Baekseol SM — в 20 раз меньше. Без инъекций и физического введения.", "Even the best ingredient evaporates on the surface if it is larger than the skin's 40nm gaps. Baekseol SM particles are one twentieth of that, delivered with no injection."]],
  ["5%",
    ["고농축, 고함량 그대로", "Высокая концентрация без компромиссов", "High concentration, undiluted"],
    ["5% 초고함량 V2G와 고농축 화이트젠, MC-G, 나이아신아마이드, 세라마이드까지. 최고 등급 유효성분을 한 병에 담았습니다.", "5 % V2G и концентрированный Whitegen, MC-G, ниацинамид и церамиды: активные компоненты высшего класса в одном флаконе.", "5% V2G with concentrated Whitegen, MC-G, niacinamide and ceramides: top-grade actives in one bottle."]],
];

// R&D Points 1 to 3 of the client's R&D page (baekseol.kr/sub/R&D.php): [tab name, large figure, effect, hook, finding quoted
// from the paper or "", charts cut from that page: [picture in img2/rd, caption], conclusion]
const PTS = [
  [["미백", "Сияние", "Brightening"], "+85%", ["피부 미백 효과", "Сияние кожи", "Skin brightening"],
    ["은행 추출물의 강력한 혈행 개선 작용은\n비타민C보다 85% 높은 항산화 효능으로\n멜라닌 색소를 직접 파괴하는 미백 효과!", "Экстракт гинкго мощно улучшает микроциркуляцию:\nантиоксидантная сила на 85 % выше, чем у витамина C,\nи осветляющий эффект, разрушающий сам меланин!", "Ginkgo extract's powerful circulation boost:\n85% more antioxidant power than vitamin C,\na brightening effect that breaks down melanin itself!"],
    ["은행잎 추출물은 혈액의 항산화 활성에 기여하고, 말초 혈액 내 세포의 수와 이동 능력, 혈관 형성 활성을 증가시킵니다.", "Экстракт листьев гинкго повышает антиоксидантную активность крови, увеличивает число клеток в периферической крови, их подвижность и способность к образованию сосудов.", "Ginkgo leaf extract adds to the antioxidant activity of blood and raises the number of cells in peripheral blood, their mobility and their vessel-forming activity."],
    [["g1a", ["은행 추출물의 항산화 효능 확인", "Антиоксидантное действие экстракта гинкго", "Antioxidant efficacy of ginkgo extract"]],
     ["g1b", ["은행 추출물의 피부 세포 안정성 확인: 멜라닌형성세포, 진피섬유아세포, 각질형성세포, 진피모유두세포", "Безопасность для клеток кожи: меланоциты, фибробласты дермы, кератиноциты, клетки дермального сосочка", "Safety for skin cells: melanocytes, dermal fibroblasts, keratinocytes, dermal papilla cells"]]],
    ["세포의 멜라닌 생성 관련 핵심 전사인자인 MITF의 조절을 통해 멜라닌 생성 억제 효과를 나타냅니다.", "Регулируя MITF, ключевой фактор транскрипции в выработке меланина, экстракт сдерживает образование меланина.", "By regulating MITF, the key transcription factor in melanin production, the extract holds melanin production back."]],
  [["재생 · 주름 · 탄력", "Обновление · морщины · упругость", "Renewal · wrinkles · firmness"], "+90%", ["피부 재생, 주름 개선, 탄력 개선", "Обновление, морщины, упругость", "Renewal, wrinkles, firmness"],
    ["레티놀보다 무려 90% 더 높은 콜라겐 생성율,\n은행 추출물의 강력한 주름 개선 효과!", "Выработка коллагена на 90 % выше, чем с ретинолом:\nмощное действие экстракта гинкго против морщин!", "A collagen production rate 90% higher than retinol:\nginkgo extract's powerful effect on wrinkles!"],
    "",
    [["g2a", ["은행 추출물의 피부 세포 내 콜라겐 증가 유도 확인 (타입 1, 타입 3 콜라겐)", "Рост коллагена в клетках кожи (коллаген I и III типа)", "Collagen increase in skin cells (type 1 and type 3 collagen)"]],
     ["g2b", ["은행 추출물의 피부 세포 광보호 효과 확인 (자외선에 의한 콜라겐 감소 억제)", "Фотозащита клеток кожи (сдерживание потери коллагена под ультрафиолетом)", "Photoprotection of skin cells (less collagen loss under UV)"]]],
    ["은행 추출물이 자외선으로부터 손상된 콜라겐을 회복시키고 피부 세포를 보호하는 효과를 확인했습니다.", "Подтверждено: экстракт гинкго восстанавливает коллаген, повреждённый ультрафиолетом, и защищает клетки кожи.", "Confirmed: ginkgo extract restores collagen damaged by UV and protects skin cells."]],
  [["진정", "Успокоение", "Soothing"], "IL-1β · IL-6", ["혈행 개선과 염증 완화의 피부 진정", "Успокоение кожи: микроциркуляция и снятие воспаления", "Soothing through circulation and calmer inflammation"],
    ["사이토카인을 억제하는 강력한 항염 작용으로\n피부결의 근본적인 변화를 가져오는\n은행 추출물의 피부 세포 진정, 항염 효능 입증", "Мощное противовоспалительное действие, подавляющее цитокины,\nменяет саму текстуру кожи:\nуспокаивающий и противовоспалительный эффект экстракта гинкго доказан", "A powerful anti-inflammatory action that suppresses cytokines\nand changes the skin's texture at the root:\nginkgo extract's soothing, anti-inflammatory efficacy, proven"],
    ["은행잎 추출물(EGb)이 혈관에서 직접 작용하고 신경 유래의 방출을 향상시켜 혈관 이완을 유발한다는 것을 보여 줍니다.", "Экстракт листьев гинкго (EGb) действует непосредственно на сосуды и усиливает нейрогенное высвобождение, вызывая расслабление сосудов.", "Ginkgo leaf extract (EGb) acts directly on blood vessels and enhances nerve-derived release, causing the vessels to relax."],
    [["g3", ["은행 추출물의 염증성 사이토카인(IL-1β, IL-6) 감소 효과, 각질형성세포에서 진정(항염) 효능 확인", "Снижение воспалительных цитокинов (IL-1β, IL-6): успокаивающее действие в кератиноцитах", "Fewer inflammatory cytokines (IL-1β, IL-6): soothing efficacy in keratinocytes"]]],
    ["25년 발효 은행 추출물의 강력한 항염 작용으로 이뤄내는 피부의 근본적인 변화!", "Глубокое изменение кожи благодаря мощному противовоспалительному действию экстракта гинкго 25-летней ферментации!", "A change at the root of the skin, made by the powerful anti-inflammatory action of ginkgo extract fermented for 25 years!"]],
];

// the five concerns (the same five as on the Brand Story page, whose cards link here by these ids)
const SETS = [
  ["redness", ["홍조", "Покраснение", "Redness"],
    ["바람과 온도차로 달아오른 피부를 토너로 가라앉히고, 크림으로 편안하게 감쌉니다.", "Тонер успокаивает кожу, раздражённую ветром и перепадами температуры, а крем окутывает её комфортом.", "Toner calms skin flushed by wind and temperature swings; cream wraps it in comfort."],
    ["b_toner_main", "b_cream_main"]],
  ["dryness", ["건조", "Сухость", "Dryness"],
    ["앰플로 수분을 채우고, 크림과 오일로 날아가지 않게 잠급니다.", "Ампульная сыворотка наполняет влагой, а крем и масло удерживают её.", "The ampoule fills skin with moisture; cream and oil lock it in."],
    ["b_ampoule_main", "b_cream_main"]],
  ["lines", ["잔주름", "Мелкие морщины", "Fine lines"],
    ["주름 개선 앰플과 펩타이드 크림으로 건조가 만든 잔주름을 관리합니다.", "Сыворотка против морщин и крем с пептидами ухаживают за мелкими морщинами, которые появляются из-за сухости.", "An anti-wrinkle ampoule and a peptide cream care for the fine lines that dryness leaves."],
    ["b_ampoule_main", "b_cream_main"]],
  ["spots", ["잡티", "Пигментация", "Dark spots"],
    ["앰플로 피부 톤을 관리하고, 선크림과 BB로 강한 햇살을 막습니다.", "Сыворотка ухаживает за тоном кожи, а солнцезащитный крем и BB-крем защищают от яркого солнца.", "The ampoule cares for skin tone; sunscreen and BB cream keep strong sun off."],
    ["b_ampoule_main", "b_sun_main", "b_bb_light_a"]],
  ["breakouts", ["트러블", "Высыпания", "Breakouts"],
    ["워시로 깨끗이 씻어내고, 토너로 피부를 진정시킵니다.", "Средство для умывания тщательно очищает, а тонер успокаивает кожу.", "The wash cleans thoroughly; the toner calms the skin."],
    ["b_wash_main", "b_toner_main"]],
];

// the routine in order: [product, what the step does, when]
const ROUTINE = [
  ["b_wash_main", ["하루의 노폐물을 부드럽게 씻어냅니다", "Мягко очищает кожу от загрязнений за день", "Gently washes the day away"], "both"],
  ["b_toner_main", ["씻은 뒤 피부결을 정돈하고 수분을 채웁니다", "Выравнивает кожу после умывания и наполняет влагой", "Preps skin after cleansing and adds moisture"], "both"],
  ["b_ampoule_main", ["고농축 유효성분을 집중적으로 전달합니다", "Доставляет коже концентрированные активные компоненты", "Delivers concentrated actives"], "both"],
  ["b_cream_main", ["펩타이드 크림과 오일로 수분과 영양을 잠급니다", "Крем с пептидами и масло удерживают влагу и питание", "Peptide cream and oil seal in moisture"], "both"],
  ["b_sun_main", ["강한 햇살로부터 피부를 지킵니다", "Защищает кожу от яркого солнца", "Shields skin from strong sun"], "any"],
  ["b_bb_light_a", ["자외선을 막으며 피부 톤을 고르게 정돈합니다", "Выравнивает тон и защищает от солнца", "Evens skin tone with sun protection"], "any"],
  ["b_cushion", ["가볍게 두드려 잡티를 가리고 윤기를 더합니다", "Лёгкими касаниями скрывает несовершенства и придаёт сияние", "Pats on to cover blemishes and add glow"], "any"],
];

const byId = Object.fromEntries(BS.map(p => [p[0], p]));
const tabsEl = document.getElementById("sTabs"), gridEl = document.getElementById("sGrid");
let cur = Math.max(0, SETS.findIndex(s => "#" + s[0] === location.hash));
document.getElementById("sPoints").innerHTML = POINTS.map(([ico]) => `<div class="step">${ico[0] === "<" ? `<div class="ico"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${ico}</svg></div>` : `<b class="sfig">${ico}</b>`}<h3></h3><p></p></div>`).join("");
// the three R&D Points, one card each, all on the page
// chart titles: [left %, top % of the image, text]
const GL = {
  g1b: [[26.5, 6.9, ["멜라닌형성세포", "Меланоциты", "Melanocytes"]], [74.5, 6.9, ["진피섬유아세포", "Фибробласты дермы", "Dermal fibroblasts"]],
        [26.5, 56.9, ["각질형성세포", "Кератиноциты", "Keratinocytes"]], [74.5, 56.9, ["진피모유두세포", "Дермальный сосочек", "Dermal papilla cells"]]],
  g2a: [[50, 3.1, ["타입 1 콜라겐 발현 증가", "Рост экспрессии коллагена I типа", "Increase in type I collagen expression"]], [50, 52.6, ["타입 3 콜라겐 발현 증가", "Рост экспрессии коллагена III типа", "Increase in type III collagen expression"]]],
  g2b: [[50, 3.7, ["자외선에 의한 타입 1 콜라겐 감소 억제", "Защита коллагена I типа от УФ-потери", "Less UV-induced loss of type I collagen"]], [50, 52.8, ["자외선에 의한 타입 3 콜라겐 감소 억제", "Защита коллагена III типа от УФ-потери", "Less UV-induced loss of type III collagen"]]],
};
const ptEl = document.getElementById("sPt");
ptEl.innerHTML = PTS.map((p, i) => `<article class="spt"><div class="spt-text"><span class="spt-no">R&amp;D POINT 0${i + 1}</span><b class="spt-fig">${p[1]}</b><h3></h3><p class="spt-hook"></p>${p[4] ? '<p class="spt-quote"></p>' : ""}<p class="spt-end"></p><small></small></div><div class="spt-figs">${p[5].map(([img]) => `<figure><span class="spt-img"><img src="img2/rd/${img}.jpg?v=3" alt="" loading="lazy">${(GL[img] || []).map(([x, y]) => `<i style="left:${x}%;top:${y}%"></i>`).join("")}</span><figcaption></figcaption></figure>`).join("")}</div></article>`).join("");
function drawPt() {
  [...ptEl.children].forEach((el, i) => {
    const p = PTS[i], q = sel => el.querySelector(sel);
    q("h3").textContent = p[2][lang]; q(".spt-hook").textContent = p[3][lang];
    if (p[4]) q(".spt-quote").textContent = p[4][lang];
    q(".spt-end").textContent = p[6][lang]; q("small").textContent = S.gk_eb[lang];
    el.querySelectorAll("figure").forEach((f, k) => { f.querySelector("figcaption").textContent = p[5][k][1][lang]; f.querySelector("img").alt = p[5][k][1][lang]; f.querySelectorAll(".spt-img i").forEach((b, n) => { b.textContent = GL[p[5][k][0]][n][2][lang]; }); });
  });
}
tabsEl.innerHTML = SETS.map(([id], i) => `<button type="button" role="tab" data-i="${i}" id="tab-${id}"></button>`).join("");
tabsEl.addEventListener("click", e => {
  const b = e.target.closest("[data-i]"); if (!b) return;
  cur = Number(b.dataset.i);
  history.replaceState(null, "", "#" + SETS[cur][0]);
  draw();
});
function draw() {
  // texts with a highlight (<mark>) are this file's own strings, so they go in as markup
  document.querySelectorAll("[data-s]").forEach(el => { const t = S[el.dataset.s][lang]; if (t.includes("<")) el.innerHTML = t; else el.textContent = t; });
  drawPt();
  document.querySelectorAll("#sPoints .step").forEach((el, i) => { el.children[1].textContent = POINTS[i][1][lang]; el.children[2].textContent = POINTS[i][2][lang]; });
  [...tabsEl.children].forEach((b, i) => { b.textContent = SETS[i][1][lang]; b.setAttribute("aria-selected", String(i === cur)); });
  document.getElementById("sWhy").textContent = SETS[cur][2][lang];
  gridEl.setAttribute("aria-labelledby", "tab-" + SETS[cur][0]);
  gridEl.innerHTML = SETS[cur][3].map(id => card(true)(byId[id])).join("");
  document.getElementById("sSteps").innerHTML = ROUTINE.map(([id, role, when], i) => `<a class="rstep" style="--i:${i}" href="product.html?id=${id}"><span class="rnum">${String(i + 1).padStart(2, "0")}</span><img src="img2/${id}.jpg?v=${IMG_V}" alt="" loading="lazy"><b>${byId[id][1]}</b><span class="rrole">${role[lang]}</span><span class="rwhen">${S[when][lang]}</span></a>`).join("");
}
onRender(draw);
// arriving from a concern card of another page: bring the chosen concern into view
if (SETS[cur] && "#" + SETS[cur][0] === location.hash) document.getElementById("concerns").scrollIntoView();

// sections fade up once, like the home page
if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const rv = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("shown"); rv.unobserve(en.target); } }), { threshold: 0.08 });
  document.querySelectorAll("[data-rv]").forEach(el => { el.classList.add("mov"); rv.observe(el); });
}
})();
