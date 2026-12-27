/* SPIŻARNIA, KARTKI, BONY I AKTUALIZACJE GRY
   1. Dane   2. Spiżarnia i kartki   3. Ekran „Remanent”   4. Bony z zamówieniami   5. Aktualizacje */

/* ---------- 1. DANE ---------- */
/* Co nowego w grze. Nową wersję dopisz NA GÓRZE listy: gra sama pokaże ją graczom, a ich postęp zostanie. */
const AKTUALIZACJE = [
  { nr: "4.0", data: "27 grudnia 2026", tytul: "Dwie kuchnie, dwie gry", co: ["Kuchnia Kiedyś i kuchnia Dziś to teraz dwie osobne gry. Każda ma własny kalendarz, kasę, lodówkę, bar, załogę i zapis.", "Cały rok to teraz 365 dni, od 1 stycznia do 31 grudnia, ze świętami w swoich datach. Potem zaczyna się rok drugi, trzeci i następne.", "Kiedyś: ogródek za domem z grządkami, kurami, jabłonią, piwniczką na słoiki i panem Zdzisiem zza płotu.", "Dziś: szklarnia z lampami i ulem oraz dostawy na telefon. Pakujesz torbę i wysyłasz kuriera.", "Karta i ceny: sama decydujesz, co jest tańsze, a co droższe.", "Czworo nowych stałych klientów. Ich historie zaczynają się w PRL i kończą dzisiaj.", "Nocna zmiana po udanym dniu i marzenia, na które odkładasz latami.", "Save po każdym kliencie: możesz wyjść w środku dnia i wrócić do tej samej zmiany.", "Danie, które już robisz, nie przepada, a nalewanie działa pewniej na telefonie i myszką.", "Aparat: robisz zdjęcie z baru i zapisujesz je na dysku.", "Twój dotychczasowy postęp został podzielony między obie kuchnie."] },
  { nr: "3.0", data: "27 grudnia 2026", tytul: "Cały rok za ladą", co: ["Po dziesięciu dniach zaczyna się rok: 24 nowe dni ze świętami. Każdy miesiąc grasz dwa razy, w PRL i dziś.", "Sala baru: klienci wchodzą, siadają przy stolikach i jedzą, a Ty sprzątasz i zbierasz drobne.", "Nowe ruchy w kuchni: wałkowanie, lepienie pierogów, panierowanie, podrzucanie naleśników i układanie talerza.", "Rozwój: z budki przy dworcu robisz restaurację roku i zatrudniasz załogę.", "Album 24 pamiątek z prawdziwymi historiami i 24 odznaki.", "Dziewięć świątecznych przepisów, od faworków po barszcz z uszkami.", "Twój postęp zostaje. Jeśli masz już za sobą dziesięć dni, zaczynasz od stycznia."] },
  { nr: "2.4", data: "27 grudnia 2026", tytul: "Życie baru", co: ["Sześcioro stałych klientów opowiada swoje historie. Każda ma trzy odcinki i pamiątkę na koniec.", "Osiem zdarzeń dnia: kontrola, wycieczka, brak prądu, krytyk incognito i inne.", "Wystrój baru: paprotka, jeleń na rykowisku, neon, kot Kotlet i osiem innych rzeczy.", "Dwa nowe przepisy, tylko w prezencie od klientów."] },
  { nr: "2.3", data: "27 grudnia 2026", tytul: "Dwa sklepy", co: ["Kuchnia Kiedyś ma sklep PRL: kartki, puste półki, kolejka i stoisko dewizowe za bony.", "Kuchnia Dziś ma market z koszykiem, promocjami i kasą samoobsługową.", "Zakupy trafiają do spiżarni baru i do Twojej lodówki.", "Na start dostajesz 60 zł i 3 bony."] },
  { nr: "2.2", data: "27 grudnia 2026", tytul: "Dwa zeszyty", co: ["Babcia i Hela mają osobne zeszyty. Przełączasz je guzikiem Kiedyś i Dziś.", "30 nowych przepisów: krówki, pączki, carbonara, makaroniki i inne.", "Dwa radia: w kuchni Kiedyś przeboje PRL, w kuchni Dziś dzisiejsze hity.", "Po każdym ukończonym dniu dochodzi jeden przepis babci i dwa Heli."] },
  { nr: "2.1", data: "27 grudnia 2026", tytul: "Nowa kuchnia", co: ["Kuchnia i lodówka w wersji Dziś mają nowe grafiki.", "Lampy, czajnik i zioła w kuchni reagują na kliknięcie.", "„Na co masz ochotę?” podpowiada danie do nastroju.", "Radio gra przeboje PRL, ma pięć stacji i miejsce na Twoje płyty."] },
  { nr: "2.0", data: "27 grudnia 2026", tytul: "Kartki i spiżarnia", co: ["Po każdym dniu robisz remanent: widzisz, czego brakuje i co dokupić.", "Za ukończony dzień dostajesz kartki na produkty.", "Zamówienia klientów są zapisane na bonach.", "Zeszyt babci: z każdym dniem odkrywasz nowe strony."] },
  { nr: "1.1", data: "27 grudnia 2026", tytul: "Gablota", co: ["Klienci proszą też o słodycze i napoje.", "Doszło sześć dań, między innymi pierogi i żurek."] },
  { nr: "1.0", data: "27 grudnia 2026", tytul: "Otwarcie baru", co: ["Dziesięć dni za ladą, od PRL do dziś."] }
];
const PACZKA = 3; // tyle porcji jest w jednej paczce
/* w PRL te produkty kupisz tylko z kartką */
const NA_KARTKI = ["jajka", "mieso", "schab", "kielbasa", "boczek", "maslo", "cukier", "maka", "ryz", "czekolada"];
const DROGIE = ["mieso", "schab", "kielbasa", "boczek", "ryba", "losos", "czekolada", "kawa", "nori", "ser", "orzechy"];
/* gdy czegoś zabraknie: [dobry zamiennik, zły, zły] */
const ZASTEP = {
  jajka: ["skrobia z wodą", "galaretka", "kefir z solą"], maslo: ["olej", "ser topiony", "majonez"], smietana: ["gęsty jogurt", "budyń", "majonez"], twarog: ["gęsty serek ricotta", "ser topiony", "śmietana z kartonu"], ser: ["inny topliwy ser", "twaróg z cukrem", "margaryna"], mleko: ["woda i łyżka śmietany", "sok jabłkowy", "ocet"], kefir: ["maślanka", "mleko z puszki", "woda gazowana"],
  mascarpone: ["gęsta śmietana", "smalec", "ketchup"], mozzarella: ["inny łagodny ser", "twaróg z cukrem", "budyń"], feta: ["słony twaróg", "ser topiony", "cukier puder"], mieso: ["drobno posiekane mięso", "parówka w kakao", "mokra bułka"], schab: ["pierś z kurczaka", "pasztet", "salceson"], kielbasa: ["wędzony boczek", "śledź", "marchew"], boczek: ["wędzona kiełbasa", "szynka z galaretką", "ser biały"], ryba: ["inna biała ryba", "śledź w occie", "pasztet"], losos: ["wędzony pstrąg", "parówka", "śledź w śmietanie"],
  pieczarki: ["boczniaki", "oliwki", "rzodkiewki"], pomidory: ["pomidory z puszki", "ketchup z cukrem", "papryka w proszku"], marchew: ["dynia", "jabłko z musztardą", "ogórek kiszony"], pietruszka: ["pasternak", "banan", "rzodkiewka"], buraki: ["czerwona kapusta", "wiśnie", "pomidor"], salata: ["szpinak", "koperek", "szczypiorek"], ogorek: ["cukinia", "banan", "burak"], kapusta: ["jarmuż", "sałata z cukrem", "seler naciowy"], awokado: ["pasta z groszku", "majonez z cukrem", "banan"], owoce: ["mrożone owoce", "pomidorki", "buraczki"],
  ziemniaki: ["bataty", "ryż z dżemem", "jabłka"], cebula: ["por", "jabłko", "rzodkiewka"], czosnek: ["czosnek suszony", "imbir z cukrem", "cynamon"], cytryna: ["odrobina octu", "mleko", "miód"], pomarancza: ["mandarynki", "marchew", "ketchup"], bagietka: ["bułka przekrojona na pół", "herbatniki", "makaron"], jablko: ["gruszka", "ziemniak", "ogórek"], banan: ["dojrzałe mango", "ogórek", "ziemniak"], tortilla: ["cienki naleśnik", "wafel", "liść laurowy"], bulka: ["inne pieczywo", "biszkopt", "makaron"],
  maka: ["skrobia", "cukier puder", "proszek do pieczenia"], cukier: ["miód", "sól", "mąka"], ryz: ["kasza jaglana", "cukier", "groszek"], tarta: ["starte suche pieczywo", "cukier puder", "kasza gryczana"], olej: ["smalec", "woda", "ocet"], ocet: ["sok z cytryny", "woda", "syrop"], bulion: ["woda z warzywami i solą", "herbata", "kompot"], koncentrat: ["świeże pomidory", "sok z buraka", "dżem"], fasola: ["ciecierzyca", "orzechy", "kukurydza z cukrem"], ciecierzyca: ["biała fasola", "winogrona", "płatki owsiane"], soja: ["sól i kropla octu", "cola", "kawa"], zakwas: ["ogórki kiszone z sokiem", "mleko", "kefir z cukrem"], groszek: ["zielona fasolka", "winogrona", "kapary z cukrem"], majonez: ["gęsty jogurt z musztardą", "budyń", "bita śmietana"], kakao: ["starta gorzka czekolada", "kawa z solą", "cynamon"],
  herbatniki: ["biszkopty", "suchy chleb z solą", "chipsy"], mlekoP: ["mleko skondensowane", "mąka", "cukier puder"], mlekoS: ["mleko w proszku i cukier", "śmietana z solą", "majonez"], czekolada: ["kakao i masło", "kawa", "powidła"], orzechy: ["pestki słonecznika", "groszek", "kukurydza"], sliwki: ["suszone śliwki i wędzona papryka", "oliwki", "winogrona"], makaron: ["inny długi makaron", "ryż z cukrem", "bułka"], nori: ["cienki omlet", "liść kapusty z cukrem", "folia"], komosa: ["kasza jaglana", "cukier", "sezam z miodem"], kawa: ["mocna kawa zbożowa", "cola", "kakao z wodą"]
};

