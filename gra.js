/* GRA: PROWADZISZ BAR MLECZNY
   1. Dane (dania, klienci, ulepszenia)   2. Stan gry   3. Ekrany   4. Klienci   5. Minigry   6. Pętla czasu */

/* ---------- 1. DANE ---------- */
/* Każde danie to kilka minigier: kroj, smaz (też gotuj i piecz), mieszaj, lej. Pierwszą zawsze jest wybór składników. */
const ETAPY = {
  "pierogi-kiedys": [["mieszaj", "Wyrób ciasto"], ["kroj", "Wykrój kółka"], ["smaz", "Zrumień skwarki", "Zdejmij"]],
  "pierogi-dzis": [["lej", "Dopraw ryż octem"], ["kroj", "Pokrój łososia"], ["kroj", "Pokrój rolkę sushi"]],
  "schabowy-kiedys": [["smaz", "Usmaż pierwszą stronę", "Odwróć"], ["smaz", "Usmaż drugą stronę", "Zdejmij"], ["kroj", "Pokrój ogórka na mizerię"]],
  "schabowy-dzis": [["lej", "Zalej schab kefirem"], ["smaz", "Usmaż w panko", "Zdejmij"], ["kroj", "Pokrój kotlet w paski"]],
  "zurek-kiedys": [["kroj", "Pokrój kiełbasę"], ["lej", "Wlej zakwas"], ["mieszaj", "Mieszaj, żeby nie było grudek"]],
  "zurek-dzis": [["smaz", "Upiecz schab", "Wyjmij"], ["kroj", "Pokrój dymkę"], ["lej", "Wlej bulion"]],
  "nalesniki-kiedys": [["mieszaj", "Wymieszaj ciasto"], ["lej", "Wlej ciasto na patelnię"], ["smaz", "Zrumień naleśnik", "Zdejmij"]],
  "nalesniki-dzis": [["kroj", "Poszatkuj kapustę"], ["smaz", "Usmaż mięso", "Zdejmij"], ["lej", "Skrop limonką"]],
  "bigos-kiedys": [["kroj", "Poszatkuj kapustę"], ["smaz", "Zrumień mięso", "Zdejmij"], ["mieszaj", "Mieszaj od dna"]],
  "bigos-dzis": [["smaz", "Upiecz kapustę", "Wyjmij"], ["kroj", "Pokrój grzyby"], ["mieszaj", "Duś i mieszaj"]],
  "kompot-kiedys": [["mieszaj", "Rozpuść cukier"], ["lej", "Nalej kompotu do szklanki"]],
  "kompot-dzis": [["lej", "Nalej mleka"], ["lej", "Wlej espresso"]],
  "jajka-kiedys": [["smaz", "Ugotuj jajka na twardo", "Wyjmij"], ["kroj", "Pokrój rzodkiewki"], ["lej", "Polej majonezem"]],
  "jajka-dzis": [["smaz", "Usmaż jajko sadzone", "Zdejmij"], ["kroj", "Pokrój chleb"], ["lej", "Skrop oliwą"]],
  "pomidorowa-kiedys": [["smaz", "Podsmaż koncentrat", "Zdejmij"], ["lej", "Wlej rosół"], ["mieszaj", "Zahartuj śmietanę"]],
  "pomidorowa-dzis": [["smaz", "Upiecz pomidory do karmelu", "Wyjmij"], ["mieszaj", "Zmiksuj krem"], ["lej", "Skrop zieloną oliwą"]],
  "zapiekanka-kiedys": [["kroj", "Pokrój pieczarki"], ["smaz", "Zapiecz ser", "Wyjmij"], ["lej", "Zygzak z ketchupu"]],
  "zapiekanka-dzis": [["mieszaj", "Wyrób ciasto"], ["lej", "Rozlej sos pomidorowy"], ["smaz", "Upiecz pizzę", "Wyjmij"]],
  "mielony-kiedys": [["mieszaj", "Wyrób masę"], ["smaz", "Usmaż pierwszą stronę", "Odwróć"], ["smaz", "Usmaż drugą stronę", "Zdejmij"]],
  "mielony-dzis": [["kroj", "Pokrój ziemniaki na frytki"], ["smaz", "Usmaż kotlet", "Zdejmij"], ["lej", "Nalej ketchupu do miseczki"]],
  "placki-kiedys": [["mieszaj", "Wymieszaj masę"], ["lej", "Wlej olej na patelnię"], ["smaz", "Usmaż na chrupko", "Zdejmij"]],
  "placki-dzis": [["smaz", "Usmaż duży placek", "Odwróć"], ["kroj", "Pokrój ogórka"], ["lej", "Nałóż śmietanę"]],
  "leniwe-kiedys": [["mieszaj", "Zagnieć ciasto"], ["kroj", "Pokrój na kluski"], ["smaz", "Zrumień bułkę tartą", "Zdejmij"]],
  "leniwe-dzis": [["mieszaj", "Wymieszaj ser"], ["smaz", "Upiecz sernik", "Wyjmij"], ["lej", "Polej malinami"]],
  "ryba-kiedys": [["kroj", "Pokrój marchew"], ["smaz", "Usmaż rybę", "Zdejmij"], ["mieszaj", "Wymieszaj warzywa"]],
  "ryba-dzis": [["kroj", "Pokrój łososia"], ["kroj", "Pokrój marchew w słupki"], ["lej", "Dodaj sos sojowy"]],
  "fasolka-kiedys": [["kroj", "Pokrój kiełbasę"], ["smaz", "Wytop boczek", "Zdejmij"], ["mieszaj", "Wymieszaj w garnku"]],
  "fasolka-dzis": [["smaz", "Upiecz ciecierzycę", "Wyjmij"], ["kroj", "Poszatkuj kapustę"], ["lej", "Polej sosem tahini"]],
  "kogel-kiedys": [["mieszaj", "Ucieraj żółtka"], ["mieszaj", "Ucieraj, aż zbieleją"], ["lej", "Dosyp kakao"]],
  "kogel-dzis": [["mieszaj", "Zmiksuj owoce"], ["kroj", "Pokrój banana"]],
  "blok-kiedys": [["smaz", "Rozpuść masło z kakao", "Zdejmij"], ["mieszaj", "Wmieszaj mleko w proszku"], ["kroj", "Pokrój blok"]],
  "blok-dzis": [["smaz", "Rozpuść czekoladę", "Zdejmij"], ["mieszaj", "Wmieszaj mąkę"], ["smaz", "Upiecz brownie", "Wyjmij"]]
};
/* DWIE OSOBNE GRY: każda kuchnia ma swój kalendarz, kasę, spiżarnię, bar i zapis.
   graStan.d to numer dnia: 1 = 1 stycznia pierwszego roku, 365 = 31 grudnia, 366 = 1 stycznia drugiego roku i tak dalej, bez końca.
   Każdy dzień ma też numer scenariusza (nr): 1–5 i nieparzyste od 11 to Kiedyś, 6–10 i parzyste od 12 to Dziś. Zwykły dzień to 100000 + d (Kiedyś) albo 200000 + d (Dziś), a nocne zmiany to 300001 i 400001. */
