/* ===== Daftar gambar =====
   Semua gambar ada di folder images/. Untuk mengganti gambar, timpa file-nya
   atau ubah path di bawah ini. */
const SRC = {
  "p1": "images/p1.jpg",
  "p2": "images/p2.jpg",
  "b1": "images/b1.jpg",
  "b2": "images/b2.jpg",
  "sl1": "images/sl1.jpg",
  "sl2": "images/sl2.jpg",
  "reel": "images/reel.jpg",
  "kem": "images/kem.jpg",
  "d1": "images/d1.jpg",
  "d2": "images/d2.jpg",
  "d3": "images/d3.jpg",
  "d4": "images/d4.jpg",
  "d5": "images/d5.jpg",
  "d6": "images/d6.jpg",
  "d7": "images/d7.jpg",
  "ps": "images/ps.png",
  "ai": "images/ai.png",
  "ae": "images/ae.png",
  "lr": "images/lr.png",
  "fig": "images/fig.png",
  "foto": "images/foto.jpg"
};

/* ===== Data karya untuk modal ===== */
const WORKS = {
  kemeja:{ title:"Kemeja bermotif etnik", slides:[{k:"kem", alt:"Mockup kemeja hitam tampak depan dan belakang: mandala di saku depan, gunungan dan awan mega mendung di punggung"}] },
  dodol:{ title:"Dodol Kamelia Tenjo", slides:[
    {k:"d1", alt:"Slide 1: judul Dodol khas Tenjo manis legit, kenyal, bikin nagih, dengan foto dodol bertabur wijen di atas piring"},
    {k:"d2", alt:"Slide 2: dibuat dengan resep turun-temurun dari Tenjo, Bogor, diaduk pelan-pelan sampai tekstur dan rasanya pas"},
    {k:"d3", alt:"Slide 3: dodol kamelia khas Tenjo dalam kemasan batang berlabel di atas meja kayu"},
    {k:"d4", alt:"Slide 4: dengan resep legendaris, dibuat dari bahan berkualitas dan segar"},
    {k:"d5", alt:"Slide 5: berbagai rasa yang khas, dengan foto dodol original, durian, dan wijen"},
    {k:"d6", alt:"Slide 6: varian rasa original, durian, dan wijen beserta deskripsinya"},
    {k:"d7", alt:"Slide 7: kunjungi dan pesan, lengkap dengan alamat, jam buka 08.00 sampai 20.00, dan nomor telepon"}
  ]},
  proj:{ title:"Project personal", slides:[
    {k:"sl1", t:"Poster", alt:"Slide poster: poster Buang sampah pada tempatnya dan poster Cheese Burger Bangor"},
    {k:"sl2", t:"Brosur", alt:"Slide brosur: brosur fast food Purfger dan brosur klub sepak bola Adidas"}
  ]}
};

document.querySelectorAll("img[data-src]").forEach(i => i.src = SRC[i.dataset.src]);
const yr = new Date().getFullYear();
document.getElementById("tahun").textContent = yr;
document.getElementById("thn-hero").textContent = yr;
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ===== Navigasi halus ===== */
document.querySelectorAll("[data-scroll]").forEach(a => a.addEventListener("click", e => {
  const t = document.querySelector(a.getAttribute("href"));
  if (!t) return;
  e.preventDefault();
  t.scrollIntoView({behavior: calm ? "auto" : "smooth", block:"start"});
  history.replaceState(null, "", a.getAttribute("href"));
  if (t.tabIndex < 0) t.tabIndex = -1;
  t.focus({preventScroll:true});
}));

/* ===== Mata hidup: pupil mengikuti kursor ===== */
const pupil = document.getElementById("pupil");
if (!calm) addEventListener("pointermove", e => {
  const r = pupil.parentElement.getBoundingClientRect();
  const dx = e.clientX - (r.left + r.width/2), dy = e.clientY - (r.top + r.height/2);
  const d = Math.hypot(dx, dy) || 1, m = Math.min(7, d / 20);
  pupil.style.transform = `translate(${dx/d*m}px,${dy/d*m}px)`;
}, {passive:true});

/* ===== Kutipan: pecah jadi kata ===== */
const q = document.getElementById("quote");
q.innerHTML = q.dataset.text.split(" ").map(w => `<span class="w">${w}</span>`).join(" ");
const words = [...q.querySelectorAll(".w")];