/* ---------- 2. SPIŻARNIA I KARTKI ---------- */
/* starszy zapis gry dostaje nowe pola, a postęp zostaje */
graStan.magazyn ??= {}; graStan.kartki ??= { jajka: 1, maslo: 1, mieso: 1, cukier: 1 };
const nastepnyDzien = () => nrDnia(epokaGry, graStan.d);
const zostalo = (id) => graStan.magazyn[id] || 0, maKartke = (id) => graStan.kartki[id] || 0;
const naKartki = (id, e) => e === "kiedys" && NA_KARTKI.includes(id);
const cena = (id, e) => { const c = (DROGIE.includes(id) ? 8 : 4) * (e === "dzis" ? 1.5 : 1); return Math.round(e === "dzis" && maKartke(id) ? c / 2 : c); };
/* produkty potrzebne w danym dniu: { mąka: w ilu daniach } */
function potrzebne(nr) { const w = {}, e = epoka(nr); daniaDnia(nr).forEach((id) => produktyDania(`${id}-${e}`).forEach((p) => { w[p] = (w[p] || 0) + 1; })); return w; }
/* nowe dania przychodzą z pierwszą dostawą produktów */
function dostawaNaStart(nr) { Object.keys(potrzebne(nr)).forEach((p) => { graStan.magazyn[p] ??= PACZKA; }); graZapisz(); }
function dajKartki(ile, nr) {
  const e = epoka(nr), kand = tasuj(Object.keys(potrzebne(nr)).filter((p) => e === "dzis" || NA_KARTKI.includes(p))), nowe = {};
  for (let i = 0; i < ile && kand.length; i++) { kand.sort((a, b) => zostalo(a) + 3 * maKartke(a) - zostalo(b) - 3 * maKartke(b)); const p = kand[0]; graStan.kartki[p] = maKartke(p) + 1; nowe[p] = (nowe[p] || 0) + 1; }
  graZapisz(); return nowe;
}
function moznaKupic(id, e) { return naKartki(id, e) && !maKartke(id) ? "kartka" : graStan.zl < cena(id, e) ? "zl" : ""; }
function kupPaczke(id, e) {
  if (moznaKupic(id, e)) return false;
  graStan.zl -= cena(id, e); if (maKartke(id) && (e === "dzis" || naKartki(id, e))) graStan.kartki[id]--;
  graStan.magazyn[id] = zostalo(id) + PACZKA; graZapisz(); return true;
}
/* jedna kartka na produkt */
const kartkaNa = (id, ile = 1, e = "kiedys") => `<div class="kart ${e}"><small>${e === "kiedys" ? "Kartka na" : "Kupon −50%"}</small>${produktRys(id)}<b>${PRODUKTY[id][0]}</b>${ile > 1 ? `<i>× ${ile}</i>` : ""}</div>`;
const listaKartek = (k, e) => Object.entries(k).filter(([, n]) => n > 0).map(([id, n]) => kartkaNa(id, n, e)).join("");

