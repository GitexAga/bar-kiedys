/* ŻYCIE BARU
   1. Stali klienci (historie w trzech odcinkach i pamiątki)   2. Zdarzenia dnia   3. Wystrój
   Grafiki: wrzuć do folderu „zdjecia” plik w-<nazwa>.webp (np. w-paprotka.webp), a zastąpi rysunek ozdoby. */
graStan.znajomi ??= {}; graStan.ozdoby ??= {}; graStan.widziane ??= {};

/* ---------- 1. STALI KLIENCI ---------- */
/* odcinki: [co mówi, [odpowiedź, reakcja], [odpowiedź, reakcja]] */
const STALI = {
  zenek: { e: "kiedys", n: "Pan Zenek", c: "wasy czapka", z: 11, danie: "mielony", kto: "Hydraulik. Codziennie mielony.", odcinki: [
    ["Mielony to jedyna pewna rzecz w tym tygodniu. A ta pani z trwałą, co siada przy oknie… jak ma na imię?", ["Krysia", "Krysia. Ładnie. Proszę zapomnieć, że pytałem."], ["Proszę samemu zapytać", "Samemu! Pod zlew wejdę bez strachu, ale zapytać?"]],
    ["Naprawiłem pani Krysi kran. Trzy godziny, choć uszczelka to pięć minut. Zaparzyła mi herbatę.", ["I co dalej?", "Nic. Wypiłem i uciekłem. Klucz francuski u niej został."], ["Trzeba było zepsuć drugi kran", "Myślałem o tym. W łazience też ma kran."]],
    ["Oddała mi klucz i spytała, czy umiem tańczyć. Powiedziałem, że tak. Skłamałem. Podeptałem jej obie stopy, a ona, że w niedzielę też ma czas!", ["To kiedy ślub?", "Ciszej! Najpierw muszę się nauczyć walca."], ["Gratuluję, panie Zenku", "Pani Halina dała nam po kompocie. Na koszt baru! Pierwszy raz w historii."]]],
    dar: ["Zdjęcie z potańcówki", "Jedna odbitka dla baru, bo tu się zaczęło."] },
  krysia: { e: "kiedys", n: "Pani Krysia", c: "trwala", z: 6, danie: "leniwe", kto: "Szwaczka. Siada przy oknie.", odcinki: [
    ["Szyję osiemdziesiąt kołnierzyków dziennie. A własnej sukienki nie mam kiedy.", ["Należy się Pani wolna sobota", "Wolna sobota! Niech Pan Kierownik nie słyszy, bo się zakrztusi."], ["Jaka by była?", "W słoneczniki. Żeby mnie było widać z drugiego końca ulicy."]],
    ["Zdobyłam materiał! Stałam cztery godziny i myślałam, że to kolejka po buty. A to zasłony. W słoneczniki.", ["To przeznaczenie", "Albo pomyłka w hurtowni. Biorę jedno i drugie."], ["A buty?", "Buty rzucili dzień wcześniej. Jak zawsze."]],
    ["Na potańcówce trzy panie pytały, skąd taka sukienka. Z zagranicy? A ja na to: z okna.", ["Zazdrościły!", "Jedna już odpina swoje firanki."], ["I co zostało z zasłony?", "Kawałek. Akurat na fartuszek."]]],
    dar: ["Fartuszek w słoneczniki", "Uszyty z resztki zasłony. W kieszonce był przepis na racuchy."], przepis: "racuchy" },
  jacus: { e: "kiedys", n: "Mały Jacuś", c: "dziecko grzywka", z: 4, danie: "kompot", kto: "Lat osiem. Zawodowy kapslarz.", odcinki: [
    ["Zbieram drużynę do wyścigu kapsli. Mam czerwony, żółty i dwa białe. Brakuje mi zielonego.", ["Popytam za ladą", "Ale taki bez rdzy. Rdza spowalnia."], ["A czemu zielony?", "Bo zielonego nikt nie ma. Dlatego wygra."]],
    ["Trasa szła od trzepaka do kiosku. Byłem trzeci, bo pies zjadł mi lidera.", ["Pies cały?", "Cały. Kapsel też, ale musiałem poczekać do rana."], ["To powinna być dyskwalifikacja", "Pies twierdzi, że nie znał przepisów."]],
    ["Wygrałem! Zielonym! Mama mówi, że to śmieci, i wyrzuca. Może tu poleżeć? Kiedyś po niego wrócę.", ["Schowam go dobrze", "Najlepiej za obrazkiem. Tam nikt nie sprząta."], ["Obiecujesz wrócić?", "Słowo kapslarza."]]],
    dar: ["Zielony kapsel", "Mistrz trasy trzepak – kiosk. Czeka na właściciela."] },
  jacek: { e: "dzis", n: "Pan Jacek", c: "lysy okulary", z: 4, danie: "kompot", kto: "Wrócił w te strony po latach.", odcinki: [
    ["Dziwne uczucie. Ten blat był kiedyś wyższy ode mnie.", ["Pan tu już był?", "Codziennie. Miałem osiem lat i ważne sprawy."], ["Blat jest ten sam", "Wiem. Tu od spodu wydrapałem rower. Proszę nie sprawdzać."]],
    ["Mama stała w kolejce, a ja siedziałem tu z kompotem. Jeździłem wtedy w wielkich wyścigach. Kapslami.", ["I wygrywał Pan?", "Raz. To był najlepszy dzień mojego życia. Ślub proszę wpisać na drugim miejscu."], ["Kapslami?", "Rozgrywka na najwyższym poziomie. Chodnika."]],
    [() => (pamiatka("jacus") ? "Zostawiłem tu kiedyś zielony kapsel. Pewnie dawno go… Chwila. On tu jest? Za obrazkiem? Przez pięćdziesiąt lat?!" : "Zostawiłem tu kiedyś zielony kapsel, za obrazkiem. Pewnie dawno go wyrzucili. Nic nie szkodzi, przyniosłem drugi."), ["Proszę, jest Pański", "Nie, nie. Niech wisi tutaj. Tylko w ramce, jak należy."], ["Słowo kapslarza", "…Skąd to u Was? A, prawda. Bar pamięta."]]],
    dar: ["Kapsel w ramce", "Wisi dokładnie tam, gdzie była meta."] },
  junior: { e: "dzis", n: "Pan Zenek junior", c: "wasy lysy", z: 9, danie: "mielony", kto: "Syn hydraulika i szwaczki.", odcinki: [
    ["Moi rodzice poznali się w tym barze. Tata mówi, że przy mielonym. Mama, że przy zepsutym kranie.", ["Kto ma rację?", "Mama. To ustalone od pięćdziesięciu lat."], ["Dla Pana też mielony?", "W bułce, bo czasy się zmieniły. Tacie nie mówię."]],
    ["W niedzielę mają pięćdziesiątą rocznicę. Szukam sali, a oni na to: żadnych sal, żadnych gołąbków w liściu złota.", ["Zróbmy to tutaj", "Tutaj? Mama się popłacze. Dobrze, robimy."], ["A co by chcieli?", "Mielonego i leniwe. Tak samo jak wtedy."]],
    ["Hela otworzyła wczoraj tylko dla nich. Tata znowu podeptał mamie stopy. Pięćdziesiąt lat i ani trochę postępu.", ["Ale zatańczył", "Całą piosenkę. A potem naprawił Wam kran."], ["A mama?", "Miała na sobie sukienkę w słoneczniki. Pasowała."]]],
    dar: ["Pięćdziesiąt lat później", "Ten sam stolik, ta sama para, te same buty."] },
  lena: { e: "dzis", n: "Lena, trzecia klasa", c: "dziecko dlugie", z: 14, danie: "leniwe", kto: "Zbiera materiały do szkoły.", odcinki: [
    ["Mam przynieść przepis rodzinny. U nas w domu rodzinny jest tylko numer do pizzerii.", ["Zapytaj babcię", "Babcia odbiera telefon tylko po serialu. Poczekam."], ["Numer też się liczy", "Pani powiedziała, że nie. Sprawdzałam."]],
    ["Babcia podyktowała. „Mąki ile weźmie, piec aż będzie”. Ile weźmie?! Aż co będzie?!", ["Trzeba to z nią upiec", "Upiekłyśmy. Mąka weźmie trzysta gramów. Zapisałam!"], ["Babcie tak mają", "Zmierzyłam ją wagą kuchenną. To znaczy mąkę, a nie babcię."]],
    ["Dostałam szóstkę! Pani zjadła dwa kawałki i poprosiła o kopię. Dla Was też mam, z rysunkiem.", ["Wkleję do zeszytu Heli", "Tylko równo. I proszę podpisać, że to moje."], ["A babcia co na to?", "Powiedziała „no, no”. To u niej jak dwie szóstki."]]],
    dar: ["Szarlotka na szóstkę", "Przepis babci Leny, wreszcie z miarami."], przepis: "szarlotka" }
};
const odcinek = (id) => stanE(STALI[id].e).znajomi[id] || 0, pamiatka = (id) => odcinek(id) >= 3, staliEpoki = (e) => Object.keys(STALI).filter((k) => STALI[k].e === e);
const wstaw = (svg, x, y, w, h) => svg.replace("<svg ", `<svg x="${x}" y="${y}" width="${w}" height="${h}" `);
const fotka = (srodek, tlo) => `<svg viewBox="0 0 120 100" aria-hidden="true"><rect x="2" y="2" width="116" height="96" fill="#fbf6e6"/><rect x="2" y="2" width="116" height="96" fill="none" stroke="#fbf6e6" stroke-width="4" stroke-dasharray="4 3"/><rect x="9" y="9" width="102" height="82" fill="${tlo}"/>${srodek}</svg>`;
const slonecznik = (x, y, r) => `<g transform="translate(${x} ${y})">${[0, 45, 90, 135].map((k) => `<ellipse rx="${r}" ry="${r * .32}" transform="rotate(${k})" fill="#f2b632"/>`).join("")}<circle r="${r * .4}" fill="#6b3d1c"/></g>`;
const kapsel = (x, y, r) => `<g transform="translate(${x} ${y})"><circle r="${r}" fill="none" stroke="#0b5742" stroke-width="${r * .3}" stroke-dasharray="${r * .24} ${r * .15}"/><circle r="${r * .93}" fill="#139068"/><circle r="${r * .66}" fill="none" stroke="#d6f0e2" stroke-width="${r * .07}"/><path d="M${-r * .3} ${r * .1}L${-r * .05} ${r * .32}L${r * .36} ${-r * .26}" fill="none" stroke="#fff" stroke-width="${r * .17}"/></g>`;
const PAMIATKI = {
  zenek: () => fotka(`<g fill="#d9b779">${[20, 45, 70, 95].map((x) => `<circle cx="${x}" cy="20" r="4"/>`).join("")}</g><g style="filter:sepia(.75)">${wstaw(osoba("wasy", 1, 11), 14, 30, 52, 62)}${wstaw(osoba("trwala", 1, 6), 54, 30, 52, 62)}</g><rect y="91" width="120" height="7" fill="#fbf6e6"/>`, "#8d6d47"),
  krysia: () => `<svg viewBox="0 0 120 100" aria-hidden="true"><path d="M44 14Q60 -10 76 14" fill="none" stroke="#c8301c" stroke-width="4"/><path d="M40 10H80V40L98 90H22L40 40Z" fill="#fdf3cf"/><path d="M22 90H98" stroke="#c8301c" stroke-width="5"/><path d="M36 41H84" stroke="#c8301c" stroke-width="5"/>${slonecznik(52, 25, 8)}${slonecznik(70, 28, 7)}${slonecznik(37, 76, 8)}${slonecznik(83, 72, 8)}<path d="M46 52H74V72Q60 80 46 72Z" fill="#f7e3a2" stroke="#c98b3d" stroke-width="2"/>${slonecznik(60, 63, 7)}</svg>`,
  jacus: () => `<svg viewBox="0 0 120 100" aria-hidden="true"><ellipse cx="60" cy="88" rx="34" ry="5" fill="#0003"/>${kapsel(60, 49, 34)}</svg>`,
  jacek: () => `<svg viewBox="0 0 120 100" aria-hidden="true"><rect x="13" y="4" width="94" height="92" fill="#6b3f22"/><rect x="21" y="12" width="78" height="76" fill="#f7f1da"/>${kapsel(60, 44, 24)}<text x="60" y="82" text-anchor="middle" font-size="10" font-family="Barlow, Arial, sans-serif" fill="#14241d">META</text></svg>`,
  junior: () => fotka(`${wstaw(osoba("wasy okulary beret", 1, 11), 14, 30, 52, 62)}${wstaw(osoba("trwala okulary", 1, 6).replaceAll("#1f1a18", "#c9ccc8").replaceAll("#3a2517", "#c9ccc8").replaceAll("#6b4022", "#c9ccc8").replaceAll("#a9652b", "#c9ccc8").replaceAll("#c99b4d", "#c9ccc8"), 54, 30, 52, 62)}<text x="60" y="27" text-anchor="middle" font-size="19" font-weight="700" font-family="Barlow Condensed, Arial, sans-serif" fill="#f2b632">50</text><rect y="91" width="120" height="7" fill="#fbf6e6"/>`, "#1c4a3d"),
  lena: () => `<svg viewBox="0 0 120 100" aria-hidden="true"><g transform="rotate(-3 60 50)"><rect x="18" y="4" width="84" height="92" fill="#fff"/><path d="M18 22H102M18 32H102M18 82H102M18 92H102" stroke="#a9c8e6"/><path d="M28 4V96" stroke="#e58a80"/><text x="34" y="19" font-size="11" textLength="62" lengthAdjust="spacingAndGlyphs" font-weight="700" font-family="Caveat, cursive" fill="#26436b">Szarlotka babci</text><path d="M36 74L88 74L88 54L46 44Z" fill="#e0a856" stroke="#8a4f2b" stroke-width="2.500"/><path d="M39 66L88 64" stroke="#fdf3cf" stroke-width="5"/><circle cx="88" cy="32" r="12" fill="none" stroke="#c8301c" stroke-width="2.500"/><text x="88" y="38" text-anchor="middle" font-size="17" font-weight="700" font-family="Caveat, cursive" fill="#c8301c">6</text></g></svg>`
};
const pamiatkaKarta = (id) => { const s = STALI[id]; return pamiatka(id) ? `<figure class="pamiatka">${PAMIATKI[id]()}<figcaption><b>${s.dar[0]}</b><span>${s.dar[1]}</span></figcaption></figure>` : `<figure class="pamiatka brak-p"><div>?</div><figcaption><b>${s.n}</b><span>${odcinek(id) ? `Historia: ${odcinek(id)} z 3` : "Jeszcze się nie znacie"}</span></figcaption></figure>`; };
const pamiatkiHtml = (w) => `<section class="pamiatki"><h2>Pamiątki od klientów</h2><p>Stali klienci opowiadają swoje historie po kawałku. Na koniec coś zostawiają.</p><div class="pamiatki-siatka">${staliEpoki(w).map(pamiatkaKarta).join("")}</div></section>`;
const staliHtml = (w) => `<section class="stali"><h2>Stali klienci</h2><div class="stali-siatka">${staliEpoki(w).map((id) => { const s = STALI[id], n = odcinek(id); return `<div class="staly"><span>${osoba(s.c, n / 3 * .5 + .5, s.z)}</span><div><b>${s.n}</b><p>${s.kto}</p><i aria-label="Historia: ${n} z 3">${[0, 1, 2].map((k) => `<u class="${k < n ? "tak" : ""}"></u>`).join("")}</i>${n >= 3 ? `<small>${s.dar[0]}</small>` : ""}</div></div>`; }).join("")}</div></section>`;

