// Shared script for every page of the Baekseol mockup: the header, menus, phone drawer and footer are written
// into the page here, and the translations, product data and language switch live here too.
// A page marks where they go with <div data-chrome="top"></div> and <div data-chrome="bottom"></div>.

// home page address: index.html on the published copy, baekseol-home.html on disk or on the local preview server
const HOME = location.protocol === "file:" || /^(localhost|127.0.0.1)$/.test(location.hostname) ? "baekseol-home.html" : "index.html";
// links to the home sections: plain "#best" on the home page itself, "home#best" from any other page
const H = document.body.dataset.page === "home" ? "" : HOME;

document.querySelector('[data-chrome="top"]').outerHTML = `<div class="announce"><div class="in"><span class="ann-d" data-t="ann"></span><span class="ann-m" data-t="ann_m"></span></div></div>

<header class="header"><div class="in">
  <button type="button" class="burger" id="burger" aria-label="Menu" aria-controls="drawer" aria-expanded="false"><svg width="22" height="16" viewBox="0 0 22 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M2 2h18M2 8h18M2 14h18"/></svg></button>
  <a class="logo" href="${H || "#"}">baekseol</a>
  <nav class="nav">
    <a href="products.html" id="shopLink" aria-haspopup="true" aria-expanded="false" aria-controls="mega" data-t="n_shop"></a>
    <a href="products.html?brand=baekseol">Baekseol</a>
    <a href="${H}#how" data-t="n_how"></a>
    <a href="#" id="resLink" aria-haspopup="true" aria-expanded="false" aria-controls="megaRes" data-t="n_res"></a>
  </nav>
  <div class="lang" role="group" aria-label="Language">
    <button type="button" data-lang="ru">RU</button>
    <button type="button" data-lang="en">EN</button>
    <button type="button" data-lang="ko">KO</button>
  </div>
</div>
<!-- Shop mega menu. Categories and sub-categories as on baekseol1.cafe24.com:
     Featured (one picture card + two products, as on the reference) · Skin Care (Toner, Cream, Ampoule, Mask, Serum, Cleansing) · Sun Care · Base Makeup · Best -->
<div class="mega" id="mega"><div class="mega-sheet">
  <div class="mega-rail">
    <span class="mega-eb" data-t="n_shop"></span>
    <button type="button" class="mega-tab" data-tab="feat" aria-selected="true" data-t="m_feat"></button>
    <button type="button" class="mega-tab" data-tab="skin" aria-selected="false" data-t="m_skin"></button>
    <button type="button" class="mega-tab" data-tab="concern" aria-selected="false" data-t="m_con"></button>
    <span class="mega-div" aria-hidden="true"></span>
    <a class="mega-link" href="products.html"><span data-t="f_all"></span><svg width="14" height="11" viewBox="0 0 16 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M1 6h13M10 1.5L14.5 6 10 10.5"/></svg></a>
    <a class="mega-link" href="products.html?best=1"><span data-t="m_best"></span><svg width="14" height="11" viewBox="0 0 16 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M1 6h13M10 1.5L14.5 6 10 10.5"/></svg></a>
  </div>
  <div class="mega-main">
    <div class="mega-panel on" data-panel="feat">
      <div class="mega-head"><span class="mega-title" data-t="m_feat_t"></span><a class="mega-all" href="products.html"><span data-t="m_all"></span><svg width="15" height="12" viewBox="0 0 16 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M1 6h13M10 1.5L14.5 6 10 10.5"/></svg></a></div>
      <div class="mega-feat">
        <a class="mega-hero bsk" href="product.html?id=b_cream_main"><img src="img2/p_hero1.jpg" alt="" loading="lazy"><i aria-hidden="true"></i><span class="mega-badge" data-t="ft_badge"></span>
          <span class="mega-body"><span class="mega-ttl">Premium All In One Lift Cream</span><span class="mega-sc" data-t="ft_sub"></span><span class="mega-cta"><span data-t="b_btn"></span><svg width="14" height="11" viewBox="0 0 16 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M1 6h13M10 1.5L14.5 6 10 10.5"/></svg></span></span></a>
        <div class="mega-stack">
          <a class="mega-row" href="product.html?id=b_bb_light_a"><span class="mega-rph ph"><img src="img2/f_bb.jpg?v=1125i" alt="" loading="lazy"><span class="mega-chip">$42.00</span></span>
            <span class="mega-rtx"><span class="mega-rnm">All In One BB Cream</span><span class="mega-rrd" data-t="m_f2_p"></span><span class="mega-rvw"><span data-t="m_view"></span><svg width="14" height="11" viewBox="0 0 16 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M1 6h13M10 1.5L14.5 6 10 10.5"/></svg></span></span></a>
          <a class="mega-row" href="product.html?id=b_ampoule_main"><span class="mega-rph ph"><img src="img2/f_ampoule.jpg?v=1125i" alt="" loading="lazy"><span class="mega-chip">$78.00</span></span>
            <span class="mega-rtx"><span class="mega-rnm">Active All In One Ampoule</span><span class="mega-rrd" data-t="b2_p"></span><span class="mega-rvw"><span data-t="m_view"></span><svg width="14" height="11" viewBox="0 0 16 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M1 6h13M10 1.5L14.5 6 10 10.5"/></svg></span></span></a>
        </div>
      </div>
    </div>
    <div class="mega-panel" data-panel="skin">
      <div class="mega-head"><span class="mega-title" data-t="m_skin_t"></span><a class="mega-all" href="products.html"><span data-t="m_all"></span><svg width="15" height="12" viewBox="0 0 16 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M1 6h13M10 1.5L14.5 6 10 10.5"/></svg></a></div>
      <div class="mega-grid">
        <a class="mega-hero" href="product.html?id=b_cream_main"><img src="img2/p_types.jpg" alt="" loading="lazy"><i aria-hidden="true"></i>
          <span class="mega-body"><span class="mega-ttl">Premium All In One Lift Cream</span><span class="mega-sc" data-t="b1_p"></span><span class="mega-cta"><span data-t="b_btn"></span><svg width="14" height="11" viewBox="0 0 16 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M1 6h13M10 1.5L14.5 6 10 10.5"/></svg></span></span></a>
        <div class="mega-index">
          <a class="mega-ix" href="products.html?type=cleanse"><span data-t="m_cleansers"></span><svg width="16" height="12" viewBox="0 0 16 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M1 6h13M10 1.5L14.5 6 10 10.5"/></svg></a>
          <a class="mega-ix" href="products.html?type=toner"><span data-t="m_toners"></span><svg width="16" height="12" viewBox="0 0 16 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M1 6h13M10 1.5L14.5 6 10 10.5"/></svg></a>
          <a class="mega-ix" href="products.html?type=moist"><span data-t="m_moist"></span><svg width="16" height="12" viewBox="0 0 16 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M1 6h13M10 1.5L14.5 6 10 10.5"/></svg></a>
          <a class="mega-ix" href="products.html?type=mask"><span data-t="m_masks"></span><svg width="16" height="12" viewBox="0 0 16 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M1 6h13M10 1.5L14.5 6 10 10.5"/></svg></a>
          <a class="mega-ix" href="products.html?type=spf"><span data-t="m_spf"></span><svg width="16" height="12" viewBox="0 0 16 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M1 6h13M10 1.5L14.5 6 10 10.5"/></svg></a>
        </div>
      </div>
    </div>
    <div class="mega-panel" data-panel="concern">
      <div class="mega-head"><span class="mega-title" data-t="m_con_t"></span><a class="mega-all" href="products.html"><span data-t="m_all"></span><svg width="15" height="12" viewBox="0 0 16 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M1 6h13M10 1.5L14.5 6 10 10.5"/></svg></a></div>
      <div class="mega-grid">
        <a class="mega-hero con" href="${H}#how"><img src="img2/p_hero_bs.jpg" alt="" loading="lazy"><i aria-hidden="true"></i>
          <span class="mega-body"><span class="mega-ttl" data-t="m_con_h"></span><span class="mega-sc" data-t="m_con_p"></span><span class="mega-cta"><span data-t="ft_btn"></span><svg width="14" height="11" viewBox="0 0 16 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M1 6h13M10 1.5L14.5 6 10 10.5"/></svg></span></span></a>
        <div class="mega-index">
          <a class="mega-ix" href="products.html?con=age"><span data-t="m_c_age"></span><svg width="16" height="12" viewBox="0 0 16 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M1 6h13M10 1.5L14.5 6 10 10.5"/></svg></a>
          <a class="mega-ix" href="products.html?con=bright"><span data-t="m_c_bright"></span><svg width="16" height="12" viewBox="0 0 16 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M1 6h13M10 1.5L14.5 6 10 10.5"/></svg></a>
          <a class="mega-ix" href="products.html?con=hyd"><span data-t="m_c_hyd"></span><svg width="16" height="12" viewBox="0 0 16 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M1 6h13M10 1.5L14.5 6 10 10.5"/></svg></a>
          <a class="mega-ix" href="products.html?con=oily"><span data-t="m_c_oily"></span><svg width="16" height="12" viewBox="0 0 16 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M1 6h13M10 1.5L14.5 6 10 10.5"/></svg></a>
          <a class="mega-ix" href="products.html?con=sens"><span data-t="m_c_sens"></span><svg width="16" height="12" viewBox="0 0 16 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M1 6h13M10 1.5L14.5 6 10 10.5"/></svg></a>
          <a class="mega-ix" href="products.html?con=tex"><span data-t="m_c_tex"></span><svg width="16" height="12" viewBox="0 0 16 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M1 6h13M10 1.5L14.5 6 10 10.5"/></svg></a>
        </div>
      </div>
    </div>
  </div>
</div></div>
<!-- Resources menu: same sheet as on the reference (link rail on the left); the Brand pictures live here as its sub-menu -->
<div class="mega" id="megaRes"><div class="mega-sheet">
  <div class="mega-rail">
    <span class="mega-eb" data-t="n_res"></span>
    <button type="button" class="mega-tab" data-tab="brand" aria-selected="true" data-t="m_brand"></button>
    <span class="mega-div" aria-hidden="true"></span>
    <a class="mega-link" href="brand.html"><span data-t="f_about"></span><svg width="14" height="11" viewBox="0 0 16 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M1 6h13M10 1.5L14.5 6 10 10.5"/></svg></a>
    <a class="mega-link" href="science.html"><span data-t="f_ingr"></span><svg width="14" height="11" viewBox="0 0 16 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M1 6h13M10 1.5L14.5 6 10 10.5"/></svg></a>
    <a class="mega-link" href="partner.html"><span data-t="f_part"></span><svg width="14" height="11" viewBox="0 0 16 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M1 6h13M10 1.5L14.5 6 10 10.5"/></svg></a>
  </div>
  <div class="mega-main">
    <div class="mega-panel on" data-panel="brand">
      <div class="mega-head"><span class="mega-title" data-t="m_brand_t"></span></div>
      <div class="mega-duo">
        <a class="mega-hero bsk" href="products.html?brand=baekseol"><img src="img2/p_hero1.jpg" alt="" loading="lazy"><i aria-hidden="true"></i><span class="mega-badge" data-t="ft_badge"></span>
          <span class="mega-body"><span class="mega-ttl">Baekseol</span><span class="mega-sc" data-t="hero2_a"></span><span class="mega-cta"><span data-t="b_btn"></span><svg width="14" height="11" viewBox="0 0 16 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M1 6h13M10 1.5L14.5 6 10 10.5"/></svg></span></span></a>
        <a class="mega-hero amt" href="products.html?brand=amarte"><img src="img2/p_hero_am.jpg" alt="" loading="lazy"><i aria-hidden="true"></i>
          <span class="mega-body"><span class="mega-ttl">Amarte</span><span class="mega-sc" data-t="m_am_sub"></span><span class="mega-cta"><span data-t="b_btn"></span><svg width="14" height="11" viewBox="0 0 16 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M1 6h13M10 1.5L14.5 6 10 10.5"/></svg></span></span></a>
      </div>
    </div>
  </div>
</div></div>
</header>

<!-- phone menu: the same entries as the Shop and Resources sheets, as an accordion -->
<div class="drawer" id="drawer">
  <div class="drawer-bg" data-close></div>
  <nav class="drawer-panel" aria-label="Menu">
    <button type="button" class="drawer-x" aria-label="Close" data-close>×</button>
    <div class="drawer-scroll">
      <details class="d-sec" open><summary><span data-t="n_shop"></span><i class="chev" aria-hidden="true"></i></summary>
        <div class="d-body">
          <a class="d-card" href="product.html?id=b_cream_main"><img src="img2/p_hero1.jpg" alt="" loading="lazy">
            <span class="d-card-tx"><span class="d-eb" data-t="ft_badge"></span><span class="d-ttl">Premium All In One Lift Cream</span><span class="d-sc" data-t="ft_sub"></span><span class="d-go"><span data-t="b_btn"></span><span class="ar" aria-hidden="true">→</span></span></span></a>
          <a class="d-all" href="products.html"><span data-t="m_all"></span><span class="ar" aria-hidden="true">→</span></a>
          <a class="d-link" href="products.html?best=1"><span data-t="m_best"></span><span class="ar" aria-hidden="true">→</span></a>
          <details class="d-sub"><summary><span data-t="m_skin"></span><i class="chev" aria-hidden="true"></i></summary><div>
            <a class="d-link" href="products.html?type=cleanse"><span data-t="m_cleansers"></span><span class="ar" aria-hidden="true">→</span></a>
            <a class="d-link" href="products.html?type=toner"><span data-t="m_toners"></span><span class="ar" aria-hidden="true">→</span></a>
            <a class="d-link" href="products.html?type=moist"><span data-t="m_moist"></span><span class="ar" aria-hidden="true">→</span></a>
            <a class="d-link" href="products.html?type=mask"><span data-t="m_masks"></span><span class="ar" aria-hidden="true">→</span></a>
            <a class="d-link" href="products.html?type=spf"><span data-t="m_spf"></span><span class="ar" aria-hidden="true">→</span></a>
          </div></details>
          <details class="d-sub"><summary><span data-t="m_con"></span><i class="chev" aria-hidden="true"></i></summary><div>
            <a class="d-link" href="products.html?con=age"><span data-t="m_c_age"></span><span class="ar" aria-hidden="true">→</span></a>
            <a class="d-link" href="products.html?con=bright"><span data-t="m_c_bright"></span><span class="ar" aria-hidden="true">→</span></a>
            <a class="d-link" href="products.html?con=hyd"><span data-t="m_c_hyd"></span><span class="ar" aria-hidden="true">→</span></a>
            <a class="d-link" href="products.html?con=oily"><span data-t="m_c_oily"></span><span class="ar" aria-hidden="true">→</span></a>
            <a class="d-link" href="products.html?con=sens"><span data-t="m_c_sens"></span><span class="ar" aria-hidden="true">→</span></a>
            <a class="d-link" href="products.html?con=tex"><span data-t="m_c_tex"></span><span class="ar" aria-hidden="true">→</span></a>
          </div></details>
        </div>
      </details>
      <a class="d-top" href="products.html?brand=baekseol"><span>Baekseol</span><span class="ar" aria-hidden="true">→</span></a>
      <a class="d-top" href="${H}#how"><span data-t="n_how"></span><span class="ar" aria-hidden="true">→</span></a>
      <details class="d-sec"><summary><span data-t="n_res"></span><i class="chev" aria-hidden="true"></i></summary>
        <div class="d-body">
          <details class="d-sub" open style="margin-top:0"><summary><span data-t="m_brand"></span><i class="chev" aria-hidden="true"></i></summary><div>
            <a class="d-link" href="products.html?brand=baekseol"><span>Baekseol</span><span class="ar" aria-hidden="true">→</span></a>
            <a class="d-link" href="products.html?brand=amarte"><span>Amarte</span><span class="ar" aria-hidden="true">→</span></a>
          </div></details>
          <a class="d-link" href="brand.html"><span data-t="f_about"></span><span class="ar" aria-hidden="true">→</span></a>
          <a class="d-link" href="science.html"><span data-t="f_ingr"></span><span class="ar" aria-hidden="true">→</span></a>
          <a class="d-link" href="partner.html"><span data-t="f_part"></span><span class="ar" aria-hidden="true">→</span></a>
        </div>
      </details>
    </div>
    <div class="drawer-foot"><span data-t="help"></span><a class="d-ask" href="${H}#how" data-t="ft_btn"></a></div>
  </nav>
</div>`;
document.querySelector('[data-chrome="bottom"]').outerHTML = `<footer class="footer"><div class="in">
  <a class="logo" href="${H || "#"}">baekseol</a>
  <div><h4 data-t="f_shop"></h4><ul><li><a href="products.html" data-t="f_all"></a></li><li><a href="products.html?brand=baekseol">Baekseol</a></li><li><a href="products.html?best=1" data-t="f_best"></a></li></ul></div>
  <div><h4 data-t="f_co"></h4><ul><li><a href="brand.html" data-t="f_about"></a></li><li><a href="science.html" data-t="f_ingr"></a></li><li><a href="partner.html" data-t="f_part"></a></li></ul></div>
  <div><h4 data-t="f_sup"></h4><ul><li data-t="f_contact"></li><li data-t="f_faq"></li></ul></div>
  <div><h4 data-t="f_pol"></h4><ul><li data-t="f_priv"></li><li data-t="f_terms"></li></ul></div>
  <div class="soc"><span>Instagram · Telegram · WhatsApp</span></div>
  <div class="fco"><b data-t="f_name"></b><p><span data-t="f_addr"></span><span data-t="f_ceo"></span><span data-t="f_tel"></span><span data-t="f_mail"></span><span data-t="f_biz"></span></p><small data-t="f_copy"></small></div>
</div></footer>

<div class="modal" id="qv" hidden><div class="panel" role="dialog" aria-modal="true" aria-label="Quick view">
  <button type="button" class="x" aria-label="Close">×</button>
  <img src="" alt="">
  <div class="mi"><h3></h3><div class="msub"></div><div class="mprice"></div><a class="pill" href="#"></a></div>
</div></div>`;

