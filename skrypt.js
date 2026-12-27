/* BAR KIEDYŚ: cały skrypt strony
   1. Pamięć   2. Pomocnicze   3. Ekrany   4. Gotowanie   5. Minutniki   6. Start
   Rysunek kuchni i produkty na półkach są w pliku kuchnia.js */

/* ---------- 1. PAMIĘĆ (zostaje w tej przeglądarce) ---------- */
const pamiec = {
  czytaj(klucz, domyslnie) { try { return JSON.parse(localStorage.getItem("bar_" + klucz)) ?? domyslnie; } catch { return domyslnie; } },
  zapisz(klucz, wartosc) { try { localStorage.setItem("bar_" + klucz, JSON.stringify(wartosc)); } catch { /* tryb prywatny */ } }
};
let wersja = pamiec.czytaj("wersja", "kiedys");      // "kiedys" albo "dzis"
const ugotowane = pamiec.czytaj("ugotowane", {});    // np. { "jajka-dzis": 5 } (liczba gwiazdek)
let zakupy = pamiec.czytaj(wersja === "dzis" ? "zakupy_dzis" : "zakupy", []);            // [{ nazwa, ile, j, dzial, jest }]
const mam = new Set(pamiec.czytaj(wersja === "dzis" ? "mam_dzis" : "mam", []));       // co jest w lodówce i szafce
/* każda kuchnia ma własną lodówkę i listę zakupów */
const klucz = (k) => (wersja === "dzis" ? k + "_dzis" : k);
function wczytajDom(w) { wersja = w; zakupy = pamiec.czytaj(klucz("zakupy"), []); mam.clear(); pamiec.czytaj(klucz("mam"), []).forEach((x) => mam.add(x)); }
const porcje = {};                                   // wybrana liczba porcji dla dania
let filtr = "wszystko";

/* ---------- 2. POMOCNICZE ---------- */
const $ = (id) => document.getElementById(id);
const danieO = (id) => PRZEPISY.find((d) => d.id === id) || dodatkowy(id);
const NAZWY = { kiedys: "Kiedyś", dzis: "Dziś" };
const ODMIANA = { "łyżka": ["łyżka", "łyżki", "łyżek"], "łyżeczka": ["łyżeczka", "łyżeczki", "łyżeczek"], "ząbek": ["ząbek", "ząbki", "ząbków"], "pęczek": ["pęczek", "pęczki", "pęczków"], "plaster": ["plaster", "plastry", "plastrów"], "kromka": ["kromka", "kromki", "kromek"], "puszka": ["puszka", "puszki", "puszek"], "garść": ["garść", "garście", "garści"], "gałązka": ["gałązka", "gałązki", "gałązek"], przepis: ["przepis", "przepisy", "przepisów"], porcja: ["porcja", "porcje", "porcji"] };
const DOPELNIACZ = { "łyżka": "łyżki", "łyżeczka": "łyżeczki", "ząbek": "ząbka", "pęczek": "pęczka", "plaster": "plastra", "kromka": "kromki", "puszka": "puszki", "garść": "garści", "gałązka": "gałązki" };

