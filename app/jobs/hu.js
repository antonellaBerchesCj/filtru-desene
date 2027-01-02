// "Today I am…" in Hungarian. intro: at most 30 words. ask: before the video. look: the clue to watch for.
// act: 5 to 10 minutes without a screen. fact: "Did you know?". bravo: at the end of the mission.
window.SHOO_JOB_TEXT = window.SHOO_JOB_TEXT || {};
window.SHOO_JOB_TEXT.hu = {
worlds: { wild: "Állatok és természet", rescue: "Egészség és mentés", travel: "Utazás és felfedezés", build: "Építés és feltalálás", art: "Művészet és színpad", daily: "Konyha és mindennapi szakmák", sport: "Sport és csapat", school: "Iskola és mesék" },
skills: { animals: "Állatok", nature: "Természet", help: "Segíteni másoknak", listen: "Figyelni másokra", hands: "Ügyes kezek", science: "Tudomány", patience: "Türelem", notice: "Apró részletek észrevétele", calm: "Nyugodtnak maradni", plan: "Tervezni", team: "Csapatmunka", brave: "Bátorság", move: "Mozgás és sport", explain: "Magyarázni", machines: "Gépek", travel: "Utazás", build: "Építeni", measure: "Mérni és számolni", puzzles: "Rejtvényeket fejteni", draw: "Rajz és színek", imagine: "Fantázia", computers: "Számítógépek", stage: "Színpad", music: "Zene", food: "Ételek és főzés", words: "Könyvek és szavak", ask: "Kérdezni" },
jobs: {
  vet: {
    name: "Állatorvos",
    title: "A mancsok nyomozója",
    intro: "Állatorvos vagy. Egy kiskutya sántít, de nem tudja elmondani, miért. Nézd, hallgasd és tapintsd meg finoman, hogy megfejtsd a rejtélyt!",
    ask: "Hogyan tudod meg, mi bántja a kiskutyát?",
    look: "Keress egy eszközt, amivel látni vagy hallani lehet, hogy mi a baj!",
    act: "Nyiss rendelőt egy plüssállatnak! Hallgasd meg a szívét, tekerd be a mancsát vécépapírral, aztán írd fel a receptet: pihenés, víz és két ölelés.",
    fact: "Minden kutya orrának saját mintája van, kicsit úgy, mint az ujjlenyomatod.",
    bravo: "Ügyes vagy! A szőrös beteged már jobban van."
  },
  dogtrainer: {
    name: "Kutyakiképző",
    title: "A farkcsóválás nyelve",
    intro: "Kutyákat tanítasz. Egy játékos kölyök néz rád. Még nem érti a szavaidat, de nagyon szeret tanulni.",
    ask: "Hogyan tanul meg egy kiskutya egy új parancsot?",
    look: "Figyeld a kutya fülét és farkát! Mikor figyel?",
    act: "Kérj meg valakit otthon, hogy legyen ő a kiskutya! Szavak nélkül taníts neki három kézjelet: ülj, fordulj, gyere! Tapsolj, ha sikerül.",
    fact: "A vakvezető kutyák már kölyökkorban tanulni kezdenek, és egy családnál laknak.",
    bravo: "Szuper! Türelmes voltál, és a kiskutyád tanult valamit."
  },
  ranger: {
    name: "Erdész",
    title: "Az erdő őre",
    intro: "Az erdőt őrzöd. Kora reggel halkan lépkedsz, és friss nyomokat látsz az ösvényen. Az egész erdő számít rád.",
    ask: "Hogyan tudod meg, milyen állatok élnek az erdőben?",
    look: "Mire vigyáz az, aki a természetet őrzi? Keress két dolgot!",
    act: "Ülj az ablakhoz vagy a kertbe, és maradj csendben három percig! Aztán rajzolj le mindent, amit láttál és hallottál: madarat, fát, szelet, felhőt.",
    fact: "A fa minden évben új gyűrűt növeszt. Számold meg a gyűrűket, és tudod a korát.",
    bravo: "Ügyes vagy! Veled biztonságban van az erdő."
  },
  beekeeper: {
    name: "Méhész",
    title: "A kaptár titka",
    intro: "Méhész vagy. Felveszed a fehér ruhát, és lassan kinyitod a kaptárt. Bent több ezer méh dolgozik.",
    ask: "Hogyan találják meg a méhek az utat a kaptárhoz?",
    look: "Hol tartják a méhek a mézet?",
    act: "Dugj el egy papírvirágot a szobában! Táncolj úgy, mint egy méh, és mutasd meg valakinek, hol van, szavak és mutogatás nélkül. Aztán cseréljetek!",
    fact: "A méhek tánccal mondják el egymásnak, hol vannak a virágok.",
    bravo: "Bravó! A méhek szívesen adnának neked a mézükből."
  },
  gardener: {
    name: "Kertész",
    title: "Ébred a kert",
    intro: "Kertész vagy. Egy apró magot tartasz a kezedben. Egy egész növény alszik benne, és rád vár.",
    ask: "Hogyan választasz jó helyet egy növénynek?",
    look: "Mi kell a növénynek, hogy nőjön? Keress két dolgot!",
    act: "Tegyél egy száraz babszemet nedves papírtörlőre egy pohárba, az ablak közelébe! Rajzold le ma. Nézd meg minden nap, és rajzold le, mi változik.",
    fact: "A napraforgó nem egyetlen virág. A közepén több száz apró virág ül.",
    bravo: "Remek! Neked köszönhetően nő valami zöld."
  },
  doctor: {
    name: "Háziorvos",
    title: "Aki hallja a szíveket",
    intro: "Orvos vagy. Egy köhögő gyerek jön hozzád, és kicsit fél. Mosolyogsz, figyelmesen meghallgatod, és segítesz.",
    ask: "Mit hall az orvos, amikor a szívedet hallgatja?",
    look: "Mivel hallgatja az orvos a szívet?",
    act: "Tegyél egy papírhengert valakinek a mellkasára, és hallgasd a szívét! Kérd meg, hogy ugorjon tízet. Hallgasd meg újra! Mi változott?",
    fact: "A szíved körülbelül akkora, mint az öklöd.",
    bravo: "Ügyes vagy! A füleddel és a szíveddel is figyeltél."
  },
  dentist: {
    name: "Fogorvos",
    title: "A mosolyok őre",
    intro: "Fogorvos vagy. A beteg nagyra nyitja a száját: ááá! Kis tükörrel és gyengéd kézzel vigyázol minden fogra.",
    ask: "Hogyan látja a fogorvos a fogak hátulját?",
    look: "Milyen eszközöket látsz a fogak közelében?",
    act: "A tojástartó egy nagy száj. Tegyél papírmorzsát a „fogak” közé, és tisztítsd meg mindet egy régi kefével! Számolj hatvanig.",
    fact: "A fogaid külső része a legkeményebb az egész testedben.",
    bravo: "Ragyog! A beteged nagy mosollyal megy haza."
  },
  nurse: {
    name: "Ápoló",
    title: "A jó reggelt kör",
    intro: "Kórházban dolgozol. Ágytól ágyig mész, és mindenkihez van egy kedves szavad. Az apró dolgok sokat segítenek.",
    ask: "Hogyan mérik meg a test hőmérsékletét?",
    look: "Hogyan segít az ápoló, hogy az emberek biztonságban érezzék magukat?",
    act: "Készíts lapot egy beteg játéknak! Mérd meg szalaggal, köss sálat a karjára, és írd fel, hogyan aludt, mit evett, és hogy érzi magát.",
    fact: "Nyáron és télen is körülbelül 37 fokos a tested.",
    bravo: "Köszönjük! Ha te ott vagy, mindenki jobban van."
  },
  firefighter: {
    name: "Tűzoltó",
    title: "Szól a riasztó!",
    intro: "Tűzoltó vagy. Megszólal a csengő. Csizma, kabát, sisak, és a csapatod kész. Együtt indultok segíteni.",
    ask: "Miért viselnek a tűzoltók különleges ruhát?",
    look: "Mi védi a tűzoltókat? Keress három dolgot!",
    act: "Készíts ki egy kabátot, csizmát és sapkát! Számold, mennyi idő alatt veszed fel. Aztán egy felnőttel keressetek két kijáratot otthon.",
    fact: "A tűzoltók nadrágja már a csizmában vár, hogy rögtön bele lehessen ugrani.",
    bravo: "Bravó! A csapatod számíthat rád."
  },
  lifeguard: {
    name: "Vízimentő",
    title: "Szemek a hullámokon",
    intro: "Vízimentő vagy. A magas székből az egész partot látod. Figyeled a vizet, hogy mindenki nyugodtan játszhasson.",
    ask: "Mit jelentenek a zászlók a strandon?",
    look: "Honnan tudod, hol lehet biztonságosan úszni?",
    act: "Készíts három papírzászlót: zöldet, sárgát, pirosat! Zöld: mindenki „úszik” a szobában. Sárga: lassan. Piros: állj! Váltsátok egymást.",
    fact: "Sok strandon a piros zászló azt jelenti: ne menj a vízbe.",
    bravo: "Ügyes vagy! Figyeltél, és mindenki biztonságban van."
  },
  police: {
    name: "Rendőr",
    title: "Segítség az utcán",
    intro: "Rendőr vagy egy iskola közelében. Felemeled a kezed, az autók megállnak, a gyerekek pedig biztonságban átmennek.",
    ask: "Hogyan segít a rendőr a gyerekeknek átkelni az iskolánál?",
    look: "Hogyan vigyáznak a rendőrök az emberekre? Keress egy példát!",
    act: "Rakj ki a földön zebrát papírcsíkokból! Segíts át a játékaidnak: állj meg, nézz balra, jobbra, még egyszer, aztán indulj.",
    fact: "Néhány városban a rendőrök lovon járnak.",
    bravo: "Köszönjük! Veled az egész utca biztonságosabb."
  },
  astronaut: {
    name: "Űrhajós",
    title: "Lebegve a munkába",
    intro: "Űrhajós vagy. Lebegsz az űrállomáson, a ceruzád is lebeg, az ablakban pedig a Föld ragyog.",
    ask: "Mit csinál a víz, ha törülközőt csavarsz ki az űrben?",
    look: "Nézd azokat a dolgokat, amiket senki sem fog! Mit csinálnak?",
    act: "Húzz két pár zoknit a kezedre! Ez az űrkesztyűd. Építsd meg a lehető legmagasabb tornyot! Így dolgoznak az űrhajósok.",
    fact: "Az űrállomáson az űrhajósok naponta körülbelül tizenhat napfelkeltét látnak.",
    bravo: "Küldetés teljesítve! Isten hozott újra a Földön!"
  },
  pilot: {
    name: "Pilóta",
    title: "A felhők fölött",
    intro: "Pilóta vagy. Minden gombot ellenőrzöl, beszélsz a toronnyal, és felszállsz. Fentről a házak játéknak tűnnek.",
    ask: "Honnan tudja a pilóta az utat a felhők között?",
    look: "Keress egy gombot, egy kart vagy egy képernyőt a pilótafülkében! Mire lehet jó?",
    act: "Hajtogass papírrepülőt! Tegyél egy lapot a földre: ez a kifutó. Szállj le ötször, és számold meg, hányszor sikerült ráérni.",
    fact: "A repülő fekete doboza valójában narancssárga, hogy könnyen megtalálják.",
    bravo: "Tökéletes leszállás! Az utasaid tapsolnak."
  },
  train: {
    name: "Mozdonyvezető",
    title: "Következő állomás: a kaland",
    intro: "Vonatot vezetsz. Az ajtók becsukódnak, a jelző zöld. Több száz ember utazik veled.",
    ask: "Honnan tudja a mozdonyvezető, mikor kezdjen fékezni?",
    look: "Mit figyel a mozdonyvezető, amíg megy a vonat?",
    act: "Tegyél egy lapot a földre: ez az állomás. Gurítsd a kisautót úgy, hogy pont ott álljon meg! Próbáld meg tízszer.",
    fact: "Egy gyors vonatnak több mint egy kilométer is kellhet a megálláshoz. Ezért maradj távol a sínektől!",
    bravo: "Bravó! Mindenki épségben megérkezett."
  },
  bus: {
    name: "Buszsofőr",
    title: "Város kerekeken",
    intro: "Buszt vezetsz. Jó reggelt, jó reggelt! Minden utcát ismersz, és mindenkit elviszel oda, ahová kell.",
    ask: "Hogyan látja a sofőr, mi történik a busz mögött?",
    look: "A busz mely részei védik az embereket?",
    act: "Tedd egymás mögé a székeket! Rajzolj útvonalat négy megállóval, és készíts jegyeket. Mondd be a megállókat, és engedd fel-le az utasokat!",
    fact: "A busz körül vannak helyek, ahol a sofőr nem lát téged. Várd meg, amíg elmegy, és csak utána kelj át!",
    bravo: "Köszönjük! Mindenki mosolyogva érkezett meg."
  },
  diver: {
    name: "Búvár",
    title: "A csendes világ",
    intro: "Búvár vagy. Levegőt veszel a palackból, és lemerülsz. Körülötted minden kék, csendes és tele van meglepetéssel.",
    ask: "Hogyan beszélgetnek a víz alatt?",
    look: "Mit vesz fel a búvár, mielőtt a vízbe megy?",
    act: "Merülj le a szárazföldön! Mozogj lassan, és csak jeleket használj: nézd, állj, gyere, minden rendben. Keressetek meg együtt három eldugott dolgot!",
    fact: "A búvároknál a felfelé tartott hüvelykujj nem azt jelenti, hogy „szuper”. Azt jelenti: „menjünk fel”.",
    bravo: "Szép merülés volt! Kincset hoztál fel."
  },
  bridge: {
    name: "Hídmérnök",
    title: "A legerősebb híd",
    intro: "Hidakat tervezel. Két város, köztük egy folyó. Az ötleted összehozza majd az embereket.",
    ask: "Milyen formától lesz erősebb egy papírhíd?",
    look: "Milyen formákat látsz a hidakon?",
    act: "Fektess egy lapot két könyvkupacra! Hány érmét bír el? Most hajtogasd meg úgy, mint egy legyezőt, és próbáld újra!",
    fact: "A fém melegben kicsit hosszabb lesz, ezért a nagy hidak nyáron megnőnek.",
    bravo: "Bravó! A hidad szilárdan áll."
  },
  architect: {
    name: "Építész",
    title: "Ház a fejedben",
    intro: "Házakat tervezel. A lapod még fehér. Hamarosan lesznek rajta ajtók, ablakok és talán egy csúszda a hálószobából.",
    ask: "Hogyan rajzolsz le egy házat, mielőtt megépül?",
    look: "Mi történik először, mielőtt felépül egy ház?",
    act: "Rajzold le álmaid házát úgy, ahogy egy madár látja felülről! Aztán építs egy szobát dobozból, könyvből vagy kockából, és add oda egy játéknak.",
    fact: "A nagyon magas épületek kicsit mozognak a szélben, és így maradnak biztonságosak.",
    bravo: "Micsoda ház! Valaki nagyon szívesen lakna benne."
  },
  mechanic: {
    name: "Autószerelő",
    title: "Az autók doktora",
    intro: "Autószerelő vagy. Bejön egy autó, és ezt mondja: klonk, klonk! Hallgatod, alánézel, és megtalálod az okát.",
    ask: "Miért van szüksége az autónak rugózásra?",
    look: "Milyen szerszámokat ismersz fel?",
    act: "Csinálj rámpát egy könyvből, és gurítsd le a kisautót! Csak egy dolgot változtass: magasabb, alacsonyabb, törülköző az úton. Mikor jut a legmesszebb?",
    fact: "Egy autó több ezer alkatrészből áll, a nagy ajtóktól az apró csavarokig.",
    bravo: "Remek javítás! Az autó úgy dorombol, mint egy macska."
  },
  carpenter: {
    name: "Asztalos",
    title: "A fa illata",
    intro: "Fával dolgozol. Előtted egy egyszerű deszka. Mérsz, gondolkodsz, összeilleszted, és hamarosan szék lesz belőle.",
    ask: "Hogyan építesz olyan széket, ami nem billeg?",
    look: "Figyeld a fát! Hogyan változik?",
    act: "Építs széket egy játéknak kartonból vagy kockából! Előbb mérd meg a játékot az ujjaiddal. Ül rajta billegés nélkül?",
    fact: "Néhány nagyon régi faépület egyetlen szög nélkül készült.",
    bravo: "Szép munka! Jól mértél, és gondosan építettél."
  },
  robotics: {
    name: "Robotikai mérnök",
    title: "Ébredj, robot!",
    intro: "Robotokat építesz. Az asztalodon kerekek, drótok és két fényes szem. Egy kattanás, és köszön neked!",
    ask: "Honnan érzi a robot, hogy akadály van előtte?",
    look: "Mit tud a robot? Keress két dolgot!",
    act: "Valaki otthon a te robotod. Adj pontos parancsokat: két lépés előre, fordulj jobbra, emeld fel a karod! El tudod vezetni a konyhaajtóig?",
    fact: "Robotok már jártak a Marson, és képeket küldtek a Földre.",
    bravo: "Bip-bip, bravó! A robotod büszke rád."
  },
  programmer: {
    name: "Programozó",
    title: "A titkos parancsok",
    intro: "Programozol. Apró parancsokat írsz egymás után, és a képernyőn életre kel egy figura.",
    ask: "Hogyan mondod meg egy figurának, hogy ugorjon?",
    look: "Mi történik minden parancs után?",
    act: "Rajzolj nyilakat papírra, amelyek átvezetnek egy játékot a szobán: előre, előre, balra! Valaki más kövesse őket. Rossz az út? Keresd meg a hibát, és javítsd ki!",
    fact: "A számítógép legbelül csak két jelet ismer: a 0-t és az 1-et.",
    bravo: "Kész a kód! Megtaláltad a hibákat, és nem adtad fel."
  },
  gamedesigner: {
    name: "Játéktervező",
    title: "A szabályok feltalálója",
    intro: "Játékokat találsz ki. A játékosok várnak. Lesz benne sárkány, útvesztő vagy repülő torta? Te döntesz!",
    ask: "Hogyan találsz ki egy szórakoztató pályát?",
    look: "Mit kell eldönteni, mielőtt játszani lehet?",
    act: "Rajzolj egy utat húsz mezővel és három meglepetéssel! Játsszátok végig dobókockával. Aztán változtass meg egy szabályt, hogy még jobb legyen!",
    fact: "Sok videojáték papíron kezdődik, ceruzával.",
    bravo: "Pálya teljesítve! Mindenki jól szórakozott az ötleteden."
  },
  actor: {
    name: "Színész",
    title: "Ezer arc",
    intro: "Színpadon állsz. Felmegy a függöny, rád esik a fény. Ma lehetsz király, macska vagy a szél.",
    ask: "Hogyan mutatsz meg egy érzést szavak nélkül?",
    look: "Figyeld az arcokat és a kezeket! Milyen érzést fedezel fel?",
    act: "Mondd ötféleképpen, hogy „jó reggelt”: vidáman, álmosan, ijedten, büszkén, titokban! Aztán mutass egy érzést szavak nélkül, és a családod találja ki.",
    fact: "Az ókori Görögországban a színészek olyan maszkot viseltek, ami egy érzést mutatott.",
    bravo: "Bravó! Hajolj meg, a közönség tapsol."
  },
  singer: {
    name: "Énekes",
    title: "A hang felébred",
    intro: "Énekes vagy. A függöny mögött halkan dúdolsz. Mindjárt csend lesz a teremben, és mindenki téged hallgat.",
    ask: "Hogyan melegíti be a hangját egy énekes a koncert előtt?",
    look: "Milyen hangokat hallasz: magasat, mélyet, hangosat, halkat?",
    act: "Zümmögj, mint egy méh, menj fel és le, mint egy sziréna, aztán pergesd az ajkad! Most adj kis koncertet, a mikrofon egy kanál.",
    fact: "Amikor énekelsz, két kis redő mozog a torkodban, másodpercenként több százszor.",
    bravo: "Vissza, vissza! A hangodtól szebb lett a nap."
  },
  dancer: {
    name: "Táncos",
    title: "Mese szavak nélkül",
    intro: "Táncolsz a színpadon. A zene a lábadban kezdődik, felmegy a válladba, és az egész tested beszélni kezd.",
    ask: "Hogyan mesélsz el egy történetet mozgással?",
    look: "Milyen érzést mutatnak a táncosok a testükkel?",
    act: "Kapcsolj be zenét, vagy dúdolj! Táncold el egy mag történetét: alszik, érzi az esőt, nő, kinyílik, és ringatózik a szélben.",
    fact: "A balettcipő orrát vászon- és ragasztórétegek teszik keménnyé.",
    bravo: "Bravó! Egyetlen szó nélkül meséltél el egy történetet."
  },
  painter: {
    name: "Festő",
    title: "Színvadászat",
    intro: "Festő vagy. Az ecset vár, a papír fehér. Melyik szín lesz ma az első?",
    ask: "Hogyan lesz tízféle zöld színed?",
    look: "Milyen színeket látsz? Mi történik, amikor találkoznak?",
    act: "Vegyél elő festéket vagy színes ceruzát! Keverj minél többféle zöldet: több sárga, több kék, egy kis fehér. Adj mindegyiknek vicces nevet!",
    fact: "Pirosból, sárgából, kékből és fehérből rengeteg színt lehet kikeverni.",
    bravo: "Micsoda színek! A képedtől szebb a világ."
  },
  photographer: {
    name: "Fotós",
    title: "Elkapni a fényt",
    intro: "Fotós vagy. Csendben vársz. Aztán egy pillanatra tökéletes a fény. Katt!",
    ask: "Hogyan változtatsz meg egy fotót a fénnyel?",
    look: "Mit csinál a fotós, hogy jó legyen a kép?",
    act: "Világíts meg egy játékot zseblámpával oldalról, felülről, alulról! Hogyan változik az arca? Rajzold le azt a képet, ami a legjobban tetszik.",
    fact: "A „fotográfia” szó azt jelenti: rajzolni a fénnyel.",
    bravo: "Katt! Te olyat is észreveszel, ami mellett mások elmennek."
  },
  animator: {
    name: "Rajzfilmkészítő",
    title: "Rajzok, amik futnak",
    intro: "Rajzfilmet készítesz. A rajzod mozdulatlan a papíron. Lapozol, még egyet, és hirtelen ugrik!",
    ask: "Hogyan lehet egy rajzot megmozgatni?",
    look: "Mi változik egyik rajzról a másikra?",
    act: "Tíz füzetlap sarkába rajzolj egy labdát, mindig kicsit magasabbra! Pörgesd gyorsan a lapokat a hüvelykujjaddal. Ugrál!",
    fact: "Egy másodperc filmhez huszonnégy kép is kellhet.",
    bravo: "Mozog! Életre keltettél egy rajzot."
  },
  fashion: {
    name: "Divattervező",
    title: "A rajztól a ruháig",
    intro: "Ruhákat tervezel. Az asztalodon anyag, gombok és egy ceruza. Mit viseljen egy bátor felfedező?",
    ask: "Hogyan jut el egy ruha a rajztól a kifutóig?",
    look: "Milyen anyagokat és eszközöket látsz?",
    act: "Rajzolj ruhát egy játéknak! Aztán készítsd el szalvétából, sálból, zokniból vagy szalagból, és rendezz divatbemutatót a szőnyegen.",
    fact: "A selyemszálat hernyók készítik.",
    bravo: "Micsoda stílus! Az ötletedet most már viselni is lehet."
  },
  chef: {
    name: "Szakács",
    title: "A fazekak zenekara",
    intro: "Szakács vagy. Valami bugyog, valami nagyon finom illatú. A csapatod arra vár, hogy kimondd: kész!",
    ask: "Hogyan párosítod a ropogósat a puhával?",
    look: "Mit készít elő a szakács, mielőtt főzni kezd?",
    act: "Egy felnőttel válasszatok egy puha és egy ropogós ételt, amit szeretsz! Rakj ki belőlük vicces arcot egy tányéron. Aztán kóstold meg: melyiket hallod?",
    fact: "A szakácsok magas fehér sapkájának neve is van: toque.",
    bravo: "Isteni finom! Mindenki repetát kér."
  },
  baker: {
    name: "Pék",
    title: "A nap előtt ébren",
    intro: "Pék vagy. A város alszik, de a kezed már a puha tésztában van. Hamarosan kenyérillat lesz az utcában.",
    ask: "Miért kel meg a tészta?",
    look: "Mi történik a tésztával, mielőtt kenyér lesz belőle?",
    act: "Egy felnőttel keverj össze lisztet, vizet és egy kevés sót! Gyúrd három percig, és formázz öt apró kenyeret. Játékra valók, nem evésre.",
    fact: "Az élesztő él! Ő csinálja a buborékokat, amelyek megemelik a tésztát.",
    bravo: "Ügyes vagy! A reggel veled kezdődik."
  },
  pastry: {
    name: "Cukrász",
    title: "Torta, mint egy bolygó",
    intro: "Cukrász vagy. Előtted egy fehér torta. Még egy csavarás, még egy csillag, és máris varázslatos.",
    ask: "Hogyan díszítesz bolygó alakú tortát?",
    look: "Melyik lépést próbálnád ki te is?",
    act: "Fordíts fejjel lefelé egy tálat: ez a tortád! Díszítsd bolygónak papírral, gombokkal és gyurmával. Melyik bolygó ez?",
    fact: "A csokoládé olyan magokból készül, amelyek fán teremnek.",
    bravo: "Hűha! Szinte túl szép ahhoz, hogy megegyék."
  },
  barber: {
    name: "Fodrász",
    title: "Az olló tánca",
    intro: "Fodrász vagy. Fésű, egy kis víz, nyissz, nyissz! A vendéged a tükörbe néz, és mosolyog.",
    ask: "Hogyan lesz egyforma a frizura két oldala?",
    look: "Milyen eszközöket használ a fodrász?",
    act: "Rajzolj egy arcot, és ragassz rá papírcsíkokat hajnak! Vágd le úgy, hogy a két oldal egyforma legyen. Csak papírhajat, igazit soha!",
    fact: "A hajad havonta körülbelül egy centimétert nő.",
    bravo: "Micsoda frizura! A vendéged mintha újjászületett volna."
  },
  footballer: {
    name: "Focista",
    title: "Fej fel, labda közel",
    intro: "Focizol. A lábadnál a labda, a társaid kiabálnak, a lelátó énekel. Kinek passzolsz?",
    ask: "Hogyan látod meg, kinek passzolj, ha ellenfelek vesznek körül?",
    look: "Mit gyakorolnak a játékosok újra és újra?",
    act: "Tekerj össze egy pár zoknit: ez a labdád! Passzold át tízszer két szék között a lábad belső részével. Minden passz előtt nézz fel!",
    fact: "Egy focista körülbelül tíz kilométert is futhat egy meccsen.",
    bravo: "Gól! És a legszebb passz a tiéd volt."
  },
  coach: {
    name: "Edző",
    title: "A csapat építője",
    intro: "Edző vagy. Van, aki gyors, van, aki félénk, és valaki nevet. Együtt igazi csapat lehetnek.",
    ask: "Hogyan segítesz egy csapatnak együttműködni?",
    look: "Hogyan segít az edző, hogy a játékosok ügyesebbek legyenek?",
    act: "Találj ki edzést három állomással: ugrás, egyensúly, zoknidobás egy dobozba! Tarts edzést a családodnak, és mindenkinek mondj valami jót.",
    fact: "A tested alvás közben is tanul. Ezért fontos a pihenés a meccs előtt.",
    bravo: "Remek edzés! Neked köszönhetően mindenki egy kicsit ügyesebb lett."
  },
  teacher: {
    name: "Tanító",
    title: "Aki el tudja magyarázni",
    intro: "Tanító vagy. Húsz szempár néz rád. Előveszel egy pizzát, és hirtelen könnyűek lesznek a számok.",
    ask: "Hogyan magyarázod el a törteket egy pizzával?",
    look: "Hogyan lesz könnyű, ami nehéz?",
    act: "Rajzolj és vágj ki egy papírpizzát! Hajtsd félbe, aztán negyedbe. Magyarázd el egy játéknak vagy a családodnak, mi az a fél!",
    fact: "Ha elmagyarázol valamit egy barátodnak, te is jobban megtanulod.",
    bravo: "Köszönjük! Most már mindenki érti."
  },
  writer: {
    name: "Író",
    title: "Egyszer volt, hol nem volt: te",
    intro: "Meséket írsz. Van egy ceruzád, és még senki sem tudja, mi fog történni. Még a sárkány sem.",
    ask: "Hogyan találsz ki egy felejthetetlen hőst?",
    look: "Mi történik, mielőtt elkészül egy mese vagy egy könyv?",
    act: "Találj ki egy hőst! Mit szeret? Mitől fél? Mi van a zsebében? Rajzold le, és írj róla két mondatot.",
    fact: "Az írók sokszor újraírják ugyanazt a mesét, amíg jó nem lesz.",
    bravo: "Vége? Nem, ez a kezdet! A hősöd még több mesét szeretne."
  },
  librarian: {
    name: "Könyvtáros",
    title: "A kincseskamra",
    intro: "Könyvtáros vagy. A polcaidon több ezer mese áll, és egy gyerek azt kérdezi: van egy a bálnákról?",
    ask: "Hogyan találsz meg egy könyvet több ezer között?",
    look: "Hogyan lehet megtalálni egy könyvet a könyvtárban?",
    act: "Vegyél elő tíz könyvet! Rendezd őket méret, aztán szín, aztán téma szerint. Hogyan találsz meg egyet a legkönnyebben? Készíts könyvjelzőt is!",
    fact: "Van, ahol a könyvek szamár vagy teve hátán jutnak el a gyerekekhez.",
    bravo: "Bravó! Neked köszönhetően egy könyv megtalálta az olvasóját."
  },
  reporter: {
    name: "Riporter",
    title: "Kérdésvadászat",
    intro: "Riporter vagy. Jegyzetfüzet, mikrofon, jó cipő. Ma történt valami, és az igazat szeretnéd elmondani.",
    ask: "Mit kérdeznél egy felfedezőtől?",
    look: "Mit csinál a riporter, mielőtt a mikrofonba beszél?",
    act: "A mikrofonod egy kanál. Kérdezz ötöt valakitől otthon: ki, mit, hol, mikor, miért? Aztán mondd el a hírt az egész családnak!",
    fact: "A jó riporter több embert is megkérdez, hogy biztosan igaz-e a hír.",
    bravo: "És most a hírek: remek munkát végeztél!"
  }
}
};
