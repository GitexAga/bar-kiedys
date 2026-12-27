/* DWA RADIA: drewniane w kuchni „Kiedyś” i głośnik w kuchni „Dziś”. Stacje z własnymi melodiami, prawdziwe przeboje (odtwarzacz Deezera) i Twoje pliki
   Nagrania i melodie znanych piosenek są chronione, dlatego stacje grają utwory wymyślone na potrzeby strony. */
/* hity: [tytuł, wykonawca, numer nagrania w Deezerze]. Gra oficjalny fragment (30 sekund) prosto z Deezera, nic nie jest skopiowane na stronę. */
const RADIA = {
  kiedys: { naglowek: "Przeboje PRL.", stacje: [
  { n: "Walc przy zupie", o: "akordeon, trzy czwarte", ms: 210, takt: 6, rytm: "walc", glos: "sawtooth", ton: 0, ziarno: 11, ak: [[0, 4, 7], [7, 11, 14], [9, 12, 16], [5, 9, 12]] },
  { n: "Bigbit pod trzepakiem", o: "gitary i bębny", ms: 165, takt: 8, rytm: "bigbit", glos: "square", ton: 4, ziarno: 23, ak: [[0, 4, 7], [9, 12, 16], [5, 9, 12], [7, 11, 14]] },
  { n: "Dancing w remizie", o: "kula lustrzana i saksofon", ms: 128, takt: 16, rytm: "dancing", glos: "triangle", ton: -3, ziarno: 37, ak: [[0, 3, 7], [5, 8, 12], [10, 14, 17], [3, 7, 10]] },
  { n: "Poranek w kuchni", o: "spokojnie, do kawy zbożowej", ms: 240, takt: 8, rytm: "bossa", glos: "sine", ton: 2, ziarno: 53, ak: [[0, 4, 11], [2, 5, 12], [7, 11, 17], [0, 4, 9]] }
  ], hity: [["Małgośka", "Maryla Rodowicz", 887335782], ["Tyle słońca w całym mieście", "Anna Jantar", 2289243275], ["Dziwny jest ten świat", "Czesław Niemen", 3698352222], ["Historia jednej znajomości", "Czerwone Gitary", 114013544], ["Motylem jestem", "Irena Jarocka", 730417842], ["Parostatek", "Krzysztof Krawczyk", 1741986707], ["Lubię wracać tam, gdzie byłem", "Zbigniew Wodecki", 791149442], ["Autobiografia", "Perfect", 791206222], ["Mniej niż zero", "Lady Pank", 779745982], ["Niech żyje bal", "Maryla Rodowicz", 2746235731]] },
  dzis: { naglowek: "Hity z dzisiejszych lat.", stacje: [
  { n: "Lo-fi z kawiarni", o: "wolne bity do gotowania", ms: 190, takt: 16, rytm: "lofi", glos: "sine", ton: -5, ziarno: 71, ak: [[0, 3, 10], [5, 8, 15], [8, 12, 15], [7, 10, 14]] },
  { n: "Neon nad zlewem", o: "syntezatory po zmroku", ms: 122, takt: 16, rytm: "dancing", glos: "sawtooth", ton: -1, ziarno: 97, ak: [[0, 3, 7], [8, 12, 15], [3, 7, 10], [10, 14, 17]] },
  { n: "Gitara na balkonie", o: "lekko, na letni obiad", ms: 205, takt: 8, rytm: "bossa", glos: "triangle", ton: 5, ziarno: 113, ak: [[0, 4, 7], [5, 9, 12], [9, 12, 16], [7, 11, 14]] }
  ], hity: [["Nareszcie", "Męskie Granie Orkiestra", 3961846851], ["Szampan", "sanah", 843473542], ["Małomiasteczkowy", "Dawid Podsiadło", 562190962], ["Złoto", "Mrozu", 1374511992], ["Niebo było różowe", "Kaśka Sochacka", 1540107632], ["Ale jazz!", "sanah", 1199720012], ["mori", "Dawid Podsiadło", 1946815147], ["Dziś późno pójdę spać", "Kwiat Jabłoni", 575275972], ["Hej Hej!", "Daria Zawiałow", 634722622], ["Początek (na żywo)", "Męskie Granie Orkiestra", 578244952]] }
};
let epokaR = "kiedys"; // które radio jest teraz w kuchni
const stacjeR = () => RADIA[epokaR].stacje, hityR = () => RADIA[epokaR].hity;
let przeboj = -1;