function odmien(n, slowo) {
  slowo = slowo === "łyżeczki" ? "łyżeczka" : slowo; const f = ODMIANA[slowo]; if (!f) return slowo;
  if (n % 1) return DOPELNIACZ[slowo]; if (n === 1) return f[0];
  return n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? f[1] : f[2];
}
function ilosc(ile, j) {
  if (ile == null) return "do smaku";
  if (j === "g" && ile >= 1000) { ile /= 1000; j = "kg"; } if (j === "ml" && ile >= 1000) { ile /= 1000; j = "l"; } if (j === "kg" && ile < 1) { ile *= 1000; j = "g"; } if (j === "l" && ile < 1) { ile *= 1000; j = "ml"; }
  if (j === "g" || j === "ml") ile = ile >= 50 ? Math.round(ile / 5) * 5 : Math.round(ile); else if (j === "szt.") ile = Math.round(ile * 2) / 2 || .5; else ile = Math.round(ile * 4) / 4 || .25;
  const calk = Math.floor(ile), ul = { 0.25: "¼", 0.5: "½", 0.75: "¾" }[ile - calk], liczba = ul && j !== "kg" && j !== "l" ? (calk ? calk + " " : "") + ul : String(ile).replace(".", ",");
  return `${liczba} ${odmien(ile, j)}`;
}
function ile(d, w) { return porcje[d.id + w] || d[w].porcje; }
/* wstawia przeliczone ilości w miejsca {0}, {1}, {0/2} */
function opisKroku(d, w, tekst) {
  const v = d[w], mn = ile(d, w) / v.porcje;
  return tekst.replace(/\{(\d+)(?:\/(\d+))?\}/g, (_, n, dziel) => { const s = v.skladniki[n], t = ilosc(s[0] * mn / (dziel || 1), s[1]); return `<b>${s[1] === "szt." ? t.replace(" szt.", "") : t}</b>`; });
}
/* zdjęcie z folderu „zdjecia” (.jpg albo .png), a gdy go nie ma, rysunek */
function obraz(id, w) { const dod = dodatkowy(id); return dod ? obrazDodatku(dod) : `<img src="${plik(`${id}-${w}.jpg`)}" alt="${danieO(id)[w].tytul}" data-id="${id}" data-w="${w}" draggable="false">`; }
document.addEventListener("error", (e) => { const o = e.target; if (o.tagName !== "IMG" || !o.dataset.id) return;
  if (o.src.endsWith(".jpg")) o.src = o.src.replace(/jpg$/, "png"); else o.outerHTML = rysunek(o.dataset.id, o.dataset.w);
}, true);
let dymekCzas;
function powiedz(tekst) { $("dymek").textContent = tekst; $("dymek").classList.add("widac"); clearTimeout(dymekCzas); dymekCzas = setTimeout(() => $("dymek").classList.remove("widac"), 2600); }

