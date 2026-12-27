/* SKLEP (pieniądze na niby, z kasy baru)
   Kiedyś: sklep spożywczy z kolejką (złotówki i kartki) oraz stoisko dewizowe (bony).
   Dziś: market z koszykiem, promocjami i kasą samoobsługową.
   Zakupy trafiają do spiżarni baru i na półki „Co masz w domu?”. */
const ALEJKI = {
  "Warzywa i owoce": ["pomidory", "ogorek", "salata", "kapusta", "marchew", "pietruszka", "buraki", "pieczarki", "awokado", "ziemniaki", "cebula", "czosnek", "cytryna", "pomarancza", "jablko", "banan", "owoce"],
  "Nabiał": ["jajka", "mleko", "maslo", "smietana", "kefir", "twarog", "ser", "mozzarella", "feta", "mascarpone"],
  "Mięso i ryby": ["mieso", "schab", "kielbasa", "boczek", "ryba", "losos"],
  "Pieczywo": ["bulka", "bagietka", "tortilla"],
  "Suche i przetwory": ["maka", "cukier", "ryz", "makaron", "komosa", "tarta", "olej", "ocet", "soja", "bulion", "koncentrat", "fasola", "ciecierzyca", "groszek", "majonez", "zakwas", "nori", "dodatki"],
  "Słodkie i kawa": ["czekolada", "kakao", "kawa", "herbatniki", "orzechy", "sliwki", "mlekoP", "mlekoS"]
};
SKLADNIKI.dodatki = () => `<ellipse cx="50" cy="86" rx="38" ry="4" fill="#0002"/>${[[14, "#b5442a"], [39, "#6b8f3a"], [64, "#d9a02e"]].map(([x, k]) => `<rect x="${x}" y="38" width="22" height="48" rx="4" fill="#eaf1ee"/><rect x="${x + 2}" y="52" width="18" height="32" rx="3" fill="${k}"/><rect x="${x - 1}" y="28" width="24" height="12" rx="3" fill="#14241d"/><rect x="${x + 2}" y="60" width="18" height="12" fill="#fbf6e2"/>`).join("")}`;
const nazwaP = (p) => (p === "dodatki" ? "przyprawy i dodatki" : PRODUKTY[p][0]);
/* czego w PRL na zwykłej półce nie było */
const TYLKO_DZIS = ["awokado", "mozzarella", "feta", "mascarpone", "losos", "tortilla", "komosa", "soja", "ciecierzyca", "nori"];
const DEWIZOWE = ["kawa", "czekolada", "kakao", "orzechy", "pomarancza", "banan", "cytryna", "losos", "jajka", "maslo", "cukier", "maka", "mieso", "schab", "kielbasa", "boczek"];
const PRL = Object.values(ALEJKI).flat().filter((p) => !TYLKO_DZIS.includes(p) && !["kawa", "pomarancza", "banan"].includes(p));
const MOWI = {
  hej: ["Towar jest, tylko nie ma czego.", "Proszę szybciej, inni czekają.", "Kto następny? No, słucham.", "Remanent był wczoraj. Dziś mam humor."],
  kup: ["Pakuję w papier. Torebki się skończyły.", "Drobne poproszę.", "Ostatnie. To się nazywa szczęście.", "Smacznego. I nikomu nie mówić, że było."],
  brak: ["Nie ma i nie wiadomo, kiedy będzie.", "Było. Rano.", "To rzucą w piątek. Może.", "Panie kochany, za tym to ludzie od piątej stoją."],
  kartka: ["A kartka gdzie?", "Bez kartki to ja mogę pokazać, a nie sprzedać."], zl: ["Na zeszyt nie daję.", "Za mało pieniędzy."], ocet: ["Ocet zawsze jest. Ocet będzie zawsze."]
};
graStan.bony ??= 3; graStan.sklep ??= { towar: null, dostawa: 0 }; if (!graStan.portfel) { graStan.portfel = true; graStan.zl += 60; }
let pani = "", koszyk = {}, alejka = "Warzywa i owoce", kolejka = null, kasaS = null;
const liczbaDnia = () => Number(dzisData().replace(/-/g, "")), kursBonu = () => 9 + liczbaDnia() % 5;
const cenaBon = (id) => (DROGIE.includes(id) ? 3 : 2), odmienBon = (n) => (n === 1 ? "bon" : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? "bony" : "bonów");
const promocje = () => { const r = losowe(liczbaDnia() % 99991 + 7), w = Object.values(ALEJKI).flat(); return new Set(Array.from({ length: 7 }, () => w[Math.floor(r() * w.length)])); };
const cenaDzis = (id, zKuponem) => Math.max(1, Math.round(Math.round((DROGIE.includes(id) ? 8 : 4) * 1.5) * (promocje().has(id) ? .7 : 1) * (zKuponem ? .5 : 1)));
const naLiscie = () => new Set(zakupy.filter((x) => !x.jest).map((x) => produktZ(x.nazwa)).filter(Boolean));
function dostawa(pierwsza) {
  const t = pierwsza ? {} : { ...graStan.sklep.towar }, nowe = tasuj(PRL.filter((p) => p !== "ocet")).slice(0, pierwsza ? 15 : 7); nowe.forEach((p) => { t[p] = (t[p] || 0) + 1 + Math.floor(Math.random() * 2); }); t.ocet = 9;
  graStan.sklep.towar = t; graStan.sklep.dostawa++; graZapisz(); return nowe;
}
function doDomu(id, ile = 1) { if (id !== "dodatki") graStan.magazyn[id] = zostalo(id) + PACZKA * ile; graZapisz(); mam.add(id); pamiec.zapisz(klucz("mam"), [...mam]); zakupy.forEach((x) => { if (!x.jest && produktZ(x.nazwa) === id) x.jest = true; }); pamiec.zapisz(klucz("zakupy"), zakupy); }

