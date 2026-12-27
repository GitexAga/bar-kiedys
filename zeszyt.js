/* ZESZYTY: babci Haliny i wnuczki Heli
   SEKRETY: [sekret babci, rada Heli] dla dań z menu. Pozostałe przepisy mają sekret w przepisy2.js. */
const SEKRETY = {
  zurek: ["Zakwas wstrząśnij, zanim wlejesz. Najlepsze siedzi na dnie butelki.", "Do ramenu daję łyżkę babcinego zakwasu. Nikt nie zgadł, co to jest."],
  pierogi: ["Do ciasta tylko gorąca woda. Od zimnej robi się twarde jak podeszwa.", "Ryż do sushi studzę wachlarzem z gazety. Babcia się śmieje, ale błyszczy."],
  schabowy: ["Panieruj tuż przed smażeniem. Jak poleży, panierka odejdzie.", "Kefir przez noc robi z niego poduszkę."],
  nalesniki: ["Pierwszy naleśnik jest zawsze dla kucharki.", "Tortilla to też naleśnik, tylko się nie przyznaje."],
  bigos: ["Bigos lubi trzy dni i jeden mróz.", "Kapustę piekę do ciemnych brzegów. Wtedy dymu nie brakuje."],
  placki: ["Odlej wodę z ziemniaków, ale skrobię z dna wrzuć z powrotem.", "Jeden duży zamiast czterech. Mniej stania przy patelni."],
  kompot: ["Goździki trzy, nie więcej. To kompot, a nie apteka.", "Kostki lodu robię z kawy, wtedy latte się nie rozwadnia."],
  jajka: ["Jajka z tygodnia obierają się lepiej niż wczorajsze.", "Awokado skrapiam cytryną od razu, inaczej szarzeje."],
  pomidorowa: ["Koncentrat najpierw na masło, potem do garnka. Robi się słodszy.", "Pomidory piekę przecięciem do góry, żeby sok odparował."],
  zapiekanka: ["Pieczarki smaż, aż przestaną syczeć. Mokre rozmoczą bułkę.", "Na pizzę mniej znaczy więcej. Trudno, ale prawda."],
  mielony: ["Bułkę mocz w mleku, a nie w wodzie. I wyciśnij.", "Kotlet solę dopiero na patelni, wtedy jest miękki."],
  leniwe: ["Twaróg musi być suchy. Mokry wypije całą mąkę.", "Sernika nie wyjmuję od razu. On się obraża i pęka."],
  ryba: ["Zrób dzień wcześniej. W lodówce się przegryzie.", "Kroję łososia zimnym, mokrym nożem."],
  fasolka: ["Fasolę mocz całą noc, a sól dodaj, gdy będzie miękka.", "Ciecierzycę wycieram ścierką do sucha. Bez tego nie chrupie."],
  kogel: ["Kręć w jedną stronę, aż cukier przestanie zgrzytać.", "Banana mrożę w plasterkach. Cały połamał mi blender."],
  blok: ["Herbatniki łam w ręku, a nie wałkiem. Mają być kawałki.", "Brownie wyjmuję, gdy wydaje się niedopieczone."]
};
/* W „Kiedyś” oglądasz zeszyt babci Haliny, w „Dziś” zeszyt Heli. Dania z menu odkrywasz w dniach 1–5, przepisy z przepisy2.js po każdym ukończonym dniu. */
const dzienStrony = (id) => { const d = dodatkowy(id); return d ? dzienOdkrycia(d) + .5 : NOWE_E[wersja].findIndex((n) => n.includes(id)) + 1; };
const poCzym = (id) => `Po dniu ${dataTekst(dodatkowy(id) ? dzienOdkrycia(dodatkowy(id)) : dzienStrony(id) - 1)}`;
const odkrytaStrona = (id) => dodatkowy(id)?.dar ? pamiatka(dodatkowy(id).dar) : graStan.d >= dzienStrony(id);
const stronyZeszytu = (w) => [...NOWE.flat(), ...DODATKOWE.filter((d) => d.w === w).map((d) => d.id)].map((id, i) => [id, dzienStrony(id), i]).sort((a, b) => a[1] - b[1] || a[2] - b[2]).map((x) => x[0]);
const nazwaStrony = (id, w) => { const d = danieO(id); return w === "dzis" && d.dzisNazwa || d.nazwa; };
const stronaZ = { kiedys: "", dzis: "" };
function zeszytEkran(id) {
  const dod = id && dodatkowy(id); if (dod && dod.w !== wersja) ustawWersje(dod.w);
  const w = wersja, babci = w === "kiedys", S = stronyZeszytu(w); if (id && S.includes(id)) stronaZ[w] = id; if (!stronaZ[w]) stronaZ[w] = S[0];
  const x = stronaZ[w], i = S.indexOf(x), d = danieO(x), v = d[w], ma = odkrytaStrona(x), od = S.filter(odkrytaStrona).length;
  const kiedy = (y) => dodatkowy(y)?.dar ? "Prezent" : poCzym(y), sekret = dodatkowy(x) ? d.sekret : SEKRETY[x][babci ? 0 : 1];
  return `<div class="naglowek-rzad"><h1>${babci ? "Zeszyt babci" : "Zeszyt Heli"}</h1><p>Masz ${od} z ${S.length} przepisów. Po każdym dniu w barze dochodzą nowe. <button type="button" class="link" data-ustaw="${babci ? "dzis" : "kiedys"}">${babci ? "Otwórz zeszyt Heli" : "Otwórz zeszyt babci"}</button></p></div>
    <div class="zeszyt-rama ${w}"><nav class="zakladki-z" aria-label="Strony zeszytu">${S.map((y) => `<a href="#zeszyt/${y}" class="${odkrytaStrona(y) ? "" : "zamk"}" ${y === x ? 'aria-current="page"' : ""}>${odkrytaStrona(y) ? nazwaStrony(y, w) : kiedy(y)}</a>`).join("")}</nav>
    <section class="zeszyt" aria-label="${ma ? nazwaStrony(x, w) : "Zaklejona strona"}"><div class="kartka-z lewa-z">${ma ? `<h2>${nazwaStrony(x, w)}</h2><div class="wklejka">${obraz(x, w)}</div><p class="hist">${dodatkowy(x) || babci ? d.historia : `${v.opis} ${d.laczy || ""}`}</p>` : `<div class="zaklejona"><h2>Strona zaklejona</h2><p>${dodatkowy(x)?.dar ? `Dostaniesz ją od kogoś: ${STALI[dodatkowy(x).dar].n}. Wysłuchaj całej historii w barze.` : `${poCzym(x)} w barze ją odkleisz.`}</p><a class="guzik glowny" href="#gra">Graj</a></div>`}</div>
      <div class="kartka-z prawa-z">${ma ? `<h3>Potrzeba</h3><ul>${v.skladniki.slice(0, 9).map((s) => `<li>${s[2].split(",")[0]}${s[0] != null ? `, ${ilosc(s[0], s[1])}` : ""}</li>`).join("")}${v.skladniki.length > 9 ? "<li>i jeszcze trochę</li>" : ""}</ul><p class="czas-z">Czas: ${czas(v.czas)}</p>${babci ? `<div class="sekret"><b>Sekret Haliny</b><p>${sekret}</p></div>` : `<div class="zolta"><b>Moja rada</b><p>${sekret}</p></div>`}<a class="guzik glowny" href="#danie/${x}" data-wersja-talonu="${w}">Ugotuj to</a>` : ""}</div></section>
    <div class="rzad strzalki"><a class="guzik" href="#zeszyt/${S[(i + S.length - 1) % S.length]}">← Poprzednia</a><span>${i + 1} z ${S.length}</span><a class="guzik" href="#zeszyt/${S[(i + 1) % S.length]}">Następna →</a></div></div>${pamiatkiHtml(w)}`;
}
/* co doszło po ukończonym dniu: [id, epoka] */
const nowePrzepisy = (nr) => [...(NOWE_E[epoka(nr)][poziom(nr)] || []).map((id) => [id, epoka(nr)]), ...DODATKOWE.filter((d) => d.w === epoka(nr) && dzienOdkrycia(d) === poziom(nr)).map((d) => [d.id, d.w])];