// [ko, ru, en]
const T = {
  ann: ["중앙아시아 공식 사이트 · 백설(Baekseol) 출시", "Официальный сайт для Центральной Азии · Новинка: Baekseol", "Official Central Asia site · Introducing Baekseol"],
  // the same bar on a phone: the brand first, without "introducing", short enough for one line (the client's wording)
  ann_m: ["백설(Baekseol) · 중앙아시아 공식 사이트", "Baekseol · Официально в Центральной Азии", "Baekseol · Official Central Asia site"],
  n_shop: ["제품", "Каталог", "Shop"],
  n_how: ["구매 안내", "Как купить", "How to shop"],
  n_res: ["브랜드", "Бренд", "Brand"],
  m_brand: ["백설 · 아마르떼", "Baekseol · Amarte", "Baekseol · Amarte"], m_skin: ["제품 유형", "Тип средства", "Product Type"],
  m_best: ["베스트셀러", "Бестселлеры", "Best Sellers"],
  m_feat: ["추천 제품", "Рекомендуем", "Featured"], m_feat_t: ["추천 제품", "Рекомендуемые средства", "Featured Products"], m_view: ["보기", "Смотреть", "View"],
  m_f2_p: ["피부 톤 보정과 자외선 차단을 한 번에, SPF50+ BB 크림.", "BB-крем SPF50+: ровный тон и защита от солнца в одном средстве.", "A BB cream with SPF50+ that evens skin tone and protects in one step."],
  m_brand_t: ["브랜드별 제품", "Каталог по брендам", "Shop by Brand"], m_skin_t: ["제품 유형별 보기", "По типу средства", "Shop by Product Type"],
  m_all: ["전체 제품 보기", "Все средства", "Shop all products"],
  m_con: ["피부 고민", "Потребности кожи", "Concern"], m_con_t: ["피부 고민별 보기", "По потребностям кожи", "Shop by Concern"],
  m_con_h: ["내 피부에 맞게", "Создано для вашей кожи", "Made for your skin"],
  m_con_p: ["무엇부터 써야 할지 모르겠다면 문의해 주세요. 피부에 맞는 제품을 안내해 드립니다.", "Не знаете, с чего начать? Напишите нам — мы подберём подходящее средство.", "Not sure where to start? Send an inquiry and we will match you to the right formula."],
  m_c_age: ["에이지 케어", "Возрастной уход", "Age Management"], m_c_bright: ["브라이트닝", "Сияние", "Brightening"], m_c_hyd: ["수분", "Увлажнение", "Hydration"],
  m_c_oily: ["지성 · 트러블", "Жирная кожа и высыпания", "Oily Skin & Breakouts"], m_c_sens: ["민감 피부", "Чувствительная кожа", "Sensitive Skin"], m_c_tex: ["피부결", "Текстура кожи", "Texture"],
  m_am_sub: ["피부과 전문의가 만든 한국 스킨케어", "Корейский уход, созданный дерматологами", "Dermatologist-created Korean skin care"],
  m_cleansers: ["클렌저", "Очищение", "Cleansers"], m_toners: ["토너 · 세럼", "Тонеры и сыворотки", "Toners & Serums"],
  m_moist: ["모이스처라이저", "Увлажняющие средства", "Moisturizers"], m_masks: ["마스크", "Маски", "Masks"],
  m_spf: ["선케어 · BB 크림", "SPF и BB-кремы", "SPF & BB Creams"],
  hero_a: ["피부과 전문의가 만든", "Создано дерматологами", "Dermatologist-Created"],
  hero_b: ["한국 스킨케어", "Корейский уход за кожей", "Korean Skin Care"],
  hero2_a: ["아시아를 위한 올인원 라인", "Линия «всё в одном» для Азии", "The All In One Line For Asia"],
  hero2s_a: ["전 세계 유일", "Единственный в мире", "The Only One In The World"],
  hero2s_b: ["중앙아시아 피부를 위한 K뷰티", "K-beauty для кожи Центральной Азии", "K-Beauty Made For Central Asian Skin"],
  hero3_a: ["유행을 넘어", "Вне трендов", "Beyond Trends"],
  hero3_b: ["변하지 않는 아름다움", "Красота вне времени", "Pure Timeless Beauty"],
  band_h: ["유행을 넘어, 변하지 않는 아름다움.", "Вне трендов. Красота вне времени.", "Beyond Trends. Pure Timeless Beauty."],
  band_p: ["건강한 피부의 기본을 소중히 생각합니다", "Мы ценим классические основы здоровой кожи", "We value the classic essentials of healthy skin"],
  band_btn: ["컬렉션 보기", "Смотреть коллекцию", "View Collection"],
  b1_h: ["겹겹이 다시 채우는 탄력", "Упругость, восстановленная слой за слоем", "Firmness rebuilt, layer by layer"],
  b1_p: ["자극 없이 부드럽게, 피부 속 콜라겐을 채웁니다.", "Коллаген восстанавливается в глубине кожи — мягко и без жжения.", "Collagen restored beneath the surface, gently and without the sting."],
  b2_h: ["바른 자리에 머무는 수분", "Влага, которая остаётся там, где нужна", "Moisture that stays where you put it"],
  b2_p: ["세라마이드가 하루 종일 수분을 잡아줍니다.", "Удерживается на поверхности и запечатывается керамидами на весь день.", "Held at the surface, sealed by ceramides through the whole day."],
  b_btn: ["제품 보기", "Смотреть", "View product"],
  how_eb: ["구매 안내", "Как купить", "How to shop"],
  how_h: ["제품을 고르고, 문의하면, 바로 안내해 드립니다.", "Выберите средства. Напишите нам. Мы поможем.", "Choose your products. Send an inquiry. We guide you."],
  how_p: ["아마르떼와 백설은 공식 상담을 통해 판매합니다. 원하는 제품을 고르고 문의를 남기면 구매 방법을 안내해 드립니다.", "Amarte и Baekseol продаются через официальную консультацию. Выберите средства и оставьте заявку — мы расскажем, как оформить заказ.", "Amarte and Baekseol are sold through official consultation. Pick your products and send an inquiry, and we will tell you how to order."],
  how_btn: ["제품 보기", "Смотреть каталог", "Start shopping"],
  s1_h: ["제품 고르기", "Выберите средства", "Choose your favorites"],
  s1_p: ["피부에 맞는 제품을 찾아보세요.", "Найдите средства для вашей кожи.", "Find the right products for your skin."],
  s2_h: ["문의 남기기", "Оставьте заявку", "Send an inquiry"],
  s2_p: ["메신저로 간단히 문의하세요.", "Напишите нам в мессенджер.", "Message us on a messenger."],
  s3_h: ["구매 안내 받기", "Получите заказ", "Complete your order"],
  s3_p: ["결제와 배송을 안내해 드립니다.", "Мы поможем с оплатой и доставкой.", "We help with payment and delivery."],
  help: ["도움이 필요하신가요?", "Нужна помощь?", "Need help?"],
  bs_h: ["백설: 아시아를 위한 올인원 라인", "Baekseol: линия «всё в одном» для Азии", "Baekseol: The All In One Line For Asia"],
  ft_h: ["중앙아시아 첫 출시: 백설 리프트 크림 & 오일 세트", "Впервые в Центральной Азии: набор Baekseol Lift Cream и Oil", "New In Central Asia: Baekseol Lift Cream & Oil Set"],
  ft_badge: ["NEW IN ASIA", "NEW IN ASIA", "NEW IN ASIA"],
  ft_sub: ["리프트 크림 + 오일 세트", "Набор: лифтинг-крем + масло", "Lift cream + oil set"],
  ft_type_l: ["구성:", "Состав набора:", "Type:"],
  ft_type: ["Lift Cream 80 ml + Lift Oil", "Lift Cream 80 ml + Lift Oil", "Lift Cream 80 ml + Lift Oil"],
  ft_btn: ["문의하기", "Написать нам", "Send an inquiry"],
  best_h: ["베스트셀러", "Бестселлеры", "Shop Our Bestsellers"],
  pro_h: ["전문가가 만든 브랜드", "Создано профессионалами", "Powered By Professionals"],
  pro_p: ["아마르떼 제품은 이제 공인된 전문가를 통해서만 만나실 수 있습니다. 맞춤 관리 루틴, 전문가의 추천, 그리고 실제 결과까지, 피부를 아는 전문가가 함께합니다.", "Ваши любимые средства Amarte теперь доступны только у лицензированных специалистов. Это подобранные программы ухода, профессиональные рекомендации и реальный результат — под руководством тех, кто знает кожу.", "Your favorite Amarte products will now be available exclusively through licensed experts. That means curated regimens, professional recommendations, and real results - all guided by professionals who know skin."],
  pro_s: ["고민은 줄이고, 광채는 더하고.", "Меньше сомнений. Больше сияния.", "Less guesswork. More glow."],
  pro_btn: ["가까운 전문가 찾기", "Найти специалиста рядом", "Find your local professional"],
  con_h: ["피부 고민별 제품", "Решения для вашей кожи", "Target Your Concerns"],
  con_p: ["피부 고민에 맞는 제품을 골라보세요", "Выберите средство для вашей кожи", "Choose the right product for your skin concerns"],
  c1: ["붉은기", "Покраснения", "Redness"],
  c2: ["잡티", "Пигментация", "Dark spots"],
  c3: ["잔주름", "Морщины", "Fine lines"],
  c4: ["건조", "Сухость", "Dry skin"],
  insta: ["인스타그램에서 만나요!", "Мы в Instagram!", "Follow us on Insta!"],
  f_shop: ["제품", "Каталог", "Shop"], f_all: ["전체 제품", "Все средства", "Shop All"], f_best: ["베스트셀러", "Бестселлеры", "Best Sellers"],
  f_co: ["회사", "Компания", "Company"], f_about: ["브랜드 소개", "О бренде", "About Us"], f_ingr: ["연구와 기술", "Наука и R&D", "Science & R&D"], f_part: ["글로벌 파트너십", "Глобальное партнёрство", "Global Partnership"],
  f_sup: ["고객 지원", "Поддержка", "Support"], f_contact: ["문의하기", "Связаться", "Contact Us"], f_faq: ["자주 묻는 질문", "Вопросы и ответы", "FAQs"],
  p_all: ["전체 제품", "Все средства", "All Products"], p_sort: ["정렬", "Сортировка", "Sort by"],
  p_s_rel: ["추천순", "По умолчанию", "Relevance"], p_s_low: ["가격 낮은순", "Цена: по возрастанию", "Price: low to high"], p_s_high: ["가격 높은순", "Цена: по убыванию", "Price: high to low"],
  p_empty: ["이 분류의 제품은 준비 중입니다.", "Средства этой категории скоро появятся.", "Products in this category are coming soon."],
  // product page
  d_details: ["상세 정보", "Описание", "Details"], d_ingr: ["성분", "Состав", "Ingredients"], d_how: ["사용법", "Применение", "How to use"],
  d_size: ["용량", "Объём", "Size"], d_shade: ["색상", "Оттенок", "Shade"], d_full: ["전성분", "Полный состав", "Full ingredient list"],
  d_rel_h: ["함께 쓰면 좋은 제품", "Дополните свой уход", "Complete Your Routine"],
  d_rel_p: ["{n} 사용자에게 추천하는 제품", "Идеально сочетается с {n}", "Pairs beautifully with {n}"],
  d_doc_eb: ["피부과 전문의 개발", "Разработано дерматологом", "Dermatologist developed"],
  d_doc_p: ["피부과 전문의 크레이그 A. 크래퍼트 박사는 아마르떼의 대표로, 스크립스 · UCLA · 마이애미 대학에서 수련한 뒤 DermStore.com과 CK Derm을 설립했습니다. 아마르떼의 포뮬러가 그동안 본 어떤 제품보다 앞서 있다고 확신해, 미국과 세계 시장에 맞게 제품을 다듬는 국제 파트너십을 맺었습니다.",
    "Сертифицированный дерматолог доктор Крейг А. Крафферт, президент Amarte, основал DermStore.com и CK Derm после обучения в Scripps, UCLA и Университете Майами. Убедившись, что формулы Amarte совершеннее всего, что он видел, он создал международное партнёрство, чтобы адаптировать продукты для американского и мирового рынков.",
    "Board-certified dermatologist Dr. Craig A. Kraffert, Amarte's president, founded DermStore.com and CK Derm after training at Scripps, UCLA and the University of Miami. Convinced Amarte's formulations were more advanced than anything he had seen, he established an international partnership to refine the products for American and global markets."],
  d_faq_h: ["자주 묻는 질문", "Частые вопросы", "Frequently Asked Questions"],
  d_faq_p: ["구매 전에 알아두면 좋은 내용", "Всё, что нужно знать перед покупкой", "Everything you need to know before you buy"],
  d_more: ["궁금한 점이 더 있으신가요?", "Остались вопросы?", "Still have a question?"],
  d_none: ["제품을 찾을 수 없습니다.", "Товар не найден.", "Product not found."],
  d_soon: ["상세 정보는 준비 중입니다.", "Подробное описание скоро появится.", "Detailed information is coming soon."],
  f_pol: ["정책", "Правила", "Policies"], f_priv: ["개인정보 처리방침", "Конфиденциальность", "Privacy Policy"], f_terms: ["이용약관", "Условия", "Terms & Conditions"],
  f_name: ["백설", "Baekseol", "Baekseol"],
  f_addr: ["주소 : 경기도 안산시 상록구 광덕1로 355, 209호", "Адрес: Республика Корея, провинция Кёнгидо, г. Ансан, Саннок-гу, Квандок 1-ро, 355, офис 209", "Address: 209, 355 Gwangdeok 1-ro, Sangnok-gu, Ansan-si, Gyeonggi-do, Republic of Korea"],
  f_ceo: ["대표자 : 홍정애", "Руководитель: Хон Чон Э", "CEO: Hong Jeong-ae"],
  f_tel: ["TEL : 1666-6906", "Тел.: 1666-6906 (Корея)", "Tel: 1666-6906 (Korea)"],
  f_mail: ["이메일 : info@opuslife.net", "Эл. почта: info@opuslife.net", "Email: info@opuslife.net"],
  f_biz: ["사업자번호 : 144-26-00805", "Рег. номер: 144-26-00805", "Business reg. no.: 144-26-00805"],
  f_copy: ["© 백설. All Rights Reserved.", "© Baekseol. All Rights Reserved.", "© Baekseol. All Rights Reserved."],
};
const BS = [
  ["b_cream_main", "Premium All In One Lift Cream", ["리프트 크림 + 오일 세트", "Набор: лифтинг-крем + масло", "Lift cream + oil set"]],
  ["b_toner_main", "All In One Toner", ["토너", "Тонер", "Toner"]],
  ["b_ampoule_main", "Active All In One Ampoule", ["앰플", "Ампульная сыворотка", "Ampoule"]],
  ["b_wash_main", "All In One Wash", ["클렌저", "Очищающее средство", "Cleanser"]],
  ["b_sun_main", "Mild Tone Up Sun Cream", ["톤업 선크림 SPF50+", "Солнцезащитный крем SPF50+", "Tone-up sunscreen SPF50+"]],
  ["b_bb_light_a", "All In One BB Cream", ["BB 크림 SPF50+", "BB-крем SPF50+", "BB cream SPF50+"]],
  // the cushion compact prints only the brand; the name is the one on the client's formula sheet (2026-11-25)
  ["b_cushion", "Foundation Free Snow Cushion", ["쿠션 파운데이션", "Кушон", "Cushion foundation"]],
];
// every Amarte product on amarteskincare.com, in the order of its "All Products" page
const AM = [
  ["a_dailywonder", "Daily Wonder", ["폼 클렌저", "Пенка для умывания", "Foaming Cleanser"]],
  ["a_exfolipowder", "Exfolipowder", ["파우더 클렌저", "Очищающая пудра", "Powder Cleanser"]],
  ["a_wonderwash", "Wonder Wash", ["클렌징 젤", "Гель для умывания", "Cleansing Gel"]],
  ["a_aquamist", "Aqua Mist", ["브라이트닝 토너", "Тонер для сияния кожи", "Brightening Toner"]],
  ["a_ginkgo", "Ginkgo Booster", ["탄력 세럼", "Укрепляющая сыворотка", "Firming Serum"]],
  ["a_aquaveil", "Aqua Veil", ["수분 세럼", "Увлажняющая сыворотка", "Hydrating Serum"]],
  ["a_botanical", "Soothing Botanical Serum", ["진정 세럼", "Успокаивающая сыворотка", "Calming Serum"]],
  ["a_aqualotion", "Aqua Lotion", ["브라이트닝 로션", "Лосьон для сияния кожи", "Brightening Lotion"]],
  ["a_aquacream", "Aqua Cream", ["브라이트닝 수분 크림", "Крем для сияния кожи", "Brightening Moisturizer"]],
  ["a_hydrolift", "Hydrolift", ["리프팅 크림", "Лифтинг-крем", "Lifting Moisturizer"]],
  ["a_wondercream", "Wonder Cream", ["영양 · 브라이트닝", "Питание и сияние", "Nourish + Brighten"]],
  ["a_eyeconic", "Eyeconic", ["아이 크림", "Крем для век", "Eye Cream"]],
  ["a_overnight", "Overnight Express", ["나이트 테라피 마스크", "Ночная маска", "Night-Time Therapy Mask"]],
  ["a_popdeco", "Pop Deco", ["데일리 립 케어", "Ежедневный уход за губами", "Daily Lip Therapy"]],
  ["a_uvdaily", "Ultra Veil Daily", ["선크림 SPF 40", "Флюид SPF 40", "Fluid SPF 40"]],
  ["a_nfbb", "Natural Finish BB Cream", ["피부 보정 BB 크림", "BB-крем для ровного тона", "Skin Enhancing Beauty Balm"]],
  ["a_uvbb", "Ultra Veil BB Cream", ["BB 크림 SPF 36", "BB-крем SPF 36", "BB Cream SPF 36"]],
  ["a_claymask", "ActivElements", ["클레이 시트 마스크", "Глиняная тканевая маска", "Clay Sheet Mask"]],
  ["a_sulfurplus", "Sulfur-Plus", ["각질 케어 젤", "Отшелушивающий гель", "Exfoliating Gel"]],
  ["a_soothingmask", "Soothing Mask", ["진정 마스크", "Успокаивающая маска", "Calm & Soothe"]],
  ["a_chlorella", "Chlorella Mask", ["콜라겐 리페어 마스크", "Восстановление коллагена", "Collagen Repair"]],
  ["a_silktox", "Silktox", ["리프팅 · 탄력", "Лифтинг и упругость", "Lift + Tighten"]],
];
// type and concerns of each product, matching the Shop menu entries
//   type: cleanse toner moist mask spf · con: age bright hyd oily sens tex
// Amarte: taken from the collections on amarteskincare.com (Sulfur-Plus is in no product-type collection there; Eyeconic and Pop Deco were in Lip & Eye Care, which this site does not have).
// Baekseol: placed by hand, the concern tags are a first pass still to be confirmed.
const META = {
  b_cream_main: { type: "moist", con: ["age", "bright", "hyd", "sens"] }, b_toner_main: { type: "toner", con: ["bright", "age", "hyd", "sens"] },
  b_ampoule_main: { type: "toner", con: ["hyd", "age", "bright", "sens"] }, b_wash_main: { type: "cleanse", con: ["oily", "tex"] },
  b_sun_main: { type: "spf", con: ["bright"] }, b_bb_light_a: { type: "spf", con: ["bright", "age"] },
  b_cushion: { type: "spf", con: ["bright", "age"] },   // shown with the BB creams; tags from its niacinamide and adenosine
  a_dailywonder: { type: "cleanse", con: ["oily"] }, a_exfolipowder: { type: "cleanse", con: ["bright", "oily", "sens", "tex"] },
  a_wonderwash: { type: "cleanse", con: ["sens"] }, a_aquamist: { type: "toner", con: ["bright", "hyd", "sens", "tex"] },
  a_ginkgo: { type: "toner", con: ["hyd", "sens", "tex"] }, a_aquaveil: { type: "toner", con: ["hyd", "oily", "sens", "tex"] },
  a_botanical: { type: "toner", con: ["hyd", "sens"] }, a_aqualotion: { type: "moist", con: ["bright", "oily", "sens", "tex"] },
  a_aquacream: { type: "moist", con: ["age", "bright", "oily", "sens"] }, a_hydrolift: { type: "moist", con: ["age", "bright", "hyd", "sens", "tex"] },
  a_wondercream: { type: "moist", con: ["age", "bright", "hyd", "tex"] }, a_eyeconic: { type: null, con: ["age"] },
  a_overnight: { type: "mask", con: ["age", "bright", "hyd", "oily", "sens", "tex"] }, a_popdeco: { type: null, con: ["age"] },
  a_uvdaily: { type: "spf", con: [] }, a_nfbb: { type: "spf", con: ["bright", "sens"] }, a_uvbb: { type: "spf", con: ["bright", "sens"] },
  a_claymask: { type: "mask", con: ["bright", "oily", "sens", "tex"] }, a_sulfurplus: { type: null, con: ["tex"] },
  a_soothingmask: { type: "mask", con: ["sens"] }, a_chlorella: { type: "mask", con: ["bright", "hyd"] },
  a_silktox: { type: "mask", con: ["age", "bright", "hyd"] },
};
// the reference's Best Sellers collection, in its order
const BEST = ["a_wondercream", "a_aquamist", "a_nfbb", "a_exfolipowder", "a_dailywonder", "a_overnight", "a_hydrolift", "a_aquacream", "a_eyeconic", "a_aquaveil", "a_claymask", "a_uvdaily"];
// Baekseol products listed under Best Sellers: the three the Shop menu features (not sales figures)
const BS_BEST = ["b_cream_main", "b_ampoule_main", "b_bb_light_a"];
// every product as one list: Baekseol first, then Amarte
const PRODUCTS = [...BS.map(([id, name, sub]) => ({ id, name, sub, brand: "baekseol", best: BS_BEST.includes(id), ...META[id] })),
  ...AM.map(([id, name, sub]) => ({ id, name, sub, brand: "amarte", best: BEST.includes(id), ...META[id] }))];
