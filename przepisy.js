/* PRZEPISY
   Każde danie ma dwie wersje: kiedys (PRL) i dzis (na nowo).
   skladniki: [ilość, jednostka, nazwa, dział na liście zakupów]   (ilość null = do smaku)
   kroki:     { t: tytuł, o: opis, m: minuty do odliczenia, z: po czym poznasz, r: ratunek }
   dzisNazwa i laczy: gdy dzisiejsza wersja to inne danie (np. żurek i ramen).
   W opisie {0} oznacza ilość pierwszego składnika, {1} drugiego itd. Przelicza się razem z porcjami.
   {0/2} to połowa tej ilości. */
const PRZEPISY = [
{
  id: "jajka", nazwa: "Jajka w majonezie", dzisNazwa: "Tost z awokado", laczy: "Jajko w roli głównej i coś kremowego obok. Kiedyś majonez, dziś awokado.", rodzaj: "Przystawka",
  historia: "Stały punkt imienin. Leżały na sałacie, z kleksem majonezu i groszkiem z puszki, i zawsze znikały pierwsze.",
  kiedys: {
    tytul: "Jajka w majonezie", bezMiesa: true, opis: "Zwarte żółtko, gęsty majonez, chrupiąca rzodkiewka.", czas: 25, porcje: 4,
    skladniki: [[6,"szt.","jajka","Nabiał"],[120,"g","majonez","Sklep"],[1,"łyżeczka","musztarda sarepska","Sklep"],[100,"g","groszek konserwowy","Sklep"],[4,"szt.","rzodkiewki","Warzywa"],[0.5,"pęczek","szczypiorek","Warzywa"],[8,"szt.","liście sałaty","Warzywa"],[null,"","sól i pieprz","Szafka"]],
    kroki: [
      { t: "Ugotuj jajka", o: "Zagotuj wodę. Włóż {0} jajek łyżką, po jednym, i gotuj na średnim ogniu.", m: 9, z: "Woda ma lekko mrugać, a nie kipieć.", r: "Skorupka pękła? Wlej łyżkę octu, białko od razu się zetnie." },
      { t: "Zahartuj", o: "Odlej wrzątek i zalej jajka bardzo zimną wodą. Zostaw na kilka minut.", m: 5, z: "Skorupka schodzi dużymi płatami, gdy obierasz pod kranem.", r: "Nie chce schodzić? Potocz jajko po blacie, aż cała skorupka popęka." },
      { t: "Zrób sos", o: "Wymieszaj {1} majonezu z musztardą. Dodaj szczyptę pieprzu. Sól dopiero po spróbowaniu.", z: "Sos trzyma się łyżki, ale powoli z niej spływa.", r: "Za gęsty? Dodaj łyżeczkę wody z groszku." },
      { t: "Pokrój warzywa", o: "Rzodkiewki pokrój w cienkie plasterki, szczypiorek drobno. Groszek odsącz.", z: "Groszek jest suchy, inaczej rozwodni sos." },
      { t: "Ułóż i podaj", o: "Na półmisku rozłóż sałatę. Jajka przekrój wzdłuż, ułóż żółtkiem w dół i polej sosem. Posyp groszkiem, rzodkiewką i szczypiorkiem.", z: "Podaj od razu albo trzymaj w lodówce, najwyżej jeden dzień." }
    ]
  },
  dzis: {
    tytul: "Tost z awokado i jajkiem", bezMiesa: true, opis: "Chrupiący chleb, kremowe awokado i jajko sadzone.", czas: 15, porcje: 2,
    skladniki: [[2,"kromka","chleb na zakwasie","Pieczywo"],[1,"szt.","dojrzałe awokado","Warzywa"],[2,"szt.","jajka","Nabiał"],[1,"łyżka","sok z cytryny","Warzywa"],[1,"łyżka","oliwa","Szafka"],[0.5,"łyżeczki","płatki chilli","Przyprawy"],[0.5,"pęczek","natka pietruszki","Warzywa"],[null,"","sól i pieprz","Szafka"]],
    kroki: [
      { t: "Rozgnieć awokado", o: "Przekrój awokado, wyjmij pestkę i rozgnieć miąższ widelcem. Dodaj sok z cytryny, sól i pieprz.", z: "Zostaw trochę grudek, będzie ciekawsze.", r: "Awokado twarde? Zawiń je w papier z jabłkiem i poczekaj dzień." },
      { t: "Zrumień chleb", o: "Skrop kromki połową oliwy i smaż na suchej patelni z obu stron.", m: 4, z: "Chleb stuka, gdy zapukasz w niego nożem." },
      { t: "Usmaż jajka", o: "Na reszcie oliwy usmaż {2} jajka na średnim ogniu. Pod koniec przykryj patelnię na pół minuty.", m: 3, z: "Białko jest całkiem ścięte, a żółtko drży.", r: "Brzegi się przypalają? Zmniejsz ogień i dodaj łyżeczkę wody pod pokrywkę." },
      { t: "Złóż", o: "Na chleb nałóż awokado, na nie jajko. Posyp chilli i natką.", z: "Jedz od razu, dopóki chleb chrupie." }
    ]
  }
},
{
  id: "pomidorowa", nazwa: "Pomidorowa", rodzaj: "Zupa",
  historia: "Poniedziałkowa, bo na rosole z niedzieli. Połowa Polski do dziś kłóci się, czy z ryżem, czy z makaronem.",
  kiedys: {
    tytul: "Pomidorowa z wczorajszego rosołu", bezMiesa: false, opis: "Kremowa od śmietany, z ryżem i natką.", czas: 35, porcje: 4,
    skladniki: [[1.5,"l","rosół","Sklep"],[190,"g","koncentrat pomidorowy 30%","Sklep"],[150,"g","śmietana 18%","Nabiał"],[1,"łyżka","mąka pszenna","Szafka"],[150,"g","ryż","Szafka"],[1,"łyżka","masło","Nabiał"],[1,"łyżeczka","cukier","Szafka"],[0.5,"pęczek","natka pietruszki","Warzywa"],[null,"","sól i pieprz","Szafka"]],
    kroki: [
      { t: "Ugotuj ryż", o: "Opłucz {4} ryżu i ugotuj osobno w osolonej wodzie, według czasu z opakowania.", m: 15, z: "Ziarno jest miękkie, ale cały czas osobne.", r: "Gotowany w zupie wypije połowę garnka. Dlatego zawsze osobno." },
      { t: "Podsmaż koncentrat", o: "W garnku rozpuść masło. Dodaj {1} koncentratu i smaż, mieszając.", m: 3, z: "Ciemnieje i pachnie słodko, znika surowy, blaszany smak." },
      { t: "Zalej rosołem", o: "Wlewaj {0} rosołu stopniowo, mieszając trzepaczką. Dodaj cukier i gotuj na małym ogniu.", m: 10, z: "Zupa ma jednolity kolor, bez grudek." },
      { t: "Zahartuj śmietanę", o: "Wymieszaj {2} śmietany z mąką. Dolej do niej trzy łyżki gorącej zupy, po jednej, i dopiero wtedy wlej wszystko do garnka.", z: "Po wlaniu zupa robi się pomarańczowa i gładka.", r: "Śmietana się zwarzyła? Zmiksuj zupę blenderem." },
      { t: "Zagotuj i podaj", o: "Doprowadź do lekkiego wrzenia, dopraw solą i pieprzem. Nałóż ryż, zalej zupą i posyp natką.", m: 2, z: "Smak jest kwaśny, słodki i słony w równych częściach." }
    ]
  },
  dzis: {
    tytul: "Krem z pieczonych pomidorów", bezMiesa: true, opis: "Pomidory pieczone do karmelu, chrupiący ryż i oliwa z natki.", czas: 65, porcje: 4,
    skladniki: [[1.2,"kg","pomidory śliwkowe","Warzywa"],[1,"szt.","cebula","Warzywa"],[6,"ząbek","czosnek","Warzywa"],[90,"ml","oliwa","Szafka"],[500,"ml","bulion warzywny","Sklep"],[100,"ml","śmietanka 30%","Nabiał"],[1,"łyżka","miód","Szafka"],[150,"g","ugotowany, zimny ryż","Szafka"],[1,"pęczek","natka pietruszki","Warzywa"],[null,"","sól i pieprz","Szafka"]],
    kroki: [
      { t: "Przygotuj blachę", o: "Nagrzej piekarnik do 200 °C. Pomidory przekrój wzdłuż i ułóż przecięciem do góry. Dodaj cebulę w ósemkach i czosnek w łupinkach. Polej {3/3} oliwy i miodem, posól.", z: "Pomidory leżą w jednej warstwie i się nie stykają. Inaczej się uduszą, zamiast upiec." },
      { t: "Upiecz do karmelu", o: "Piecz, aż brzegi mocno ściemnieją.", m: 45, z: "Sok na blasze jest gęsty jak syrop, a brzegi prawie czarne.", r: "Wodniste pomidory? Piecz 10–15 minut dłużej." },
      { t: "Zrób zieloną oliwę", o: "Sparz natkę wrzątkiem przez 15 sekund, przelej lodowatą wodą i mocno wyciśnij. Zmiksuj z {3/3} oliwy i szczyptą soli.", z: "Oliwa jest intensywnie zielona. Mokra natka zrobi z niej papkę." },
      { t: "Usmaż chrupiący ryż", o: "Na pozostałej oliwie rozłóż zimny ryż cienką warstwą. Smaż bez mieszania, potem pokrusz.", m: 7, z: "Spód jest złoty i odchodzi od patelni w jednym kawałku.", r: "Użyj ryżu schłodzonego w lodówce od razu po ugotowaniu, najwyżej jednodniowego." },
      { t: "Zmiksuj krem", o: "Wyciśnij czosnek z łupinek. Zmiksuj wszystko z blachy z {4} gorącego bulionu na gładko. Wlej śmietankę i podgrzej.", m: 5, z: "Krem powoli spływa z łyżki.", r: "Zbyt kwaśny? Najpierw szczypta soli, dopiero potem odrobina miodu." },
      { t: "Podaj", o: "Wlej krem do ciepłych misek. Na środek połóż ryż, a wokół rozlej krople zielonej oliwy.", z: "Ryż dodaj w ostatniej chwili, żeby chrupał." }
    ]
  }
},
{
  id: "zapiekanka", nazwa: "Zapiekanka", dzisNazwa: "Pizza", laczy: "Pieczywo, ser i coś czerwonego, jedzone ręką na ulicy.", rodzaj: "Uliczne",
  historia: "Lata 70., budka przy dworcu, długa bagietka i ketchup zygzakiem. Pierwszy polski street food.",
  kiedys: {
    tytul: "Zapiekanka z budki", bezMiesa: true, opis: "Pieczarki, ciągnący się ser i obowiązkowy ketchup.", czas: 35, porcje: 2,
    skladniki: [[1,"szt.","bagietka","Pieczywo"],[400,"g","pieczarki","Warzywa"],[1,"szt.","cebula","Warzywa"],[180,"g","ser żółty","Nabiał"],[2,"łyżka","olej","Szafka"],[1,"łyżka","masło","Nabiał"],[4,"łyżka","ketchup","Sklep"],[0.5,"pęczek","szczypiorek","Warzywa"],[null,"","sól i pieprz","Szafka"]],
    kroki: [
      { t: "Zetrzyj i posiekaj", o: "Nagrzej piekarnik do 210 °C. {1} pieczarek zetrzyj na grubych oczkach, cebulę drobno posiekaj.", z: "Tarte pieczarki dają farsz dokładnie taki jak z budki." },
      { t: "Odparuj farsz", o: "Zeszklij cebulę na oleju. Dodaj pieczarki i smaż na dużym ogniu. Na końcu dodaj masło, sól i pieprz.", m: 12, z: "Na patelni nie ma już wody, a farsz zaczyna syczeć.", r: "Pieczarki pływają? Zwiększ ogień i sól dopiero pod koniec." },
      { t: "Podpiecz bagietkę", o: "Przekrój bagietkę wzdłuż i na pół. Podpiecz samą, przecięciem do góry.", m: 3, z: "Wierzch jest suchy. Dzięki temu spód nie rozmięknie." },
      { t: "Złóż i zapiecz", o: "Rozłóż farsz po same brzegi, posyp {3} startego sera i zapiecz.", m: 8, z: "Ser bąbluje i ma pierwsze brązowe plamki." },
      { t: "Zygzak", o: "Polej ketchupem i posyp szczypiorkiem.", z: "Jedz gorącą, najlepiej na stojąco." }
    ]
  },
  dzis: {
    tytul: "Pizza z mozzarellą i bazylią", bezMiesa: true, opis: "Cienki środek, puszysty brzeg i tylko cztery dodatki.", czas: 120, porcje: 4,
    skladniki: [[500,"g","mąka pszenna","Szafka"],[325,"ml","letnia woda","Szafka"],[5,"g","drożdże suche","Szafka"],[2,"łyżka","oliwa","Szafka"],[1,"puszka","krojone pomidory (400 g)","Sklep"],[250,"g","mozzarella w kulce","Nabiał"],[1,"ząbek","czosnek","Warzywa"],[1,"pęczek","bazylia","Warzywa"],[null,"","sól","Szafka"]],
    kroki: [
      { t: "Zagnieć ciasto", o: "Wymieszaj {0} mąki z drożdżami i 2 łyżeczkami soli. Wlej {1} letniej wody i wyrabiaj 8 minut.", m: 8, z: "Ciasto jest gładkie i sprężyste.", r: "Bardzo się klei? Zostaw je na 10 minut i dopiero wyrabiaj." },
      { t: "Daj mu urosnąć", o: "Przykryj miskę i postaw w ciepłym miejscu. Potem podziel ciasto na 2 kule.", m: 75, z: "Ciasto podwoiło objętość." },
      { t: "Rozgrzej piekarnik", o: "Włóż blachę do piekarnika i nagrzej go do 250 °C, góra i dół.", m: 25, z: "Blacha musi być naprawdę gorąca, wtedy spód chrupie." },
      { t: "Zrób sos", o: "Odsącz pomidory, rozgnieć z oliwą, czosnkiem i solą. Nie gotuj. Mozzarellę porwij i osusz papierem.", z: "Sos jest gęsty i nie rozlewa się po talerzu." },
      { t: "Rozciągnij", o: "Rozciągaj ciasto palcami od środka, na papierze do pieczenia. Brzeg zostaw grubszy. Posmaruj sosem, ułóż ser.", z: "Środek jest prawie przezroczysty.", r: "Ciasto się kurczy? Daj mu 5 minut odpocząć. Dziurę po prostu zlep." },
      { t: "Upiecz", o: "Wsuń pizzę z papierem na gorącą blachę. Bazylię daj dopiero po wyjęciu.", m: 9, z: "Brzeg ma ciemne plamki, a ser bąbelkuje." }
    ]
  }
},
{
  id: "mielony", nazwa: "Mielony z buraczkami", dzisNazwa: "Burger", laczy: "To samo mięso mielone, ta sama patelnia. Zmieniła się tylko bułka: kiedyś w środku kotleta, dziś dookoła.", rodzaj: "Obiad",
  historia: "Kotlet, w którym było tyle mięsa, ile udało się zdobyć, i tyle bułki, ile trzeba. Do tego ziemniaki i buraczki.",
  kiedys: {
    tytul: "Mielone z buraczkami", bezMiesa: false, opis: "Soczyste w środku, chrupiące z wierzchu, z buraczkami na ciepło.", czas: 60, porcje: 4,
    skladniki: [[500,"g","mielona łopatka wieprzowa","Mięso i ryby"],[1,"szt.","czerstwa kajzerka","Pieczywo"],[120,"ml","mleko","Nabiał"],[1,"szt.","jajko","Nabiał"],[1,"szt.","cebula","Warzywa"],[80,"g","bułka tarta","Szafka"],[80,"ml","olej","Szafka"],[600,"g","ugotowane buraki","Warzywa"],[2,"łyżka","masło","Nabiał"],[1,"łyżka","ocet","Szafka"],[1,"łyżeczka","cukier","Szafka"],[1,"łyżeczka","majeranek","Przyprawy"],[null,"","sól i pieprz","Szafka"]],
    kroki: [
      { t: "Namocz bułkę", o: "Zalej kajzerkę {2} mleka. Gdy zmięknie, mocno ją odciśnij.", m: 8, z: "Bułka rozpada się w palcach, ale nie kapie." },
      { t: "Zeszklij cebulę", o: "Posiekaj cebulę bardzo drobno i smaż na łyżce oleju na małym ogniu. Ostudź.", m: 7, z: "Jest szklista i słodka, bez brązowych brzegów." },
      { t: "Wyrób masę", o: "Połącz mięso, bułkę, jajko, cebulę, majeranek, płaską łyżeczkę soli i pół łyżeczki pieprzu. Wyrabiaj ręką.", m: 4, z: "Masa klei się do dłoni. Wtedy kotlety się nie rozpadną.", r: "Za rzadka? Dosyp łyżkę bułki tartej i odczekaj 5 minut. Umyj ręce po surowym mięsie." },
      { t: "Zrób buraczki", o: "Zetrzyj {7} buraków. Podgrzej z masłem, octem i cukrem, dopraw solą.", m: 8, z: "Są lśniące, słodko-kwaśne i bez wody na dnie." },
      { t: "Uformuj", o: "Zwilż dłonie, podziel masę na 8 części, uformuj owalne kotlety i obtocz w bułce tartej.", z: "Mają około 2 cm grubości." },
      { t: "Usmaż", o: "Rozgrzej resztę oleju na średnim ogniu. Smaż kotlety po 5–6 minut z każdej strony.", m: 11, z: "Po nakłuciu płynie przezroczysty sok. Na termometrze co najmniej 71 °C w środku.", r: "Zrumienione, a surowe w środku? Dopiecz 8 minut w 170 °C." }
    ]
  },
  dzis: {
    tytul: "Burger z domowymi frytkami", bezMiesa: false, opis: "Soczysty kotlet, stopiony ser i frytki z piekarnika.", czas: 60, porcje: 4,
    skladniki: [[600,"g","mielona wołowina, ok. 20% tłuszczu","Mięso i ryby"],[4,"szt.","bułki maślane","Pieczywo"],[4,"plaster","ser żółty dojrzały","Nabiał"],[1,"kg","ziemniaki","Warzywa"],[4,"łyżka","olej","Szafka"],[2,"szt.","pomidory","Warzywa"],[4,"szt.","liście sałaty","Warzywa"],[2,"szt.","ogórki kiszone","Sklep"],[6,"łyżka","ketchup","Sklep"],[null,"","sól i pieprz","Szafka"]],
    kroki: [
      { t: "Namocz frytki", o: "Pokrój {3} ziemniaków w słupki. Zalej zimną wodą i zostaw. Potem dokładnie osusz ściereczką.", m: 15, z: "Woda zrobiła się mętna, a frytki po wytarciu są suche.", r: "Mokre frytki nie będą chrupać. Osusz je jeszcze raz." },
      { t: "Upiecz frytki", o: "Wymieszaj z olejem i rozłóż w jednej warstwie. Piecz w 220 °C i raz przewróć. Posól po upieczeniu.", m: 30, z: "Brzegi są złote i same odchodzą od papieru." },
      { t: "Uformuj kotlety", o: "Podziel mięso na 4 kule i spłaszcz na szerokość trochę większą niż bułka. Zrób palcem dołek w środku.", z: "Nie ugniataj długo, wtedy kotlet zostanie miękki." },
      { t: "Usmaż", o: "Rozgrzej patelnię, posól kotlety i smaż po 4 minuty z każdej strony. Na koniec połóż ser i przykryj na minutę.", m: 9, z: "Mięso w środku ma co najmniej 71 °C, a ser spływa na boki.", r: "Mocno dymi? Zmniejsz ogień, kotlet i tak dojdzie." },
      { t: "Złóż burgera", o: "Zrumień przekrojone bułki. Układaj: sałata, pomidor, kotlet z serem, plasterki ogórka. Podaj z frytkami i ketchupem.", z: "Sałata na dole chroni bułkę przed sokiem." }
    ]
  }
},
{
  id: "placki", nazwa: "Placki ziemniaczane", rodzaj: "Obiad",
  historia: "Zapach, który niósł się po całej klatce schodowej. Jedni z cukrem, drudzy ze śmietaną, nikt nie odpuszczał.",
  kiedys: {
    tytul: "Placki z cukrem lub śmietaną", bezMiesa: true, opis: "Cienkie, z brzegami jak chipsy.", czas: 35, porcje: 3,
    skladniki: [[1,"kg","ziemniaki, najlepiej mączyste","Warzywa"],[1,"szt.","cebula","Warzywa"],[1,"szt.","jajko","Nabiał"],[2,"łyżka","mąka pszenna","Szafka"],[150,"ml","olej","Szafka"],[150,"g","kwaśna śmietana 18%","Nabiał"],[3,"łyżka","cukier","Szafka"],[null,"","sól i pieprz","Szafka"]],
    kroki: [
      { t: "Zetrzyj", o: "Zetrzyj cebulę, a zaraz po niej {0} ziemniaków na drobnych oczkach.", z: "Cebula spowalnia ciemnienie ziemniaków, dlatego idzie pierwsza." },
      { t: "Odciśnij i odzyskaj skrobię", o: "Przełóż masę na sito nad miską i odciśnij. Odczekaj, zlej płyn, a biały osad z dna dodaj z powrotem do ziemniaków.", m: 5, z: "Na dnie jest gęsta, biała warstwa. To naturalny klej do placków." },
      { t: "Wymieszaj", o: "Dodaj jajko, mąkę, płaską łyżeczkę soli i pieprz. Smaż od razu.", z: "Masa jest gęsta, ale spływa z łyżki.", r: "Puściła wodę? Odlej ją z wierzchu, nie dosypuj mąki." },
      { t: "Usmaż", o: "Rozgrzej pół centymetra oleju. Nakładaj po łyżce, cienko rozprowadź i smaż po 3–4 minuty z każdej strony.", m: 7, z: "Kropla masy wrzucona na olej od razu syczy.", r: "Placki chłoną tłuszcz? Olej był za zimny." },
      { t: "Odsącz i podaj", o: "Odłóż na kratkę lub papier. Podaj od razu, z cukrem albo ze śmietaną.", z: "Nie układaj w stos, bo zmiękną." }
    ]
  },
  dzis: {
    tytul: "Placek z wędzonym łososiem", bezMiesa: false, opis: "Jeden duży, chrupiący placek, koperkowa śmietana i ogórek.", czas: 45, porcje: 2,
    skladniki: [[600,"g","ziemniaki, najlepiej mączyste","Warzywa"],[1,"łyżka","skrobia ziemniaczana","Szafka"],[50,"g","masło klarowane","Nabiał"],[120,"g","łosoś wędzony na zimno","Mięso i ryby"],[120,"g","gęsta kwaśna śmietana 18%","Nabiał"],[1,"szt.","ogórek gruntowy","Warzywa"],[1,"szt.","cytryna","Warzywa"],[0.5,"pęczek","koperek","Warzywa"],[1,"łyżka","kapary","Sklep"],[null,"","sól i pieprz","Szafka"]],
    kroki: [
      { t: "Zetrzyj grubo", o: "Zetrzyj {0} ziemniaków na grubych oczkach. Posól i odstaw.", m: 5, z: "Ziemniaki wiotczeją i puszczają wodę." },
      { t: "Wyciśnij do sucha", o: "Zawiń w czystą ściereczkę i wykręcaj z całej siły. Wymieszaj ze skrobią i pieprzem.", z: "Paski się nie kleją. Im suchsze, tym bardziej chrupiący placek." },
      { t: "Smaż powoli", o: "Rozpuść {2/2} masła klarowanego. Rozłóż ziemniaki na całej patelni, lekko dociśnij i smaż na średnim ogniu.", m: 11, z: "Placek rusza się w całości, gdy potrząsasz patelnią." },
      { t: "Odwróć", o: "Zsuń placek na talerz, przykryj drugim i odwróć. Dodaj resztę masła i usmaż drugą stronę.", m: 9, z: "Obie strony są ciemnozłote.", r: "Pękł? Ściśnij brzegi łopatką, sklei się." },
      { t: "Zrób śmietanę", o: "Wymieszaj {4} śmietany ze skórką z cytryny, koperkiem i solą. Ogórka pokrój w cienkie wstążki.", z: "Śmietana jest zimna i trzyma kształt." },
      { t: "Złóż", o: "Na gorący placek nałóż śmietanę, łososia, ogórka i kapary. Skrop cytryną.", z: "Gorące z zimnym, dlatego składaj przy stole.", r: "Dla osoby w ciąży lub z osłabioną odpornością użyj łososia wędzonego na gorąco, podgrzanego do parowania." }
    ]
  }
},
{
  id: "leniwe", nazwa: "Leniwe", dzisNazwa: "Sernik", laczy: "Ten sam twaróg i cukier. Kiedyś z garnka, dziś z piekarnika.", rodzaj: "Bar mleczny",
  historia: "Królowe baru mlecznego. Aluminiowy widelec, talerz z zieloną obwódką i góra bułki tartej na maśle.",
  kiedys: {
    tytul: "Leniwe z bułką tartą", slodkie: true, bezMiesa: true, opis: "Delikatne kluski z twarogu, maślane i słodkie.", czas: 30, porcje: 3,
    skladniki: [[500,"g","twaróg półtłusty, w kostce","Nabiał"],[1,"szt.","jajko","Nabiał"],[130,"g","mąka pszenna","Szafka"],[60,"g","masło","Nabiał"],[40,"g","bułka tarta","Szafka"],[2,"łyżka","cukier","Szafka"],[0.5,"łyżeczki","cynamon","Przyprawy"],[null,"","sól","Szafka"]],
    kroki: [
      { t: "Przetrzyj twaróg", o: "Przeciśnij {0} twarogu przez praskę lub sito.", z: "Nie ma grudek. To cały sekret gładkich klusek." },
      { t: "Zagnieć szybko", o: "Dodaj jajko, szczyptę soli i {2} mąki. Połącz w kilka ruchów i nie wyrabiaj długo.", z: "Ciasto jest miękkie i lekko się klei.", r: "Bardzo mokry twaróg? Dosyp mąki, ale po łyżce. Nadmiar zrobi z klusek gumę." },
      { t: "Uformuj", o: "Na oprószonym blacie zroluj wałki grubości kciuka, lekko spłaszcz i krój ukośnie co 2 cm.", z: "Kluski są podobnej wielkości, więc ugotują się razem." },
      { t: "Zrumień bułkę tartą", o: "Rozpuść {3} masła, wsyp bułkę i smaż, mieszając.", m: 4, z: "Kolor herbatnika i maślany zapach." },
      { t: "Ugotuj", o: "Wrzucaj partiami do osolonego wrzątku. Od wypłynięcia gotuj jeszcze 2 minuty.", m: 2, z: "Kluska przekrojona na pół jest w środku jednolita." },
      { t: "Podaj", o: "Wyłóż łyżką cedzakową, polej bułką z masłem, posyp cukrem i cynamonem.", z: "Najlepsze prosto z garnka." }
    ]
  },
  dzis: {
    tytul: "Sernik z malinową polewą", slodkie: true, bezMiesa: true, opis: "Pieczony twaróg, spód z ciasteczek i polewa z malin.", czas: 100, porcje: 8,
    skladniki: [[1,"kg","twaróg sernikowy, trzykrotnie mielony","Nabiał"],[200,"g","herbatniki","Sklep"],[80,"g","masło","Nabiał"],[180,"g","cukier","Szafka"],[4,"szt.","jajka","Nabiał"],[200,"ml","śmietanka 30%","Nabiał"],[30,"g","mąka pszenna","Szafka"],[1,"szt.","cytryna","Warzywa"],[250,"g","maliny, mogą być mrożone","Warzywa"],[null,"","szczypta soli","Szafka"]],
    kroki: [
      { t: "Zrób spód", o: "Pokrusz herbatniki na piasek i wymieszaj z roztopionym masłem. Dociśnij do dna tortownicy 23 cm i podpiecz w 170 °C.", m: 10, z: "Spód pachnie masłem i nie sypie się pod palcem." },
      { t: "Wymieszaj ser", o: "Wymieszaj {0} twarogu ze 140 g cukru, mąką, solą i skórką z cytryny. Dodawaj jajka po jednym, na końcu wlej śmietankę.", z: "Masa jest gładka, bez pęcherzyków. Mieszaj, nie ubijaj.", r: "Wszystkie składniki miej w temperaturze pokojowej, wtedy nie będzie grudek." },
      { t: "Upiecz", o: "Wylej masę na spód. Piecz w 150 °C. Na dno piekarnika wstaw naczynie z wodą.", m: 65, z: "Brzeg jest ścięty, a środek drży jak galaretka.", r: "Pękł? Nic nie szkodzi, przykryje go polewa." },
      { t: "Studź powoli", o: "Wyłącz piekarnik, uchyl drzwiczki i zostaw sernik w środku. Potem wstaw go na noc do lodówki.", m: 60, z: "Po nocy jest zwarty i kremowy." },
      { t: "Zrób polewę", o: "Zagotuj maliny z resztą cukru i sokiem z cytryny. Przetrzyj przez sitko, ostudź i polej sernik.", m: 8, z: "Polewa spływa powoli po brzegu. Nóż ogrzej w gorącej wodzie." }
    ]
  }
},
{
  id: "ryba", nazwa: "Ryba po grecku", dzisNazwa: "Poke", laczy: "Ryba i marchewka. Kiedyś pod grubą pierzynką, dziś obok siebie w misce.", rodzaj: "Święta",
  historia: "Z Grecją ma niewiele wspólnego. Dorsz lub morszczuk pod górą marchewki, obowiązkowo na zimno.",
  kiedys: {
    tytul: "Ryba po grecku", bezMiesa: false, opis: "Słodka marchew, pomidor i ryba, która musi odpocząć.", czas: 70, porcje: 6,
    skladniki: [[700,"g","filet z dorsza lub morszczuka","Mięso i ryby"],[600,"g","marchew","Warzywa"],[2,"szt.","pietruszka, korzeń","Warzywa"],[150,"g","seler, korzeń","Warzywa"],[2,"szt.","cebula","Warzywa"],[120,"g","koncentrat pomidorowy","Sklep"],[60,"g","mąka pszenna","Szafka"],[120,"ml","olej","Szafka"],[250,"ml","woda","Szafka"],[1,"łyżka","ocet","Szafka"],[1,"łyżeczka","cukier","Szafka"],[3,"szt.","ziele angielskie","Przyprawy"],[2,"szt.","liść laurowy","Przyprawy"],[null,"","sól i pieprz","Szafka"]],
    kroki: [
      { t: "Zetrzyj warzywa", o: "Marchew, pietruszkę i seler zetrzyj na grubych oczkach. Cebulę pokrój w piórka.", z: "Warzyw jest tyle, co ryby, albo więcej. Tak ma być." },
      { t: "Osusz i posól rybę", o: "Pokrój {0} ryby na porcje, osusz ręcznikiem papierowym i posól.", m: 10, z: "Powierzchnia jest sucha. Mokra ryba się rozpadnie." },
      { t: "Uduś warzywa", o: "Zeszklij cebulę na 1/3 oleju. Dodaj warzywa, ziele, liść i {8} wody. Duś pod przykryciem.", m: 25, z: "Marchew jest miękka, ale zachowuje kształt." },
      { t: "Dodaj pomidory", o: "Wmieszaj koncentrat, ocet i cukier. Duś bez przykrywki i dopraw. Wyjmij liść i ziele.", m: 6, z: "Sos jest gęsty, łyżka zostawia ślad na dnie." },
      { t: "Usmaż rybę", o: "Obtocz rybę w mące i smaż na reszcie oleju po 3–4 minuty z każdej strony.", m: 7, z: "Mięso łatwo dzieli się na płatki i nie jest szkliste. W środku co najmniej 63 °C." },
      { t: "Ułóż i odczekaj", o: "Przekładaj rybę warzywami. Gdy ostygnie, wstaw do lodówki, najlepiej na całą noc.", z: "Na drugi dzień smakuje dwa razy lepiej. Zjedz w ciągu 2–3 dni." }
    ]
  },
  dzis: {
    tytul: "Poke z łososiem", bezMiesa: false, opis: "Ciepły ryż, zimna ryba, chrupiące warzywa.", czas: 40, porcje: 2,
    skladniki: [[200,"g","ryż do sushi","Szafka"],[250,"g","łosoś do jedzenia na surowo, wcześniej mrożony","Mięso i ryby"],[3,"łyżka","sos sojowy","Sklep"],[1,"łyżka","olej sezamowy","Szafka"],[1,"szt.","dojrzałe awokado","Warzywa"],[1,"szt.","ogórek","Warzywa"],[1,"szt.","marchew","Warzywa"],[4,"szt.","rzodkiewki","Warzywa"],[100,"g","edamame lub groszek","Sklep"],[2,"łyżka","ocet ryżowy","Szafka"],[1,"łyżka","sezam","Sklep"],[1,"łyżeczka","cukier","Szafka"]],
    kroki: [
      { t: "Ugotuj ryż", o: "Płucz {0} ryżu, aż woda będzie czysta. Zalej 260 ml wody, zagotuj, przykryj i gotuj na najmniejszym ogniu.", m: 12, z: "W ryżu są małe dziurki, a na dnie nie ma wody.", r: "Nie podnoś pokrywki. Twardy? Dolej 2 łyżki wody i zostaw na 5 minut." },
      { t: "Dopraw ryż", o: "Zdejmij z ognia i zostaw pod przykryciem na 10 minut. Wmieszaj ocet i cukier.", m: 10, z: "Ziarna błyszczą i lekko się kleją." },
      { t: "Zamarynuj łososia", o: "Pokrój rybę w kostkę 2 cm. Wymieszaj z sosem sojowym i olejem sezamowym. Wstaw do lodówki.", m: 10, z: "Kostki są ciemniejsze na brzegach.", r: "Nie masz pewnej ryby do jedzenia na surowo albo gotujesz dla dzieci, osoby w ciąży lub chorej? Usmaż kostki po 2 minuty z każdej strony." },
      { t: "Pokrój warzywa", o: "Ogórek i rzodkiewki pokrój w plasterki, marchew w cienkie słupki, awokado w łódeczki. Edamame ugotuj 4 minuty.", m: 4, z: "Każde warzywo ma inny kształt i inaczej chrupie." },
      { t: "Ułóż miskę", o: "Na dno daj ryż. Dodatki układaj kupkami obok siebie, na środku łosoś. Posyp sezamem.", z: "Mieszasz dopiero przy stole." }
    ]
  }
},
{
  id: "fasolka", nazwa: "Fasolka po bretońsku", dzisNazwa: "Miska z ciecierzycą", laczy: "Strączki, które sycą na pół dnia. Kiedyś z kiełbasą, dziś z awokado.", rodzaj: "Jeden garnek",
  historia: "Danie biwaków, stołówek i słoików w bagażniku. W Bretanii nikt o nim nie słyszał.",
  kiedys: {
    tytul: "Fasolka po bretońsku", bezMiesa: false, opis: "Gęsta, z kiełbasą, boczkiem i majerankiem.", czas: 130, porcje: 6,
    skladniki: [[500,"g","sucha fasola Jaś","Sklep"],[300,"g","kiełbasa wiejska","Mięso i ryby"],[150,"g","wędzony boczek","Mięso i ryby"],[2,"szt.","cebula","Warzywa"],[190,"g","koncentrat pomidorowy","Sklep"],[2,"ząbek","czosnek","Warzywa"],[1,"łyżka","majeranek","Przyprawy"],[1,"łyżeczka","słodka papryka","Przyprawy"],[2,"szt.","liść laurowy","Przyprawy"],[3,"szt.","ziele angielskie","Przyprawy"],[null,"","sól i pieprz","Szafka"]],
    kroki: [
      { t: "Namocz fasolę", o: "Dzień wcześniej zalej {0} fasoli zimną wodą, trzy razy więcej niż fasoli. Zostaw na 8–12 godzin.", z: "Ziarna mają dwa razy większą objętość.", r: "Nie masz czasu? Użyj 4 puszek białej fasoli i przejdź od razu do kroku z boczkiem." },
      { t: "Ugotuj", o: "Odlej wodę, zalej świeżą i gotuj 10 minut na mocnym ogniu. Dodaj liść i ziele, zmniejsz ogień i gotuj do miękkości.", m: 80, z: "Ziarno rozgniata się językiem o podniebienie.", r: "Te 10 minut mocnego wrzenia jest konieczne, bo surowa fasola szkodzi. Koncentrat dodaj dopiero do miękkiej, bo w kwaśnym nie zmięknie." },
      { t: "Wytop boczek", o: "Na zimną patelnię połóż boczek w kostce i powoli wytapiaj. Dodaj kiełbasę w plasterkach.", m: 10, z: "Kiełbasa ma brązowe brzegi." },
      { t: "Dodaj cebulę", o: "Dorzuć posiekaną cebulę i smaż. Na końcu dodaj czosnek i paprykę na pół minuty.", m: 8, z: "Cebula jest złota. Papryka nie może się przypalić, bo zgorzknieje." },
      { t: "Połącz", o: "Przełóż wszystko do fasoli. Zostaw tyle wody, żeby ledwo ją przykrywała. Dodaj koncentrat i duś.", m: 20, z: "Sos jest gęsty i kleisty.", r: "Za rzadki? Rozgnieć łyżkę fasoli o ściankę garnka." },
      { t: "Dopraw", o: "Rozetrzyj majeranek w dłoniach i wsyp. Dopraw solą i pieprzem. Wyjmij liść i ziele.", z: "Podaj z chlebem. Jutro będzie jeszcze lepsza." }
    ]
  },
  dzis: {
    tytul: "Miska z pieczoną ciecierzycą", bezMiesa: true, opis: "Komosa, chrupiąca ciecierzyca i sześć kolorów warzyw.", czas: 45, porcje: 2,
    skladniki: [[1,"puszka","ciecierzyca (ok. 240 g po odsączeniu)","Sklep"],[120,"g","komosa biała","Sklep"],[2,"garść","jarmuż","Warzywa"],[150,"g","czerwona kapusta","Warzywa"],[1,"szt.","marchew","Warzywa"],[1,"szt.","dojrzałe awokado","Warzywa"],[1,"szt.","ogórek","Warzywa"],[3,"łyżka","oliwa","Szafka"],[1,"łyżeczka","wędzona papryka","Przyprawy"],[1,"szt.","cytryna","Warzywa"],[3,"łyżka","tahini","Sklep"],[null,"","sól i pieprz","Szafka"]],
    kroki: [
      { t: "Upiecz ciecierzycę", o: "Odsącz ciecierzycę i bardzo dokładnie osusz. Wymieszaj z łyżką oliwy, wędzoną papryką i solą. Piecz w 210 °C.", m: 25, z: "Chrupie na zewnątrz, a w środku jest kremowa.", r: "Strzela w piekarniku? Była mokra. Uchyl drzwiczki na chwilę i piecz dalej." },
      { t: "Ugotuj komosę", o: "Przepłucz {1} komosy na sitku. Zalej 240 ml wody, posól i gotuj pod przykryciem.", m: 15, z: "Z każdego ziarenka wychodzi biały ogonek." },
      { t: "Zmiękcz jarmuż", o: "Oderwij liście od łodyg. Skrop oliwą i sokiem z ćwiartki cytryny, posól i ugniataj minutę.", z: "Liście ciemnieją i robią się miękkie." },
      { t: "Zrób sos", o: "Wymieszaj tahini z sokiem z połowy cytryny i 4 łyżkami wody. Posól.", z: "Sos najpierw gęstnieje, a potem robi się gładki.", r: "Grudki? Dolewaj wodę po łyżce i mieszaj dalej." },
      { t: "Ułóż miskę", o: "Kapustę cienko poszatkuj, marchew pokrój w słupki, ogórek i awokado w plasterki. Ułóż wszystko obok siebie i polej sosem.", z: "Ciecierzycę daj na końcu, żeby została chrupiąca." }
    ]
  }
},
{
  id: "kogel", nazwa: "Kogel-mogel", dzisNazwa: "Miska açai", laczy: "Słodka miseczka do jedzenia łyżką, gotowa w kwadrans.", rodzaj: "Deser",
  historia: "Gdy w sklepie nie było słodyczy, wystarczyły jajko, cukier i cierpliwość. Ucierany w kubku, jedzony łyżeczką.",
  kiedys: {
    tytul: "Kogel-mogel z kakao", bezMiesa: true, opis: "Puszysty, blady i słodki. Pięć minut kręcenia.", czas: 10, porcje: 2,
    skladniki: [[4,"szt.","świeże żółtka","Nabiał"],[4,"łyżka","drobny cukier","Szafka"],[2,"łyżeczka","kakao","Sklep"],[null,"","szczypta soli","Szafka"]],
    kroki: [
      { t: "Sparz jajka", o: "Umyj jajka i zanurz we wrzątku na 10 sekund. Oddziel żółtka.", z: "Skorupki są czyste i nieuszkodzone.", r: "Żółtka zostaną surowe. Nie podawaj tej wersji małym dzieciom, osobom w ciąży, starszym i chorym. Dla nich jest wersja „Dziś”." },
      { t: "Ucieraj", o: "Wsyp {1} cukru i szczyptę soli. Ucieraj łyżką albo mikserem, bez przerwy.", m: 5, z: "Masa jest prawie biała, a cukier nie chrzęści.", r: "Chrzęści? Kręć jeszcze minutę lub dwie." },
      { t: "Dodaj kakao", o: "Przesiej kakao i wymieszaj. Zjedz od razu.", z: "Kto chce po staremu, połowę zostawia bez kakao." }
    ]
  },
  dzis: {
    tytul: "Miska açai z owocami", bezMiesa: true, opis: "Gęsta i zimna jak lody, a zrobiona z owoców.", czas: 10, porcje: 2,
    skladniki: [[200,"g","mrożony mus açai lub mrożone jagody","Sklep"],[2,"szt.","banany, jeden zamrożony w plastrach","Warzywa"],[100,"g","jogurt naturalny","Nabiał"],[100,"g","truskawki","Warzywa"],[60,"g","borówki","Warzywa"],[30,"g","orzechy włoskie","Sklep"],[2,"łyżka","wiórki kokosowe","Sklep"],[1,"łyżka","miód","Szafka"]],
    kroki: [
      { t: "Pokrój dodatki", o: "Pokrój świeżego banana i truskawki. Przygotuj wszystko teraz, bo baza szybko się topi.", z: "Miseczki stoją w zamrażarce i są zimne." },
      { t: "Zmiksuj bazę", o: "Zmiksuj {0} musu z zamrożonym bananem, jogurtem i miodem. Zatrzymuj i zgarniaj ze ścianek.", z: "Masa jest tak gęsta, że łyżka w niej stoi.", r: "Blender staje? Dodaj łyżkę jogurtu. Za rzadkie? Dorzuć garść mrożonych owoców." },
      { t: "Ułóż na wierzchu", o: "Przełóż do zimnych misek. Układaj w rzędach: banan, truskawki, borówki, orzechy i kokos.", z: "Zjedz od razu, zanim zmięknie." }
    ]
  }
},
{
  id: "blok", nazwa: "Blok czekoladowy", dzisNazwa: "Brownie", laczy: "Czekolada, orzechy i kostka krojona nożem. Kiedyś z mleka w proszku, dziś z prawdziwej czekolady.", rodzaj: "Deser",
  historia: "Czekolada na kartki, więc robiło się ją samemu: mleko w proszku, kakao i herbatniki. Krojony grubo, chowany przed gośćmi.",
  kiedys: {
    tytul: "Blok z mleka w proszku", bezMiesa: true, opis: "Gęsty, mleczny, z chrupiącymi herbatnikami.", czas: 25, porcje: 12,
    skladniki: [[250,"g","masło","Nabiał"],[250,"g","cukier","Szafka"],[125,"ml","woda","Szafka"],[60,"g","kakao","Sklep"],[400,"g","pełne mleko w proszku","Sklep"],[200,"g","herbatniki","Sklep"],[80,"g","orzechy lub rodzynki","Sklep"]],
    kroki: [
      { t: "Przygotuj formę", o: "Wyłóż keksówkę papierem do pieczenia. Herbatniki połam na nieduże kawałki.", z: "Papier wystaje po bokach, łatwiej będzie wyjąć blok." },
      { t: "Rozpuść", o: "W garnku podgrzej masło, {1} cukru, wodę i kakao. Mieszaj i doprowadź do lekkiego wrzenia.", m: 5, z: "Cukier całkiem się rozpuścił, masa lśni." },
      { t: "Ostudź", o: "Zdejmij z ognia i odczekaj.", m: 12, z: "Masa jest ciepła, ale nie gorąca. W gorącej mleko zrobi grudki." },
      { t: "Wmieszaj mleko", o: "Przesiewaj {4} mleka w proszku partiami i miksuj na wolnych obrotach.", z: "Masa jest gładka i gęsta jak budyń.", r: "Grudki? Zmiksuj krótko blenderem ręcznym." },
      { t: "Dodaj chrupkie", o: "Wmieszaj herbatniki i bakalie łyżką.", z: "Każdy kawałek jest oblepiony." },
      { t: "Schłodź", o: "Przełóż do formy, mocno dociśnij i wstaw do lodówki na co najmniej 5 godzin.", z: "Blok kroi się równo. Użyj noża ogrzanego w gorącej wodzie." }
    ]
  },
  dzis: {
    tytul: "Brownie z solą", bezMiesa: true, opis: "Popękana skórka i wilgotny, prawie czarny środek.", czas: 50, porcje: 9,
    skladniki: [[200,"g","gorzka czekolada 60–70%","Sklep"],[150,"g","masło","Nabiał"],[200,"g","cukier","Szafka"],[3,"szt.","jajka","Nabiał"],[80,"g","mąka pszenna","Szafka"],[20,"g","kakao","Sklep"],[60,"g","orzechy włoskie","Sklep"],[1,"łyżeczka","płatki soli morskiej","Przyprawy"]],
    kroki: [
      { t: "Rozpuść czekoladę", o: "Połam {0} czekolady, ale garść odłóż na wierzch. Resztę rozpuść z masłem na małym ogniu, ciągle mieszając. Ostudź.", m: 10, z: "Masa jest gładka i letnia.", r: "Zrobiła się ziarnista? Wmieszaj energicznie łyżkę gorącej wody." },
      { t: "Ubij jajka", o: "Ubijaj {3} jajka z cukrem, aż masa będzie jasna i puszysta.", m: 5, z: "To z tej piany powstaje popękana skórka." },
      { t: "Połącz", o: "Wlej czekoladę do jajek. Przesiej mąkę i kakao, dodaj orzechy i wymieszaj tylko do połączenia.", z: "Nie widać już białej mąki. Dalej nie mieszaj." },
      { t: "Upiecz", o: "Wylej do formy 20 × 20 cm z papierem. Na wierzch daj resztę czekolady. Piecz w 175 °C.", m: 24, z: "Patyczek wychodzi z wilgotnymi okruszkami, a brzeg jest ścięty.", r: "Lepiej wyjąć minutę za wcześnie niż za późno." },
      { t: "Ostudź i pokrój", o: "Posyp solą i zostaw w formie. Pokrój dopiero zimne.", m: 60, z: "Po godzinie w lodówce kroi się idealnie równo." }
    ]
  }
},
{
  id: "pierogi", nazwa: "Pierogi ruskie", dzisNazwa: "Sushi", laczy: "Lepi się ręcznie, zamawia na sztuki i zawsze jest za mało.", rodzaj: "Bar mleczny",
  historia: "Nazwa pochodzi od Rusi, a nie od Rosji. W barze mlecznym liczyło się je na sztuki i zawsze było o jeden za mało.",
  kiedys: {
    tytul: "Pierogi ruskie ze skwarkami", bezMiesa: false, opis: "Cienkie ciasto, dużo pieprzu i chrupiąca okrasa.", czas: 90, porcje: 4,
    skladniki: [[400,"g","mąka pszenna","Szafka"],[200,"ml","gorąca woda","Szafka"],[2,"łyżka","olej","Szafka"],[500,"g","ziemniaki, najlepiej mączyste","Warzywa"],[250,"g","twaróg półtłusty, w kostce","Nabiał"],[2,"szt.","cebula","Warzywa"],[150,"g","wędzony boczek","Mięso i ryby"],[null,"","sól i pieprz","Szafka"]],
    kroki: [
      { t: "Ugotuj ziemniaki", o: "Obierz {3} ziemniaków, pokrój i gotuj w osolonej wodzie do miękkości. Odcedź i od razu utłucz.", m: 20, z: "Widelec wchodzi bez oporu. Po odcedzeniu ziemniaki są suche i matowe.", r: "Wodniste? Postaw garnek na minutę na małym ogniu, żeby odparowały." },
      { t: "Zagnieć ciasto", o: "Wymieszaj {0} mąki z łyżeczką soli. Wlej {1} gorącej wody i olej, zamieszaj łyżką, a potem wyrabiaj ręką 5 minut. Przykryj miską.", m: 20, z: "Ciasto jest gładkie i miękkie jak płatek ucha.", r: "Klei się? Podsyp łyżkę mąki. Pęka? Zwilż dłonie i wyrabiaj dalej." },
      { t: "Usmaż okrasę", o: "Boczek pokrój w drobną kostkę i wytapiaj na małym ogniu. Dodaj pokrojoną cebulę i smaż, aż się zezłoci.", m: 15, z: "Skwarki są złote i chrupią." },
      { t: "Zrób farsz", o: "Do ostudzonych ziemniaków wgnieć twaróg i jedną trzecią okrasy. Dopraw solą i dużą ilością pieprzu.", z: "Farsz ma być wyraźnie za ostry. Po ugotowaniu złagodnieje.", r: "Za rzadki? Schowaj go na 20 minut do lodówki." },
      { t: "Ulep", o: "Rozwałkuj ciasto na 2 mm i wykrawaj kółka szklanką. Na każde daj łyżeczkę farszu, złóż i mocno sklej brzeg.", z: "Brzeg jest suchy i bez farszu, wtedy się nie otworzy.", r: "Nie chce się skleić? Posmaruj brzeg wodą." },
      { t: "Ugotuj i okraś", o: "Wrzucaj po 10 sztuk do osolonego wrzątku. Gotuj 2–3 minuty od wypłynięcia. Wyjmij łyżką cedzakową i polej okrasą.", m: 3, z: "Ciasto jest lekko przezroczyste na brzegach." }
    ]
  },
  dzis: {
    tytul: "Sushi z łososiem", bezMiesa: false, opis: "Małe rolki z jednym dodatkiem. Też liczy się je na sztuki.", czas: 70, porcje: 4,
    skladniki: [[300,"g","ryż do sushi","Szafka"],[3,"łyżka","ocet ryżowy","Szafka"],[1,"łyżka","cukier","Szafka"],[250,"g","łosoś do jedzenia na surowo, wcześniej mrożony","Mięso i ryby"],[6,"szt.","połówki arkuszy nori","Sklep"],[4,"łyżka","sos sojowy","Sklep"],[2,"łyżeczka","wasabi","Sklep"],[50,"g","marynowany imbir","Sklep"],[null,"","sól","Szafka"]],
    kroki: [
      { t: "Wypłucz i ugotuj ryż", o: "Płucz {0} ryżu, aż woda będzie czysta. Zalej 380 ml wody, zagotuj, przykryj i gotuj na najmniejszym ogniu.", m: 12, z: "Cała woda wsiąkła, a ziarna są całe.", r: "Nie zaglądaj pod pokrywkę, bo ucieknie para." },
      { t: "Dopraw i ostudź", o: "Zostaw pod przykryciem 10 minut. Rozpuść cukier i pół łyżeczki soli w occie, wlej do ryżu i delikatnie wymieszaj.", m: 25, z: "Ryż ma temperaturę dłoni i błyszczy." },
      { t: "Pokrój łososia", o: "Pokrój zimną rybę w długie paski grube na 1 cm.", z: "Nóż jest ostry i mokry, wtedy nie szarpie.", r: "Nie masz pewnej ryby do jedzenia na surowo albo robisz dla dzieci, osoby w ciąży lub chorej? Weź upieczonego łososia albo ogórka." },
      { t: "Zwiń", o: "Połóż nori na macie, matową stroną do góry. Mokrymi palcami rozłóż cienko ryż, zostaw 1 cm z brzegu. Połóż łososia i zwiń, dociskając matę.", z: "Rolka jest zwarta i prawie kwadratowa.", r: "Nie masz maty? Użyj folii spożywczej i ściereczki." },
      { t: "Pokrój i podaj", o: "Przekrój rolkę na pół, a każdą połowę na 3 części. Po każdym cięciu przetrzyj nóż mokrą ściereczką.", z: "Zjedz tego samego dnia, ryż w lodówce twardnieje." }
    ]
  }
},
{
  id: "schabowy", nazwa: "Kotlet schabowy", rodzaj: "Obiad",
  historia: "Niedziela, rosół zjedzony, z kuchni słychać tłuczek. Cały blok wiedział, co będzie na drugie.",
  kiedys: {
    tytul: "Schabowy z ziemniakami i mizerią", bezMiesa: false, opis: "Złota panierka, puree z koperkiem i ogórki.", czas: 50, porcje: 4,
    skladniki: [[600,"g","schab bez kości","Mięso i ryby"],[60,"g","mąka pszenna","Szafka"],[2,"szt.","jajka","Nabiał"],[120,"g","bułka tarta","Szafka"],[200,"ml","olej","Szafka"],[1,"kg","ziemniaki, najlepiej mączyste","Warzywa"],[40,"g","masło","Nabiał"],[80,"ml","mleko","Nabiał"],[2,"szt.","ogórki gruntowe","Warzywa"],[100,"g","śmietana 18%","Nabiał"],[0.5,"pęczek","koperek","Warzywa"],[null,"","sól i pieprz","Szafka"]],
    kroki: [
      { t: "Nastaw ziemniaki", o: "Obierz {5} ziemniaków, zalej zimną wodą, posól i gotuj od zagotowania.", m: 20, z: "Rozpadają się, gdy naciśniesz je widelcem." },
      { t: "Rozbij mięso", o: "Schab pokrój na 4 plastry. Przykryj folią i rozbij na grubość około 6 mm. Posól i popieprz.", z: "Plaster jest równy, bez dziur.", r: "Zrobiła się dziura? Złóż mięso w tym miejscu i lekko dobij." },
      { t: "Opanieruj", o: "Obtaczaj w mące, w roztrzepanym jajku i w bułce tartej. Strzepnij nadmiar i nie dociskaj.", z: "Panierka jest sucha i równa." },
      { t: "Zrób mizerię", o: "Ogórki pokrój w cienkie plasterki, posól i odstaw. Odlej sok, dodaj śmietanę i koperek.", m: 10, z: "Sos oblepia ogórki, a nie pływa pod nimi." },
      { t: "Usmaż", o: "Rozgrzej olej na pół centymetra. Smaż po 3–4 minuty z każdej strony i odłóż na papier.", m: 7, z: "Panierka jest złota, a kotlet w środku biały i soczysty.", r: "Olej dymi? Zdejmij patelnię z ognia. Gorącego tłuszczu nigdy nie gaś wodą." },
      { t: "Utłucz i podaj", o: "Odcedź ziemniaki, dodaj {6} masła i gorące mleko, utłucz. Podaj z kotletem, mizerią i koperkiem.", z: "Puree jest puszyste i trzyma kształt łyżki." }
    ]
  },
  dzis: {
    tytul: "Schabowy z kefiru w panko", bezMiesa: false, opis: "Marynowany, więc soczysty. Do tego tłuczone ogórki z chrzanem.", czas: 100, porcje: 4,
    skladniki: [[600,"g","schab bez kości","Mięso i ryby"],[300,"ml","kefir","Nabiał"],[2,"ząbek","czosnek","Warzywa"],[60,"g","mąka pszenna","Szafka"],[2,"szt.","jajka","Nabiał"],[150,"g","bułka tarta panko","Sklep"],[250,"ml","olej rzepakowy","Szafka"],[2,"szt.","ogórki gruntowe","Warzywa"],[150,"g","gęsty jogurt naturalny","Nabiał"],[1,"łyżka","tarty chrzan","Sklep"],[1,"szt.","cytryna","Warzywa"],[0.5,"pęczek","koperek","Warzywa"],[null,"","sól i pieprz","Szafka"]],
    kroki: [
      { t: "Zamarynuj", o: "Schab pokrój na 4 grube plastry i rozbij na 1 cm. Zalej {1} kefiru z czosnkiem i łyżeczką soli. Wstaw do lodówki.", m: 60, z: "Mięso jest jaśniejsze i wyraźnie miękkie.", r: "Masz czas? Zostaw na całą noc." },
      { t: "Potłucz ogórki", o: "Zgnieć ogórki płaską stroną noża i porwij na kawałki. Posól, odstaw i odlej sok.", m: 10, z: "Mają poszarpane brzegi, do nich najlepiej przyczepia się sos." },
      { t: "Zrób sos", o: "Wymieszaj jogurt z chrzanem, skórką z cytryny i koperkiem. Dodaj ogórki.", z: "Najpierw czujesz chłód, potem chrzan." },
      { t: "Opanieruj", o: "Strząśnij kefir z mięsa. Obtocz w mące, w jajku i w panko. Odłóż na kratkę.", m: 5, z: "Panko nie odpada przy podnoszeniu." },
      { t: "Usmaż", o: "Rozgrzej olej do 170 °C. Smaż po 4 minuty z każdej strony.", m: 8, z: "Okruszek panko od razu skwierczy. W środku mięso ma co najmniej 63 °C.", r: "Rumieni się za szybko? Dokończ w piekarniku, 5 minut w 160 °C. Gorącego tłuszczu nigdy nie gaś wodą." },
      { t: "Odpocznij i pokrój", o: "Zostaw kotlety na kratce. Pokrój w grube paski, posól i skrop cytryną. Podaj z ogórkami.", m: 3, z: "Sok zostaje w mięsie, a nie na desce." }
    ]
  }
},
{
  id: "zurek", nazwa: "Żurek", dzisNazwa: "Ramen", laczy: "Kwaśny lub słony wywar, mięso i jajko w środku. Zupa, po której nie trzeba drugiego dania.", rodzaj: "Zupa",
  historia: "Zakwas stał w kamionce blisko pieca i miał swoje humory. Dobry żurek pachniał czosnkiem już na klatce schodowej.",
  kiedys: {
    tytul: "Żurek z białą kiełbasą i jajkiem", bezMiesa: false, opis: "Kwaśny, czosnkowy, z dużą ilością majeranku.", czas: 60, porcje: 4,
    skladniki: [[500,"ml","zakwas na żurek","Sklep"],[1,"l","woda","Szafka"],[400,"g","biała kiełbasa","Mięso i ryby"],[150,"g","wędzony boczek","Mięso i ryby"],[1,"szt.","cebula","Warzywa"],[3,"ząbek","czosnek","Warzywa"],[4,"szt.","jajka","Nabiał"],[100,"g","śmietana 18%","Nabiał"],[1,"łyżka","tarty chrzan","Sklep"],[1,"łyżka","majeranek","Przyprawy"],[2,"szt.","liść laurowy","Przyprawy"],[3,"szt.","ziele angielskie","Przyprawy"],[null,"","sól i pieprz","Szafka"]],
    kroki: [
      { t: "Sparz kiełbasę", o: "Zalej kiełbasę {1} zimnej wody, dodaj liść laurowy i ziele. Podgrzewaj powoli i trzymaj tuż przed wrzeniem.", m: 25, z: "Woda drży, ale nie bulgocze. Wtedy skórka nie pęka. W środku kiełbasa ma co najmniej 71 °C.", r: "Pękła? Nic straconego, wywar będzie mocniejszy." },
      { t: "Wytop boczek", o: "Boczek pokrój w kostkę i podsmaż. Dodaj cebulę i zeszklij.", m: 10, z: "Cebula jest przezroczysta, a boczek lekko rumiany." },
      { t: "Ugotuj jajka", o: "Włóż {6} jajka do wrzątku, gotuj na twardo i ostudź w zimnej wodzie.", m: 9, z: "Żółtko jest zwarte i jasne." },
      { t: "Wlej zakwas", o: "Wyjmij kiełbasę z wywaru. Dodaj boczek z cebulą. Wstrząśnij butelką z zakwasem i wlewaj go, ciągle mieszając.", m: 10, z: "Zupa gęstnieje i pachnie kwaśno.", r: "Za kwaśna? Dolej wody. Za łagodna? Dodaj więcej zakwasu." },
      { t: "Zabiel i dopraw", o: "Zahartuj śmietanę chochlą zupy i wlej do garnka. Dodaj przeciśnięty czosnek, chrzan i majeranek roztarty w dłoniach.", z: "Najpierw czujesz czosnek, potem kwas, na końcu majeranek." },
      { t: "Podaj", o: "Do misek włóż plasterki kiełbasy i połówki jajek. Zalej gorącym żurkiem.", z: "Następnego dnia smakuje jeszcze lepiej." }
    ]
  },
  dzis: {
    tytul: "Ramen z jajkiem i schabem", bezMiesa: false, opis: "Mocny bulion, makaron i jajko z płynnym żółtkiem.", czas: 70, porcje: 4,
    skladniki: [[1.5,"l","bulion drobiowy","Sklep"],[400,"g","schab bez kości","Mięso i ryby"],[4,"szt.","jajka","Nabiał"],[300,"g","makaron do ramenu","Sklep"],[100,"ml","sos sojowy","Sklep"],[2,"łyżka","pasta miso","Sklep"],[3,"ząbek","czosnek","Warzywa"],[20,"g","świeży imbir","Warzywa"],[150,"g","szpinak","Warzywa"],[1,"pęczek","dymka","Warzywa"],[2,"szt.","arkusze nori","Sklep"],[1,"łyżka","olej sezamowy","Szafka"],[1,"łyżka","miód","Szafka"]],
    kroki: [
      { t: "Upiecz schab", o: "Zrumień mięso na patelni. Posmaruj łyżką sosu sojowego z miodem i piecz w 180 °C. Potem zostaw na 10 minut.", m: 35, z: "W środku ma co najmniej 63 °C, a sok jest przezroczysty.", r: "Miód ciemnieje za szybko? Przykryj mięso folią." },
      { t: "Ugotuj jajka", o: "Gotuj {2} jajka 6 i pół minuty. Włóż do lodowatej wody, obierz i zalej resztą sosu sojowego z odrobiną wody.", m: 6.5, z: "Białko jest zwarte, a żółtko jak miód.", r: "Gotujesz dla małych dzieci, osoby w ciąży lub chorej? Gotuj 9–10 minut." },
      { t: "Wzmocnij bulion", o: "Zagotuj {0} bulionu ze startym imbirem i czosnkiem. Gotuj na małym ogniu.", m: 20, z: "W kuchni pachnie imbirem.", r: "Płaski smak? Dodaj 2 łyżki zakwasu na żurek. Działa zaskakująco dobrze." },
      { t: "Dodaj miso", o: "Zdejmij bulion z ognia. Rozprowadź miso w chochli bulionu i wlej z powrotem razem z olejem sezamowym.", z: "Bulion jest mętny i złoty. Nie gotuj go już." },
      { t: "Ugotuj makaron", o: "Ugotuj makaron według czasu z opakowania. Na ostatnie pół minuty wrzuć szpinak. Odcedź.", m: 4, z: "Makaron jest sprężysty." },
      { t: "Złóż miskę", o: "Do gorących misek włóż makaron, zalej bulionem. Ułóż plastry schabu, szpinak, połówki jajek, dymkę i pół arkusza nori.", z: "Jedz od razu, makaron nie lubi czekać." }
    ]
  }
},
{
  id: "nalesniki", nazwa: "Naleśniki z serem", dzisNazwa: "Tacos", laczy: "Cienki placek i wszystko, co da się w niego zawinąć.", rodzaj: "Bar mleczny",
  historia: "Zawsze po dwa na talerz i zawsze z cukrem, który chrzęścił w zębach. Kto był głodny, brał podwójne.",
  kiedys: {
    tytul: "Naleśniki z twarogiem i cukrem", slodkie: true, bezMiesa: true, opis: "Cienkie, rumiane, ze słodkim serem w środku.", czas: 50, porcje: 4,
    skladniki: [[250,"g","mąka pszenna","Szafka"],[2,"szt.","jajka","Nabiał"],[300,"ml","mleko","Nabiał"],[200,"ml","woda gazowana","Sklep"],[3,"łyżka","olej","Szafka"],[500,"g","twaróg półtłusty, w kostce","Nabiał"],[100,"g","śmietana 18%","Nabiał"],[5,"łyżka","cukier","Szafka"],[30,"g","masło","Nabiał"],[null,"","szczypta soli","Szafka"]],
    kroki: [
      { t: "Wymieszaj ciasto", o: "Roztrzep jajka z mlekiem. Wsyp {0} mąki i sól, wymieszaj na gładko. Dolej wodę i olej. Odstaw.", m: 20, z: "Ciasto ma gęstość płynnej śmietanki.", r: "Grudki? Przelej przez sitko." },
      { t: "Zrób farsz", o: "Rozgnieć twaróg widelcem ze śmietaną i większością cukru. Odrobinę zostaw do posypania.", z: "Farsz jest kremowy, ale widać w nim grudki sera." },
      { t: "Smaż naleśniki", o: "Rozgrzej suchą patelnię. Wlej pół chochli ciasta i od razu obracaj, aż pokryje dno. Smaż po minucie z każdej strony.", m: 20, z: "Brzeg sam odchodzi od patelni, a na spodzie są brązowe kropki.", r: "Pierwszy się podarł? Zawsze tak jest. Zjedz go i smaż dalej." },
      { t: "Zwiń", o: "Na każdy daj 2 łyżki farszu i zwiń w rulon.", z: "Ser lekko wystaje z obu końców." },
      { t: "Podsmaż i podaj", o: "Rozpuść masło i zrumień rulony z obu stron. Posyp resztą cukru.", m: 5, z: "Skórka jest złota i lekko chrupie." }
    ]
  },
  dzis: {
    tytul: "Tacos z wołowiną i fetą", bezMiesa: false, opis: "Zwijane tak jak naleśniki, tylko ostre i z limonką.", czas: 35, porcje: 4,
    skladniki: [[500,"g","mielona wołowina, ok. 20% tłuszczu","Mięso i ryby"],[12,"szt.","małe tortille kukurydziane","Pieczywo"],[1,"szt.","cebula","Warzywa"],[2,"ząbek","czosnek","Warzywa"],[2,"łyżka","koncentrat pomidorowy","Sklep"],[2,"łyżeczka","wędzona papryka","Przyprawy"],[1,"łyżeczka","kumin","Przyprawy"],[200,"g","pomidorki koktajlowe","Warzywa"],[150,"g","czerwona kapusta","Warzywa"],[120,"g","feta","Nabiał"],[2,"szt.","limonka","Warzywa"],[1,"pęczek","kolendra lub natka","Warzywa"],[1,"łyżka","olej","Szafka"],[null,"","sól","Szafka"]],
    kroki: [
      { t: "Zamarynuj kapustę", o: "Poszatkuj kapustę bardzo cienko. Posól, skrop sokiem z jednej limonki i ugnieć ręką.", z: "Zmienia kolor na jaskraworóżowy." },
      { t: "Zrób salsę", o: "Pokrój pomidorki w małą kostkę. Wymieszaj z połową kolendry i solą.", z: "Sok z pomidorów zostaw w miseczce." },
      { t: "Usmaż mięso", o: "Smaż {0} mięsa na mocnym ogniu, bez mieszania przez pierwsze 3 minuty. Potem rozbij je łopatką i dodaj cebulę.", m: 10, z: "Mięso jest brązowe i lekko chrupie, nigdzie nie jest różowe.", r: "Pływa w soku? Smaż dalej, aż odparuje." },
      { t: "Dopraw", o: "Dodaj czosnek, paprykę, kumin i koncentrat. Po minucie wlej 100 ml wody i zredukuj.", m: 4, z: "Sos oblepia mięso." },
      { t: "Podgrzej tortille", o: "Trzymaj każdą po pół minuty z obu stron na suchej, gorącej patelni. Zawijaj w ściereczkę.", m: 6, z: "Są miękkie i mają brązowe plamki.", r: "Pękają przy składaniu? Zwilż je lekko wodą przed podgrzaniem." },
      { t: "Złóż", o: "Na tortillę daj mięso, kapustę, salsę, pokruszoną fetę i resztę kolendry. Podaj z limonką.", z: "Nie nakładaj za dużo, musi dać się złożyć." }
    ]
  }
},
{
  id: "bigos", nazwa: "Bigos", rodzaj: "Jeden garnek",
  historia: "Gotowało się go trzy dni, bo każdy, kto przechodził przez kuchnię, coś dorzucał. Za oknem mróz, garnek na balkonie.",
  kiedys: {
    tytul: "Bigos ze śliwkami i grzybami", bezMiesa: false, opis: "Kwaśny, dymny i lekko słodki. Z każdym dniem lepszy.", czas: 180, porcje: 6,
    skladniki: [[1,"kg","kapusta kiszona","Warzywa"],[500,"g","biała kapusta","Warzywa"],[400,"g","schab lub łopatka wieprzowa","Mięso i ryby"],[300,"g","kiełbasa wiejska","Mięso i ryby"],[150,"g","wędzony boczek","Mięso i ryby"],[2,"szt.","cebula","Warzywa"],[100,"g","śliwki wędzone bez pestek","Sklep"],[20,"g","suszone grzyby","Sklep"],[2,"łyżka","koncentrat pomidorowy","Sklep"],[2,"szt.","liść laurowy","Przyprawy"],[4,"szt.","ziele angielskie","Przyprawy"],[null,"","sól i pieprz","Szafka"]],
    kroki: [
      { t: "Namocz grzyby", o: "Zalej grzyby 500 ml wrzątku i zostaw. Wody nie wylewaj, przyda się do garnka.", m: 20, z: "Grzyby są miękkie, a woda ciemna i pachnąca.", r: "Piasek na dnie? Przelej wodę przez gęste sitko." },
      { t: "Nastaw kapustę", o: "Kiszoną kapustę odciśnij i posiekaj, białą poszatkuj. Włóż do dużego garnka z wodą z grzybów, liściem i zielem. Gotuj pod przykryciem.", m: 40, z: "Kapusta zmniejszyła się o połowę.", r: "Bardzo kwaśna? Przepłucz ją raz zimną wodą." },
      { t: "Zrumień mięso", o: "Wytop boczek. Na jego tłuszczu mocno zrumień mięso w kostce, potem kiełbasę i cebulę.", m: 20, z: "Kawałki mają ciemnobrązową skórkę.", r: "Puszcza wodę? Smaż partiami, bo na patelni jest za ciasno." },
      { t: "Połącz", o: "Przełóż wszystko do kapusty. Wlej na patelnię chochlę wywaru, zeskrob dno i też dodaj. Dorzuć posiekane grzyby i koncentrat.", z: "Bigos robi się rudobrązowy." },
      { t: "Duś powoli", o: "Gotuj na najmniejszym ogniu i co kwadrans mieszaj od dna. Na ostatnie pół godziny dodaj śliwki.", m: 90, z: "Mięso rozpada się pod łyżką, a na dnie nie ma płynu.", r: "Przywiera? Dolej pół szklanki wody i zmniejsz ogień." },
      { t: "Dopraw i odstaw", o: "Dopraw solą, pieprzem albo szczyptą cukru. Ostudź i schowaj do lodówki. Jutro podgrzej porządnie, aż zacznie bulgotać.", z: "Kwaśne, słodkie i dymne czuć po równo." }
    ]
  },
  dzis: {
    tytul: "Bigos z pieczonej kapusty i grzybów", bezMiesa: true, opis: "Bez mięsa, a dymny. Kapusta skarmelizowana na brzegach.", czas: 95, porcje: 4,
    skladniki: [[1,"kg","biała kapusta","Warzywa"],[400,"g","kapusta kiszona","Warzywa"],[400,"g","boczniaki i pieczarki brązowe","Warzywa"],[2,"szt.","czerwona cebula","Warzywa"],[80,"g","śliwki wędzone bez pestek","Sklep"],[1,"szt.","jabłko","Warzywa"],[3,"łyżka","koncentrat pomidorowy","Sklep"],[2,"łyżeczka","wędzona papryka","Przyprawy"],[60,"ml","olej rzepakowy","Szafka"],[30,"g","masło","Nabiał"],[1,"łyżka","miód","Szafka"],[400,"ml","bulion warzywny","Sklep"],[4,"gałązka","tymianek","Warzywa"],[null,"","sól i pieprz","Szafka"]],
    kroki: [
      { t: "Upiecz kapustę", o: "Pokrój białą kapustę w ósemki. Posmaruj połową oleju i miodem, posól. Piecz w 220 °C.", m: 35, z: "Brzegi są ciemnobrązowe i słodkie.", r: "Pali się, a środek jest twardy? Przykryj folią i zmniejsz do 180 °C." },
      { t: "Zrumień grzyby", o: "Porwij grzyby i smaż na mocnym ogniu na reszcie oleju. Nie mieszaj przez pierwsze 3 minuty.", m: 10, z: "Są brązowe i chrupią na krawędziach.", r: "Puściły wodę? Smaż dalej, aż odparuje." },
      { t: "Zrób bazę", o: "Dodaj cebulę w piórkach, a po chwili koncentrat i wędzoną paprykę. Smaż, mieszając.", m: 6, z: "Koncentrat ciemnieje i pachnie słodko." },
      { t: "Duś", o: "Dodaj odciśniętą kiszoną kapustę, śliwki, starte jabłko, tymianek i {11} bulionu. Gotuj bez przykrycia.", m: 30, z: "Sos zgęstniał i oblepia kapustę." },
      { t: "Połącz", o: "Pokrój pieczoną kapustę w duże kawałki i wmieszaj razem z masłem. Dopraw solą i pieprzem.", m: 5, z: "Kawałki trzymają kształt i nie zamieniają się w papkę." }
    ]
  }
},
{
  id: "kompot", nazwa: "Kompot", dzisNazwa: "Mrożona latte", laczy: "To, co stoi obok talerza. Kiedyś chochlą z garnka, dziś ze słomką.", rodzaj: "Napój",
  historia: "Stał w dużym garnku przy okienku, a szklankę zawsze trzeba było odnieść. Najlepsze i tak były owoce z dna.",
  kiedys: {
    tytul: "Kompot z wiśni", bezMiesa: true, opis: "Ciemnoczerwony, z owocami na dnie.", czas: 25, porcje: 8,
    skladniki: [[700,"g","wiśnie, świeże lub mrożone","Warzywa"],[2,"l","woda","Szafka"],[100,"g","cukier","Szafka"],[3,"szt.","goździki","Przyprawy"],[null,"","szczypta soli","Szafka"]],
    kroki: [
      { t: "Przygotuj owoce", o: "Umyj {0} wiśni i wyjmij pestki. Mrożonych nie rozmrażaj.", z: "W garnku nie ma ogonków ani liści.", r: "Zostawiasz pestki? Uprzedź wszystkich przy stole." },
      { t: "Zagotuj wodę", o: "Zagotuj {1} wody z cukrem i goździkami.", m: 8, z: "Cukier całkiem się rozpuścił." },
      { t: "Dodaj wiśnie", o: "Wsyp owoce, dodaj szczyptę soli i gotuj na małym ogniu.", m: 8, z: "Woda jest rubinowa, a wiśnie nadal całe.", r: "Za kwaśny? Dosłodź, dopóki jest gorący." },
      { t: "Ostudź", o: "Zdejmij z ognia i przykryj. Wyjmij goździki. Podaj ciepły albo zimny.", z: "Trzymaj go w lodówce, najwyżej 3 dni." }
    ]
  },
  dzis: {
    tytul: "Mrożona latte", bezMiesa: true, opis: "Podwójne espresso, zimne mleko i dużo lodu.", czas: 5, porcje: 2,
    skladniki: [[120,"ml","mocne espresso","Sklep"],[300,"ml","mleko","Nabiał"],[2,"łyżeczka","cukier","Szafka"],[12,"szt.","kostki lodu","Szafka"]],
    kroki: [
      { t: "Zaparz kawę", o: "Zaparz {0} mocnej kawy. Rozpuść w niej cukier, dopóki jest gorąca.", m: 2, z: "Cukier nie chrzęści pod łyżeczką.", r: "Nie masz ekspresu? Zaparz 3 łyżki kawy w 150 ml wody i przecedź." },
      { t: "Nalej mleko", o: "Napełnij wysokie szklanki lodem i wlej mleko do trzech czwartych.", z: "Lód wystaje ponad mleko." },
      { t: "Wlej kawę", o: "Powoli lej kawę na kostkę lodu, a nie prosto w mleko.", z: "Kawa spływa brązowymi smugami. Zamieszaj dopiero przy piciu." }
    ]
  }
}
];

