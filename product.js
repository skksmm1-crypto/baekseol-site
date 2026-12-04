// Product page: product.html?id=a_wondercream
// Names, subtitles, prices and categories come from site.js (PRODUCTS, PRICE); the long content of the Amarte
// products comes from product-data.js (PDP, English only), that of the Baekseol products from baekseol-data.js
// (bsContent, in the three site languages). A product with neither shows its picture, name and the inquiry button,
// with a "coming soon" note where the panels would be.
const pid = new URLSearchParams(location.search).get("id");
const prod = PRODUCTS.find(p => p.id === pid);
const amPd = PDP[pid] || null;
// the content in the current language: the same object every time for Amarte, built per language for Baekseol
const content = () => amPd || bsContent(pid, LANGS[lang]);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

// pictures: the gallery of an Amarte product comes with its content. A Baekseol product with a finished set
// lists it here; the others show their single cut and the cut with the box (scripts/gallery_prep.py).
// Lift Cream follows the Wonder Cream gallery (product cut on white, cream texture, model, product in sheer
// fabric, three laid flat) plus the pastel editorial cuts: each was generated on Higgsfield with the matching
// reference photo as the style and the real Lift Cream photo as the product, and its label was checked against the original.
// the same six cuts for every product: on white, pastel editorial, texture, model, sheer fabric, three laid flat
const BS_SET = id => ["cut", "mood", "texture", "model", "fabric", "flatlay"].map(c => `img2/pd/${id}_${c}.jpg`);
const BS_GALLERY = {
  // toner: its own concept (dew, mist, water): lying in water, sprayed as a mist, standing in water with its benefits
  // called out, and the benefits listed on the water texture.
  // "{lang}" marks a picture with words on it, drawn once per site language (scripts/callouts.py)
  b_toner_main: ["cut", "caustic", "model", "benefits_{lang}", "list_{lang}"].map(c => `img2/pd/b_toner_main_${c}.jpg`),
  // ampoule: its own concept (one drop, light through glass): the drop falling from the dropper, a drop on the cheek,
  // the serum poured out of the lying bottle (a photo the client supplied, one misspelled line of its label replaced),
  // then two concept shots after references the client sent (a drop into the open neck, pipettes meeting in a drop)
  b_ampoule_main: ["cut", "drip", "face", "neck", "pour", "pipettes"].map(c => `img2/pd/b_ampoule_main_${c}.jpg`),
  // wash: its own concept (foam and bubbles): lying in water among bubbles, foam on the face, standing in foam with
  // the five plant extracts of its label called out, fresh foam from the pump, the foam itself
  b_wash_main: ["cut", "water", "model", "extracts_{lang}", "texture", "pump"].map(c => `img2/pd/b_wash_main_${c}.jpg`),
  // sun cream: its own concept (morning sunlight, a clear sky): the tube before a pastel sky, cream dotted on the face in
  // the sun, the tube in sunlight with what its label states called out, the cream itself.
  // The words on the tube picture stay English in every site language (the client's choice); the Korean and
  // Russian versions exist as files (b_sun_main_facts_ko.jpg, _ru.jpg)
  // "box" (the tube beside its box) is a picture the client supplied; it replaced the tube before a pastel sky (_sky.jpg)
  b_sun_main: ["cut", "box", "model", "facts_en", "texture"].map(c => `img2/pd/b_sun_main_${c}.jpg`),
  // BB cream: its own concept (prism light on pastel pink, the cream on skin): the close-up on pink of the first
  // draft, three stripes blended on the cheek, the tube in prism light with what its label states called out
  // (English in every site language, the client's choice), the cream itself, dots and a blended stripe on a hand
  // The product comes in two shades, More Light (the lighter cream) and Light (the darker): "v" shows both tubes whole,
  // laid as a V (it replaced the cropped close-up, b_bb_light_a_mood.jpg), "shades" the two creams with their names,
  // (a hand cut with both creams exists as a file, _hand.jpg; the client took it out). "dark" is a close-up the client supplied (its logo and ingredient lines corrected).
  // Ampoule "drip" is likewise a client picture (one misspelled word corrected); it replaced the falling drop (_drop.jpg).
  // cushion: made from four phone photos of the product, after nine concept pictures the client sent (their compositions,
  // our case; none of their marks, claims or figures). The colour of the foundation (light ivory beige) and the plain
  // sponge are assumed. The figure on "stat" is the one of the sample picture: the client states that the cushion is made
  // in the same factory and reached the same test result. "ba" is a before/after made with the image model, a
  // placeholder to be replaced by a real photograph before the site goes live. The client took out the white cut, the swirl and the swatch (cut, swirl, swatch). A first set (glow, open, model, flat), a skin
  // close-up comparison (skin_en) and the swirl without words (circle) exist as files.
  b_cushion: ["puff", "stone", "two", "hold", "ba_en", "stat_en"].map(c => `img2/pd/b_cushion_${c}.jpg`),
  b_bb_light_a: ["cut", "dark", "v", "model", "facts_en", "shades_en"].map(c => `img2/pd/b_bb_light_a_${c}.jpg`),
  // mood: editorial cut on a pastel backdrop in the package color (diagonal close-up). Two more of the same
  // kind exist as files (b_cream_main_mood_tall.jpg, b_cream_main_mood2.jpg) but were too similar to show together.
  b_cream_main: ["img2/pd/b_cream_main_cut.jpg", "img2/pd/b_cream_main_mood.jpg", "img2/pd/b_cream_main_texture.jpg", "img2/pd/b_cream_main_model.jpg",
    "img2/pd/b_cream_main_fabric.jpg", "img2/pd/b_cream_main_flatlay.jpg"],
};
const gallery = amPd ? amPd.gallery.map(f => "img2/pd/" + f)
  : prod ? (BS_GALLERY[pid] || [`img2/${pid}.jpg`, `img2/pd/${pid}_2.jpg`]) : [];