const LANGS = ["ko", "ru", "en"];
// English by default; the choice is kept so it carries over from page to page
let lang = 2;
try { const s = LANGS.indexOf(localStorage.getItem("lang")); if (s >= 0) lang = s; } catch (e) {}
// retail prices on amarteskincare.com: the full size, and the travel size or smallest pack where one is sold
// (testers, professional sizes and sample packs are left out)
const PRICE = { a_dailywonder: "$45.00", a_exfolipowder: "$55.00", a_wonderwash: "$55.00", a_aquamist: "$60.00", a_ginkgo: "$58.00",
  a_aquaveil: "$19.00 - $59.00", a_botanical: "$72.00", a_aqualotion: "$70.00", a_aquacream: "$29.00 - $90.00", a_hydrolift: "$99.00",
  a_wondercream: "$39.00 - $125.00", a_eyeconic: "$90.00", a_overnight: "$79.00", a_popdeco: "$36.00", a_uvdaily: "$55.00",
  a_nfbb: "$49.00 - $58.00", a_uvbb: "$58.00", a_claymask: "$11.00 - $45.00", a_sulfurplus: "$75.00", a_soothingmask: "$80.00",
  a_chlorella: "$80.00", a_silktox: "$20.00 - $100.00",
  b_wash_main: "$28.00", b_toner_main: "$54.00", b_ampoule_main: "$78.00", b_cream_main: "$72.00", b_sun_main: "$33.00", b_bb_light_a: "$42.00", b_cushion: "$45.00" };