const KOLEJ = { kiedys: [1, 2, 3, 4, 5, ...Array.from({ length: 12 }, (_, i) => 11 + i * 2)], dzis: [6, 7, 8, 9, 10, ...Array.from({ length: 12 }, (_, i) => 12 + i * 2)] };
const epoka = (nr) => (nr >= 1000 ? Math.floor(nr / 100000) % 2 : nr > 10 ? nr % 2 : nr <= 5) ? "kiedys" : "dzis";
const BEZ = { kiedys: 100000, dzis: 200000 }, NOC = { kiedys: 300001, dzis: 400001 };
const DNI_M = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31], MIES_D = ["stycznia", "lutego", "marca", "kwietnia", "maja", "czerwca", "lipca", "sierpnia", "września", "października", "listopada", "grudnia"];
const dataNaDzien = (d, m) => DNI_M.slice(0, m - 1).reduce((a, b) => a + b, 0) + d; // 2 lutego -> 33
const rokNr = (d) => Math.floor((d - 1) / 365) + 1, dataDnia = (d) => { let x = (d - 1) % 365 + 1, m = 0; while (x > DNI_M[m]) x -= DNI_M[m++]; return [x, m, rokNr(d)]; };
const dataTekst = (d) => { const [x, m, r] = dataDnia(d); return `${x} ${MIES_D[m]}${r > 1 ? `, rok ${r}` : ""}`; };
/* daty dwunastu dużych dni (wpisy ROK w pliku rok.js) */
const DATY = { kiedys: [[21, 1], [12, 2], [8, 3], [6, 4], [1, 5], [1, 6], [15, 7], [22, 8], [1, 9], [10, 10], [29, 11], [24, 12]], dzis: [[7, 1], [14, 2], [21, 3], [3, 4], [2, 5], [26, 6], [20, 7], [15, 8], [19, 9], [31, 10], [11, 11], [31, 12]] };
const DUZE = Object.fromEntries(["kiedys", "dzis"].map((e) => [e, Object.fromEntries(DATY[e].map(([d, m], i) => [dataNaDzien(d, m), KOLEJ[e][5 + i]]))]));
const poziom = (nr) => (nr >= 1000 ? nr % 100000 : KOLEJ[epoka(nr)].indexOf(nr) < 5 ? KOLEJ[epoka(nr)].indexOf(nr) + 1 : dataNaDzien(...DATY[epoka(nr)][KOLEJ[epoka(nr)].indexOf(nr) - 5]));
const nrDnia = (e, d) => (d <= 5 ? KOLEJ[e][d - 1] : d <= 365 && DUZE[e][d] || BEZ[e] + d);
const NARZEDZIE = { kroj: "#c9d3ce", smaz: "#26302c", mieszaj: "#f7faf4", lej: "#f7faf4" };
/* które dania dochodzą w kolejnych dniach (dni 1–5 to PRL, 6–10 to dziś) */
const NOWE = [["leniwe", "jajka", "mielony", "kompot"], ["pomidorowa", "zurek", "placki"], ["zapiekanka", "nalesniki", "kogel"], ["bigos", "pierogi", "fasolka", "blok"], ["ryba", "schabowy"]];
/* Dziś zaczyna od innych dań niż Kiedyś */
const NOWE_E = { kiedys: NOWE, dzis: [["zapiekanka", "mielony", "kompot", "jajka"], ["nalesniki", "kogel", "leniwe"], ["pierogi", "ryba", "blok"], ["placki", "fasolka", "bigos"], ["schabowy", "zurek", "pomidorowa"]] };
const noweDania = (nr) => NOWE_E[epoka(nr)][(poziom(nr) - 1) % 5];
const DNI = [
  ["Otwieramy!", "Pani Halina, kierowniczka: „Ladę przetrzyj, uśmiechnij się, ale bez przesady. To jest bar mleczny.”"],
  ["Dzień zupy", "Pani Halina: „Dziś pomidorowa. I proszę nie pytać, czy z ryżem. Z ryżem.”"],
  ["Podobno rzucili ser", "Pani Halina: „Ustawiła się kolejka. Nikt nie wie po co, ale stoją. Rób zapiekanki.”"],
  ["Wycieczka z zakładu", "Pani Halina: „Autokar z Huty. Fasolki ma starczyć dla wszystkich.”"],
  ["Imieniny kierowniczki", "Pani Halina: „Dziś moje imieniny. Ryba ma być idealna. Patrzę.”"],
  ["Pięćdziesiąt lat później", "Bar przejmuje Hela, wnuczka pani Haliny: „Zostawiłam babciny zeszyt. Zmieniamy resztę.”"],
  ["Pierwsza recenzja", "Hela: „Wczoraj był ktoś z bloga. Dziś przyjdzie więcej osób. Oddychamy.”"],
  ["Lunch w korporacji", "Hela: „Wszyscy mają dokładnie dwadzieścia minut przerwy.”"],
  ["Sobota", "Hela: „Pełne obłożenie. Babcia by powiedziała: nie gadaj, smaż.”"],
  ["Babcia przychodzi na obiad", "Hela: „Pani Halina usiadła przy oknie. Nic nie mówi. Tylko patrzy na kotleta.”"]
];
const KLIENCI = {
  kiedys: [["Pan Zenek", "wasy czapka"], ["Pani Krysia", "trwala"], ["Pan Kierownik", "krawat okulary lysy"], ["Ciocia Lodzia", "chustka"], ["Student Marek", "dlugie broda"], ["Pani z poczty", "kok okulary"], ["Milicjant Kowalski", "sluzbowa wasy"], ["Mały Jacuś", "dziecko grzywka"], ["Pan Rysio", "beret okulary"], ["Listonosz Wacek", "czapka"]],
  dzis: [["Kuba z IT", "broda sluchawki"], ["Ola", "kok"], ["Pani mecenas", "okulary trwala"], ["Bruno, foodie", "czapkaZ broda"], ["Lena, trzecia klasa", "dziecko dlugie"], ["Pan Zenek junior", "wasy lysy"], ["Zosia od kwiatów", "grzywka"], ["Kurier Dawid", "czapka"], ["Babcia Lodzia", "chustka okulary"], ["Turysta John", "beret broda"]]
};
const TEKSTY = {
  kiedys: { zamow: ["Raz: %. I żeby gorące!", "Na karteczce mam: %.", "Żona kazała: %.", "To co wczoraj, czyli %.", "Kolega polecał: %."], super: ["Jak u mamy!", "Pani złota ręka!", "Wpisuję do książki życzeń."], ok: ["Da się zjeść.", "Na ciepłe nie narzekam."], zle: ["W stołówce mieli lepsze.", "Proszę książkę skarg!"], uciekl: ["Idę do konkurencji. A, nie ma.", "Szkoda dnia, robota czeka."] },
  dzis: { zamow: ["Dla mnie: %. I woda z kranu.", "Podobno hit: %.", "%. I hasło do wi-fi.", "To ze zdjęcia, czyli %.", "Szybko: %. Mam dwadzieścia minut."], super: ["Pięć gwiazdek, bez dyskusji.", "Muszę to pokazać mamie.", "Smakuje jak dzieciństwo, tylko lepiej."], ok: ["Całkiem w porządku.", "Ładnie podane."], zle: ["Na zdjęciu wyglądało inaczej.", "Hmm. Odważne."], uciekl: ["Zamówię coś po drodze.", "Kończy mi się przerwa."] }
};
/* gablota na ladzie: grafiki s-*.webp w folderze „zdjecia” */
const GABLOTA = {
  kiedys: { krowki: "krówki", wafelki: "wafelki", chalka: "chałka", paczek: "pączek", drozdzowka: "drożdżówka", kisiel: "kisiel", lody: "lody" },
  dzis: { donut: "donut", makaroniki: "makaroniki", ciastko: "ciastko", babeczka: "babeczka", lody2: "lody miętowe", rogalik: "rogalik", misie: "żelki", latte: "mrożona latte", cappuccino: "cappuccino", bubble: "bubble tea", sok: "sok", smoothie: "smoothie", cola: "cola", woda: "woda", matcha: "matcha", lemoniada: "lemoniada", piwo: "piwo" }
};
const SPRZET = { dzis: { noz: ["Nóż ceramiczny", "Szersze pole cięcia", 60], patelnia: ["Płyta indukcyjna", "Więcej czasu, zanim się spali", 80], krzesla: ["Kanapa z aksamitu", "Klienci czekają dłużej", 90], lyzka: ["Robot kuchenny", "Szybsze mieszanie", 50], kwiatek: ["Napiwek kodem QR", "Napiwki większe o połowę", 120] }, kiedys: { noz: ["Ostry nóż", "Szersze pole cięcia", 60], patelnia: ["Gruba patelnia", "Więcej czasu, zanim się spali", 80], krzesla: ["Wygodne krzesła", "Klienci czekają dłużej", 90], lyzka: ["Drewniana łyżka", "Szybsze mieszanie", 50], kwiatek: ["Kwiatek na ladzie", "Napiwki większe o połowę", 120] } };
const sprzet = () => SPRZET[epokaGry];