/* rozmowa: czas w barze stoi */
let rozmowa = null;
function opowiesc(k) {
  const s = STALI[k.staly], n = odcinek(k.staly), o = s.odcinki[n]; rozmowa = { id: k.staly, n };
  pokazPrzerwe(`<div class="portret">${osoba(s.c, 1, s.z)}</div><div><b>${s.n}, odcinek ${n + 1} z 3</b><blockquote>${typeof o[0] === "function" ? o[0]() : o[0]}</blockquote><div class="rzad">${[1, 2].map((i) => `<button type="button" class="guzik" data-gra="odpowiedz" data-nr="${i}">${o[i][0]}</button>`).join("")}</div></div>`);
}
function odpowiedz(i) {
  if (!rozmowa || rozmowa.odp) return; const { id, n } = rozmowa, s = STALI[id]; rozmowa.odp = true; graStan.znajomi[id] = n + 1; graZapisz(); const dar = n === 2;
  document.querySelector(".opowiesc").innerHTML = `<div class="portret">${osoba(s.c, 1, s.z)}</div><div><b>${s.n}</b><blockquote>${s.odcinki[n][i][1]}</blockquote>${dar ? `<div class="dar">${PAMIATKI[id]()}<p><b>${s.dar[0]}</b>${s.dar[1]}<small>${s.przepis ? `Pamiątka wisi w barze, a przepis jest w zeszycie ${s.e === "kiedys" ? "babci" : "Heli"}.` : "Pamiątka wisi w barze i jest w zeszycie."}</small></p></div>` : ""}<button type="button" class="guzik glowny" data-gra="koniec-przerwy">Wracam do pracy</button></div>`;
  if (dar) { z.pamiatki.push(id); fanfara(); odswiezSciane(); } else ton(784, .2, "triangle", .08); document.querySelector('[data-gra="koniec-przerwy"]').focus({ preventScroll: true });
}
function pokazPrzerwe(html) { if (!z) return; z.pauza = true; const s = document.getElementById("stanowisko"); s.innerHTML = `<div class="opowiesc">${html}</div>`; [0, 1, 2].forEach(rysujGoscia); s.scrollIntoView({ block: "nearest" }); }
function koniecPrzerwy() { if (!z) return; rozmowa = null; z.pauza = false; [0, 1, 2].forEach(rysujGoscia); stanowiskoPuste(); czyKoniec(); }
const czyKoniec = () => { if (z && !z.pauza && !z.m && z.przyszlo >= z.ile && z.miejsca.every((m) => !m)) koniecDnia(); };