/* MOJA KARTKA: karta zaopatrzenia z pieczątkami */
const pieczatka = (gw) => `<svg class="stempel" viewBox="0 0 200 150" role="img" aria-label="Danie gotowe, gwiazdki: ${gw}"><g fill="none" stroke="#b3261a" stroke-width="4"><rect x="5" y="5" width="190" height="140" rx="10"/><rect x="12" y="12" width="176" height="126" rx="6" stroke-width="2"/><path d="M18 100H182" stroke-width="2.5"/></g><g fill="#b3261a"><path d="M66 52H134V74Q134 88 120 88H80Q66 88 66 74Z"/><path d="M60 43H140V49H60ZM92 34H108V41H92Z"/><rect x="50" y="56" width="13" height="7" rx="3"/><rect x="137" y="56" width="13" height="7" rx="3"/><path d="M84 31q-7-6 0-13M100 29q-7-6 0-13M116 31q-7-6 0-13" stroke="#b3261a" stroke-width="3.500" fill="none" stroke-linecap="round"/><text x="100" y="128" text-anchor="middle" textLength="152" lengthAdjust="spacingAndGlyphs" font-family="'Barlow Condensed','Arial Narrow',sans-serif" font-weight="700" font-size="27">DANIE GOTOWE</text></g></svg>`;
function kartkaEkran() {
  const mam = PRZEPISY.flatMap((d) => [wersja].filter((w) => ugotowane[d.id + "-" + w])).length, nr = nastepnyDzien(), kart = listaKartek(graStan.kartki, epoka(nr));
  const pole = (d, w) => { const g = ugotowane[d.id + "-" + w]; return `<a class="pole-k${g ? " jest" : ""}" href="#danie/${d.id}" data-wersja-talonu="${w}">${obraz(d.id, w)}<span><b>${w === "dzis" && d.dzisNazwa || d.nazwa}</b><small>${NAZWY[w]}</small></span>${g ? pieczatka(g) : ""}</a>`; };
  return `<div class="naglowek-rzad"><h1>Moja kartka</h1><p>Za każde ugotowane danie dostajesz pieczątkę. Kuchnia Kiedyś i kuchnia Dziś mają osobne kartki.</p></div>
    <div class="papier-cien"><section class="papier"><div class="papier-gora"><h2>Karta zaopatrzenia w smak</h2><span>Wykorzystano ${mam} z ${PRZEPISY.length}</span></div><div class="tabela-k"><h3>Dania</h3>${PRZEPISY.map((d) => pole(d, wersja)).join("")}</div></section></div>
    <section class="moje-karty"><h2>${epoka(nr) === "kiedys" ? "Kartki na produkty" : "Kupony na produkty"}</h2><p>Zdobywasz je w grze, po każdym dniu za ladą. ${kart ? "" : "Na razie nie masz żadnej."}</p><div class="karty">${kart}</div><a class="guzik" href="#gra">Przejdź do gry</a></section>`;
}
