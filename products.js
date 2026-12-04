// Listing page: shows the products of one category and lets the visitor sort them.
// The category comes from the address, as the menu links write it:
//   products.html            every product
//   products.html?type=moist one product type      (cleanse toner moist mask spf)
//   products.html?con=age    one skin concern      (age bright hyd oily sens tex)
//   products.html?brand=...  one brand             (baekseol amarte)
//   products.html?best=1     the bestsellers
const q = new URLSearchParams(location.search);
const f = { type: q.get("type"), con: q.get("con"), brand: q.get("brand"), best: q.get("best") };
// menu label that names each category, so the page title is always the same word as the menu entry
const TYPE_T = { cleanse: "m_cleansers", toner: "m_toners", moist: "m_moist", mask: "m_masks", spf: "m_spf" };
const CON_T = { age: "m_c_age", bright: "m_c_bright", hyd: "m_c_hyd", oily: "m_c_oily", sens: "m_c_sens", tex: "m_c_tex" };
const BRAND = { baekseol: "Baekseol", amarte: "Amarte" };

const list = PRODUCTS.filter(p => (!f.type || p.type === f.type) && (!f.con || p.con.includes(f.con)) && (!f.brand || p.brand === f.brand) && (!f.best || p.best));

function titleText() {
  if (TYPE_T[f.type]) return T[TYPE_T[f.type]][lang];
  if (CON_T[f.con]) return T[CON_T[f.con]][lang];
  if (BRAND[f.brand]) return BRAND[f.brand];
  if (f.best) return T.m_best[lang];
  return T.p_all[lang];
}
// lowest price of a product as a number; products without a price yet go to the end of a price sort
const low = p => { const m = (PRICE[p.id] || "").match(/[\d.]+/); return m ? Number(m[0]) : null; };
const sortSel = document.getElementById("plpSort");
function sorted() {
  const dir = { low: 1, high: -1 }[sortSel.value];
  if (!dir) return list;
  return [...list].sort((a, b) => {
    const x = low(a), y = low(b);
    if (x === null || y === null) return (x === null) - (y === null);
    return (x - y) * dir;
  });
}
function draw() {
  const title = titleText();
  document.getElementById("plpTitle").textContent = title;
  document.title = title + " · Baekseol";
  document.getElementById("plpGrid").innerHTML = sorted().map(p => card(p.brand === "baekseol")([p.id, p.name, p.sub])).join("");
  document.getElementById("plpEmpty").hidden = list.length > 0;
  document.querySelector(".plp-bar").hidden = list.length === 0;
  // the Baekseol list ends with the brand card of the product pages
  const bs = f.brand === "baekseol";
  document.getElementById("plpBrand").hidden = !bs;
  if (bs) {
    document.getElementById("plpBrandImg").src = BS_BRAND.img;
    document.getElementById("plpBrandEb").textContent = BS_BRAND.eb[lang];
    document.getElementById("plpBrandH").textContent = BS_BRAND.h[lang];
    document.getElementById("plpBrandP").textContent = BS_BRAND.p[lang];
  }
}
sortSel.addEventListener("change", draw);
onRender(draw);