/* ---------- 2. ZDARZENIA DNIA ---------- */
const NAPOJE = ["latte", "bubble", "sok", "smoothie", "cola", "woda", "lemoniada"];
const ZDARZENIA = {
  swiatlo: { e: "kiedys", t: "Zgasło światło", o: "Dwudziesty stopień zasilania. Pani Halina wyjmuje świeczki.", ef: "Przy świecach jest nastrój: napiwki większe o połowę.", nap: 1.5 },
  kontrola: { e: "kiedys", t: "Kontrola!", o: "Dziś wpadnie pan z Sanepidu. Ma teczkę i białe rękawiczki.", ef: "Zrób mu danie na co najmniej 75%. Premia 30 zł, a za wpadkę mandat 15 zł.", gosc: { n: "Pan z Sanepidu", cechy: "krawat okulary", tekst: "Kontrola. Poproszę: %. I próbkę ścierki." } },
  wycieczka: { e: "kiedys", od: 3, t: "Wycieczka szkolna", o: "Trzydzieścioro dzieci i jedna zmęczona pani. Wszyscy chcą naleśniki.", ef: "Dużo naleśników. Jeśli nikt nie wyjdzie głodny, pani dopłaca 25 zł.", danie: "nalesniki" },
  dostawa: { e: "kiedys", t: "Rzucili towar!", o: "Pod zaplecze podjechała ciężarówka, o której nikt nic nie wiedział.", ef: "" },
  krytyk: { e: "dzis", t: "Krytyk incognito", o: "Hela dostała cynk: dziś przyjdzie krytyk kulinarny. Podobno w ciemnych okularach.", ef: "Zrób mu danie na co najmniej 85%, a recenzja przyniesie 50 zł.", gosc: { n: "Zwykły klient", cechy: "okulary czapkaZ", tekst: "Jestem zupełnie zwykłym klientem. %." } },
  terminal: { e: "dzis", t: "Padł terminal", o: "Hela wyłączyła i włączyła. Nie pomogło. Dziś tylko gotówka.", ef: "Na koniec każdego zamówienia wydajesz resztę." },
  film: { e: "dzis", t: "Film w internecie", o: "Ktoś nagrał, jak smażysz. Dwa miliony wyświetleń przez noc.", ef: "Wszyscy chcą to samo i się spieszą, ale napiwki są większe o połowę.", nap: 1.5, cierpl: .85, danie: "?" },
  upal: { e: "dzis", t: "Upał", o: "Trzydzieści sześć stopni, a klimatyzacja właśnie westchnęła i zgasła.", ef: "Każdy bierze zimny napój, więc zarabiasz 4 zł więcej. Czekają krócej.", cierpl: .85 }
};
/* plan dnia: kto stały przyjdzie i co się wydarzy */
function planDnia(nr, e) {
  staliEpoki(e).sort((a, b) => odcinek(a) - odcinek(b)).slice(0, 2).forEach((id, i) => { z.plan[2 + i * 2] = { staly: id }; });
  if (nr > 10 && !rokDnia(nr).niespodzianka) return planRoku(nr, e); if (nr > 10) { planRoku(nr, e); z.hit = null; }
  if ((nr === 1 || nr === 6) && !graStan.gwiazdki[nr]) return;
  const pula = tasuj(Object.keys(ZDARZENIA).filter((k) => ZDARZENIA[k].e === e && !ZDARZENIA[k].rok && poziom(nr) >= (ZDARZENIA[k].od || 0))).sort((a, b) => (graStan.widziane[a] || 0) - (graStan.widziane[b] || 0)), id = pula[0], d = ZDARZENIA[id];
  graStan.widziane[id] = (graStan.widziane[id] || 0) + 1; z.zd = id; let ef = d.ef;
  if (d.gosc) z.plan[3] = { gosc: id };
  if (d.danie) { z.hit = d.danie === "?" ? los(noweDania(nr)) : d.danie; if (d.danie === "?") ef += ` Hit dnia: ${danieO(z.hit)[e].tytul}.`; }
  if (id === "dostawa") { const p = Object.keys(potrzebne(nr)).sort((a, b) => zostalo(a) - zostalo(b)).slice(0, 3); p.forEach((x) => { graStan.magazyn[x] = zostalo(x) + PACZKA; }); ef = `Za darmo do spiżarni: ${p.map((x) => PRODUKTY[x][0]).join(", ")}.`; }
  graZapisz(); return `<div class="zdarzenie"><small>Dziś w barze</small><h2>${d.t}</h2><p>${d.o}</p><p class="efekt">${ef}</p><button type="button" class="guzik glowny duzy" data-gra="koniec-przerwy">Otwieram bar</button></div>`;
}
/* kto wchodzi jako n-ty: poprawki do zwykłego klienta */
function goscPlanu(n) {
  const p = z.plan[n], g = {};
  if (p?.staly) { const s = STALI[p.staly]; Object.assign(g, { staly: p.staly, n: s.n, cechy: s.c, ziarno: s.z, id: s.danie, wzor: pamiatka(p.staly) ? "To co zawsze: %." : "Dla mnie jak zwykle: %." }); }
  else if (p?.gosc) { const x = ZDARZENIA[p.gosc].gosc; Object.assign(g, { gosc: p.gosc, n: x.n, cechy: x.cechy, ziarno: 21, wzor: x.tekst }); }
  else if (z.rok) goscRoku(n, g);
  else if (z.hit) { g.id = z.hit; if (z.zd === "wycieczka") Object.assign(g, { n: ["Ania z 3b", "Tomek z 3b", "Beatka z 3b", "Robert z 3b", "Kasia z 3b", "Piotrek z 3b"][n % 6], cechy: n % 2 ? "dziecko grzywka" : "dziecko dlugie", wzor: los(["%! %!", "Pani powiedziała, że wolno: %.", "Ja też %! I on też!", "Czy będzie dokładka? %."]) }); }
  return g;
}
function poPodaniu(k, sr) {
  const premia = (t, zl) => { z.premie.push([t, zl]); z.utarg = Math.max(0, z.utarg + zl); };
  if (k.gosc === "kontrola") { k.byl = true; sr >= 75 ? premia("Kontrola zdana", 30) : premia("Mandat z kontroli", -15); }
  if (k.gosc === "krytyk") { k.byl = true; if (sr >= 85) premia("Świetna recenzja", 50); else z.premie.push(["Recenzja: „poprawnie”", 0]); }
}
function zamknijZdarzenie() { if (z.zd === "wycieczka" && !z.uciekli && z.oceny.length) { z.premie.push(["Dopłata od wycieczki", 25]); z.utarg += 25; } }
MINI.reszta = (m) => {
  const c = 14 + Math.floor(Math.random() * 32), b = c < 20 ? 20 : c < 50 ? 50 : 100, r = b - c, zle = [r + 10, r > 10 ? r - 10 : r + 5];
  return { html: `<p class="polecenie">Rachunek: <b>${c} zł</b>. Klient podaje banknot:</p><div class="banknot n${b}"><i>${b}</i><span>złotych</span><i>${b}</i></div><p class="polecenie">Ile reszty?</p><div class="zamiana">${tasuj([r, ...zle]).map((x) => `<button type="button" class="guzik" data-zam="${x === r ? 1 : 0}">${x} zł</button>`).join("")}</div>`,
    klik(g) { if (g.dataset.zam == null) return; document.querySelectorAll("[data-zam]").forEach((x) => { x.disabled = true; if (x.dataset.zam === "1") x.classList.add("glowny"); }); etapKoniec(g.dataset.zam === "1" ? 100 : 25); } };
};