/* ---------- 3. REMANENT ---------- */
let dzisZuzyte = {}, dzisZabraklo = {}; // z ostatniego dnia, na podsumowanie
function remanent() {
  const nr = nastepnyDzien(), e = epoka(nr); dostawaNaStart(nr);
  const potrz = potrzebne(nr), prod = Object.keys(potrz).sort((a, b) => zostalo(a) - zostalo(b) || potrz[b] - potrz[a]), brak = prod.filter((p) => !zostalo(p)), malo = prod.filter((p) => zostalo(p) > 0 && zostalo(p) < PACZKA), jest = prod.filter((p) => zostalo(p) >= PACZKA);
  const wiersz = (p) => { const co = moznaKupic(p, e), n = zostalo(p); return `<li class="${n ? n < PACZKA ? "malo" : "dosc" : "brak"}">${produktRys(p)}<div><b>${PRODUKTY[p][0]}</b><small>${n ? `Zostało: ${n}` : "Pusto"}${dzisZuzyte[p] ? `, dziś zużyto: ${dzisZuzyte[p]}` : ""}</small></div>${naKartki(p, e) ? `<span class="na-kartke${maKartke(p) ? " ma" : ""}">${maKartke(p) ? `Masz kartki: ${maKartke(p)}` : "Na kartki"}</span>` : e === "dzis" && maKartke(p) ? `<span class="na-kartke ma">Kupon −50%</span>` : ""}<button type="button" class="guzik" data-gra="paczka" data-co="${p}" ${co ? "disabled" : ""}>${co === "kartka" ? "Brak kartki" : `Kup, ${cena(p, e)} zł`}</button></li>`; };
  const grupa = (t, l) => (l.length ? `<h2>${t}</h2><ul class="spis">${l.map(wiersz).join("")}</ul>` : ""), zabr = Object.keys(dzisZabraklo), kart = listaKartek(graStan.kartki, e);
  document.getElementById("bar").innerHTML = `<section class="remanent"><h1>Remanent</h1><p class="gra-wstep">${zabr.length ? `Dziś zabrakło: ${zabr.map((p) => PRODUKTY[p][0]).join(", ")}. ` : ""}${brak.length + malo.length ? `Uzupełnij spiżarnię: następny dzień to ${nazwaDnia(nr)}.` : `Spiżarnia jest gotowa. Następny dzień: ${nazwaDnia(nr)}.`}</p>
    <div class="kasa"><b>${graStan.zl} zł</b><span>w kasie. Paczka to ${PACZKA} porcje.</span><button type="button" class="guzik" data-gra="paczki" ${brak.concat(malo).some((p) => !moznaKupic(p, e)) ? "" : "disabled"}>Dokup, co trzeba</button><button type="button" class="guzik glowny" data-gra="dzien" data-nr="${nr}">Zacznij: ${nazwaDnia(nr)}</button><button type="button" class="guzik" data-gra="menu">Kalendarz</button></div>
    ${kart ? `<h2>${e === "kiedys" ? "Twoje kartki" : "Twoje kupony"}</h2><p>${e === "kiedys" ? "Mięso, masło czy cukier kupisz tylko z kartką. Resztę normalnie, za złotówki." : "Kartki się skończyły. Kupujesz, co chcesz, a kupon obniża cenę o połowę."}</p><div class="karty">${kart}</div>` : ""}
    ${grupa("Brakuje", brak)}${grupa("Kończy się", malo)}${grupa("Masz dosyć", jest)}</section>`;
}
function dokupWszystko() {
  const nr = nastepnyDzien(), e = epoka(nr); let n = 0;
  for (;;) { const p = Object.keys(potrzebne(nr)).filter((x) => zostalo(x) < PACZKA && !moznaKupic(x, e)).sort((a, b) => zostalo(a) - zostalo(b) || cena(a, e) - cena(b, e))[0]; if (!p) break; kupPaczke(p, e); n++; }
  powiedz(`Kupione paczki: ${n}`); remanent();
}