let shown = gallery[0];     // picture on the stage
let sel = 0;                // chosen size or shade
let qty = 1;
const opened = new Set();   // panels the visitor has opened, kept when the language changes

// the picture for the current language. The "v" mark makes the browser fetch a picture again after it was replaced
// under the same file name (the big picture stayed the old one while its thumbnail was new); raise it on such a change.
const ASSET_V = "1125g";
const loc = src => src.replace("{lang}", LANGS[lang]) + "?v=" + ASSET_V;
// a thumbnail shows a small file of its own (scripts/thumbs.py): sharing the 900 px file with the stage made
// Chrome draw the thumbnail doubled and faded once that picture was on the stage
const thumb = src => src.replace(/^img2\/pd\//, "img2/pd/th/");
function setStage(src) {
  shown = src;
  document.getElementById("pdBig").src = loc(src);
  document.querySelectorAll("#pdThumbs button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.src === src)));
}
function panel(key, title, body) {
  return `<details data-key="${key}"${opened.has(key) ? " open" : ""}><summary><span>${esc(title)}</span><i class="plus" aria-hidden="true"></i></summary><div class="body">${body}</div></details>`;
}

function draw() {
  if (!prod) {
    document.getElementById("pdMain").hidden = true;
    document.getElementById("pdNone").hidden = false;
    ["pdRel", "pdDoc"].forEach(id => { document.getElementById(id).hidden = true; });
    document.getElementById("pdRel").style.display = "none";
    return;
  }
  const t = k => T[k][lang];
  const pd = content();
  document.title = prod.name + " · Baekseol";
  document.getElementById("pdName").textContent = prod.name;
  document.getElementById("pdSub").textContent = prod.sub[lang];
  document.getElementById("pdDesc").textContent = pd ? pd.desc : "";

  document.getElementById("pdThumbs").innerHTML = gallery.length > 1
    ? gallery.map(src => `<button type="button" data-src="${src}" aria-pressed="false"><img src="${thumb(loc(src))}" alt="" onerror="this.onerror=null;this.src='${loc(src)}'"></button>`).join("") : "";
  document.getElementById("pdBig").alt = prod.name;
  setStage(shown);

  // size or shade
  const opt = pd && pd.opt, box = document.getElementById("pdOpt");
  const item = opt ? opt.items[sel] : null;
  document.getElementById("pdPrice").textContent = (item && item.price) || PRICE[pid] || "";   // Baekseol has no prices yet
  if (opt) {
    const label = opt.kind === "shade" ? t("d_shade") : t("d_size");
    box.innerHTML = `<div class="pdp-opt-label">${esc(label)}: <b>${esc(item.name)}${opt.size ? " · " + esc(opt.size) : ""}</b></div>`
      + (opt.items.length > 1 ? `<div class="pdp-chips">${opt.items.map((o, i) => `<button type="button" data-i="${i}" aria-pressed="${i === sel}">${esc(o.name)}</button>`).join("")}</div>` : "");
  }
  box.hidden = !opt;

  // panels
  const acc = document.getElementById("pdAcc");
  if (pd) {
    const cards = list => `<div class="pdp-key">${list.map(k => `<div><h4>${esc(k.t)}</h4>${k.s ? `<p class="s">${esc(k.s)}</p>` : ""}<p class="d">${esc(k.d)}</p></div>`).join("")}</div>`;
    // Baekseol groups its key ingredients under their function (hydration, brightening, firming, regeneration)
    const key = pd.keyGroups ? pd.keyGroups.map(g => `<section class="pdp-fn"><h3>${esc(g.t)}</h3>${cards(g.list)}</section>`).join("")
      : pd.key.length ? cards(pd.key) : "";
    // Baekseol: one titled list per formula sheet (the cream set has two), or what its package prints
    const parts = pd.fullParts || (pd.full.length ? [{ t: t("d_full"), list: pd.full }] : []);
    const full = parts.map(x => `<div class="pdp-full"><b>${esc(x.t)}</b>${esc(x.list.join(", "))}</div>`).join("");
    acc.innerHTML = panel("details", t("d_details"), pd.details)
      + (key || full ? panel("ingr", t("d_ingr"), key + full) : "")
      + panel("how", t("d_how"), pd.how);
  } else {
    acc.innerHTML = `<p class="pdp-soon">${esc(t("d_soon"))}</p>`;
  }

  // product video
  const vid = document.getElementById("pdVideo");
  // an embedded player (Amarte: a Vimeo address) or a file of the site (Baekseol: a portrait clip that plays
  // silently in a loop, with a sound button and a pause button as on the reference page). Beside the portrait clip
  // stands the dermatologist card, taken out of its own section further down, which is then left empty and hidden.
  if (pd && pd.video && !vid.firstChild) {
    if (typeof pd.video === "string") {
      vid.innerHTML = `<div class="frame"><iframe src="${esc(pd.video)}" loading="lazy" title="${esc(prod.name)}" allow="autoplay; fullscreen" allowfullscreen></iframe></div>`;
    } else {
      vid.innerHTML = `<div class="vduo"><div class="frame own"><video src="${esc(pd.video.src)}" poster="${esc(pd.video.poster)}" autoplay muted loop playsinline preload="metadata"></video>`
        + `<button type="button" class="vsound" data-v="sound"></button><button type="button" class="vplay" data-v="play" aria-label="Pause / Play">`
        + `<svg class="i-pause" viewBox="0 0 16 16" aria-hidden="true"><rect x="3" y="2" width="3.5" height="12"/><rect x="9.5" y="2" width="3.5" height="12"/></svg>`
        + `<svg class="i-play" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2l10 6-10 6z"/></svg></button></div><div class="vside"></div></div>`;
      const doc = document.getElementById("pdDoc");
      vid.querySelector(".vside").appendChild(doc.querySelector(".pdp-doc-card"));
      doc.hidden = true;
    }
  }
  vid.hidden = !(pd && pd.video);
  const clip = vid.querySelector("video");
  if (clip) vid.querySelector(".vsound").textContent = pd.video.sound[clip.muted ? 0 : 1];   // in the current language

  // Complete Your Routine: the reference's four for an Amarte product, the other Baekseol products otherwise
  const rel = pd ? pd.related.map(id => PRODUCTS.find(p => p.id === id)).filter(Boolean)
    : PRODUCTS.filter(p => p.brand === prod.brand && p.id !== pid).slice(0, 4);
  document.getElementById("pdRelSub").textContent = t("d_rel_p").replace("{n}", prod.name);
  document.getElementById("pdRelGrid").innerHTML = rel.map(p => card(p.brand === "baekseol")([p.id, p.name, p.sub])).join("");

  // under the routine: the dermatologist card on every page (it is in the markup); a Baekseol product also shows
  // the brand card, with the picture of its line, under the questions
  const bs = prod.brand !== "amarte", brandImg = document.getElementById("pdBrandImg");
  document.getElementById("pdBrand").hidden = !bs;
  if (bs) {
    if (brandImg.getAttribute("src") !== BS_BRAND.img) brandImg.src = BS_BRAND.img;
    document.getElementById("pdBrandEb").textContent = BS_BRAND.eb[lang];
    document.getElementById("pdBrandH").textContent = BS_BRAND.h[lang];
    document.getElementById("pdBrandP").textContent = BS_BRAND.p[lang];
  }

  const faq = document.getElementById("pdFaq");
  faq.hidden = !(pd && pd.faq.length);
  if (pd) document.getElementById("pdFaqList").innerHTML = pd.faq.map(([q, a], i) => `<details data-key="faq${i}"${opened.has("faq" + i) ? " open" : ""}><summary><span>${esc(q)}</span><i class="plus" aria-hidden="true"></i></summary><div class="body">${a}</div></details>`).join("");

  document.getElementById("pdQty").textContent = qty;
  document.getElementById("pdMinus").disabled = qty <= 1;
}

document.getElementById("pdThumbs").addEventListener("click", e => { const b = e.target.closest("button"); if (b) setStage(b.dataset.src); });
document.getElementById("pdOpt").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  sel = Number(b.dataset.i);
  const o = content().opt.items[sel];
  if (o.img) shown = "img2/pd/" + o.img;   // a shade shows its own tube
  draw();
});
document.getElementById("pdMinus").addEventListener("click", () => { if (qty > 1) { qty--; draw(); } });
document.getElementById("pdPlus").addEventListener("click", () => { qty++; draw(); });
// the site's own clip: the sound button turns the sound on and off, a press anywhere else pauses and resumes
document.getElementById("pdVideo").addEventListener("click", e => {
  const box = e.currentTarget, v = box.querySelector("video"), b = e.target.closest("[data-v]");
  if (!v || !e.target.closest(".frame")) return;   // not the dermatologist card beside the clip
  if (b && b.dataset.v === "sound") { v.muted = !v.muted; b.textContent = content().video.sound[v.muted ? 0 : 1]; return; }
  if (v.paused) v.play(); else v.pause();
  box.querySelector(".frame").classList.toggle("paused", v.paused);
});
document.querySelector(".pdp").addEventListener("toggle", e => {
  const k = e.target.dataset && e.target.dataset.key; if (!k) return;
  e.target.open ? opened.add(k) : opened.delete(k);
}, true);
opened.add("faq0");   // the first question starts open, as on the reference
onRender(draw);