/* ---------- 3. WYSTRÓJ ---------- */
/* gdzie: sciana, lada albo styl (klasa CSS w-<nazwa> na całym barze) */
const listek = (x, y, k, r = 20, kol = "#2f8f5b") => `<path d="M0 0Q${r * .5} ${-r * .42} ${r} 0Q${r * .5} ${r * .42} 0 0" transform="translate(${x} ${y}) rotate(${k})" fill="${kol}"/>`;
const OZDOBY = {
  paprotka: { e: "kiedys", n: "Paprotka", o: "Obowiązkowa w każdym lokalu.", c: 40, gdzie: "sciana", rys: () => `<path d="M50 0L34 52M50 0L66 52" stroke="#c9a46b" stroke-width="2"/>${[-172, -150, -125, -100, -80, -55, -30, -8, 14, 166, 145, 35].map((k, i) => listek(50, 54, k, 38 + i % 3 * 6, i % 2 ? "#2f8f5b" : "#46a86f")).join("")}<path d="M30 52H70L64 78H36Z" fill="#b5532c"/><rect x="28" y="49" width="44" height="7" fill="#cf6a3e"/>` },
  jelen: { e: "kiedys", n: "Jeleń na rykowisku", o: "Dzieło nieznanego mistrza. Lepiej, żeby tak zostało.", c: 70, gdzie: "sciana", w: 130, rys: () => `<rect x="2" y="6" width="126" height="88" fill="#b98a2f"/><rect x="7" y="11" width="116" height="78" fill="#8a611c"/><rect x="12" y="16" width="106" height="68" fill="#f0c58a"/><path d="M12 56L36 34L56 52L84 28L118 54V84H12Z" fill="#6d8f7f"/><path d="M12 66Q60 54 118 68V84H12Z" fill="#3f6b45"/><circle cx="98" cy="29" r="6" fill="#fff1c4"/><g fill="#5a3420"><path d="M46 62Q48 52 62 53H78Q86 54 85 64L84 78H80L79 67H57L56 78H52L51 66Z"/><path d="M49 60L41 44L35 42L34 37L44 36L54 53Z"/></g><path d="M41 37Q36 28 40 20M38 30L32 25M44 36Q50 28 48 20M48 29L54 24" stroke="#5a3420" stroke-width="2.200" fill="none"/>` },
  kalendarz: { e: "kiedys", n: "Kalendarz zdzierak", o: "Na odwrocie każdej kartki porada domowa.", c: 30, gdzie: "sciana", w: 80, rys: () => { const d = new Date(); return `<rect x="8" y="8" width="64" height="84" rx="3" fill="#8f2417"/><rect x="14" y="26" width="52" height="60" fill="#fffef6"/><circle cx="40" cy="16" r="3" fill="#f7eeb8"/><rect x="14" y="26" width="52" height="13" fill="#c8301c"/><text x="40" y="36" text-anchor="middle" font-size="9" font-weight="600" font-family="Barlow, Arial, sans-serif" fill="#fff">${d.toLocaleDateString("pl-PL", { month: "long" }).toUpperCase()}</text><text x="40" y="76" text-anchor="middle" font-size="36" font-weight="700" font-family="Barlow Condensed, Arial, sans-serif" fill="#14241d">${d.getDate()}</text>`; } },
  syfon: { e: "kiedys", n: "Syfon", o: "Woda z gazem, zanim to było modne.", c: 35, gdzie: "lada", w: 60, rys: () => `<ellipse cx="30" cy="96" rx="19" ry="3" fill="#0003"/><path d="M15 44Q15 32 24 28H36Q45 32 45 44V92Q45 96 41 96H19Q15 96 15 92Z" fill="#5fb0c9" opacity=".92"/><path d="M20 46V88" stroke="#d8f1f7" stroke-width="4" stroke-linecap="round"/><path d="M15 52H45M15 62H45M15 72H45M15 82H45" stroke="#3c8aa3" stroke-width="1.500" opacity=".6"/><rect x="22" y="14" width="16" height="16" fill="#c7cfcc"/><path d="M22 16H8V26" stroke="#c7cfcc" stroke-width="6" fill="none"/><path d="M34 16L50 8" stroke="#c8301c" stroke-width="7" stroke-linecap="round"/>` },
  cerata: { e: "kiedys", n: "Cerata w kratę", o: "Zmywalna. Przeżyje nas wszystkich.", c: 60, gdzie: "styl", rys: () => `<rect x="6" y="20" width="88" height="60" fill="#fff"/><g fill="#c8301c" opacity=".55">${[0, 1, 2, 3].map((i) => `<rect x="${6 + i * 24}" y="20" width="12" height="60"/>`).join("")}${[0, 1, 2].map((i) => `<rect x="6" y="${20 + i * 24}" width="88" height="12"/>`).join("")}</g>` },
  girlanda: { e: "kiedys", n: "Girlanda z bibuły", o: "Została po akademii. Szkoda wyrzucić.", c: 45, gdzie: "styl", rys: () => `<path d="M4 26Q50 62 96 26" stroke="#8a8f86" stroke-width="2" fill="none"/>${["#c8301c", "#f2b632", "#0f6b52", "#3577b8", "#c8301c"].map((k, i) => { const x = 10 + i * 17, y = [32, 42, 45, 42, 33][i]; return `<path d="M${x} ${y - 2}h14l-7 22z" fill="${k}"/>`; }).join("")}` },
  neon: { e: "dzis", n: "Neon", o: "Świeci, brzęczy i dobrze wychodzi na zdjęciach.", c: 140, gdzie: "sciana", w: 190, rys: () => `<g fill="none" font-family="Marcellus, Georgia, serif" font-size="38" text-anchor="middle"><g class="neon"><text x="95" y="56" stroke="#ff5a3c" stroke-width="6" opacity=".35">Bar Kiedyś</text><text x="95" y="56" fill="#ffd9cf" stroke="#ff7a5c" stroke-width="1.200">Bar Kiedyś</text></g></g><path d="M22 72H168" stroke="#ffcf5c" stroke-width="8" opacity=".3" stroke-linecap="round"/><path d="M22 72H168" stroke="#ffe9ae" stroke-width="3" stroke-linecap="round"/>` },
  monstera: { e: "dzis", n: "Monstera", o: "Paprotka, tylko z kontem w internecie.", c: 60, gdzie: "sciana", rys: () => `${[[-150, 34], [-120, 40], [-90, 44], [-58, 40], [-28, 34]].map(([k, r], i) => { const x = 50 + Math.cos(k * Math.PI / 180) * r * .8, y = 62 + Math.sin(k * Math.PI / 180) * r; return `<path d="M50 70L${x} ${y}" stroke="#1c6b45" stroke-width="2.500"/><g transform="translate(${x} ${y}) rotate(${k + 90})"><path d="M0 12Q-19 6 -15 -9Q-9 -20 0 -22Q9 -20 15 -9Q19 6 0 12Z" fill="${i % 2 ? "#2f9a62" : "#3fae74"}"/><path d="M-17 -5L-6 -3M-15 4L-5 3M17 -5L6 -3M15 4L5 3" stroke="#14271f" stroke-width="2.600"/><path d="M0 10V-19" stroke="#8fdcb0" stroke-width="1.200"/></g>`; }).join("")}<path d="M34 70H66L62 96H38Z" fill="#f1ece0"/><path d="M34 70H66L65 77H35Z" fill="#d9d1bd"/>` },
  winyl: { e: "dzis", n: "Płyta na ścianie", o: "Po babci. Gra tylko jedną stronę.", c: 70, gdzie: "sciana", rys: () => `<rect x="6" y="6" width="88" height="88" fill="#c9a46b"/><rect x="11" y="11" width="78" height="78" fill="#efe7d3"/><circle cx="50" cy="50" r="35" fill="#141414"/><g fill="none" stroke="#3d3d3d"><circle cx="50" cy="50" r="30"/><circle cx="50" cy="50" r="25"/><circle cx="50" cy="50" r="20"/></g><path d="M50 50L70 21A35 35 0 0 1 80 32Z" fill="#fff" opacity=".12"/><circle cx="50" cy="50" r="12" fill="#c8301c"/><circle cx="50" cy="50" r="2.500" fill="#efe7d3"/>` },
  kot: { e: "dzis", n: "Kot Kotlet", o: "Nic nie robi. Goście przychodzą dla niego.", c: 150, gdzie: "lada", w: 100, rys: () => `<ellipse cx="52" cy="96" rx="38" ry="3" fill="#0004"/><path class="ogon" d="M84 90Q100 82 92 62" stroke="#d98a3d" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M28 96Q24 60 50 58Q88 56 88 96Z" fill="#e39a4a"/><path d="M60 60Q64 70 60 78M72 64Q76 72 73 82" stroke="#b86a22" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M20 28L18 8L34 18H50L66 8L64 28Q70 56 42 58Q14 56 20 28Z" fill="#e39a4a"/><path d="M22 14L23 24L30 19ZM62 14L61 24L54 19Z" fill="#f3b9a0"/><path d="M42 18V28M35 19V26M49 19V26" stroke="#b86a22" stroke-width="3.500" stroke-linecap="round"/><path d="M27 36Q31 32 35 36M49 36Q53 32 57 36" stroke="#2a1c10" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M39 43H45L42 46Z" fill="#a34b3a"/><path d="M36 50Q42 52 42 46Q42 52 48 50" stroke="#2a1c10" stroke-width="2" fill="none"/><ellipse cx="38" cy="94" rx="9" ry="5" fill="#fbe5c8"/><ellipse cx="56" cy="94" rx="9" ry="5" fill="#fbe5c8"/>` },
  cegla: { e: "dzis", n: "Ceglana ściana", o: "Pod tynkiem była cały czas.", c: 120, gdzie: "styl", rys: () => `<rect x="6" y="14" width="88" height="72" fill="#4a2f25"/>${[0, 1, 2, 3, 4].map((r) => [0, 1, 2, 3].map((i) => { const x = Math.max(8, 8 + i * 30 - (r % 2) * 15), k = Math.min(92, 8 + i * 30 - (r % 2) * 15 + 27); return k > x ? `<rect x="${x}" y="${17 + r * 14}" width="${k - x}" height="11" fill="${["#9c5a42", "#8a4c37", "#a8664c"][(r + i) % 3]}"/>` : ""; }).join("")).join("")}` },
  lampki: { e: "dzis", n: "Sznur lampek", o: "Połowa działa. Ta ładniejsza.", c: 80, gdzie: "styl", rys: () => `<path d="M4 26Q50 62 96 26" stroke="#7b8b84" stroke-width="2" fill="none"/>${[[12, 32], [30, 41], [50, 44], [70, 41], [88, 32]].map(([x, y]) => `<circle cx="${x}" cy="${y + 9}" r="13" fill="#f2b632" opacity=".25"/><rect x="${x - 3}" y="${y}" width="6" height="5" fill="#26302c"/><circle cx="${x}" cy="${y + 10}" r="6" fill="#ffe9ae"/>`).join("")}` }
};
const maOzdobe = (id) => graStan.ozdoby[id] != null, wisi = (id) => graStan.ozdoby[id] === true, ozdobyEpoki = (e) => Object.keys(OZDOBY).filter((k) => OZDOBY[k].e === e);
const ozdobaRys = (id) => (window.ZDJECIA?.[`w-${id}.webp`] ? `<img src="${plik(`w-${id}.webp`)}" alt="">` : `<svg viewBox="0 0 ${OZDOBY[id].w || 100} 100" aria-hidden="true">${OZDOBY[id].rys()}</svg>`);
const styleBaru = (e) => ozdobyEpoki(e).filter((k) => wisi(k) && OZDOBY[k].gdzie === "styl").map((k) => " w-" + k).join("");
const scianaHtml = (e) => { const o = ozdobyEpoki(e).filter((k) => wisi(k) && OZDOBY[k].gdzie === "sciana").map((k) => `<span data-w="${k}">${ozdobaRys(k)}</span>`), p = staliEpoki(e).filter(pamiatka).map((k) => `<span class="mala" title="${STALI[k].dar[0]}">${PAMIATKI[k]()}</span>`), pas = ["girlanda", "lampki"].find((k) => OZDOBY[k].e === e && wisi(k)); return `<div class="sciana-w">${pas ? pasGory(pas) : ""}${o.length + p.length ? `<div class="na-scianie">${o.concat(p).join("")}</div>` : ""}</div>`; };
const pasGory = (id) => `<div class="pas-gory ${id}">${Array.from({ length: 26 }, (_, i) => `<i style="--n:${i}"></i>`).join("")}</div>`;
const ladaHtml = (e) => ozdobyEpoki(e).filter((k) => wisi(k) && OZDOBY[k].gdzie === "lada").map((k) => `<span class="na-ladzie">${ozdobaRys(k)}</span>`).join("") + (z?.zd === "swiatlo" ? `<span class="swieca" style="left:18%"></span><span class="swieca" style="left:50%"></span><span class="swieca" style="left:82%"></span>` : "");
function odswiezSciane() { const s = document.querySelector(".gra .lada .sciana-w"); if (s && z) s.outerHTML = scianaHtml(z.e); }
const dniaNr = (e) => (e === epoka(nastepnyDzien()) ? nastepnyDzien() : e === "kiedys" ? 5 : 10);
function wystrojHtml(e) {
  const s = staliEpoki(e)[1];
  return `<section class="wystroj"><h2>Wystrój baru</h2><p>Każda ozdoba sprawia, że klienci czekają trochę chętniej. ${e === "kiedys" ? "Wystrój z dzisiejszych czasów kupisz po przełączeniu na Dziś." : "Rzeczy z PRL kupisz po przełączeniu na Kiedyś."}</p>
    <div class="lada podglad${styleBaru(e)}">${tloBaru(e, dniaNr(e))}${scianaHtml(e)}<div class="goscie">${[0, 1, 2].map((i) => `<div class="gosc">${i === 1 ? osoba(STALI[s].c, 1, STALI[s].z) : ""}</div>`).join("")}</div><div class="blat">${ladaHtml(e)}</div></div>
    <div class="ozdoby">${ozdobyEpoki(e).map((id) => { const o = OZDOBY[id], ma = maOzdobe(id); return `<div class="ozdoba${wisi(id) ? " jest" : ""}">${ozdobaRys(id)}<b>${o.n}</b><span>${o.o}</span><button type="button" class="guzik" data-gra="ozdoba" data-co="${id}" ${!ma && graStan.zl < o.c ? "disabled" : ""}>${ma ? wisi(id) ? "Zdejmij" : "Powieś" : `${o.c} zł`}</button></div>`; }).join("")}</div></section>`;
}
function klikOzdoba(id) {
  const o = OZDOBY[id]; if (maOzdobe(id)) graStan.ozdoby[id] = !graStan.ozdoby[id]; else { if (graStan.zl < o.c) return; graStan.zl -= o.c; graStan.ozdoby[id] = true; powiedz(`${o.n}: już w barze`); ton(880, .12, "triangle"); ton(1175, .2, "triangle", .1, .09); }
  graZapisz(); const y = scrollY; graRysuj(); scrollTo(0, y); document.querySelector(`[data-gra="ozdoba"][data-co="${id}"]`)?.focus({ preventScroll: true });
}
const urokBaru = (e) => 1 + ozdobyEpoki(e).filter(wisi).length * .02;
document.addEventListener("click", (e) => { const x = e.target.closest("[data-gra]")?.dataset; if (!x) return; if (x.gra === "odpowiedz") odpowiedz(+x.nr); if (x.gra === "koniec-przerwy") koniecPrzerwy(); if (x.gra === "ozdoba") klikOzdoba(x.co); });

/* rysunki do przepisów w prezencie */
SKLADNIKI.racuchy = () => `<ellipse cx="50" cy="78" rx="46" ry="9" fill="#fff" stroke="#c8301c" stroke-width="2"/>${[[32, 66], [66, 67], [49, 54], [36, 44], [61, 42]].map(([x, y]) => `<ellipse cx="${x}" cy="${y + 4}" rx="20" ry="9" fill="#a8622a"/><ellipse cx="${x}" cy="${y}" rx="20" ry="9" fill="#dc9a4b"/><ellipse cx="${x - 3}" cy="${y - 2}" rx="12" ry="4.500" fill="#edb970"/>`).join("")}<g fill="#fff">${[[50, 38], [60, 36], [68, 41], [36, 41], [44, 50], [57, 45], [30, 62], [70, 63], [54, 51]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.700"/>`).join("")}</g>`;
SKLADNIKI.szarlotka = () => `<ellipse cx="50" cy="80" rx="46" ry="8" fill="#e9f3ec" stroke="#1c4a3d" stroke-width="2"/><path d="M12 74L88 78V48L24 36Z" fill="#f3d58a"/><path d="M12 74L88 78V70L13 66Z" fill="#c98540"/><path d="M22 41L88 54V46L24 34Z" fill="#c98540"/><path d="M24 34L62 22L88 44V48Z" fill="#e0a856"/><g fill="#eebf74"><circle cx="40" cy="32" r="4"/><circle cx="52" cy="29" r="4"/><circle cx="62" cy="34" r="4.500"/><circle cx="50" cy="37" r="4"/><circle cx="72" cy="40" r="4"/><circle cx="64" cy="26" r="3"/></g><path d="M22 56L44 60M34 66L62 68M54 56L78 62" stroke="#d9a441" stroke-width="4" stroke-linecap="round"/>`;