/* ---------- EKRANY ---------- */
function sklepEkran(co) {
  const w = wersja, zak = (h, t, tu) => `<a class="filtr" href="#zakupy${h}" ${tu ? 'aria-current="page"' : ""}>${t}</a>`, ile = zakupy.filter((x) => !x.jest).length;
  const zakladki = `<div class="rzad zakladki">${zak("", w === "kiedys" ? "Sklep spożywczy" : "Market", !co)}${w === "kiedys" ? zak("/dewizy", "Stoisko dewizowe", co === "dewizy") : ""}${zak("/lista", `Moja lista${ile ? ` (${ile})` : ""}`, co === "lista")}</div>`;
  if (co === "lista") return `<h1>Moja lista</h1>${zakladki}${listaZakupow()}`;
  return w === "kiedys" ? sklepPrl(zakladki, co === "dewizy") : market(zakladki);
}
const portfel = (dew) => `<div class="portfel"><span><b>${graStan.zl} zł</b> w kasie baru</span>${dew ? `<span><b>${graStan.bony}</b> ${odmienBon(graStan.bony)}</span>` : ""}<a href="#gra">Zarób w barze</a></div>`;
function sklepPrl(zakladki, dew) {
  if (!graStan.sklep.towar) dostawa(true); pani ||= los(MOWI.hej); const T = graStan.sklep.towar, L = naLiscie();
  if (kolejka) return `<h1>Kolejka</h1>${zakladki}${kolejkaHtml()}`;
  const polka = (p) => {
    const n = dew ? 9 : T[p] || 0, kart = !dew && NA_KARTKI.includes(p), c = dew ? cenaBon(p) : cena(p, "kiedys");
    return `<li><button type="button" class="towar${n ? "" : " nie-ma"}" data-sklep="${dew ? "dew" : "prl"}" data-co="${p}">${produktRys(p)}<span class="cenowka"><b>${nazwaP(p)}</b>${n ? `${dew ? `${c} ${odmienBon(c)}` : `${c} zł`}${kart ? `<i class="${maKartke(p) ? "ma" : ""}">${maKartke(p) ? `+ kartka (masz ${maKartke(p)})` : "+ kartka"}</i>` : ""}` : "<em>Brak</em>"}</span>${L.has(p) ? '<mark>Na liście</mark>' : ""}</button></li>`;
  };
  const lista = dew ? DEWIZOWE : [...PRL].sort((a, b) => !!T[b] - !!T[a]);
  return `<h1>${dew ? "Stoisko dewizowe" : "Sklep spożywczy"}</h1>${zakladki}${portfel(true)}
    <section class="sklep-prl${dew ? " dewizy" : ""}"><div class="szyld-s">${dew ? "DEWIZY" : "SPOŻYWCZY"}</div><div class="lada-s"><div class="pani">${osoba(dew ? "trwala okulary" : "kok okulary", .5, 4)}</div><p class="chmurka-s" id="pani">${dew ? "Dzień dobry. Tylko za bony. Pachnie Zachodem, prawda?" : pani}</p>
      ${dew ? `<div class="cinkciarz"><p><b>Pan w płaszczu szepcze:</b> bony kupić, sprzedać? Dziś po ${kursBonu()} zł.</p><div class="rzad"><button type="button" class="guzik" data-sklep="wymien" data-co="1" ${graStan.zl < kursBonu() ? "disabled" : ""}>Kup 1 bon</button><button type="button" class="guzik" data-sklep="wymien" data-co="5" ${graStan.zl < kursBonu() * 5 ? "disabled" : ""}>Kup 5 bonów</button></div></div>` : `<div class="cinkciarz"><p><b>Pusto na półkach?</b> Stań w kolejce, może coś rzucą.</p><button type="button" class="guzik glowny" data-sklep="kolejka">Stań w kolejce</button></div>`}</div>
      <ul class="polki-s">${lista.map(polka).join("")}</ul></section>
    <p class="cichy">Paczka to ${PACZKA} porcje do baru. Pieniądze są na niby. Zakupy trafiają do spiżarni baru i do <a href="#polki/lodowka">Twojej lodówki</a>.</p>`;
}
function kolejkaHtml() {
  const k = kolejka; return `<section class="kolejka"><p class="gra-wstep">${k.koniec ? "Rzucili towar!" : k.wpych ? "Ktoś się wpycha." : `Przed Tobą: ${k.zostalo}. Nikt nie wie po co, ale stoją.`}</p><div class="ludzie">${k.ludzie.slice(k.ludzie.length - k.zostalo).map(([c, z0]) => osoba(c, .5, z0)).join("")}</div>
    ${k.koniec ? `<div class="rzucili">${k.nowe.map((p) => `<span>${produktRys(p)}<b>${nazwaP(p)}</b></span>`).join("")}</div><button type="button" class="guzik glowny" data-sklep="po-kolejce">Do lady</button>` : k.wpych ? `<p class="wpych">„Ja tylko na chwilkę, dziecko w domu płacze”.</p><div class="rzad srodek"><button type="button" class="guzik" data-sklep="wpusc">Wpuść</button><button type="button" class="guzik" data-sklep="nie-wpusc">Tu jest kolejka!</button></div>` : `<div class="rzad srodek"><button type="button" class="guzik" data-sklep="wyjdz">Zrezygnuj</button></div>`}</section>`;
}
function market(zakladki) {
  const L = naLiscie(), P = promocje(), poz = Object.entries(koszyk), sztuk = poz.reduce((a, [, n]) => a + n, 0);
  if (kasaS) return `<h1>Kasa samoobsługowa</h1>${zakladki}${kasaHtml()}`;
  return `<h1>Market</h1>${zakladki}${portfel(false)}<div class="market"><section><div class="rzad alejki">${Object.keys(ALEJKI).map((a) => `<button type="button" class="filtr" data-sklep="alejka" data-co="${a}" aria-pressed="${a === alejka}">${a}</button>`).join("")}</div>
      <ul class="regal">${ALEJKI[alejka].map((p) => `<li>${P.has(p) ? "<mark>−30%</mark>" : ""}${L.has(p) ? '<mark class="z-listy">Na liście</mark>' : ""}${produktRys(p)}<b>${nazwaP(p)}</b><span>${P.has(p) ? `<s>${Math.round((DROGIE.includes(p) ? 8 : 4) * 1.5)} zł</s> ` : ""}${cenaDzis(p)} zł</span><div class="ile"><button type="button" data-sklep="minus" data-co="${p}" aria-label="Mniej: ${nazwaP(p)}" ${koszyk[p] ? "" : "disabled"}>−</button><i>${koszyk[p] || 0}</i><button type="button" data-sklep="plus" data-co="${p}" aria-label="Więcej: ${nazwaP(p)}">+</button></div></li>`).join("")}</ul></section>
    <aside class="koszyk"><h2>Koszyk</h2>${poz.length ? `<ul>${poz.map(([p, n]) => `<li>${produktRys(p)}<span>${nazwaP(p)}${n > 1 ? ` × ${n}` : ""}${maKartke(p) ? "<small>Kupon −50% na jedną sztukę</small>" : ""}</span><b>${sumaPoz(p, n)} zł</b></li>`).join("")}</ul><p class="razem"><span>Razem</span><b>${sumaKoszyka()} zł</b></p><button type="button" class="guzik glowny" data-sklep="do-kasy" ${sumaKoszyka() > graStan.zl ? "disabled" : ""}>${sumaKoszyka() > graStan.zl ? "Za mało pieniędzy" : "Do kasy"}</button><button type="button" class="link" data-sklep="oproznij">Opróżnij koszyk</button>` : `<p>Pusty. Dodaj coś plusem.</p>${L.size ? `<button type="button" class="guzik" data-sklep="z-listy">Weź wszystko z listy</button>` : ""}`}</aside></div>
    <p class="cichy">Pieniądze są na niby. Zakupy trafiają do spiżarni baru i do <a href="#polki/lodowka">Twojej lodówki</a>.</p>`;
}
const sumaPoz = (p, n) => cenaDzis(p) * n - (maKartke(p) ? cenaDzis(p) - cenaDzis(p, true) : 0), sumaKoszyka = () => Object.entries(koszyk).reduce((a, [p, n]) => a + sumaPoz(p, n), 0);
function kasaHtml() {
  const k = kasaS, reszta = k.poz.slice(k.nr), suma = k.poz.slice(0, k.nr).reduce((a, x) => a + x.c, 0);
  const paragon = `<div class="paragon"><b>MARKET U HELI</b><small>${new Date().toLocaleString("pl-PL", { dateStyle: "short", timeStyle: "short" })}</small><ul>${k.poz.slice(0, k.nr).map((x) => `<li><span>${nazwaP(x.p)}${x.n > 1 ? ` ${x.n} szt.` : ""}</span><i>${x.c},00</i></li>`).join("")}</ul><p><span>SUMA PLN</span><b>${suma},00</b></p>${k.koniec ? "<small>Zapłacono. Pieniądze na niby.<br>Dziękujemy i zapraszamy ponownie.</small>" : ""}</div>`;
  return `<section class="kasa-s"><div class="tasma">${k.koniec ? `<h2>Zapłacone</h2><p>Wszystko jest już w spiżarni i w lodówce.</p><div class="rzad srodek"><a class="guzik glowny" href="#polki/lodowka">Co z tego ugotuję?</a><button type="button" class="guzik" data-sklep="koniec-kasy">Wróć do sklepu</button></div>` : k.alarm ? `<h2>Nieoczekiwany przedmiot w strefie pakowania</h2><p>Proszę czekać na obsługę. Albo ją zawołać.</p><button type="button" class="guzik glowny duzy" data-sklep="obsluga">Halo, proszę pani!</button>` : reszta.length ? `<div class="na-tasmie">${reszta.slice(0, 5).map((x) => `<span>${produktRys(x.p)}</span>`).join("")}</div><p>Zostało do zeskanowania: ${reszta.length}</p><button type="button" class="guzik glowny duzy" data-sklep="skanuj">Skanuj</button>` : `<h2>Do zapłaty: ${suma} zł</h2><button type="button" class="guzik glowny duzy" data-sklep="zaplac">Zapłać</button><button type="button" class="link" data-sklep="koniec-kasy">Wróć do sklepu</button>`}</div>${paragon}</section>`;
}