/* ---------- 4. BONY Z ZAMÓWIENIAMI ---------- */
function rysujBon(i) {
  const el = document.querySelector(`.bon[data-bon="${i}"]`), k = z?.miejsca[i]; if (!el) return; if (!k) { el.className = "bon"; el.innerHTML = ""; return; }
  const brak = k.stan === "czeka" && z.m?.i !== i ? produktyDania(`${k.id}-${z.e}`).filter((p) => !zostalo(p)) : [], d = danieO(k.id);
  el.className = `bon jest ${k.stan}${z.m?.i === i ? " robi" : ""}`;
  el.innerHTML = `<small>${z.e === "kiedys" ? "Bon" : "Zamówienie"} nr ${k.nrBonu}</small><b>${z.e === "dzis" && d.dzisNazwa || d.nazwa}</b>${k.dodatek ? `<span class="${k.plama ? "plama" : ""}">${k.plama ? "tłusta plama" : `+ ${GABLOTA[z.e][k.dodatek]}`}</span>` : ""}${brak.length ? `<em>Brak: ${brak.map((p) => KROTKO[p] || PRODUKTY[p][0]).join(", ")}</em>` : ""}`;
}

/* ---------- 5. AKTUALIZACJE I PRZYDZIAŁ DNIA ---------- */
const dzisData = () => new Date().toLocaleDateString("sv");
function wiesciGry() {
  const wpis = (x) => `<h3>${x.nr} ${x.tytul}</h3><p class="cichy">${x.data}</p><ul>${x.co.map((c) => `<li>${c}</li>`).join("")}</ul>`;
  const nowa = graStan.wersja !== AKTUALIZACJE[0].nr, przydzial = graStan.przydzial !== dzisData(), a = AKTUALIZACJE[0];
  return `${przydzial ? `<div class="pasek-wiesci"><p><b>Dzisiejszy przydział.</b> Codziennie czekają na Ciebie dwie nowe kartki.</p><button type="button" class="guzik glowny" data-gra="przydzial">Odbierz</button></div>` : ""}
    <details class="nowosci" ${nowa ? "open" : ""}><summary><b>Co nowego</b> <span>Wersja ${a.nr}: ${a.tytul}</span>${nowa ? "<mark>Nowe</mark>" : ""}</summary>${wpis(a)}<details class="starsze"><summary>Starsze wersje</summary>${AKTUALIZACJE.slice(1).map(wpis).join("")}</details></details>`;
}
function odbierzPrzydzial() { graStan.przydzial = dzisData(); const nr = nastepnyDzien(); dostawaNaStart(nr); const n = dajKartki(2, nr); powiedz(`Dostajesz ${epoka(nr) === "kiedys" ? "kartki" : "kupony"}: ${Object.keys(n).map((p) => PRODUKTY[p][0]).join(", ")}`); graRysuj(); }