const L = { qv: ["빠른 보기", "Быстрый просмотр", "Quick view"], size: ["용량 선택", "Выбрать объём", "Choose Size"], ask: ["문의하기", "Написать нам", "Send inquiry"] };
// raise this mark when a card picture is replaced under the same file name, so browsers fetch it again
const IMG_V = "1125i";
const card = asia => ([img, name, sub]) => {
  const price = PRICE[img] || "";
  const act = price.includes(" - ") ? L.size[lang] : L.ask[lang];
  return `<div class="card" data-img="${img}" data-name="${name}" data-sub="${sub[lang]}" data-price="${price}"><a class="pic" href="product.html?id=${img}"><img src="img2/${img}.jpg?v=${IMG_V}" alt="${name}" loading="lazy">${asia ? '<span class="asia">ASIA</span>' : ""}</a><span class="pname">${name}</span><span class="psub">${sub[lang]}</span>${price ? `<span class="pprice">${price}</span>` : ""}<div class="hov"><i></i><button type="button" class="choose">${act}</button><button type="button" class="qv">${L.qv[lang]}</button></div></div>`;
};

// each page adds what it has to redraw when the language changes
const renderHooks = [];
function onRender(fn) { renderHooks.push(fn); fn(); }
function render() {
  document.documentElement.lang = LANGS[lang];
  document.querySelectorAll("[data-t]").forEach(el => { el.textContent = T[el.dataset.t][lang]; });
  document.querySelectorAll(".lang button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === LANGS[lang])));
  renderHooks.forEach(fn => fn());
}
document.querySelector(".lang").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  lang = LANGS.indexOf(b.dataset.lang);
  try { localStorage.setItem("lang", LANGS[lang]); } catch (e) {}
  render();
});
document.querySelectorAll(".car > button").forEach(b => b.addEventListener("click", () => {
  const t = b.parentElement.querySelector(".track");
  t.scrollBy({ left: Number(b.dataset.dir) * t.clientWidth * 0.5, behavior: "smooth" });
}));
render();
// scroll reveal: each section fades up once when it enters the viewport
if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("shown"); io.unobserve(en.target); } }), { threshold: 0.08 });
  document.querySelectorAll(".how .in, .sec .in, .bandsec, .footer .in").forEach(el => { el.classList.add("mov"); io.observe(el); });
}
// quick view: the hover buttons open a small product panel
const modal = document.getElementById("qv");
document.addEventListener("click", e => {
  const b = e.target.closest(".hov button");
  if (b) {
    const c = b.closest(".card");
    modal.querySelector("img").src = `img2/${c.dataset.img}.jpg?v=${IMG_V}`;
    modal.querySelector("img").alt = c.dataset.name;
    modal.querySelector("h3").textContent = c.dataset.name;
    modal.querySelector(".msub").textContent = c.dataset.sub;
    modal.querySelector(".mprice").textContent = c.dataset.price;
    modal.querySelector(".pill").textContent = L.ask[lang];
    modal.hidden = false;
  } else if (e.target === modal || e.target.closest(".modal .x")) {
    modal.hidden = true;
  }
});
addEventListener("keydown", e => { if (e.key === "Escape") modal.hidden = true; });
// Shop mega menu: opens while the pointer is on "Shop" or on the sheet, the left rail switches the panel
// two menus share the same behaviour: Shop (tabs) and Resources (Brand + links)
const mh = document.querySelector(".header");
const MENUS = [[document.getElementById("shopLink"), document.getElementById("mega")], [document.getElementById("resLink"), document.getElementById("megaRes")]];
const canHover = matchMedia("(hover: hover)").matches;
let mt;
function openM(i) {
  clearTimeout(mt); mh.classList.add("open");
  MENUS.forEach(([a, m], k) => { a.setAttribute("aria-expanded", String(k === i)); a.classList.toggle("cur", k === i); m.classList.toggle("show", k === i); });
}
function closeM() {
  clearTimeout(mt); mh.classList.remove("open");
  MENUS.forEach(([a, m]) => { a.setAttribute("aria-expanded", "false"); a.classList.remove("cur"); m.classList.remove("show"); });
}
function laterM() { clearTimeout(mt); mt = setTimeout(closeM, 180); }
function tabM(b) {
  const m = b.closest(".mega");
  m.querySelectorAll(".mega-tab").forEach(x => x.setAttribute("aria-selected", String(x === b)));
  m.querySelectorAll(".mega-panel").forEach(p => p.classList.toggle("on", p.dataset.panel === b.dataset.tab));
}
MENUS.forEach(([a, m], i) => {
  if (canHover) {
    a.addEventListener("mouseenter", () => openM(i)); a.addEventListener("mouseleave", laterM);
    m.addEventListener("mouseenter", () => openM(i)); m.addEventListener("mouseleave", laterM);
  }
  a.addEventListener("focus", () => openM(i));
  a.addEventListener("click", e => {
    if (a.getAttribute("href") === "#") e.preventDefault();   // Resources has no page of its own
    if (canHover) { if (a.getAttribute("href") !== "#") closeM(); return; }
    e.preventDefault(); m.classList.contains("show") ? closeM() : openM(i);   // touch: tap opens and closes
  });
  m.querySelectorAll(".mega-tab").forEach(b => { ["mouseenter", "focus", "click"].forEach(ev => b.addEventListener(ev, () => tabM(b))); });
  m.addEventListener("click", e => { if (e.target.closest("a")) closeM(); });
  m.addEventListener("focusin", () => openM(i));
});
if (canHover) document.querySelectorAll(".nav a:not([aria-haspopup])").forEach(a => a.addEventListener("mouseenter", closeM));
mh.addEventListener("focusout", e => { const t = e.relatedTarget; if (!t || !MENUS.some(([a, m]) => t === a || m.contains(t))) laterM(); });
document.addEventListener("click", e => { if (!mh.contains(e.target)) closeM(); });
addEventListener("keydown", e => { if (e.key === "Escape") closeM(); });
// phone menu: the menu button slides the drawer in; the dark area, the close button or any link closes it
const drawer = document.getElementById("drawer"), burger = document.getElementById("burger");
function setDrawer(on) { drawer.classList.toggle("open", on); burger.setAttribute("aria-expanded", String(on)); document.documentElement.style.overflow = on ? "hidden" : ""; }
burger.addEventListener("click", () => setDrawer(true));
drawer.addEventListener("click", e => { if (e.target.closest("[data-close], a")) setDrawer(false); });
addEventListener("keydown", e => { if (e.key === "Escape") setDrawer(false); });
// a section opened low in the drawer would unfold below the screen: bring its heading to the top so what opened is seen (toggle does not bubble, hence capture)
drawer.addEventListener("toggle", e => { if (e.target.open && drawer.classList.contains("open")) e.target.scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); }, true);
if (self !== top) document.documentElement.classList.add("framed");
// transparent header over the hero, white after it; a page without a hero keeps the white header
const hd = document.querySelector(".header"), hero = document.querySelector(".hero");
function headerState() {
  document.documentElement.style.setProperty("--hh", hd.offsetHeight + "px");
  // distance from the top of the page to the hero (review note + announcement bar), so the hero can fill the rest
  document.documentElement.style.setProperty("--herotop", Math.round(document.querySelector(".announce").getBoundingClientRect().bottom + window.scrollY) + "px");
  hd.classList.toggle("solid", !hero || hero.getBoundingClientRect().bottom <= hd.offsetHeight + 4);
  // hide while scrolling down, show again as soon as the page scrolls up
  const y = window.scrollY;
  if (Math.abs(y - lastY) > 6) {
    hd.classList.toggle("hide", y > lastY && y > 200);
    if (hd.classList.contains("hide")) closeM();
    lastY = y;
  }
}
let lastY = window.scrollY;
addEventListener("scroll", headerState, { passive: true });
addEventListener("resize", headerState);
headerState();