/* ---------- LISTA ---------- */
function listaZakupow() {
    if (!zakupy.length) return `<p>Lista jest pusta. Otwórz danie i kliknij „Dodaj do zakupów”.</p><a class="guzik glowny" href="#menu">Wybierz danie</a>`;
    const dzialy = [...new Set(zakupy.map((z) => z.dzial))];
    return `<div class="rzad" style="margin-top:20px"><button type="button" class="guzik" id="kopiuj">Skopiuj listę</button><button type="button" class="guzik" id="drukuj">Drukuj</button><button type="button" class="guzik" id="wyczysc">Wyczyść</button></div>${dzialy.map((dz) => `<section class="dzial"><h3>${dz}</h3><ul class="skladniki">${zakupy.map((z, i) => z.dzial === dz ? `<li><label><input type="checkbox" data-kupione="${i}" ${z.jest ? "checked" : ""}><span>${z.nazwa}</span><b>${wSklepie(z)}</b></label></li>` : "").join("")}</ul></section>`).join("")}`;
  }

/* ---------- DZIAŁANIE ---------- */
const odswiezSklep = () => { const el = document.activeElement?.dataset, s = el?.sklep, c = el?.co; pokaz(false); if (s) document.querySelector(`[data-sklep="${s}"]${c ? `[data-co="${c}"]` : ""}:not(:disabled)`)?.focus({ preventScroll: true }); };
function krokKolejki() {
  if (!kolejka || kolejka.wpych || kolejka.koniec) return;
  if (!location.hash.startsWith("#zakupy") || wersja !== "kiedys") { stopKolejka(); return; }
  if (!kolejka.bylo && kolejka.zostalo === 3) { kolejka.bylo = kolejka.wpych = true; ton(330, .2, "triangle"); }
  else if (--kolejka.zostalo <= 0) { kolejka.koniec = true; kolejka.nowe = dostawa(false); clearInterval(kolejka.t); fanfara(); } else ton(520, .08, "sine", .05);
  pokaz(false);
}
function stopKolejka() { if (kolejka) clearInterval(kolejka.t); kolejka = null; }
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-sklep]"); if (!b || b.disabled) return; const a = b.dataset.sklep, p = b.dataset.co;
  if (a === "prl") {
    if (!graStan.sklep.towar[p]) { pani = los(MOWI.brak); ton(196, .2, "sawtooth", .04); }
    else { const co = moznaKupic(p, "kiedys"); if (co) { pani = los(MOWI[co]); ton(196, .2, "sawtooth", .04); } else { graStan.zl -= cena(p, "kiedys"); if (NA_KARTKI.includes(p)) graStan.kartki[p]--; if (p !== "ocet") graStan.sklep.towar[p]--; doDomu(p); pani = los(p === "ocet" ? MOWI.ocet : MOWI.kup); ton(880, .1, "triangle"); ton(1175, .15, "triangle", .1, .08); } }
  }
  if (a === "dew") { if (graStan.bony < cenaBon(p)) powiedz("Za mało bonów. Pan w płaszczu stoi obok."); else { graStan.bony -= cenaBon(p); doDomu(p); powiedz(`Kupione za bony: ${nazwaP(p)}`); ton(1047, .2, "triangle"); } }
  if (a === "wymien" && graStan.zl >= kursBonu() * +p) { graStan.zl -= kursBonu() * +p; graStan.bony += +p; graZapisz(); powiedz("Tylko proszę cicho. Nikt nic nie widział."); }
  if (a === "kolejka") { const l = 5 + Math.floor(Math.random() * 3); kolejka = { zostalo: l, ludzie: tasuj(KLIENCI.kiedys.map((k) => k[1])).slice(0, l + 1).map((c, i) => [c, i * 7 + 3]) }; while (kolejka.ludzie.length < l + 1) kolejka.ludzie.push(["beret", 5]); kolejka.t = setInterval(krokKolejki, 1100); }
  if (a === "wpusc") { kolejka.wpych = false; kolejka.zostalo++; const k = los(NA_KARTKI); if (Math.random() < .6) { graStan.kartki[k] = maKartke(k) + 1; graZapisz(); powiedz(`„Dobry z Ciebie człowiek!” Dostajesz kartkę: ${PRODUKTY[k][0]}`); } else powiedz("Nawet nie podziękował."); }
  if (a === "nie-wpusc") { kolejka.wpych = false; powiedz("Kolejka kiwa głowami z uznaniem."); }
  if (a === "wyjdz" || a === "po-kolejce") { if (a === "po-kolejce") pani = "No, rzucili. Brać i nie marudzić."; stopKolejka(); }
  if (a === "alejka") alejka = p; if (a === "plus") koszyk[p] = Math.min(9, (koszyk[p] || 0) + 1); if (a === "minus") { if (!--koszyk[p]) delete koszyk[p]; } if (a === "oproznij") koszyk = {};
  if (a === "z-listy") naLiscie().forEach((x) => { if (Object.values(ALEJKI).flat().includes(x)) koszyk[x] = 1; });
  if (a === "do-kasy" && sumaKoszyka() <= graStan.zl) { const poz = Object.entries(koszyk).map(([x, n]) => ({ p: x, n, c: sumaPoz(x, n) })); kasaS = { poz, nr: 0, psikus: poz.length > 1 ? 1 + Math.floor(Math.random() * (poz.length - 1)) : -1 }; }
  if (a === "skanuj") { kasaS.nr++; ton(1400, .09, "square", .05); if (kasaS.nr === kasaS.psikus) { kasaS.alarm = true; ton(260, .5, "square", .04, .15); } }
  if (a === "obsluga") { kasaS.alarm = false; powiedz("Pani z obsługi machnęła kartą. Można dalej."); }
  if (a === "zaplac") { const s = kasaS.poz.reduce((x, y) => x + y.c, 0); if (s <= graStan.zl) { graStan.zl -= s; kasaS.poz.forEach((x) => { if (maKartke(x.p)) graStan.kartki[x.p]--; doDomu(x.p, x.n); }); koszyk = {}; kasaS.koniec = true; fanfara(); } }
  if (a === "koniec-kasy") kasaS = null;
  odswiezSklep();
});