const zPamieci = (k, d) => { try { return JSON.parse(localStorage.getItem("bar_" + k)) ?? d; } catch { return d; } };
let radio = null, stacja = 0, glosnosc = zPamieci("glosnosc", .7), wyjscie = null, plyta = null, plyty = [], plytaNr = 0;
const szumBufor = () => { const b = dzwiek.createBuffer(1, dzwiek.sampleRate * .5, dzwiek.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return b; };
let szum = null;
function graj(wl) {
  if (radio) { clearInterval(radio); radio = null; } if (plyta) plyta.pause(); zdejmijPrzeboj();
  if (!wl) { oznaczRadio(); return; }
  dzwiek ||= new (window.AudioContext || window.webkitAudioContext)(); dzwiek.resume?.(); szum ||= szumBufor();
  /* stary głośnik: przycięte wysokie i niskie tony */
  wyjscie?.disconnect(); wyjscie = dzwiek.createGain(); wyjscie.gain.value = glosnosc; const f = dzwiek.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = epokaR === "kiedys" ? 3000 : stacja === 0 ? 1600 : 9000; wyjscie.connect(f).connect(dzwiek.destination);
  const s = stacjeR()[stacja], r = losowe(s.ziarno * 991), hz = (p) => 261.63 * 2 ** ((p + s.ton) / 12);
  const nuta = (p, dl, g, typ = s.glos, op = 0) => { const o = dzwiek.createOscillator(), v = dzwiek.createGain(), t = dzwiek.currentTime + .03 + op; o.type = typ; o.frequency.value = hz(p); v.gain.setValueAtTime(.0001, t); v.gain.linearRampToValueAtTime(g, t + .015); v.gain.exponentialRampToValueAtTime(.0004, t + dl); o.connect(v).connect(wyjscie); o.start(t); o.stop(t + dl + .02); };
  const beben = (typ, g) => { const t = dzwiek.currentTime + .03, v = dzwiek.createGain(); v.connect(wyjscie); if (typ === "stopa") { const o = dzwiek.createOscillator(); o.frequency.setValueAtTime(130, t); o.frequency.exponentialRampToValueAtTime(45, t + .12); v.gain.setValueAtTime(g, t); v.gain.exponentialRampToValueAtTime(.0005, t + .16); o.connect(v); o.start(t); o.stop(t + .18); return; } const b = dzwiek.createBufferSource(), h = dzwiek.createBiquadFilter(); b.buffer = szum; h.type = "highpass"; h.frequency.value = typ === "werbel" ? 900 : 5000; const dl = typ === "werbel" ? .13 : .04; v.gain.setValueAtTime(g, t); v.gain.exponentialRampToValueAtTime(.0005, t + dl); b.connect(h).connect(v); b.start(t); b.stop(t + dl + .02); };
  /* melodia: zwrotka A A B A, nuty z akordu na mocnych miejscach, między nimi krok po gamie */
  const gama = s.ak[0][1] === 3 ? [0, 2, 3, 5, 7, 8, 10] : [0, 2, 4, 5, 7, 9, 11], fraza = () => Array.from({ length: s.takt * 4 }, (_, i) => { const a = s.ak[Math.floor(i / s.takt)], mocne = i % (s.takt === 6 ? 2 : 4) === 0; if (r() < (mocne ? .14 : .62)) return null; return mocne ? a[Math.floor(r() * a.length)] % 12 + 12 : gama[Math.floor(r() * 7)] + 12; });
  const A = fraza(), B = fraza(), mel = [...A, ...A, ...B, ...A]; let i = 0;
  radio = setInterval(() => {
    const k = i % s.takt, a = s.ak[Math.floor(i / s.takt) % 4], m = mel[i % mel.length], R = s.rytm;
    if (R === "walc") { if (k === 0) nuta(a[0] - 24, .5, .16, "triangle"); if (k === 2 || k === 4) a.forEach((p) => nuta(p, .2, .018)); if (m != null) nuta(m, .42, .035); }
    if (R === "bigbit") { if (k % 2 === 0) nuta(a[[0, 0, 1, 2][k / 2]] - 24, .28, .15, "triangle"); if (k === 0 || k === 5) beben("stopa", .4); if (k === 2 || k === 6) { beben("werbel", .13); a.forEach((p) => nuta(p, .12, .014)); } beben("blacha", .035); if (m != null) nuta(m, .3, .026); }
    if (R === "dancing") { if (k % 4 === 0) beben("stopa", .45); if (k % 8 === 4) beben("werbel", .12); if (k % 4 === 2) beben("blacha", .07); if (k % 2 === 0) nuta(a[0] - (k % 4 ? 12 : 24), .16, .12, "sawtooth"); if (k === 6 || k === 14) a.forEach((p) => nuta(p, .14, .022, "sawtooth")); if (m != null && k % 2 === 0) nuta(m, .36, .07); }
    if (R === "bossa") { if (k === 0 || k === 3 || k === 4) nuta(a[k === 3 ? 2 : 0] - 24, .4, .13, "triangle"); if (k === 1 || k === 4 || k === 6) a.forEach((p, n) => nuta(p, .35, .03, "triangle", n * .012)); beben("blacha", .018); if (m != null && r() > .25) nuta(m, .6, .06); }
    if (R === "lofi") { if (k === 0 || k === 10) beben("stopa", .4); if (k === 4 || k === 12) beben("werbel", .07); if (k % 2 === 0) beben("blacha", .02); if (k === 0) { nuta(a[0] - 24, 1.6, .15, "sine"); a.forEach((p, n) => nuta(p, 2.4, .035, "triangle", n * .03)); } if (m != null && k % 4 === 0) nuta(m, .9, .05); }
    if (epokaR === "kiedys" && r() < .05) beben("blacha", .02); // trzaski
    i++;
  }, s.ms); oznaczRadio();
}
function zmienStacje(n) { stacja = (n + stacjeR().length) % stacjeR().length; graj(true); const t = dzwiek.currentTime, b = dzwiek.createBufferSource(), v = dzwiek.createGain(); b.buffer = szum; v.gain.setValueAtTime(.09 * glosnosc, t); v.gain.exponentialRampToValueAtTime(.0005, t + .35); b.connect(v).connect(dzwiek.destination); b.start(t); b.stop(t + .4); rysujRadio(); }
function grajPlyte(n) { if (!plyty.length) return; graj(false); plytaNr = (n + plyty.length) % plyty.length; plyta ||= new Audio(); plyta.src = URL.createObjectURL(plyty[plytaNr]); plyta.volume = glosnosc; plyta.onended = () => grajPlyte(plytaNr + 1); plyta.play().catch(() => powiedz("Tego pliku nie da się odtworzyć")); rysujRadio(); }
/* Deezer podaje adres fragmentu przez zwykły skrypt (JSONP), dlatego działa to także z pliku otwartego na dysku. Adres jest ważny kilkanaście minut, więc pobieramy go przy każdym kliknięciu. */
let glosPrzeboju = null, prosbaNr = 0;
function zdejmijPrzeboj() { przeboj = -1; prosbaNr++; if (glosPrzeboju) { glosPrzeboju.onended = glosPrzeboju.onerror = null; glosPrzeboju.pause(); glosPrzeboju = null; } const o = document.getElementById("odtwarzacz"); if (o) { o.innerHTML = ""; o.hidden = true; } }
function zapytajDeezer(nr) {
  return new Promise((tak, nie) => {
    const f = "deezer" + nr + "x" + prosbaNr, s = document.createElement("script"), koniec = (fn, x) => { clearTimeout(czasomierz); s.remove(); window[f] = () => {}; fn(x); }, czasomierz = setTimeout(() => koniec(nie), 9000);
    window[f] = (d) => koniec(d?.preview ? tak : nie, d); s.onerror = () => koniec(nie); s.src = `https://api.deezer.com/track/${nr}?output=jsonp&callback=${f}`; document.head.append(s);
  });
}
async function grajPrzeboj(n) {
  graj(false); przeboj = (n + hityR().length) % hityR().length; const [t, w, nr] = hityR()[przeboj], o = document.getElementById("odtwarzacz"), moja = prosbaNr;
  const linki = (deezer) => `<span class="linki">Cały utwór: ${deezer ? `<a href="${deezer}" target="_blank" rel="noopener">Deezer</a> albo ` : ""}<a href="https://www.youtube.com/results?search_query=${encodeURIComponent(`${w} ${t}`)}" target="_blank" rel="noopener">YouTube</a></span>`;
  const blad = () => { if (moja !== prosbaNr) return; o.innerHTML = `<div class="teraz"><p><b>Nie mogę pobrać tej piosenki.</b> Sprawdź internet. Możesz też wybrać inną piosenkę.</p>${linki("")}</div>`; };
  o.hidden = false; o.innerHTML = `<div class="teraz"><p>Szukam: ${t}…</p></div>`; oznaczRadio(); rysujRadio();
  try {
    const d = await zapytajDeezer(nr); if (moja !== prosbaNr) return;
    const g = glosPrzeboju = new Audio(d.preview); g.volume = glosnosc;
    o.innerHTML = `<div class="teraz"><span class="krazek">${d.album?.cover_medium ? `<img src="${d.album.cover_medium}" alt="">` : ""}</span><div><p>Fragment, 30 sekund</p><div class="pasek-u"><i></i></div><button type="button" class="link" data-od-nowa>Od nowa</button>${linki(d.link)}</div></div>`;
    g.ontimeupdate = () => { const i = o.querySelector(".pasek-u i"); if (i && g.duration) i.style.width = (g.currentTime / g.duration) * 100 + "%"; };
    g.onended = () => { if (moja === prosbaNr) grajPrzeboj(przeboj + 1); }; g.onerror = blad;
    o.querySelector("[data-od-nowa]").onclick = () => { g.currentTime = 0; g.play(); };
    await g.play();
  } catch (e) { if (e?.name !== "AbortError") blad(); }
}
const graCos = () => przeboj >= 0 || !!radio || !!(plyta && !plyta.paused);
function oznaczRadio() { document.querySelector('[data-cel="radio"]')?.classList.toggle("gra", graCos()); if (!document.getElementById("odbiornik").hidden) rysujRadio(); }
/* przełącznik Kiedyś / Dziś zmienia też radio: stacja przeskakuje na nową epokę, a przebój z poprzedniej milknie */
function zmienRadio(w) {
  if (w === epokaR) return; const grala = !!radio; if (przeboj >= 0 || grala) graj(false); epokaR = w; stacja = 0; if (grala) graj(true); oznaczRadio();
}
function pokazRadio(tak) { const el = document.getElementById("odbiornik"); el.hidden = !tak; if (tak) rysujRadio(); }
function rysujRadio() {
  const el = document.getElementById("odbiornik"), zPlyty = plyta && !plyta.paused, s = stacjeR()[stacja]; if (el.hidden) return; el.dataset.epoka = epokaR;
  if (!document.getElementById("odtwarzacz")) el.innerHTML = `<div id="radioPanel"></div><div id="odtwarzacz" hidden></div><div class="radio-tresc"></div>`;
  document.getElementById("radioPanel").innerHTML = `<div class="radio-gora"><div class="glosnik" aria-hidden="true"></div><div class="skala"><div class="skala-linia" aria-hidden="true">${[88, 92, 96, 100, 104, 108].map((x) => `<span>${x}</span>`).join("")}<i style="left:${8 + stacja * 84 / (stacjeR().length - 1)}%"></i></div><b>${przeboj >= 0 ? hityR()[przeboj][0] : zPlyty ? "Twoja płyta" : s.n}</b><small>${przeboj >= 0 ? hityR()[przeboj][1] : zPlyty ? plyty[plytaNr].name.replace(/\.[^.]+$/, "").replace(/[<>&"]/g, "") : s.o}</small></div><button type="button" class="radio-x" data-radio="zamknij" aria-label="Schowaj radio">×</button></div>
    <div class="radio-guziki"><button type="button" data-radio="wstecz" aria-label="Poprzednia stacja">◂</button><button type="button" class="wl" data-radio="wlacz">${graCos() ? "Wyłącz" : "Włącz"}</button><button type="button" data-radio="dalej" aria-label="Następna stacja">▸</button><label>Głośność<input type="range" id="glosnosc" min="0" max="1" step="0.05" value="${glosnosc}"></label></div>`;
  const tr = el.querySelector(".radio-tresc"), zw = tr.scrollTop;
  tr.innerHTML = `<p><b>${RADIA[epokaR].naglowek}</b> Kliknij, a zagra tutaj, w radiu.</p><ul>${hityR().map(([t, w], i) => `<li><button type="button" data-przeboj="${i}" aria-pressed="${i === przeboj}"><b>${i === przeboj ? "♪ " : ""}${t}</b><span>${w}</span></button></li>`).join("")}</ul>
      <label class="plyta">Włóż swoją płytę: wybierz pliki z muzyką<input type="file" id="plyta" accept="audio/*" multiple></label><p class="drobne">Pliki grają tylko u Ciebie. Strona nigdzie ich nie wysyła.</p>`;
  tr.scrollTop = zw;
}
document.addEventListener("click", (e) => { const h = e.target.closest("[data-przeboj]"); if (h) return grajPrzeboj(+h.dataset.przeboj); const b = e.target.closest("[data-radio]"); if (!b) return; const x = b.dataset.radio, p = plyta && !plyta.paused;
  if (x === "zamknij") pokazRadio(false); if (x === "wlacz") { graCos() ? graj(false) : graj(true); rysujRadio(); } if (x === "wstecz") przeboj >= 0 ? grajPrzeboj(przeboj - 1) : p ? grajPlyte(plytaNr - 1) : zmienStacje(stacja - 1); if (x === "dalej") przeboj >= 0 ? grajPrzeboj(przeboj + 1) : p ? grajPlyte(plytaNr + 1) : zmienStacje(stacja + 1); });
document.addEventListener("input", (e) => { if (e.target.id !== "glosnosc") return; glosnosc = +e.target.value; pamiec.zapisz("glosnosc", glosnosc); if (wyjscie) wyjscie.gain.value = glosnosc; if (plyta) plyta.volume = glosnosc; if (glosPrzeboju) glosPrzeboju.volume = glosnosc; });
document.addEventListener("change", (e) => { if (e.target.id === "plyta" && e.target.files.length) { plyty = [...e.target.files]; grajPlyte(0); } });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") pokazRadio(false); });
