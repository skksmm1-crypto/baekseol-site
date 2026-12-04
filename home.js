// Home page only: product carousels, the feature gallery, the hero rotation and the banner slider.
onRender(() => {
  document.getElementById("t-bs").innerHTML = BS.map(card(true)).join("");
  // bestseller row: the Best Sellers collection of the reference
  document.getElementById("t-best").innerHTML = BEST.map(id => AM.find(a => a[0] === id)).map(card(false)).join("");
});
document.getElementById("thumbs").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  document.getElementById("big").src = `img2/${b.dataset.img}.jpg?v=${IMG_V}`;
  document.querySelectorAll("#thumbs button").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
});
// hero rotation: two slides, crossfade every 5 s, dots to jump
const slides = [...document.querySelectorAll(".slide")], dots = [...document.querySelectorAll("#dots button")];
let cur = 0, timer;
function show(i) {
  cur = i % slides.length;
  slides.forEach((s, k) => s.classList.toggle("on", k === cur));
  dots.forEach((d, k) => d.setAttribute("aria-pressed", String(k === cur)));
}
function auto() {
  clearInterval(timer);
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) timer = setInterval(() => show(cur + 1), 5000);
}
dots.forEach((d, k) => d.addEventListener("click", () => { show(k); auto(); }));
auto();
// banner slider: arrows, dots, crossfade every 6 s
const bs = [...document.querySelectorAll(".bslide")], bd = [...document.querySelectorAll("#bdots button")];
let bcur = 0, btimer;
function bshow(i) {
  bcur = (i + bs.length) % bs.length;
  bs.forEach((s, k) => s.classList.toggle("on", k === bcur));
  bd.forEach((d, k) => d.setAttribute("aria-pressed", String(k === bcur)));
}
function bauto() {
  clearInterval(btimer);
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) btimer = setInterval(() => bshow(bcur + 1), 6000);
}
bd.forEach((d, k) => d.addEventListener("click", () => { bshow(k); bauto(); }));
document.querySelectorAll(".banner .arr").forEach(a => a.addEventListener("click", () => { bshow(bcur + Number(a.dataset.b)); bauto(); }));
bauto();