function ustawWersje(w) {
  if (w !== epokaGry) { przelaczGre(w); wczytajDom(w); }
  wersja = w; pamiec.zapisz("wersja", w); document.documentElement.dataset.wersja = w;
  document.querySelectorAll("[data-ustaw]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.ustaw === w)); zmienRadio(w);
  const l = document.getElementById("doOgrodu"); if (l) l.textContent = w === "kiedys" ? "Ogródek" : "Szklarnia";
}

/* ---------- 3. EKRANY ---------- */
const suwak = (id, start) => `<div class="porownanie" style="--p:${start}%"><div class="strona">${obraz(id, "dzis")}</div><div class="strona st-kiedys">${obraz(id, "kiedys")}</div><div class="kreska"></div><span class="etyk lewa">Kiedyś</span><span class="etyk prawa">Dziś</span><input type="range" min="4" max="96" value="${start}" aria-label="Przesuń, żeby porównać wersję dawną i dzisiejszą"></div>`;

const ekrany = {
  menu() {
    const dnia = PRZEPISY[Math.floor(Date.now() / 864e5) % PRZEPISY.length];
    const testy = { wszystko: () => true, szybko: (d) => d[wersja].czas <= 35, "bez mięsa": (d) => d[wersja].bezMiesa, "na słodko": (d) => d.rodzaj === "Deser" || d[wersja].slodkie };
    const dzis = new Date(), h = dzis.getHours();
    return `<section class="kuchnia-gora"><h1>${wersja === "kiedys" ? "Kuchnia pani Haliny" : "Kuchnia Heli"}</h1><p>${wersja === "kiedys" ? "Smaki PRL. Za oknem ogródek, za ścianą bar mleczny." : "Te same dania pół wieku później. Za oknem szklarnia, w telefonie dostawy."}</p><a class="guzik glowny" href="#gra">${graStan.d > 1 ? `Graj dalej: ${dataTekst(graStan.d)}` : "Zacznij grę"}</a></section>
      <section class="scena" tabindex="-1">${(wersja === "dzis" ? kuchniaDzis : kuchnia)({ dzien: dzis.getDate(), tydzien: dzis.toLocaleDateString("pl-PL", { weekday: "long" }), pieczatek: Object.keys(ugotowane).filter((k) => k.endsWith("-" + wersja)).length * 2, wieczor: h >= 19 || h < 6 })}</section>
      ${ochotaHtml()}
      <section class="tablica"><h2>${wersja === "kiedys" ? "Dziś w barze" : "Karta dań"}</h2><div class="rzad filtry">${Object.keys(testy).map((f) => `<button type="button" class="filtr" data-filtr="${f}" aria-pressed="${f === filtr}">${f[0].toUpperCase() + f.slice(1)}</button>`).join("")}</div>
      <ul class="lista">${[...odkryteDodatki(wersja).reverse(), ...PRZEPISY].filter(testy[filtr]).map((d) => `<li><a class="pozycja" href="#danie/${d.id}"><span class="mini">${obraz(d.id, wersja)}</span><span><h3>${d[wersja].tytul}</h3><small>${d[wersja].opis}</small></span><span class="czas">${czas(d[wersja].czas)}</span></a></li>`).join("")}</ul>${czekaDodatkow(wersja) ? `<a class="czeka" href="#gra"><b>Czeka jeszcze ${czekaDodatkow(wersja)} ${odmien(czekaDodatkow(wersja), "przepis")}.</b> Odkrywasz je w grze, po każdym dniu w barze.</a>` : ""}</section>`;
  },
  ogrod: () => ogrodEkran(), aparat: () => aparatEkran(), dostawy: () => (wersja === "dzis" ? dostawyEkran() : ekrany.menu()),
  gra: () => graEkran(), // cała gra jest w pliku gra.js
  /* LODÓWKA I SZAFKA: zaznaczasz produkty, obok widać, co z nich ugotujesz */
  polki(miejsce = "lodowka") {
    const m = miejsce === "szafka" ? "szafka" : "lodowka";
    const p = (id, styl = "") => `<button type="button" class="produkt" data-mam="${id}" aria-pressed="${mam.has(id)}" ${styl}>${produktRys(id)}<span>${KROTKO[id] || PRODUKTY[id][0]}</span></button>`;
    const naGrafice = (id, [a, b, c, d]) => `<button type="button" class="goracy" data-mam="${id}" aria-pressed="${mam.has(id)}" style="left:${a / 15}%;top:${b / 15.17}%;width:${(c - a) / 15}%;height:${(d - b) / 15.17}%"><span>${KROTKO[id] || PRODUKTY[id][0]}</span></button>`;
    const srodek = m === "lodowka" && wersja === "dzis"
      ? `<div class="wnetrze nowa" style="background-image:url('${plik("t-lodowka-dzis.jpg")}')">${Object.entries(ZA_SZYBA).map(([id, [x, y]]) => p(id, `style="left:${(x - 66) / 15}%;bottom:${(1517 - y) / 15.17}%"`)).join("")}${Object.entries(NA_GRAFICE).map(([id, r]) => naGrafice(id, r)).join("")}<a class="goracy pizza" href="#danie/zapiekanka" style="left:53.7%;top:10.4%;width:13.4%;height:7.4%"><span>pizza: przepis</span></a></div>`
      : m === "lodowka"
      ? `<div class="wnetrze lodowka" style="background-image:url('${plik("t-lodowka.jpg")}')">${Object.entries(MIEJSCA).map(([id, [x, y, w, t]]) => p(id, `style="--x:${x};--y:${y};--w:${w};--t:${t}"`)).join("")}</div>`
      : `<div class="wnetrze szafka">${[0, 1, 2, 3].map((n) => `<div class="polka">${Object.keys(PRODUKTY).filter((id) => PRODUKTY[id][1] === "szafka" && PRODUKTY[id][2] === n).map((id) => p(id)).join("")}</div>`).join("")}</div>`;
    return `<p><a href="#menu">← Kuchnia</a></p><h1>Co masz w domu?</h1><div class="rzad zakladki"><a class="filtr" href="#polki/lodowka" ${m === "lodowka" ? 'aria-current="page"' : ""}>Lodówka</a><a class="filtr" href="#polki/szafka" ${m === "szafka" ? 'aria-current="page"' : ""}>Szafka</a><span class="cichy przesun">Przesuń palcem w bok →</span></div>
      <div class="${m === "lodowka" && wersja === "dzis" ? "obok" : ""}"><div class="przewijak" tabindex="-1">${srodek}</div><section id="zTego" aria-live="polite">${zTego()}</section></div>`;
  },
  danie(id) {
    const d = danieO(id); if (!d) return ekrany.menu(); if (!d[wersja]) ustawWersje(d.w); const v = d[wersja], n = ile(d, wersja), mn = n / v.porcje;
    return `<section class="danie-gora"><p><a href="#menu">← Kuchnia</a></p><h1>${d.dzisNazwa ? `${d.nazwa} czy ${d.dzisNazwa.replace(/^./, (l) => l.toLowerCase())}?` : d.nazwa}</h1>${d.w ? `<div class="jedno">${obraz(id, d.w)}</div>` : suwak(id, wersja === "kiedys" ? 57 : 43)}<p class="historia">${d.historia}</p>${d.sekret ? `<p class="laczy"><b>${d.w === "kiedys" ? "Sekret Haliny:" : "Rada Heli:"}</b> ${d.sekret}</p>` : ""}${d.laczy ? `<p class="laczy"><b>Co je łączy?</b> ${d.laczy}</p>` : ""}</section>
      <div class="danie"><section class="panel"><h2>Składniki</h2><div class="porcje"><button type="button" data-porcje="-1" aria-label="Mniej porcji">−</button><b>${n} ${odmien(n, "porcja")}</b><button type="button" data-porcje="1" aria-label="Więcej porcji">+</button></div>
        <ul class="skladniki">${v.skladniki.map((s) => `<li><label><input type="checkbox"><span>${s[2]}</span><b>${ilosc(s[0] == null ? null : s[0] * mn, s[1])}</b></label></li>`).join("")}</ul><button type="button" class="guzik" data-dokup="${id}">Dodaj do zakupów</button></section>
      <section><p class="cichy">${NAZWY[wersja]}, ${czas(v.czas)}${ugotowane[id + "-" + wersja] ? `, ugotowane na ${"★".repeat(ugotowane[id + "-" + wersja])}` : ""}</p><h2>${v.tytul}</h2><p>${v.opis}</p>
        <ol class="plan">${v.kroki.map((k) => `<li><span><b>${k.t}</b><p class="cichy">${opisKroku(d, wersja, k.o)}</p></span><span class="cichy">${k.m ? minuty(k.m) : ""}</span></li>`).join("")}</ol>
        <div class="rzad"><button type="button" class="guzik glowny" data-gotuj="${id}">Gotujemy</button>${d.w ? `<a class="guzik" href="#zeszyt/${id}">Wróć do zeszytu</a>` : `<button type="button" class="guzik" data-ustaw="${wersja === "kiedys" ? "dzis" : "kiedys"}">Pokaż wersję „${wersja === "kiedys" ? "Dziś" : "Kiedyś"}”</button>`}</div></section></div>`;
  },
  kartka: () => kartkaEkran(),   // plik zeszyt.js
  zeszyt: (id) => zeszytEkran(id),
  zakupy(id) { return sklepEkran(id); },
  sciaga() {
    return `<h1>Ściąga</h1><div class="dwie"><section class="panel"><h2>Ile to waży?</h2><div class="przelicz"><input class="pole" id="ileMiar" type="number" min="0" step="0.25" value="1" aria-label="Ile"><select class="pole" id="miara" aria-label="Miara"><option value="250">szklanka</option><option value="15">łyżka</option><option value="5">łyżeczka</option></select><select class="pole" id="produkt" aria-label="Produkt">${Object.keys(MIARY).map((m) => `<option>${m}</option>`).join("")}</select></div><p class="wynik" id="wynikMiary"></p><p class="cichy">Szklanka 250 ml, płaskie miary. Wartości przybliżone.</p>
      <h3 style="margin-top:26px">Kiedy mięso jest gotowe</h3><dl><dt>Drób</dt><dd>75 °C w najgrubszym miejscu</dd><dt>Mięso mielone</dt><dd>co najmniej 71 °C</dd><dt>Ryba</dt><dd>63 °C, dzieli się na płatki</dd></dl></section><section><h2>Czym zastąpić?</h2><dl>${ZAMIENNIKI.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join("")}</dl></section></div>`;
  }
};
/* NA CO MASZ OCHOTĘ: trzy propozycje do nastroju, w obu wersjach */
const OCHOTY = {
  "Coś chrupiącego": ["schabowy-dzis", "placki-kiedys", "zapiekanka-kiedys", "mielony-dzis"], "Coś kremowego": ["pomidorowa-dzis", "leniwe-kiedys", "jajka-dzis", "kogel-kiedys"], "Coś na ostro": ["nalesniki-dzis", "zurek-dzis", "bigos-dzis"],
  "Coś słodkiego": ["leniwe-dzis", "blok-dzis", "nalesniki-kiedys", "blok-kiedys"], "Obiad jak u mamy": ["schabowy-kiedys", "mielony-kiedys", "pierogi-kiedys", "zurek-kiedys"], "Zaskocz gości": ["pierogi-dzis", "ryba-dzis", "zapiekanka-dzis", "placki-dzis"], "Mam kwadrans": ["jajka-dzis", "kogel-dzis", "kompot-dzis", "kogel-kiedys"]
};
let ochota = "", ochotaNr = 0;
function ochotaHtml() {
  const l = OCHOTY[ochota], trzy = l ? Array.from({ length: Math.min(3, l.length) }, (_, i) => l[(ochotaNr + i) % l.length]) : [];
  return `<section class="ochota" id="ochota"><h2>Na co masz ochotę?</h2><div class="rzad">${Object.keys(OCHOTY).map((o) => `<button type="button" class="filtr" data-ochota="${o}" aria-pressed="${o === ochota}">${o}</button>`).join("")}</div>${trzy.length ? `<div class="ochota-dania">${trzy.map((k) => { const [id, w] = k.split("-"), v = danieO(id)[w]; return `<a href="#danie/${id}" data-wersja-talonu="${w}">${obraz(id, w)}<h3>${v.tytul}</h3><p>${v.opis}</p><small>${NAZWY[w]}, ${czas(v.czas)}</small></a>`; }).join("")}</div>${l.length > 3 ? `<button type="button" class="link" data-ochota-dalej>Pokaż inne</button>` : ""}` : ""}</section>`;
}
/* w sklepie nie kupisz pół puszki, więc sztuki zaokrąglamy w górę */
const wSklepie = (z) => ilosc(["szt.", "puszka", "pęczek"].includes(z.j) ? Math.ceil(z.ile) : z.ile, z.j);
/* porównuje przepisy z tym, co zaznaczone na półkach */
function czegoBrakuje(d, w) {
  const trzeba = [...new Set(d[w].skladniki.map((s) => produktZ(s[2]) || (d.w ? s[2].split(/,| \(/)[0] : null)).filter((p) => p && p !== "dodatki"))];   // czego nie ma na półkach, to zawsze trzeba dokupić
  return { trzeba, brak: trzeba.filter((p) => !mam.has(p)) };
}
function zTego() {
  if (!mam.size) return `<h2>Pusto?</h2><p>Kliknij to, co masz w lodówce i szafce. Tutaj od razu zobaczysz, co z tego ugotujesz.</p>`;
  const lista = [...PRZEPISY, ...odkryteDodatki("kiedys"), ...odkryteDodatki("dzis")].flatMap((d) => ["kiedys", "dzis"].filter((w) => d[w]).map((w) => ({ d, w, ...czegoBrakuje(d, w) }))).filter((x) => x.brak.length < x.trzeba.length).sort((a, b) => a.brak.length - b.brak.length || b.trzeba.length - a.trzeba.length).slice(0, 6);
  const gotowe = lista.filter((x) => !x.brak.length).length;
  return `<h2>${gotowe ? `Możesz gotować: ${gotowe}` : "Prawie masz"}</h2><p class="cichy">Zaznaczone: ${mam.size}. Soli, wody, ziół i przypraw nie liczę. <button type="button" class="link" id="oproznij">Wyczyść półki</button></p>
    <ul class="propozycje">${lista.map(({ d, w, brak }) => `<li><a class="propozycja" href="#danie/${d.id}" data-wersja-talonu="${w}"><span class="mini">${obraz(d.id, w)}</span><span><h3>${d[w].tytul}</h3><small class="${brak.length ? "brak" : "jest"}">${brak.length ? `Brakuje: ${brak.slice(0, 4).map((p) => PRODUKTY[p]?.[0] || p).join(", ")}${brak.length > 4 ? ` i jeszcze ${brak.length - 4}` : ""}` : "Masz wszystko"}</small></span></a></li>`).join("")}</ul>`;
}
/* co robi kliknięcie w kuchni */
function kliknijPrzedmiot(co, el) {
  const idz = (adres, ms) => { el.classList.add("rusz"); setTimeout(() => { location.hash = adres; }, matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : ms); };
  if (co === "lodowka" || co === "szafka") idz("polki/" + co, 260);
  if (co === "kalendarz") idz("danie/" + PRZEPISY[Math.floor(Date.now() / 864e5) % PRZEPISY.length].id, 200);
  if (co === "lampy") { const s = el.closest("svg"); s.classList.toggle("noc"); powiedz(s.classList.contains("noc") ? "Nastrojowo. Pora na kolację." : "Dzień dobry, kuchnio."); }
  if (co === "czajnik") { el.classList.add("gotuje"); for (let i = 0; i < 9; i++) ton(1500 + i * 70, .3, "sine", .02 + i * .004, i * .22); setTimeout(() => el.classList.remove("gotuje"), 3200); powiedz("Woda się gotuje. Herbata czy ramen?"); }
  if (co === "ziola") powiedz(RADY[Math.floor(Math.random() * RADY.length)]);
  if (co === "kartka") idz("kartka", 200);
  if (co === "ogrod") przejdz("ogrod", wersja === "kiedys" ? ["36%", "16%"] : ["42%", "18%"]);
  if (co === "aparat") idz("aparat", 200); if (co === "telefon") idz("dostawy", 200);
  if (co === "garnek") idz("danie/" + PRZEPISY[Math.floor(Math.random() * PRZEPISY.length)].id, 900);
  if (co === "przelacz") { ustawWersje(wersja === "kiedys" ? "dzis" : "kiedys"); pokaz(false); }
  if (co === "radio") pokazRadio(true);   // plik radio.js
}
const czas = (m) => (m < 60 ? `${m} min` : `${Math.floor(m / 60)} godz.${m % 60 ? ` ${m % 60} min` : ""}`);
const minuty = (m) => (m % 1 ? `${Math.floor(m)} min 30 s` : `${m} min`);
function przeliczMiare() { const g = $("ileMiar").value * $("miara").value / 250 * MIARY[$("produkt").value]; $("wynikMiary").textContent = `${Math.round(g)} g`; }

let przewin = 0; // na telefonie kuchnię przesuwa się palcem
function pokaz(doGory = true) {
  przewin = document.querySelector(".scena")?.scrollLeft ?? przewin;
  const [nazwa, id] = (location.hash.slice(1) || "menu").split("/");
  if (nazwa !== "gra" || doGory) graStop(); if (nazwa !== "dostawy") dostawyStop();
  $("ekran").innerHTML = (ekrany[nazwa] || ekrany.menu)(id);
  document.querySelectorAll(".pasek nav a").forEach((a) => a.classList.toggle("tu", a.hash.split("/")[0] === "#" + nazwa));
  const zostalo = zakupy.filter((z) => !z.jest).length; $("ileZakupow").hidden = !zostalo; $("ileZakupow").textContent = zostalo;
  if (nazwa === "ogrod") { const s = document.querySelector(".scena"); if (s && s.scrollWidth > s.clientWidth) s.scrollLeft = 270; }
  if (nazwa === "menu") { oznaczRadio(); const s = document.querySelector(".scena"); if (s) s.scrollLeft = przewin; }
  if (nazwa === "zeszyt") { const t = document.querySelector(".zakladki-z [aria-current]"), n = t?.parentElement; if (n) { n.scrollTop = t.offsetTop - n.offsetTop - 160; n.scrollLeft = t.offsetLeft - n.offsetLeft - 60; } }
  if (nazwa === "sciaga") przeliczMiare(); if (doGory && !(nazwa === "zeszyt" && id)) scrollTo(0, 0);
  if (nazwa === "gra" && graStan.wersja !== AKTUALIZACJE[0].nr) { graStan.wersja = AKTUALIZACJE[0].nr; graZapisz(); }
}

function dodajDoZakupow(id) {
  const d = danieO(id), v = d[wersja], mn = ile(d, wersja) / v.porcje;
  v.skladniki.filter((s) => s[0] != null && s[2] !== "woda").forEach(([q, j, nazwa, dzial]) => {
    const jest = zakupy.find((z) => z.nazwa === nazwa && z.j === j && !z.jest);
    if (jest) jest.ile += q * mn; else zakupy.push({ nazwa, j, dzial, ile: q * mn, jest: false });
  });
  pamiec.zapisz(klucz("zakupy"), zakupy); pokaz(false); powiedz("Dodano do zakupów");
}

/* ---------- 4. GOTOWANIE ---------- */
let g = null;       // { d, w, nr } podczas gotowania
let blokada = null; // żeby ekran telefonu nie gasł
async function zacznij(id) {
  if (graCos()) graj(false); pokazRadio(false);
  g = { d: danieO(id), w: wersja, nr: 0 }; document.body.classList.add("stop"); $("gotowanie").hidden = false; rysujKrok();
  try { blokada = await navigator.wakeLock?.request("screen"); } catch { /* nieobsługiwane */ }
}
function zakoncz() { g = null; blokada?.release?.(); blokada = null; window.speechSynthesis?.cancel(); $("gotowanie").hidden = true; document.body.classList.remove("stop"); pokaz(false); }
function rysujKrok() {
  const { d, w, nr } = g, v = d[w], k = v.kroki[nr], koniec = nr >= v.kroki.length, kat = Math.round((nr / v.kroki.length) * 360); window.speechSynthesis?.cancel();
  const stary = $("gotowanie").querySelector(".talerz-postep"), poprz = stary?.style.getPropertyValue("--kat") || "0deg";
  $("gotowanie").innerHTML = `<div class="got-gora"><span>${v.tytul}</span>${!koniec && "speechSynthesis" in window ? `<button type="button" class="guzik" id="czytaj">Czytaj na głos</button>` : ""}<button type="button" class="guzik" id="zamknij">Zamknij</button></div>
    <div class="got-srodek"><div class="talerz-postep" style="--kat:${poprz}"><div class="odkryte">${obraz(d.id, w)}</div></div><div class="krok">${koniec
      ? `<p class="krok-nr">Gotowe</p><h2>Smacznego!</h2><p class="opis">Jak wyszło? Oceń, a danie trafi na Twoją kartkę.</p><div class="gwiazdki">${[1, 2, 3, 4, 5].map((n) => `<button type="button" data-gwiazdki="${n}" aria-label="Ocena ${n} z 5">★</button>`).join("")}</div>`
      : `<p class="krok-nr">Krok ${nr + 1} z ${v.kroki.length}</p><h2>${k.t}</h2><p class="opis">${opisKroku(d, w, k.o)}</p>${k.m ? `<button type="button" class="guzik glowny" id="minutnik">Odlicz ${minuty(k.m)}</button>` : ""}<div class="znak"><b>Po czym poznasz</b>${k.z}</div>${k.r ? `<button type="button" class="guzik" id="ratunku">Ratunku!</button><div class="ratunek" id="ratunek" hidden>${k.r}</div>` : ""}`}</div></div>
    <div class="got-dol"><button type="button" class="guzik" id="wstecz" ${nr ? "" : "disabled style='opacity:.35'"}>Wstecz</button>${koniec ? `<button type="button" class="guzik glowny" id="zamknij2">Wróć do przepisu</button>` : `<button type="button" class="guzik glowny" id="dalej">${nr === v.kroki.length - 1 ? "Podaję do stołu" : "Zrobione, dalej"}</button>`}</div>`;
  requestAnimationFrame(() => requestAnimationFrame(() => $("gotowanie").querySelector(".talerz-postep")?.style.setProperty("--kat", kat + "deg")));
  $("gotowanie").scrollTop = 0; $("dalej")?.focus({ preventScroll: true });
}
function krok(o) { const max = g.d[g.w].kroki.length; g.nr = Math.max(0, Math.min(max, g.nr + o)); rysujKrok(); }
function czytajNaGlos() {
  const k = g.d[g.w].kroki[g.nr], t = new SpeechSynthesisUtterance(`${k.t}. ${opisKroku(g.d, g.w, k.o).replace(/<[^>]+>/g, "").replace(/ g /g, " gramów ").replace(/ ml /g, " mililitrów ")} Po czym poznasz: ${k.z}`);
  t.lang = "pl-PL"; t.rate = .95; speechSynthesis.cancel(); speechSynthesis.speak(t);
}

/* ---------- 5. MINUTNIKI (kilka naraz) ---------- */
let minutniki = [], dzwiek = null;
function nowyMinutnik(nazwa, min) { dzwiek ||= new (window.AudioContext || window.webkitAudioContext)(); dzwiek.resume?.(); minutniki.push({ nazwa, koniec: Date.now() + min * 60000, zadzwonil: 0 }); tykaj(); }
function dzwon() { if (!dzwiek) return; [0, .22, .44].forEach((o) => { const n = dzwiek.createOscillator(), v = dzwiek.createGain(); n.frequency.value = 880; v.gain.setValueAtTime(.25, dzwiek.currentTime + o); v.gain.exponentialRampToValueAtTime(.001, dzwiek.currentTime + o + .2); n.connect(v).connect(dzwiek.destination); n.start(dzwiek.currentTime + o); n.stop(dzwiek.currentTime + o + .2); }); navigator.vibrate?.([200, 100, 200]); }
function tykaj() {
  if (!minutniki.length && !$("minutniki").children.length) return;
  $("minutniki").innerHTML = minutniki.map((m, i) => { const s = Math.max(0, Math.ceil((m.koniec - Date.now()) / 1000)); if (!s && m.zadzwonil++ % 3 === 0 && m.zadzwonil < 40) dzwon(); return `<div class="minutnik${s ? "" : " koniec"}"><span>${m.nazwa}</span><b>${s ? `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}` : "Już!"}</b><button type="button" data-stop="${i}">${s ? "Usuń" : "OK"}</button></div>`; }).join("");
}
setInterval(tykaj, 1000);

/* ---------- 6. START I KLIKNIĘCIA ---------- */
document.addEventListener("click", (e) => {
  const cel = e.target.closest("[data-cel]"); if (cel) return kliknijPrzedmiot(cel.dataset.cel, cel);
  const b = e.target.closest("button, a"); if (!b) return; const x = b.dataset;
  if (x.ustaw && x.ustaw !== wersja && (z || D)) return powiedz("Najpierw skończ tę zmianę, potem zmienisz kuchnię"); if (x.ustaw) { ustawWersje(x.ustaw); if (!g && !z) pokaz(false); }
  if (x.wersjaTalonu) ustawWersje(x.wersjaTalonu);
  if (x.ochota != null || x.ochotaDalej != null) { if (x.ochota != null) { ochota = x.ochota === ochota ? "" : x.ochota; ochotaNr = 0; } else ochotaNr++; $("ochota").outerHTML = ochotaHtml(); }
  if (x.mam) { mam.has(x.mam) ? mam.delete(x.mam) : mam.add(x.mam); pamiec.zapisz(klucz("mam"), [...mam]); b.setAttribute("aria-pressed", mam.has(x.mam)); $("zTego").innerHTML = zTego(); }
  if (b.id === "oproznij") { mam.clear(); pamiec.zapisz(klucz("mam"), []); pokaz(false); }
  if (x.filtr) { filtr = x.filtr; pokaz(false); }
  if (x.porcje) { const d = danieO(location.hash.split("/")[1]); porcje[d.id + wersja] = Math.max(1, Math.min(60, ile(d, wersja) + +x.porcje)); pokaz(false); }
  if (x.dokup) dodajDoZakupow(x.dokup);
  if (x.gotuj) zacznij(x.gotuj);
  if (x.stop) { minutniki.splice(+x.stop, 1); tykaj(); }
  if (x.gwiazdki) { ugotowane[`${g.d.id}-${g.w}`] = +x.gwiazdki; pamiec.zapisz("ugotowane", ugotowane); document.querySelectorAll("[data-gwiazdki]").forEach((s) => s.classList.toggle("pelna", +s.dataset.gwiazdki <= +x.gwiazdki)); powiedz("Pieczątka przybita"); }
  const id = b.id;
  if (id === "dalej") krok(1); if (id === "wstecz") krok(-1); if (id === "zamknij" || id === "zamknij2") zakoncz(); if (id === "czytaj") czytajNaGlos();
  if (id === "ratunku") { $("ratunek").hidden = false; b.hidden = true; }
  if (id === "minutnik") { const k = g.d[g.w].kroki[g.nr]; nowyMinutnik(k.t, k.m); b.textContent = "Odliczam"; b.disabled = true; }
  if (id === "drukuj") print(); if (id === "wyczysc") { zakupy = []; pamiec.zapisz(klucz("zakupy"), zakupy); pokaz(); }
  if (id === "kopiuj") navigator.clipboard?.writeText(zakupy.filter((z) => !z.jest).map((z) => `- ${z.nazwa}: ${wSklepie(z)}`).join("\n")).then(() => powiedz("Skopiowano listę"), () => powiedz("Nie udało się skopiować"));
});
document.addEventListener("input", (e) => {
  const o = e.target; if (o.closest(".porownanie")) o.closest(".porownanie").style.setProperty("--p", o.value + "%");
  if (o.dataset.kupione) { zakupy[o.dataset.kupione].jest = o.checked; pamiec.zapisz(klucz("zakupy"), zakupy); const n = zakupy.filter((z) => !z.jest).length; $("ileZakupow").hidden = !n; $("ileZakupow").textContent = n; }
  if (["ileMiar", "miara", "produkt"].includes(o.id)) przeliczMiare();
});
document.addEventListener("keydown", (e) => { const cel = e.target.closest?.("[data-cel]"); if (cel && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); kliknijPrzedmiot(cel.dataset.cel, cel); } if (!g) return; if (e.key === "ArrowRight") krok(1); if (e.key === "ArrowLeft") krok(-1); if (e.key === "Escape") zakoncz(); });
document.addEventListener("visibilitychange", async () => { if (g && !document.hidden) try { blokada = await navigator.wakeLock?.request("screen"); } catch { /* nieobsługiwane */ } });
addEventListener("hashchange", () => { if (g) zakoncz(); pokaz(); });
ustawWersje(wersja); pokaz();