/* ---------- 2. STAN GRY ---------- */
let epokaGry = (() => { try { return JSON.parse(localStorage.getItem("bar_wersja")) === "dzis" ? "dzis" : "kiedys"; } catch { return "kiedys"; } })();
const PAMIEC_E = {}; // zapisy obu kuchni, gdy nie da się użyć pamięci przeglądarki
function wczytajStan(e) {
  let s = PAMIEC_E[e]; if (!s) { s = pamiec0("gra_" + e); if (!s.d && !s.dzien) { const st = pamiec0("gra"); s = st.dzien && (e === "kiedys" || st.dzien > 6) ? { ...st, dzien: KOLEJ[e].find((n) => n >= st.dzien) || 1001, gwiazdki: Object.fromEntries(Object.entries(st.gwiazdki || {}).filter(([n]) => epoka(+n) === e)), ozdoby: { ...st.ozdoby } } : {}; } }
  if (!s.d && s.dzien) s.d = s.dzien >= 1000 ? 365 + s.dzien % 1000 : poziom(s.dzien); // zapis ze starszej wersji
  s = Object.assign({ d: 1, marzenia: [], zl: 60, mam: [], gwiazdki: {}, ugotowane: {}, spokojnie: false, magazyn: {}, kartki: { jajka: 1, maslo: 1, mieso: 1, cukier: 1 }, bony: 3, sklep: { towar: null, dostawa: 0 }, znajomi: {}, ozdoby: {}, widziane: {}, lokal: 0, zaloga: {}, album: {}, odznaki: {}, celeDni: {}, karta: { ceny: {}, menu: null }, noc: 0, noce: 0, rekord: 0, dostawy: { kursy: 0, piatki: 0, suma: 0, rekord: 0 } }, s, { portfel: true });
  s.stat = Object.assign({ dania: Object.values(s.ugotowane).reduce((a, b) => a + b, 0), ideal: 0, talerz: 0, nalesnik: 0, pierogi: 0, stoliki: 0, nikt: 0, cele: 0, plony: 0, sloiki: 0, jablka: 0, foto: 0 }, s.stat); return s;
}
const graStan = wczytajStan(epokaGry);
/* zapis drugiej kuchni tylko do podglądu */
const stanE = (e) => (e === epokaGry ? graStan : PAMIEC_E[e] ||= wczytajStan(e));
function przelaczGre(e) { if (e === epokaGry) return; graStop(); graZapisz(); PAMIEC_E[epokaGry] = { ...graStan }; const n = stanE(e); epokaGry = e; Object.keys(graStan).forEach((k) => delete graStan[k]); Object.assign(graStan, n); delete PAMIEC_E[e]; dzisZuzyte = {}; dzisZabraklo = {}; graTab = "kalendarz"; panelO = null; nadgonCzas(); graZapisz(); }
function pamiec0(k) { try { return JSON.parse(localStorage.getItem("bar_" + k)) || {}; } catch { return {}; } }
const graZapisz = () => { try { localStorage.setItem("bar_gra_" + epokaGry, JSON.stringify(graStan)); } catch { /* tryb prywatny */ } };
const los = (t) => t[Math.floor(Math.random() * t.length)], tasuj = (t) => t.map((x) => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
const daniaDnia = (dzien) => dzien > 10 ? rokDnia(dzien).m : NOWE_E[epoka(dzien)].slice(0, poziom(dzien)).flat();
let z = null;         // trwająca zmiana (dzień pracy)
let klatkaId = 0;     // numer animacji, żeby ją zatrzymać

/* ---------- 3. EKRANY ---------- */
/* ekran startowy gry (zakładki) jest w pliku sala.js */
function graRysuj() { const el = document.getElementById("bar"); if (el) el.outerHTML = graEkran(); }

function zacznijDzien(nr) {
  const e = epoka(nr); ustawWersje(e); if (graCos()) graj(false); pokazRadio(false);
  z = { nr, e, tr: trudnosc(nr), rok: rokDnia(nr), stoly: Array(lokale()[graStan.lokal][3]).fill(null), licz: {}, wydane: 0, ile: nr >= 300000 ? 6 : nr > 10 ? Math.min(12, 6 + Math.floor(Math.min(365, poziom(nr)) / 120) + (rokDnia(nr).wiecej || 0) + Math.min(2, rokNr(poziom(nr)) - 1)) : 4 + Math.ceil(poziom(nr) / 2), przyszlo: 0, miejsca: [null, null, null], czekaj: .3, utarg: 0, oceny: [], uciekli: 0, zrobione: [], m: null }; dzisZuzyte = {}; dzisZabraklo = {}; dostawaNaStart(nr);
  const wraca = graStan.przerwany?.nr === nr ? graStan.przerwany : null; z.pamiatki = []; z.premie = []; z.plan = {};
  const wstepZd = wraca ? null : planDnia(nr, e); if (wraca) Object.assign(z, JSON.parse(JSON.stringify(wraca.z)));
  document.getElementById("bar").innerHTML = `<div class="gra-pasek"><b>${nr >= 300000 ? "Nocna zmiana" : `${dataTekst(poziom(nr))}: ${nr > 10 ? rokDnia(nr).n : DNI[nr - 1][0]}`}</b><span id="gUtarg">0 zł</span><span id="gKolejka"></span><span id="gCel"></span><button type="button" class="guzik" data-gra="wyjdz">Zamknij bar</button></div>
    <div class="scena-gry"><div class="lewa-g"><div class="lada${styleBaru(e)}${z.zd === "swiatlo" ? " ciemno" : ""}">${tloBaru(e, nr)}${scianaHtml(e)}<div class="goscie">${[0, 1, 2].map((i) => `<button type="button" class="gosc" data-gra="obsluz" data-i="${i}" disabled></button>`).join("")}</div><div class="blat">${ladaHtml(e)}${dekorLady()}</div></div><div class="bony">${[0, 1, 2].map((i) => `<div class="bon" data-bon="${i}"></div>`).join("")}</div></div>${salaHtml(e)}</div><section class="stanowisko" id="stanowisko" aria-live="polite"></section>`;
  document.getElementById("bar").scrollIntoView(); stanowiskoPuste(); if (wstepZd) pokazPrzerwe(wstepZd); if (wraca) { document.getElementById("gUtarg").textContent = `${z.utarg} zł`; rysujCel(); powiedz(`Wracasz do zmiany. Obsłużeni: ${z.przyszlo} z ${z.ile}`); } let ost = performance.now(); const nrA = ++klatkaId;
  (function petla(t) { if (nrA !== klatkaId || !z) return; const dt = Math.min(.05, Math.max(0, (t - ost) / 1000)); ost = t; if (!document.hidden) try { tik(dt); } catch (blad) { console.error("Gra:", blad); if (z?.m) { z.m = null; [0, 1, 2].forEach(rysujGoscia); stanowiskoPuste("Kto następny?"); } } requestAnimationFrame(petla); })(ost);
}
/* save w środku dnia: po każdym kliencie zapisuje się, ilu już było i ile zarobiłaś */
function zapiszZmiane() {
  if (!z) return; const ilu = z.oceny.length + z.uciekli; if (!ilu || ilu >= z.ile) return; const { nr, ile, utarg, oceny, uciekli, zrobione, licz, plan, premie, pamiatki, zd, hit, sloiki } = z;
  graStan.przerwany = { nr, z: { ile, utarg, oceny, uciekli, zrobione, licz, plan, premie, pamiatki, zd, hit, sloiki, przyszlo: ilu } }; graZapisz();
}
const wToku = (nr) => (graStan.przerwany?.nr === nr ? graStan.przerwany.z : null);
/* ściana za klientami: tablica z menu, lampy i półka */
function tloBaru(e, nr) {
  if (e === "dzis") return tloBaruDzis(nr);
  const st = e === "kiedys", dania = daniaDnia(nr).slice(-5), lampa = (x) => `<path d="M${x} 0V34" stroke="${st ? "#66756b" : "#c9a46b"}" stroke-width="3"/><path d="M${x - 26} 56Q${x} 14 ${x + 26} 56Z" fill="${st ? "#c8301c" : "#f2b632"}"/><circle cx="${x}" cy="58" r="8" fill="#fff3c4"/>`;
  return `<svg class="tlo-baru" viewBox="0 0 1180 220" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><g class="lampy">${lampa(392)}${lampa(788)}</g><g transform="translate(470 34)"><rect width="240" height="${40 + dania.length * 22}" rx="4" fill="${st ? "#fbfdf8" : "#0b1814"}" stroke="${st ? "#0f6b52" : "#c9a46b"}" stroke-width="5"/><text x="120" y="28" text-anchor="middle" class="tb-n" fill="${st ? "#c8301c" : "#f2b632"}">${st ? "DZIŚ W BARZE" : "Karta"}</text>${dania.map((id, i) => `<text x="16" y="${50 + i * 22}" class="tb" fill="${st ? "#14241d" : "#f1f3e9"}">${!st && danieO(id)?.dzisNazwa || danieO(id)?.nazwa}</text>`).join("")}</g>
    <g transform="translate(884 74)"><rect y="62" width="216" height="9" fill="${st ? "#8a4f2b" : "#c9a46b"}"/>${[["#f7eeb8", 26, 44], ["#0f6b52", 30, 36], ["#c8301c", 22, 52], ["#d9a441", 32, 40], ["#3577b8", 24, 48]].map(([k, w, h], i) => `<rect x="${12 + i * 41}" y="${62 - h}" width="${w}" height="${h}" rx="4" fill="${k}" opacity="${st ? 1 : .75}"/>`).join("")}</g>
    <g transform="translate(150 78)"><circle r="42" fill="#fff" stroke="${st ? "#0f6b52" : "#c9a46b"}" stroke-width="6"/><path d="M0 0V-26M0 0L17 10" stroke="#14241d" stroke-width="5" stroke-linecap="round"/></g></svg>`;
}
function stanowiskoPuste(tekst) { const s = document.getElementById("stanowisko"); if (s) s.innerHTML = `<div class="pusto-st"><h2>${tekst || (z.przyszlo ? "Kto następny?" : "Drzwi otwarte")}</h2><p>Kliknij klienta, żeby zacząć jego zamówienie.</p></div>`; if (s && innerWidth < 861) document.getElementById("bar").scrollIntoView({ block: "start" }); }
function koniecDnia() {
  zamknijZdarzenie(); delete graStan.przerwany;
  const n = z.oceny.length, sr = n ? z.oceny.reduce((a, b) => a + b, 0) / n : 0, udzial = n / z.ile, gw = udzial < .5 ? 0 : sr >= 82 && !z.uciekli ? 3 : sr >= 62 ? 2 : 1, { nr, utarg, e } = z, dania = [...new Set(z.zrobione)];
  const place = placeZalogi(); graStan.zl += utarg - place; if (nr < 300000) graStan.gwiazdki[nr] = Math.max(graStan.gwiazdki[nr] || 0, gw); if (nr < 300000) graStan.rekord = Math.max(graStan.rekord, utarg); if (nr >= 300000) { graStan.noc = 0; if (gw) graStan.noce++; } else if (gw) { graStan.noc = 1; pora(e); } const nowy = gw && nr === nastepnyDzien(); if (nowy) graStan.d++; const noweKartki = gw ? dajKartki(nowy ? 3 + gw : gw, nastepnyDzien()) : {}, noweStrony = nowy ? nowePrzepisy(nr) : []; const zRoku = gw ? nagrodaRoku(nr) : ""; graZapisz(); klatkaId++; const bylo = z; z = null; const odzn = sprawdzOdznaki(true);
  document.getElementById("bar").innerHTML = `<section class="podsumowanie"><h1>${nr >= 300000 && gw ? "Koniec nocy" : gw ? "Koniec dnia" : "Trudny dzień"}</h1><p class="gwiazdy" aria-label="${gw} z 3 gwiazdek">${[1, 2, 3].map((i) => `<span class="${i <= gw ? "tak" : ""}" style="animation-delay:${i * .25}s">★</span>`).join("")}</p>
    <p class="gra-wstep">${nr >= 300000 ? (gw ? "Świta. Ostatni gość zostawił napiwek i zgasił lampę." : "Noc była długa. Prześpij się i spróbuj jutro.") : nowy && poziom(nr) % 365 === 0 ? `${e === "kiedys" ? "Pani Halina kładzie klucze na ladzie. „Rok temu mówiłam, że nie dasz rady. Myliłam się. Nie przyzwyczajaj się.”" : "Hela liczy utarg trzeci raz i nie wierzy. „Babcia dzwoniła” – mówi. „Pytała, czy domyłaś blat.”"} Za Tobą cały rok. Jutro 1 stycznia i rok ${rokNr(graStan.d)}: ${haslaRoku(rokNr(graStan.d), e)[0].toLowerCase()}.` : nr === 5 && gw ? "Pani Halina nic nie powiedziała, ale wzięła dokładkę." : nr === 10 && gw ? "Pani Halina odłożyła widelec i powiedziała: „No, nareszcie ktoś umie smażyć.”" : gw === 3 ? "Wszyscy wyszli najedzeni i uśmiechnięci." : gw ? "Bar działa, klienci wrócą." : "Połowa klientów wyszła głodna. Spróbuj jeszcze raz."}</p>
    <dl class="rachunek"><dt>Obsłużeni klienci</dt><dd>${n} z ${bylo.ile}</dd><dt>Średnia ocena dań</dt><dd>${Math.round(sr)}%</dd><dt>Utarg z napiwkami</dt><dd>${utarg} zł</dd>${bylo.sloiki ? `<dt>Sprzedane słoiki</dt><dd>${bylo.sloiki}</dd>` : ""}${bylo.premie.map(([t, k]) => `<dt>${t}</dt><dd>${k > 0 ? "+" : k < 0 ? "−" : ""}${Math.abs(k)} zł</dd>`).join("")}${place ? `<dt>Wypłaty dla załogi</dt><dd>−${place} zł</dd>` : ""}<dt>Zabrakło w spiżarni</dt><dd>${Object.keys(dzisZabraklo).map((p) => PRODUKTY[p][0]).join(", ") || "niczego"}</dd></dl>
    <p class="zapis-gry"><b>Gra zapisana.</b> Następnym razem zaczniesz: ${nazwaDnia(nastepnyDzien())}.</p>${zRoku}${odzn}${bylo.pamiatki.length ? `<h2>Nowa pamiątka</h2><div class="pamiatki-siatka">${bylo.pamiatki.map(pamiatkaKarta).join("")}</div>` : ""}
    ${gw ? `<h2>${epoka(nastepnyDzien()) === "kiedys" ? "Nowe kartki" : "Nowe kupony"}</h2><div class="karty nowe">${listaKartek(noweKartki, epoka(nastepnyDzien()))}</div>` : ""}
    ${["kiedys", "dzis"].map((w) => { const l = noweStrony.filter((x) => x[1] === w).reverse(); return l.length ? `<h2>${w === "kiedys" ? "Nowe w zeszycie babci" : "Nowe w zeszycie Heli"}</h2><div class="karty nowe">${l.map(([id]) => `<a class="strona-n" href="#zeszyt/${id}" data-wersja-talonu="${w}">${obraz(id, w)}<b>${nazwaStrony(id, w)}</b></a>`).join("")}</div>` : ""; }).join("")}
    <div class="rzad"><button type="button" class="guzik glowny" data-gra="remanent">Dalej: sprawdź spiżarnię</button><button type="button" class="guzik" data-gra="dzien" data-nr="${nr}" ${nr >= 300000 ? "hidden" : ""}>Powtórz</button>${nr < 300000 && gw && mogeNoc() ? `<button type="button" class="guzik" data-gra="dzien" data-nr="${NOC[e]}">Nocna zmiana</button>` : ""}<a class="guzik" href="#aparat">Zrób zdjęcie</a><button type="button" class="guzik" data-gra="menu">Kalendarz</button></div>
    ${dania.length ? `<h2>Ugotuj to naprawdę</h2><ul class="propozycje prawdziwe">${dania.map((id) => `<li><a class="propozycja" href="#danie/${id}" data-wersja-talonu="${e}"><span class="mini">${obraz(id, e)}</span><span><h3>${danieO(id)[e].tytul}</h3><small>${czas(danieO(id)[e].czas)}</small></span></a></li>`).join("")}</ul>` : ""}</section>`;
  scrollTo(0, 0); if (gw) fanfara();
}
function graStop() { klatkaId++; z = null; }
const ton = (f, dl = .12, typ = "sine", g = .12, op = 0) => { try { dzwiek ||= new (window.AudioContext || window.webkitAudioContext)(); dzwiek.resume?.(); const o = dzwiek.createOscillator(), v = dzwiek.createGain(), t = dzwiek.currentTime + op; o.type = typ; o.frequency.value = f; v.gain.setValueAtTime(g, t); v.gain.exponentialRampToValueAtTime(.0008, t + dl); o.connect(v).connect(dzwiek.destination); o.start(t); o.stop(t + dl); } catch { /* bez dźwięku */ } };
const fanfara = () => [523, 659, 784, 1047].forEach((f, i) => ton(f, .3, "triangle", .13, i * .13));

/* ---------- 4. KLIENCI ---------- */
/* osoba z prostych kształtów; nastroj 1 = zadowolona, 0 = zaraz wyjdzie */
function osoba(cechy, nastroj, ziarno = 1) {
  const r = losowe(ziarno * 7919 + cechy.length * 131), c = (x) => cechy.split(" ").includes(x), wyb = (t) => t[Math.floor(r() * t.length)];
  const skora = wyb(["#f3cfae", "#eabf98", "#dba67c", "#f6d9c0"]), wl = c("chustka") || c("beret") ? "#b9bdb8" : wyb(["#3a2517", "#6b4022", "#a9652b", "#1f1a18", "#c99b4d"]), ub = wyb(["#3577b8", "#0f6b52", "#8c3b4a", "#c98b3d", "#59487a", "#4d6b3a"]), dz = c("dziecko") ? 24 : 0, zly = nastroj < .35, tak = nastroj > .65;
  return `<svg viewBox="0 0 160 190" aria-hidden="true"><g transform="translate(0 ${dz})"><path d="M14 190Q14 132 58 126H102Q146 132 146 190V230H14Z" fill="${c("sluzbowa") ? "#5b7f9c" : ub}"/>${c("krawat") ? `<path d="M62 126L80 148L98 126Z" fill="#fff"/><path d="M80 138L89 150L80 190L71 150Z" fill="#c8301c"/>` : `<path d="M62 126Q80 146 98 126" fill="${skora}"/>`}<rect x="67" y="102" width="26" height="30" fill="${skora}"/>
    ${c("dlugie") || c("trwala") ? `<path d="M34 70Q30 20 80 20T126 70Q132 112 118 122H42Q28 112 34 70Z" fill="${wl}"/>` : ""}<ellipse cx="80" cy="74" rx="36" ry="41" fill="${skora}"/><circle cx="43" cy="78" r="7" fill="${skora}"/><circle cx="117" cy="78" r="7" fill="${skora}"/>
    ${c("trwala") ? Array.from({ length: 9 }, (_, i) => `<circle cx="${80 + Math.cos(Math.PI + i * Math.PI / 8) * 38}" cy="${62 + Math.sin(Math.PI + i * Math.PI / 8) * 34}" r="14" fill="${wl}"/>`).join("") : c("lysy") ? `<path d="M44 72Q42 56 48 50M116 72Q118 56 112 50" stroke="${wl}" stroke-width="8" fill="none"/>` : c("grzywka") || c("kok") || c("dlugie") ? `${c("kok") ? `<circle cx="80" cy="22" r="17" fill="${wl}"/>` : ""}<path d="M43 74Q38 30 80 30T117 74Q104 50 ${c("grzywka") ? "84 56Q62 58 43 74" : "72 48Q56 54 43 74"}Z" fill="${wl}"/>` : `<path d="M43 70Q40 32 80 32T117 70Q108 52 80 52T43 70Z" fill="${wl}"/>`}
    ${c("chustka") ? `<path d="M36 84Q30 24 80 24T124 84Q116 44 80 44T36 84Z" fill="#c8301c"/><g fill="#fff"><circle cx="58" cy="38" r="3"/><circle cx="80" cy="32" r="3"/><circle cx="102" cy="38" r="3"/></g><path d="M62 118L80 126L98 118L92 136L80 128L68 136Z" fill="#c8301c"/>` : ""}${c("beret") ? `<path d="M34 52Q38 18 84 20T126 46Q100 56 34 52Z" fill="#26302c"/><path d="M82 20l4-9" stroke="#26302c" stroke-width="5"/>` : ""}${c("czapka") ? `<path d="M42 50Q44 20 80 20T118 50Z" fill="${ub}"/><path d="M40 50H120Q134 52 132 60H40Z" fill="#14241d"/>` : ""}${c("czapkaZ") ? `<path d="M40 56Q38 14 80 14T120 56Z" fill="#c98b3d"/><rect x="37" y="48" width="86" height="14" rx="7" fill="#a86f28"/>` : ""}${c("sluzbowa") ? `<path d="M34 42Q80 8 126 42L116 54H44Z" fill="#4a6b86"/><path d="M42 53H118Q108 66 80 64T42 53Z" fill="#14241d"/><circle cx="80" cy="40" r="6" fill="#e3eae4"/>` : ""}${c("sluchawki") ? `<path d="M42 76Q40 24 80 24T118 76" stroke="#26302c" stroke-width="7" fill="none"/><rect x="33" y="68" width="14" height="25" rx="6" fill="#c8301c"/><rect x="113" y="68" width="14" height="25" rx="6" fill="#c8301c"/>` : ""}
    ${c("broda") ? `<path d="M46 82Q50 122 80 122T114 82Q104 98 80 96T46 82Z" fill="${wl}"/>` : ""}<g fill="#14241d"><circle cx="66" cy="76" r="4.5"/><circle cx="94" cy="76" r="4.5"/></g><path d="${zly ? "M56 62L73 68M104 62L87 68" : tak ? "M57 65Q65 59 73 64M87 64Q95 59 103 65" : "M57 65H73M87 65H103"}" stroke="${wl === "#b9bdb8" ? "#777" : wl}" stroke-width="4" stroke-linecap="round" fill="none"/>${c("okulary") ? `<g fill="none" stroke="#26302c" stroke-width="3.5"><circle cx="66" cy="77" r="12"/><circle cx="94" cy="77" r="12"/><path d="M78 77H82"/></g>` : ""}
    <path d="${zly ? "M68 104Q80 93 92 104" : tak ? "M66 96Q80 112 94 96" : "M69 100H91"}" stroke="#8a2f22" stroke-width="4.5" stroke-linecap="round" fill="none"/>${c("wasy") ? `<path d="M58 95Q70 84 80 91Q90 84 102 95Q90 98 80 95Q70 98 58 95Z" fill="${wl}"/>` : ""}</g></svg>`;
}
function wpusc() {
  const i = z.miejsca.findIndex((m) => !m); if (i < 0 || z.przyszlo >= z.ile) return;
  const jest = z.miejsca.filter(Boolean).map((k) => k.n), [n, cechy] = los((z.nr >= 300000 ? KLIENCI_NOC : KLIENCI)[z.e].filter((k) => !jest.includes(k[0]) && !Object.values(STALI).some((s) => s.n === k[0]))), pula = daniaDnia(z.nr), swieze = z.rok ? z.rok.m : noweDania(z.nr);
  const g = goscPlanu(z.przyszlo), id = g.id ? g.id : z.przyszlo < 2 ? swieze[z.przyszlo % swieze.length] : losZKarty(pula), cierpl = CENY_C[cenaK(id)] * (graStan.mam.includes("krzesla") ? 1.3 : 1) * (92 - z.tr * 2.4) * urokBaru(z.e) * (graStan.zaloga.kasia ? 1.2 : 1) * (ZDARZENIA[z.zd]?.cierpl || 1);
  z.miejsca[i] = { n, cechy, id, max: cierpl, zostalo: cierpl, ziarno: Math.floor(Math.random() * 99) + 1, tekst: (g.wzor || los(TEKSTY[z.e].zamow)).replaceAll("%", danieO(id)[z.e].tytul.toLowerCase()).replace(/(^|[.!?] )(\p{L})/gu, (_, a, l) => a + l.toUpperCase()), stan: "czeka", nastroj: 2, nrBonu: z.przyszlo + 1, ...(g.n && { n: g.n, cechy: g.cechy }), ...(g.ziarno && { ziarno: g.ziarno }), staly: g.staly, gosc: g.gosc };
  if (z.przyszlo && Math.random() < .5) { const k = z.miejsca[i]; k.dodatek = los(Object.keys(GABLOTA[z.e]).filter((x) => x !== "piwo" || !/dziecko/.test(k.cechy))); }
  if (!z.rok && z.zd === "upal") z.miejsca[i].dodatek = los(NAPOJE);
  wchodziNaSale(z.miejsca[i]); z.przyszlo++; z.czekaj = (z.rok?.tlok ? .55 : 1) * Math.max(6, 15 - z.tr * .6) + Math.random() * 5; ton(880, .25, "sine", .06); ton(1175, .3, "sine", .05, .12); rysujGoscia(i);
}
function rysujGoscia(i) {
  const el = document.querySelector(`.gosc[data-i="${i}"]`), k = z?.miejsca[i]; if (!el) return; rysujBon(i);
  if (!k) { el.innerHTML = ""; el.disabled = true; el.className = "gosc"; return; }
  const robi = z.m?.i === i; el.disabled = k.stan !== "czeka" || !!z.m || !!z.pauza; el.className = `gosc jest ${k.stan}${robi ? " robi" : ""}`;
  el.innerHTML = `<span class="chmurka">${k.tekst}</span>${osoba(k.cechy, k.zostalo / k.max, k.ziarno)}<span class="imie">${k.n}</span><span class="cierpliwosc"><i style="width:${(k.zostalo / k.max) * 100}%"></i></span>`;
}
function odchodzi(i, stan, tekst) { const k = z.miejsca[i]; k.stan = stan; k.tekst = tekst; rysujGoscia(i); if (k.staly || k.gosc) Object.keys(z.plan).forEach((n) => { if (z.plan[n].staly === k.staly && z.plan[n].gosc === k.gosc) delete z.plan[n]; }); zapiszZmiane(); const zm = z; setTimeout(() => { if (z !== zm) return; z.miejsca[i] = null; rysujGoscia(i); if (stan === "najedzony") posadz(k); czyKoniec(); }, 2300); }

/* ---------- 5. MINIGRY ---------- */
function obsluz(i) {
  const k = z.miejsca[i]; if (!k || k.stan !== "czeka" || z.m || z.pauza) return;
  const klucz = `${k.id}-${z.e}`, etapy = [["skladniki", "Weź składniki"], ...ETAPY[klucz]]; 
  /* bierzemy produkty ze spiżarni; czego nie ma, trzeba czymś zastąpić */
  const prod = produktyDania(klucz), sa = prod.filter((p) => zostalo(p)), nieMa = prod.filter((p) => !zostalo(p));
  sa.forEach((p) => { graStan.magazyn[p]--; dzisZuzyte[p] = (dzisZuzyte[p] || 0) + 1; }); nieMa.forEach((p) => { dzisZabraklo[p] = 1; });
  etapy.splice(sa.length ? 1 : 0, sa.length ? 0 : 1, ...nieMa.slice(0, 2).map((p) => ["brak", `Zabrakło: ${PRODUKTY[p][0]}`, p]));
  if (graStan.zaloga.mietek) { const q = etapy.findIndex((x) => x[0] === "kroj"); if (q >= 0 && Math.random() < .55) etapy[q] = ["pomoc", etapy[q][1]]; }
  if (k.dodatek) etapy.push(["gablota", "Coś z gabloty"]); if (z.zd === "terminal") etapy.push(["reszta", "Wydaj resztę"]);
  z.m = { i, k, klucz, sa, etapy, nr: 0, punkty: [], gra: null }; [0, 1, 2].forEach(rysujGoscia); etap();
}
function etap() {
  const m = z.m, [typ, tytul, guzik] = m.etapy[m.nr]; m.gra = MINI[typ](m, tytul, guzik);
  document.getElementById("stanowisko").innerHTML = `<div class="etap-gora"><div><b>${danieO(m.k.id)[z.e].tytul}</b><h2>${tytul}</h2></div><div class="etap-kropki" aria-label="Etap ${m.nr + 1} z ${m.etapy.length}">${m.etapy.map((_, j) => `<i class="${j < m.nr ? "tak" : j === m.nr ? "tu" : ""}"></i>`).join("")}</div></div><div class="etap ${typ}">${m.gra.html}</div>`;
  m.gra.start?.(); document.getElementById("stanowisko").scrollIntoView({ block: "nearest" });
}
function etapKoniec(pkt) {
  const m = z?.m; if (!m || m.gra.stop) return; m.gra.stop = true; pkt = Math.max(0, Math.min(100, Math.round(pkt))); m.punkty.push(pkt);
  const s = document.querySelector("#stanowisko .etap"), slowo = pkt >= 88 ? "Idealnie!" : pkt >= 62 ? "Dobrze" : pkt >= 35 ? "Ujdzie" : "Ojej"; s?.insertAdjacentHTML("beforeend", `<div class="ocena ${pkt >= 62 ? "tak" : "nie"}">${slowo}</div>`);
  pkt >= 62 ? (ton(660, .12, "triangle"), ton(880, .2, "triangle", .12, .09)) : ton(196, .3, "sawtooth", .05);
  const zm = z; setTimeout(() => { if (z !== zm || z.m !== m) return; m.nr++; m.nr < m.etapy.length ? etap() : podaj(); }, 850);
}
function podaj() {
  const { i, k, punkty } = z.m, sr = punkty.reduce((a, b) => a + b, 0) / punkty.length, d = danieO(k.id), cena = Math.round(((z.e === "kiedys" ? 8 : 14) + d[z.e].skladniki.length) * lokale()[graStan.lokal][4] * CENY_M[cenaK(k.id)]), nap = Math.round(cena * (sr / 100) * (k.zostalo / k.max) * (graStan.mam.includes("kwiatek") ? .9 : .6) * (ZDARZENIA[z.zd]?.nap || 1) * (1 + graStan.marzenia.length * .04) * (cenaK(k.id) > 0 && sr < 75 ? .3 : 1)), razem = Math.round(cena * (.4 + sr / 166)) + nap + (z.zd === "upal" ? 4 : 0), historia = k.staly && sr >= 58 && !pamiatka(k.staly);
  z.utarg += razem; z.oceny.push(sr); poPodaniu(k, sr); if (historia) z.pauza = true; z.zrobione.push(k.id); graStan.ugotowane[z.m.klucz] = (graStan.ugotowane[z.m.klucz] || 0) + 1; graZapisz(); sprzedajSloik(k); policzDanie(k, sr); const T = TEKSTY[z.e]; z.m = null;
  document.getElementById("stanowisko").innerHTML = `<div class="podane"><div class="podany-talerz">${obraz(k.id, z.e)}</div><div><h2>${sr >= 82 ? "Mistrzowsko!" : sr >= 58 ? "Podane" : "Poszło"}</h2><p class="kwota">+${razem} zł</p><p class="cichy">Ocena ${Math.round(sr)}%${nap ? `, w tym napiwek ${nap} zł` : ""}</p></div></div>`; ton(1318, .4, "sine", .08); ton(1760, .5, "sine", .06, .08);
  k.zostalo = sr >= 58 ? k.max : k.max * .3; odchodzi(i, "najedzony", los(sr >= 82 ? T.super : sr >= 58 ? T.ok : T.zle)); [0, 1, 2].forEach((n) => n !== i && rysujGoscia(n)); document.getElementById("gUtarg").textContent = `${z.utarg} zł`;
  if (k.staly && !historia && !pamiatka(k.staly)) powiedz(`${k.n} dziś nie w humorze. Opowie następnym razem.`);
  const zm = z; if (historia) setTimeout(() => { if (z === zm) opowiesc(k); }, 1500); else setTimeout(() => { if (z === zm && !z.m && !z.pauza) stanowiskoPuste(z.miejsca.some((m) => m?.stan === "czeka") ? "Kto następny?" : "Chwila oddechu"); }, 2000);
}
const produktyDania = (klucz) => { const [id, w] = klucz.split("-"); return [...new Set(danieO(id)[w].skladniki.map((s) => produktZ(s[2])).filter((p) => p && p !== "dodatki"))].slice(0, 5); };
const rysSkladnik = (klucz, nr = 0) => { const p = produktyDania(klucz); return produktRys(p[nr % p.length]); };
const kolorDania = (klucz) => ((RYSUNKI[klucz] || []).find((x) => /^#/.test(x[1]) && !/^#(3|4|5|2|7a|7f|6f)/.test(x[1])) || [0, "#d6962f"])[1];

const MINI = {
  /* klikasz składniki z karteczki; po kilku razach trzeba pamiętać */
  skladniki(m) {
    const p = m.sa, znam = (graStan.ugotowane[m.klucz] || 0) >= 3, inne = tasuj(Object.keys(PRODUKTY).filter((x) => x !== "dodatki" && !p.includes(x))).slice(0, 10 - p.length); let bledy = 0; const wziete = new Set();
    return { html: `<div class="karteczka"><b>${znam ? "Z pamięci!" : "Potrzebne"}</b>${p.map((x) => `<span data-k="${x}">${znam ? "?" : PRODUKTY[x][0]}</span>`).join("")}</div><div class="skladniki-gra">${tasuj([...p, ...inne]).map((x) => `<button type="button" class="produkt" data-wez="${x}">${produktRys(x)}<span>${PRODUKTY[x][0]}</span></button>`).join("")}</div>`,
      klik(b) { const x = b.dataset.wez; if (!x || b.disabled) return; b.disabled = true; if (p.includes(x)) { wziete.add(x); b.classList.add("wziety"); const s = document.querySelector(`[data-k="${x}"]`); s.textContent = PRODUKTY[x][0]; s.classList.add("jest"); ton(520 + wziete.size * 70, .1, "triangle"); if (wziete.size === p.length) etapKoniec(100 - bledy * 22 + (znam && !bledy ? 10 : 0)); } else { bledy++; b.classList.add("zly"); ton(160, .18, "square", .04); } } };
  },
  /* brakuje produktu: wybierz sensowny zamiennik */
  brak(m) {
    const p = m.etapy[m.nr][2], [dobry, ...zle] = ZASTEP[p]; return { html: `<div class="brakuje-rys">${produktRys(p)}</div><p class="polecenie">Czym to zastąpisz?</p><div class="zamiana">${tasuj([dobry, ...zle]).map((x) => `<button type="button" class="guzik" data-zam="${x === dobry ? 1 : 0}">${x}</button>`).join("")}</div>`,
      klik(b) { if (b.dataset.zam == null) return; document.querySelectorAll("[data-zam]").forEach((x) => { x.disabled = true; if (x.dataset.zam === "1") x.classList.add("glowny"); }); etapKoniec(b.dataset.zam === "1" ? 85 : 20); } };
  },
  /* pamiętasz, o co jeszcze prosił klient? */
  gablota(m) {
    const { k, i } = m, G = GABLOTA[z.e], inne = tasuj(Object.keys(G).filter((x) => x !== k.dodatek)).slice(0, 5); if (!graStan.spokojnie) { k.plama = true; k.tekst = "Bon się zatłuścił. Pamięta Pani, co jeszcze?"; }
    return { html: `<p class="polecenie">O co jeszcze prosił klient?</p><div class="witrynka">${tasuj([k.dodatek, ...inne]).map((x) => `<button type="button" class="ciastko" data-dodatek="${x}"><img src="${plik(`s-${x}.webp`)}" alt="" draggable="false"><span>${G[x]}</span></button>`).join("")}</div>`,
      start() { rysujGoscia(i); },
      klik(b) { const x = b.dataset.dodatek; if (!x) return; document.querySelectorAll("[data-dodatek]").forEach((c) => { c.disabled = true; c.classList.add(c.dataset.dodatek === k.dodatek ? "dobre" : "zle"); }); etapKoniec(x === k.dodatek ? 100 : 20); } };
  },
  /* nóż jedzie sam, tnij na kreskach */
  kroj(m, t) {
    const kr = [16, 33, 50, 67, 84], tol = graStan.mam.includes("noz") ? 5.5 : 3.8, traf = new Map(); let x = 0, zle = 0; const v = 19 + z.tr * 1.1, kol = m.etapy[m.nr][3] || /buraki/.test(t) ? "#9c1743" : /marchew/.test(t) ? "#ee7d22" : /kapust/.test(t) ? "#cfe0a4" : /łosos/.test(t) ? "#f08a5a" : /sushi/.test(t) ? "#26302c" : /banan/.test(t) ? "#f2d14a" : /dymk/.test(t) ? "#6fa53a" : /chleb/.test(t) ? "#b87a42" : /frytki/.test(t) ? "#f0d083" : /kotlet/.test(t) ? "#c97a28" : /kółka/.test(t) ? "#f3e2b5" : /ogórk/.test(t) ? "#8dbb62" : /rzodk/.test(t) ? "#d5315a" : /kiełb|chorizo/.test(t) ? "#9c3c22" : /blok|cienko/.test(t) ? "#5a3420" : /kluski|podusz/.test(t) ? "#f3e2b5" : /cebul/.test(t) ? "#a94a86" : "#e3cfa5";
    return { html: `<p class="polecenie">Tnij, gdy nóż jest nad kreską</p><div class="deska"><div class="do-krojenia" style="background:${kol}"></div>${kr.map((k, i) => `<i class="kreska-c" data-kr="${i}" style="left:${k}%"></i>`).join("")}<div class="noz" id="noz"><svg viewBox="0 0 60 150"><path d="M22 0h16v52H22Z" fill="#6b4022"/><path d="M20 52h22q6 60-18 96Q18 100 20 52Z" fill="#dfe6e2" stroke="#93a19a" stroke-width="2"/></svg></div></div><button type="button" class="guzik glowny duzy" data-akcja>Tnij</button>`,
      klatka(dt) { x += v * dt; const n = document.getElementById("noz"); if (n) n.style.left = Math.min(100, x) + "%"; if (x > 101) etapKoniec([...traf.values()].reduce((a, b) => a + b, 0) / kr.length - zle * 8); },
      akcja() { const n = document.getElementById("noz"); n.classList.remove("ciach"); void n.offsetWidth; n.classList.add("ciach"); ton(300, .05, "square", .05); const i = kr.findIndex((k, j) => Math.abs(k - x) <= tol * 1.7 && !traf.has(j)); if (i < 0) { zle++; return; } const od = Math.abs(kr[i] - x); traf.set(i, od <= tol ? 100 : 62); document.querySelector(`[data-kr="${i}"]`).classList.add("ciete"); } };
  },
  /* patrz na kolor: blade, złote, spalone */
  smaz(m, t, guzik) {
    const dl = (graStan.mam.includes("patelnia") ? 5.6 : 4.4) - z.tr * .06, od = 58, do_ = graStan.mam.includes("patelnia") ? 80 : 77; let p = 0;
    const mix = (a, b, q) => `rgb(${a.map((c, i) => Math.round(c + (b[i] - c) * q)).join()})`, B = [244, 226, 186], Zl = [208, 134, 42], Sp = [44, 26, 18];
    return { html: `<p class="polecenie">Kliknij, gdy będzie złote</p><div class="patelnia"><svg viewBox="0 0 380 240"><rect x="262" y="106" width="118" height="25" rx="12" fill="#3a2517"/><circle cx="160" cy="118" r="110" fill="#26302c"/><circle cx="160" cy="118" r="95" fill="#3b4843"/><g id="smazone" fill="${mix(B, Zl, 0)}"><path d="M92 84q34-28 62-4t-2 58q-42 22-66-4t6-50ZM182 74q40-18 58 14t-14 52q-34 14-54-12t10-54ZM118 158q38-22 74 2t-14 40q-46 12-62-6t2-36Z"/></g><g class="skwierczy" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".6"><path d="M80 70v-13M240 62v-13M160 60v-13M250 170v-13M76 168v-13"/></g></svg></div><div class="termometr"><i style="left:${od}%;width:${do_ - od}%"></i><b id="wskaz"></b></div><button type="button" class="guzik glowny duzy" data-akcja>${guzik || "Zdejmij"}</button>`,
      klatka(dt) { p += (dt / dl) * 100; const s = document.getElementById("smazone"); s?.setAttribute("fill", p < 68 ? mix(B, Zl, p / 68) : mix(Zl, Sp, Math.min(1, (p - 68) / 32))); const w = document.getElementById("wskaz"); if (w) w.style.left = Math.min(100, p) + "%"; if (p >= 100) etapKoniec(8); },
      akcja() { etapKoniec(p >= od && p <= do_ ? 100 : p < od ? 100 - (od - p) * 2.6 : 100 - (p - do_) * 4); } };
  },
  /* kręć łyżką w kółko (albo stukaj w przycisk) */
  mieszaj(m) {
    const cel = graStan.mam.includes("lyzka") ? 4 : 5.5, limit = 11; let obr = 0, kat = null, czasM = 0, pokr = 0;
    const krec = (o) => { obr += o; pokr += o; };
    return { html: `<p class="polecenie">Kręć łyżką w kółko</p><div class="miska" id="miska"><svg viewBox="0 0 260 260"><circle cx="130" cy="130" r="124" fill="#e3eae4"/><circle cx="130" cy="130" r="108" fill="${kolorDania(m.klucz)}"/><g id="wir" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="7" stroke-linecap="round"><path d="M130 52a78 78 0 0 1 78 78M130 208a78 78 0 0 1-78-78M130 86a44 44 0 0 1 44 44M130 174a44 44 0 0 1-44-44"/></g><g id="lyzka"><ellipse cx="130" cy="70" rx="21" ry="29" fill="#b87a42"/><rect x="123" y="-34" width="14" height="88" rx="7" fill="#a0632f"/></g></svg></div><div class="termometr"><u id="ukrecone"></u></div><button type="button" class="guzik glowny duzy" data-akcja>Mieszaj</button>`,
      start() { const el = document.getElementById("miska"), k = (e) => { const r = el.getBoundingClientRect(); return Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2); }; el.onpointerdown = (e) => { kat = k(e); el.setPointerCapture(e.pointerId); }; el.onpointerup = el.onpointercancel = () => { kat = null; }; el.onpointermove = (e) => { if (kat == null) return; const n = k(e); let r = n - kat; if (r > Math.PI) r -= 2 * Math.PI; if (r < -Math.PI) r += 2 * Math.PI; kat = n; krec(Math.abs(r) / (2 * Math.PI)); }; },
      klatka(dt) { czasM += dt; document.getElementById("lyzka")?.setAttribute("transform", `rotate(${pokr * 360} 130 130)`); document.getElementById("wir")?.setAttribute("transform", `rotate(${pokr * 230} 130 130)`); const u = document.getElementById("ukrecone"); if (u) u.style.width = Math.min(100, (obr / cel) * 100) + "%"; if (obr >= cel) etapKoniec(100 - Math.max(0, czasM - 6.5) * 8); else if (czasM > limit) etapKoniec((obr / cel) * 60); },
      akcja() { krec(.22); ton(240 + (obr % 1) * 60, .05, "sine", .05); } };
  },
  /* przytrzymaj i puść na kresce */
  lej(m, t) {
    const cel = 58 + Math.random() * 26; let p = 0, leje = false, bylo = false; const kol = m.etapy[m.nr][3] || /ketchup/i.test(t) ? "#cf2a1a" : /oliw/.test(t) ? "#7fa53a" : /kakao/.test(t) ? "#5a3420" : /kompot|malin/.test(t) ? "#a3163c" : /pomidor/.test(t) ? "#cf2a1a" : /sojow/.test(t) ? "#3d2215" : /bulion/.test(t) ? "#d9a441" : /zakwas/.test(t) ? "#d9c7a0" : /limonk/.test(t) ? "#a9cf4a" : /espresso/.test(t) ? "#3d2215" : /cytryn/.test(t) ? "#f5d432" : /panko|masł|olej/.test(t) ? "#e0a53c" : /rosół/.test(t) ? "#d9a441" : "#fdf8e6";
    return { html: `<p class="polecenie" id="lejInfo">Przytrzymaj i puść równo z kreską</p><div class="naczynie" data-lej><div class="strumien" id="strumien" style="background:${kol}"></div><div class="plyn" id="plyn" style="background:${kol}"></div><i class="miarka" style="bottom:${cel}%"></i></div><button type="button" class="guzik glowny duzy" data-lej>Przytrzymaj</button>`,
      /* za wczesne puszczenie albo przerwany dotyk tylko zatrzymuje lanie, można lać dalej */
      trzymaj(tak, przerwane) { if (tak && !bylo && !leje) { leje = true; ton(420, .15, "sine", .04); } else if (!tak && leje) { leje = false; if (przerwane || p < cel - 14) { document.getElementById("lejInfo").textContent = "Jeszcze trochę. Przytrzymaj dalej"; } else { bylo = true; const od = Math.abs(p - cel); etapKoniec(od < 3.5 ? 100 : 100 - (od - 3.5) * 4.5); } } document.getElementById("strumien")?.classList.toggle("leci", leje); },
      klatka(dt) { if (!leje) return; p += (34 + z.tr) * dt; const e = document.getElementById("plyn"); if (e) e.style.height = Math.min(100, p) + "%"; if (p >= 100) { leje = false; bylo = true; etapKoniec(10); } } };
  }
};

/* ---------- 6. PĘTLA CZASU I STEROWANIE ---------- */
function tik(dt) {
  if (z.pauza) return;
  if (z.przyszlo < z.ile) { z.czekaj -= dt; if (z.czekaj <= 0 || z.miejsca.every((m) => !m)) wpusc(); }
  document.getElementById("gKolejka").textContent = `Klienci: ${z.przyszlo} z ${z.ile}`;
  z.miejsca.forEach((k, i) => {
    if (!k || k.stan !== "czeka") return; const robi = z.m?.i === i; if (!graStan.spokojnie) k.zostalo -= dt * (robi ? .45 : 1) * (1 + .08 * z.stoly.filter((s) => s?.brudny).length);
    if (robi) k.zostalo = Math.max(k.zostalo, k.max * .04); // danie, które już robisz, nie przepadnie
    const q = k.zostalo / k.max, n = q > .65 ? 2 : q > .35 ? 1 : 0; if (n !== k.nastroj) { k.nastroj = n; rysujGoscia(i); } else { const p = document.querySelector(`.gosc[data-i="${i}"] .cierpliwosc i`); if (p) p.style.width = Math.max(0, q * 100) + "%"; }
    if (k.zostalo <= 0) { if (robi) { z.m = null; stanowiskoPuste("Za późno"); } z.uciekli++; ton(140, .4, "sawtooth", .05); odchodzi(i, "zly", los(TEKSTY[z.e].uciekl)); [0, 1, 2].forEach((j) => j !== i && rysujGoscia(j)); }
  });
  tikSali(dt); if (z?.nr >= 300000) tikNocy(dt);
  const g = z?.m?.gra; if (g && !g.stop) g.klatka?.(dt);
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-gra], [data-wez], [data-zam], [data-dodatek]"); if (!b) return; const x = b.dataset;
  if (x.wez || x.zam != null || x.dodatek) { if (z?.m && !z.m.gra.stop) z.m.gra.klik?.(b); return; }
  if (x.gra === "dzien") zacznijDzien(+x.nr); if (x.gra === "menu") { graRysuj(); scrollTo(0, 0); } if (x.gra === "wyjdz") { graStop(); graRysuj(); } if (x.gra === "obsluz") obsluz(+x.i);
  if (x.gra === "remanent") { remanent(); scrollTo(0, 0); } if (x.gra === "paczki") dokupWszystko(); if (x.gra === "przydzial") odbierzPrzydzial();
  if (x.gra === "paczka" && kupPaczke(x.co, epoka(nastepnyDzien()))) { ton(880, .12, "triangle"); remanent(); document.querySelector(`[data-co="${x.co}"]`)?.focus({ preventScroll: true }); }
  if (x.gra === "kup") { const c = sprzet()[x.co][2]; if (graStan.zl >= c) { graStan.zl -= c; graStan.mam.push(x.co); graZapisz(); graRysuj(); powiedz(`${sprzet()[x.co][0]} już w barze`); } }
});
document.addEventListener("pointerdown", (e) => { const g = z?.m?.gra; if (!g || g.stop) return; if (e.target.closest("[data-akcja]")) g.akcja?.(); const l = e.target.closest("[data-lej]"); if (l && g.trzymaj && !e.button) { e.preventDefault(); getSelection()?.removeAllRanges(); try { l.setPointerCapture(e.pointerId); } catch { /* starsza przeglądarka */ } g.trzymaj(true); } });
["dragstart", "selectstart"].forEach((t) => document.addEventListener(t, (e) => { if (z?.m && e.target.closest?.("#stanowisko") || e.target.parentElement?.closest?.("[data-lej], [data-akcja]")) e.preventDefault(); }));
addEventListener("blur", () => { const g = z?.m?.gra; if (g && !g.stop) g.trzymaj?.(false, true); });
["pointerup", "pointercancel"].forEach((t) => document.addEventListener(t, () => { const g = z?.m?.gra; if (g && !g.stop) g.trzymaj?.(false, t === "pointercancel"); }));
let spacja = false; // spacja użyta w grze nie może przy okazji kliknąć przycisku na stronie
document.addEventListener("keydown", (e) => { const g = z?.m?.gra; if (e.code !== "Space" || !g || g.stop || !(g.akcja || g.trzymaj)) return; e.preventDefault(); spacja = true; if (e.repeat) return; g.akcja?.(); g.trzymaj?.(true); });
document.addEventListener("keyup", (e) => { if (e.code === "Space" && spacja) { spacja = false; e.preventDefault(); } const g = z?.m?.gra; if (e.code === "Space" && g && !g.stop && (g.akcja || g.trzymaj)) { e.preventDefault(); g.trzymaj?.(false); } });
document.addEventListener("contextmenu", (e) => { if (e.target.closest("[data-lej]")) e.preventDefault(); });
document.addEventListener("change", (e) => { if (e.target.id === "spokojnie") { graStan.spokojnie = e.target.checked; graZapisz(); } });