/* kolejność na liście */
const KOLEJNOSC = ["zurek", "pierogi", "schabowy", "nalesniki", "bigos", "placki", "kompot"];
PRZEPISY.sort((a, b) => (KOLEJNOSC.indexOf(a.id) + 99) % 99 - (KOLEJNOSC.indexOf(b.id) + 99) % 99);

/* ŚCIĄGA: miary i zamienniki */
const MIARY = { "mąka pszenna": 150, "cukier": 220, "cukier puder": 130, "ryż": 200, "bułka tarta": 130, "kakao": 110, "mleko lub woda": 250, "olej": 225, "śmietana 18%": 250, "kasza manna": 180, "mleko w proszku": 120 }; // gramy w szklance 250 ml (w przybliżeniu)
const ZAMIENNIKI = [
  ["Śmietana 18%", "gęsty jogurt typu greckiego. W zupie zahartuj go tak samo."],
  ["Jajko w plackach", "łyżka skrobi ziemniaczanej i 2 łyżki wody"],
  ["Panko", "czerstwa bułka starta na grubych oczkach"],
  ["Parmezan", "Bursztyn, Dziugas albo inny twardy, dojrzały ser"],
  ["Chorizo", "kiełbasa wiejska i łyżeczka wędzonej papryki"],
  ["Szałwia", "świeży tymianek albo rozmaryn, połowa ilości"],
  ["Mąka pszenna w leniwych", "bezglutenowa mieszanka do ciast, o 10% mniej"],
  ["Kwaśna śmietana bez laktozy", "śmietana roślinna i łyżeczka soku z cytryny"]
];