/* ===== Satu pendengar gulir: showreel + kutipan ===== */
const reel = document.getElementById("reel"), media = document.getElementById("reel-media");
let ticking = false;
function onScroll(){
  ticking = false;
  if (calm) return;
  const r = reel.getBoundingClientRect(), span = reel.offsetHeight - innerHeight;
  const p = Math.min(1, Math.max(0, -r.top / span * 1.4));
  media.style.setProperty("--p", p.toFixed(3));
  const line = innerHeight * .62;
  words.forEach(w => w.classList.toggle("lit", w.getBoundingClientRect().top < line));
}
addEventListener("scroll", () => { if (!ticking){ ticking = true; requestAnimationFrame(onScroll); } }, {passive:true});
addEventListener("resize", onScroll);
onScroll();

/* ===== UI yang menyusun dirinya saat terlihat ===== */
const phone = document.getElementById("phone");
const shotBtn = phone.querySelector(".shot"), shotImg = shotBtn.querySelector("img"), dotEls = [...phone.querySelectorAll(".dots i")];
let di = 0, tick = null;
function goSlide(n){
  di = n; const s = WORKS.dodol.slides[n];
  shotImg.src = SRC[s.k]; shotImg.alt = s.alt; shotBtn.dataset.index = n;
  dotEls.forEach((d, j) => d.classList.toggle("on", j === n));
}
/* berganti otomatis satu putaran saja, berhenti saat disorot atau jika gerak dikurangi */
function play(){
  if (calm || tick) return;
  tick = setInterval(() => { if (di >= 6){ clearInterval(tick); return; } goSlide(di + 1); }, 2800);
}
phone.addEventListener("pointerenter", () => { clearInterval(tick); tick = null; di = 99; });
phone.addEventListener("focusin", () => { clearInterval(tick); tick = null; di = 99; });
new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting){ phone.classList.add("in"); o.disconnect(); setTimeout(play, 1800); } }), {threshold:.35}).observe(phone);

/* ===== Formulir: buka aplikasi email dengan pesan terisi ===== */
const form = document.getElementById("form"), err = document.getElementById("err");
form.addEventListener("submit", e => {
  e.preventDefault();
  const f = {nama:form.nama, email:form.email, pesan:form.pesan};
  for (const el of Object.values(f)) el.removeAttribute("aria-invalid");
  const msg = !f.nama.value.trim() ? ["nama","Isi nama Anda agar saya tahu harus menyapa siapa."]
    : !/^\S+@\S+\.\S+$/.test(f.email.value) ? ["email","Alamat email belum lengkap. Contoh yang benar: nama@email.com."]
    : !f.pesan.value.trim() ? ["pesan","Ceritakan sedikit tentang proyek Anda, supaya saya bisa membalas dengan tepat."] : null;
  if (msg){ err.textContent = msg[1]; f[msg[0]].setAttribute("aria-invalid","true"); f[msg[0]].focus(); return; }
  err.textContent = "";
  const body = `${f.pesan.value}\n\n— ${f.nama.value} (${f.email.value})`;
  location.href = `mailto:putraaditya12083@gmail.com?subject=${encodeURIComponent("Proyek baru dari " + f.nama.value)}&body=${encodeURIComponent(body)}`;
});

/* ===== Modal galeri ===== */
const dlg = document.getElementById("modal"), mImg = document.getElementById("m-img"),
      mCap = document.getElementById("m-cap"), mCount = document.getElementById("m-count"),
      prev = document.getElementById("m-prev"), next = document.getElementById("m-next");
let cur = null, idx = 0, opener = null;
function show(){
  const w = WORKS[cur], s = w.slides[idx], many = w.slides.length > 1;
  mImg.src = SRC[s.k]; mImg.alt = s.alt;
  mCap.innerHTML = "<strong></strong>"; mCap.firstChild.textContent = s.t ? `${w.title}: ${s.t}` : w.title;
  mCount.textContent = many ? `${idx+1} / ${w.slides.length}` : "";
  prev.hidden = next.hidden = !many;
}
function step(d){ const n = WORKS[cur].slides.length; idx = (idx + d + n) % n; show(); }
document.querySelectorAll("[data-open]").forEach(b => b.addEventListener("click", () => {
  cur = b.dataset.open; idx = +(b.dataset.index || 0); opener = b; show(); dlg.showModal();
}));
prev.onclick = () => step(-1);
next.onclick = () => step(1);
document.getElementById("m-close").onclick = () => dlg.close();
dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
dlg.addEventListener("keydown", e => {
  if (WORKS[cur].slides.length < 2) return;
  if (e.key === "ArrowLeft") step(-1);
  if (e.key === "ArrowRight") step(1);
});
dlg.addEventListener("close", () => opener && opener.focus());
