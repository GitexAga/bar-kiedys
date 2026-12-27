# Bar Kiedyś

Gra i książka kucharska w jednym. Dania z PRL spotykają swoje dzisiejsze wersje.

**Zagraj:** https://gitexaga.github.io/bar-kiedys/

## Co jest w środku

- dwie osobne gry: kuchnia Kiedyś (bar pani Haliny w PRL) i kuchnia Dziś (bar Heli), każda z własnym kalendarzem, kasą, daniami, załogą i zapisem
- cały rok w każdej kuchni: 365 dni ze świętami w swoich datach, a potem kolejne lata i nocne zmiany
- Kiedyś: ogródek z grządkami, kurami, jabłonią i piwniczką na słoiki, sklep na kartki
- Dziś: szklarnia z lampami i ulem, dostawy na telefon, market z kasą samoobsługową
- karta z własnymi cenami, stali klienci z historiami, album, odznaki i aparat do zdjęć z baru
- przepisy krok po kroku z minutnikiem, przeliczaniem porcji i zeszytami babci i wnuczki

## Technologia

HTML, CSS i JavaScript, bez bibliotek. Postęp gracza zapisuje się w jego przeglądarce.

| Plik | Co robi |
| --- | --- |
| `index.html` | strona |
| `style.css` | wygląd obu epok |
| `przepisy.js`, `przepisy2.js` | przepisy |
| `kuchnia.js`, `skladniki.js`, `rysunki.js` | kuchnie, produkty i rysunki |
| `gra.js`, `zapasy.js`, `zycie.js` | gra, spiżarnia, klienci i wystrój |
| `rok.js` | dni roku, album, odznaki, świąteczne przepisy |
| `sala.js` | sala, rozwój lokalu, nowe minigry |
| `ogrod.js` | ogródek i szklarnia |
| `epoki.js` | bar Heli, karta, święta, zwykłe dni i kolejne lata, noc, zdjęcia |
| `dostawy.js` | dostawy na telefon |
| `sklep.js`, `zeszyt.js`, `radio.js` | sklepy, zeszyty i radio |
| `skrypt.js` | ekrany i nawigacja |
| `*.jpg`, `*.webp` | grafiki |

Fragmenty piosenek odtwarza Deezer.
