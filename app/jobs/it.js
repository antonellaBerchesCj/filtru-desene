// "Today I am…" in Italian. intro: at most 30 words. ask: before the video. look: the clue to watch for.
// act: 5 to 10 minutes without a screen. fact: "Did you know?". bravo: at the end of the mission.
window.SHOO_JOB_TEXT = window.SHOO_JOB_TEXT || {};
window.SHOO_JOB_TEXT.it = {
worlds: { wild: "Animali e natura", rescue: "Salute e soccorso", travel: "Viaggi ed esplorazione", build: "Costruire e inventare", art: "Arte e spettacolo", daily: "Cucina e mestieri di ogni giorno", sport: "Sport e squadra", school: "Scuola e storie" },
skills: { animals: "Animali", nature: "Natura", help: "Aiutare gli altri", listen: "Ascoltare", hands: "Mani abili", science: "Scienza", patience: "Pazienza", notice: "Notare i dettagli", calm: "Restare calmi", plan: "Fare progetti", team: "Gioco di squadra", brave: "Coraggio", move: "Movimento e sport", explain: "Spiegare", machines: "Macchine", travel: "Viaggi", build: "Costruire", measure: "Misurare e contare", puzzles: "Risolvere enigmi", draw: "Disegno e colori", imagine: "Immaginazione", computers: "Computer", stage: "Il palcoscenico", music: "Musica", food: "Cibo e cucina", words: "Libri e parole", ask: "Fare domande" },
jobs: {
  vet: {
    name: "Veterinario/a",
    title: "Detective delle zampette",
    intro: "Lavori in una clinica per animali. Un cucciolo zoppica e non può dirti perché. Guarda, ascolta e tocca piano per risolvere il mistero.",
    ask: "Come scopri che cosa dà fastidio a un cucciolo?",
    look: "Trova uno strumento che aiuta a vedere o a sentire che cosa non va.",
    act: "Apri una clinica per un peluche. Ascolta il suo cuore, avvolgi la zampa nella carta igienica e scrivi la ricetta: riposo, acqua e due abbracci.",
    fact: "Il naso di ogni cane ha un disegno tutto suo, un po' come la tua impronta digitale.",
    bravo: "Ben fatto! Il tuo paziente peloso sta già meglio."
  },
  dogtrainer: {
    name: "Addestratore/trice di cani",
    title: "La lingua delle code",
    intro: "Addestri cani. Un cucciolo giocherellone ti guarda. Non conosce ancora le tue parole, ma ama imparare.",
    ask: "Come impara un cucciolo un comando nuovo?",
    look: "Guarda le orecchie e la coda del cane. Quando sta attento?",
    act: "Chiedi a qualcuno in casa di fare il cucciolo. Senza parole, insegnagli tre segni con la mano: seduto, girati, vieni. Applaudi quando ci riesce.",
    fact: "I cani guida cominciano a imparare da cuccioli e vivono in una famiglia.",
    bravo: "Ottimo! Hai avuto pazienza e il tuo cucciolo ha imparato."
  },
  ranger: {
    name: "Guardia forestale",
    title: "Chi protegge il bosco",
    intro: "Proteggi un bosco. È mattina presto, cammini piano e vedi impronte fresche sul sentiero. Tutto il bosco conta su di te.",
    ask: "Come scopri quali animali vivono in un bosco?",
    look: "Di che cosa si prende cura la guardia forestale? Trova due cose.",
    act: "Siediti vicino a una finestra o in giardino e resta in silenzio tre minuti. Poi disegna tutto ciò che hai visto e sentito: uccelli, alberi, vento, nuvole.",
    fact: "Ogni anno un albero fa un anello nuovo. Conta gli anelli e saprai la sua età.",
    bravo: "Evviva! Con te il bosco è al sicuro."
  },
  beekeeper: {
    name: "Apicoltore/trice",
    title: "Il segreto dell'alveare",
    intro: "Ti prendi cura delle api. Indossi la tuta bianca e apri piano l'alveare. Dentro lavorano migliaia di api.",
    ask: "Come trovano le api la strada per l'alveare?",
    look: "Dove tengono il miele le api?",
    act: "Nascondi un fiore di carta nella stanza. Balla come un'ape per mostrare a qualcuno dov'è, senza parlare e senza indicare. Poi fate cambio.",
    fact: "Le api ballano per dirsi dove sono i fiori.",
    bravo: "Evviva! Le api dividerebbero volentieri il miele con te."
  },
  gardener: {
    name: "Giardiniere/a",
    title: "Il giardino si sveglia",
    intro: "Curi un giardino. Hai in mano un semino. Dentro dorme una pianta intera che aspetta proprio te.",
    ask: "Come scegli un buon posto per una pianta?",
    look: "Di che cosa ha bisogno una pianta per crescere? Trova due cose.",
    act: "Metti un fagiolo secco su carta da cucina bagnata, in un bicchiere, vicino alla finestra. Disegnalo oggi. Guardalo ogni giorno e disegna che cosa cambia.",
    fact: "Il girasole non è un solo fiore. Al centro ci sono centinaia di fiori piccolissimi.",
    bravo: "Magnifico! Qualcosa di verde cresce grazie a te."
  },
  doctor: {
    name: "Medico di famiglia",
    title: "Chi ascolta i cuori",
    intro: "Sei il medico. Arriva un bambino con la tosse e un po' di paura. Sorridi, ascolti con attenzione e lo aiuti.",
    ask: "Che cosa sente il medico quando ascolta il tuo cuore?",
    look: "Che cosa usa il medico per ascoltare il cuore?",
    act: "Appoggia un tubo di cartone sul petto di qualcuno e ascolta il cuore. Chiedigli di saltare dieci volte. Ascolta ancora. Che cosa è cambiato?",
    fact: "Il tuo cuore è grande più o meno come il tuo pugno.",
    bravo: "Ben fatto! Hai ascoltato con le orecchie e con il cuore."
  },
  dentist: {
    name: "Dentista",
    title: "Chi cura i sorrisi",
    intro: "Sei dentista. Il paziente apre la bocca: aaaah! Con uno specchietto e mani gentili ti prendi cura di ogni dente.",
    ask: "Come fa il dentista a vedere dietro i denti?",
    look: "Quali strumenti vedi vicino ai denti?",
    act: "Una scatola delle uova è una grande bocca. Metti briciole di carta tra i «denti» e puliscili tutti con un vecchio spazzolino. Conta fino a sessanta.",
    fact: "La parte esterna dei denti è la più dura di tutto il tuo corpo.",
    bravo: "Che splendore! Il paziente va via con un grande sorriso."
  },
  nurse: {
    name: "Infermiere/a",
    title: "Il giro del buongiorno",
    intro: "Lavori in ospedale. Vai da un letto all'altro con una parola gentile per tutti. Le piccole cose aiutano tanto.",
    ask: "Come si misura la temperatura del corpo?",
    look: "Come fa chi cura le persone a farle sentire al sicuro?",
    act: "Prepara una scheda per un giocattolo malato. Misuralo con un nastro, mettigli una sciarpa al braccio e scrivi come ha dormito, mangiato e come si sente.",
    fact: "D'estate e d'inverno, il tuo corpo ha circa 37 gradi.",
    bravo: "Grazie! Con te vicino stanno tutti meglio."
  },
  firefighter: {
    name: "Vigile del fuoco",
    title: "Suona l'allarme!",
    intro: "Sei un vigile del fuoco. Suona la campana. Stivali, giacca, casco, e la squadra è pronta. Andate insieme ad aiutare.",
    ask: "Perché i vigili del fuoco portano vestiti speciali?",
    look: "Che cosa indossano i vigili del fuoco per proteggersi? Trova tre cose.",
    act: "Prepara giacca, stivali e berretto. Conta quanto ci metti a indossarli. Poi trova due uscite da casa tua insieme a un adulto.",
    fact: "I vigili del fuoco tengono i pantaloni già infilati negli stivali, per saltarci dentro.",
    bravo: "Evviva! La tua squadra può contare su di te."
  },
  lifeguard: {
    name: "Bagnino/a",
    title: "Occhi sulle onde",
    intro: "Sorvegli una spiaggia. Dalla tua sedia alta vedi tutto. Guardi l'acqua, così tutti possono giocare tranquilli.",
    ask: "Che cosa vogliono dire le bandiere sulla spiaggia?",
    look: "Come capisci dove si può nuotare in sicurezza?",
    act: "Fai tre bandiere di carta: verde, gialla e rossa. Verde: tutti «nuotano» nella stanza. Gialla: piano. Rossa: fermi! Fate a turno il bagnino.",
    fact: "Su molte spiagge la bandiera rossa vuol dire: non entrare in acqua.",
    bravo: "Ben fatto! Hai osservato bene e sono tutti al sicuro."
  },
  police: {
    name: "Agente di polizia locale",
    title: "Un aiuto sulla strada",
    intro: "Lavori vicino a una scuola. Quando alzi la mano le auto si fermano e i bambini attraversano sicuri.",
    ask: "Come aiuta la polizia i bambini ad attraversare vicino alla scuola?",
    look: "Come protegge le persone la polizia? Trova un modo.",
    act: "Fai sul pavimento le strisce pedonali con strisce di carta. Aiuta i giocattoli ad attraversare: fermati, guarda a sinistra, a destra, ancora una volta, poi vai.",
    fact: "In alcune città i poliziotti vanno a cavallo.",
    bravo: "Grazie! Con te tutta la strada è più sicura."
  },
  astronaut: {
    name: "Astronauta",
    title: "Al lavoro fluttuando",
    intro: "Sei astronauta. Fluttui nella stazione spaziale, anche la tua matita fluttua, e la Terra brilla dal finestrino.",
    ask: "Che cosa fa l'acqua se strizzi un asciugamano nello spazio?",
    look: "Guarda le cose che nessuno tiene. Che cosa fanno?",
    act: "Metti due paia di calzini sulle mani. Sono i tuoi guanti spaziali! Ora costruisci la torre più alta che puoi. Gli astronauti lavorano così.",
    fact: "Sulla stazione spaziale gli astronauti vedono circa sedici albe al giorno.",
    bravo: "Missione compiuta! La Terra ti dà il bentornato."
  },
  pilot: {
    name: "Pilota d'aereo",
    title: "Sopra le nuvole",
    intro: "Piloti un aereo. Controlli ogni pulsante, parli con la torre e decolli. Dall'alto le case sembrano giocattoli.",
    ask: "Come fa il pilota a sapere dove volare tra le nuvole?",
    look: "Trova un pulsante, una leva o uno schermo nella cabina. A che cosa può servire?",
    act: "Piega un aereo di carta. Metti un foglio per terra: è la pista. Fai cinque atterraggi e conta quanti arrivano sulla pista.",
    fact: "La scatola nera dell'aereo in realtà è arancione, così si trova facilmente.",
    bravo: "Atterraggio perfetto! I passeggeri applaudono."
  },
  train: {
    name: "Macchinista",
    title: "Prossima fermata: avventura",
    intro: "Guidi un treno. Le porte si chiudono, il segnale è verde. Centinaia di persone viaggiano con te.",
    ask: "Come fa il macchinista a sapere quando iniziare a frenare?",
    look: "Che cosa guarda il macchinista mentre il treno va?",
    act: "Metti un foglio per terra: è la stazione. Spingi una macchinina in modo che si fermi proprio lì. Prova dieci volte.",
    fact: "Un treno veloce può avere bisogno di più di un chilometro per fermarsi. Per questo stai lontano dai binari.",
    bravo: "Evviva! Grazie a te sono arrivati tutti bene."
  },
  bus: {
    name: "Autista di autobus",
    title: "La città su ruote",
    intro: "Guidi un autobus. Buongiorno, buongiorno! Conosci ogni strada e porti tutti dove devono andare.",
    ask: "Come fa l'autista a vedere che cosa succede dietro l'autobus?",
    look: "Quali parti dell'autobus proteggono le persone?",
    act: "Metti le sedie in fila. Disegna un percorso con quattro fermate e prepara i biglietti. Annuncia ogni fermata e fai salire e scendere i passeggeri.",
    fact: "Intorno all'autobus ci sono punti in cui l'autista non ti vede. Aspetta che riparta, poi attraversa.",
    bravo: "Grazie! Sono arrivati tutti con il sorriso."
  },
  diver: {
    name: "Sommozzatore/trice",
    title: "Il mondo silenzioso",
    intro: "Ti immergi nel mare. Respiri dalla bombola e scendi. Intorno è tutto blu, calmo e pieno di sorprese.",
    ask: "Come si parla sott'acqua?",
    look: "Che cosa si indossa prima di entrare in acqua?",
    act: "Gioca a immergerti sulla terraferma! Muoviti piano e usa solo segni: guarda, stop, vieni, tutto bene. Trovate insieme tre cose nascoste.",
    fact: "Per i sommozzatori il pollice in su non vuol dire «bene». Vuol dire «saliamo».",
    bravo: "Che bella immersione! Hai portato su un tesoro."
  },
  bridge: {
    name: "Ingegnere dei ponti",
    title: "Il ponte più forte",
    intro: "Progetti ponti. Ci sono due paesi e un fiume in mezzo. La tua idea unirà le persone.",
    ask: "Quale forma rende più forte un ponte di carta?",
    look: "Quali forme vedi nei ponti?",
    act: "Metti un foglio sopra due pile di libri. Quante monete regge? Ora piegalo a ventaglio e prova di nuovo.",
    fact: "Con il caldo il metallo si allunga un po', quindi i grandi ponti crescono d'estate.",
    bravo: "Evviva! Il tuo ponte non si muove."
  },
  architect: {
    name: "Architetto/a",
    title: "La casa nella tua testa",
    intro: "Progetti case. Il foglio è ancora bianco. Presto ci saranno porte, finestre e forse uno scivolo dalla camera.",
    ask: "Come disegni una casa prima di costruirla?",
    look: "Che cosa si fa per prima cosa, prima di costruire una casa?",
    act: "Disegna la casa dei tuoi sogni come la vede un uccello dall'alto. Poi costruisci una stanza con scatole, libri o mattoncini e regalala a un giocattolo.",
    fact: "Gli edifici molto alti si muovono un po' con il vento, e così restano sicuri.",
    bravo: "Che casa! Qualcuno ci vivrebbe molto volentieri."
  },
  mechanic: {
    name: "Meccanico/a",
    title: "Il dottore delle auto",
    intro: "Lavori in officina. Arriva un'auto che fa: clonc, clonc! Ascolti, guardi sotto e trovi la causa.",
    ask: "Perché un'auto ha bisogno delle sospensioni?",
    look: "Quali attrezzi riconosci?",
    act: "Fai una rampa con un libro e lascia scendere una macchinina. Cambia una sola cosa: più alta, più bassa, un asciugamano sulla strada. Quando va più lontano?",
    fact: "Un'auto ha migliaia di pezzi, dalle grandi portiere alle viti minuscole.",
    bravo: "Che riparazione! L'auto fa le fusa come un gatto."
  },
  carpenter: {
    name: "Falegname",
    title: "Il profumo del legno",
    intro: "Lavori il legno. Davanti a te c'è una semplice tavola. Misuri, pensi, unisci, e presto è una sedia.",
    ask: "Come costruisci una sedia che non traballa?",
    look: "Osserva il legno. Come cambia?",
    act: "Costruisci una sedia per un giocattolo con cartone o mattoncini. Prima misura il giocattolo con le dita. Sta seduto senza traballare?",
    fact: "Alcuni edifici di legno molto antichi sono stati fatti senza nemmeno un chiodo.",
    bravo: "Che bel lavoro! Hai misurato bene e costruito con cura."
  },
  robotics: {
    name: "Ingegnere robotico",
    title: "Svegliati, robot!",
    intro: "Costruisci robot. Sul tuo tavolo ci sono ruote, fili e due occhi lucenti. Un clic, e ti saluta!",
    ask: "Come fa un robot a sentire che ha un ostacolo davanti?",
    look: "Che cosa sa fare il robot? Trova due cose.",
    act: "Qualcuno in casa è il tuo robot. Dagli comandi precisi: due passi avanti, gira a destra, alza il braccio. Riesci a portarlo alla porta della cucina?",
    fact: "I robot hanno viaggiato su Marte e hanno mandato foto sulla Terra.",
    bravo: "Bip bip, evviva! Il tuo robot è fiero di te."
  },
  programmer: {
    name: "Programmatore/trice",
    title: "I comandi segreti",
    intro: "Programmi computer. Scrivi piccoli comandi, uno dopo l'altro, e un personaggio prende vita sullo schermo.",
    ask: "Come dici a un personaggio di saltare?",
    look: "Che cosa succede dopo ogni comando?",
    act: "Disegna su un foglio frecce che guidano un giocattolo nella stanza: avanti, avanti, sinistra. Un'altra persona le segue. Strada sbagliata? Trova l'errore e correggilo.",
    fact: "In fondo, un computer conosce solo due segni: 0 e 1.",
    bravo: "Codice finito! Hai trovato gli errori senza arrenderti."
  },
  gamedesigner: {
    name: "Ideatore/trice di giochi",
    title: "Chi inventa le regole",
    intro: "Inventi giochi. I giocatori aspettano. Ci sarà un drago, un labirinto o una torta volante? Decidi tu!",
    ask: "Come inventi un livello divertente?",
    look: "Che cosa bisogna decidere prima di poter giocare?",
    act: "Disegna un percorso con venti caselle e tre sorprese. Giocaci con qualcuno usando un dado. Poi cambia una regola per renderlo più divertente.",
    fact: "Molti videogiochi nascono sulla carta, con una matita.",
    bravo: "Livello superato! Tutti si sono divertiti con la tua idea."
  },
  actor: {
    name: "Attore / Attrice",
    title: "Mille facce",
    intro: "Sei sul palco. Si apre il sipario, la luce è su di te. Oggi puoi essere re, gatto o vento.",
    ask: "Come mostri un'emozione senza parole?",
    look: "Guarda i volti e le mani. Quale emozione scopri?",
    act: "Di' «buongiorno» in cinque modi: con gioia, con sonno, con paura, con orgoglio, in segreto. Poi mostra un'emozione senza parole e fai indovinare la famiglia.",
    fact: "Nell'antica Grecia gli attori portavano maschere che mostravano un'emozione.",
    bravo: "Applausi! Fai un inchino, il pubblico è in piedi."
  },
  singer: {
    name: "Cantante",
    title: "La voce si sveglia",
    intro: "Canti in un concerto. Dietro il sipario canticchi piano. Presto la sala farà silenzio e tutti ti sentiranno.",
    ask: "Come scalda la voce un cantante prima del concerto?",
    look: "Quali suoni senti: alti, bassi, forti, piano?",
    act: "Ronza come un'ape, sali e scendi come una sirena, poi fai vibrare le labbra. Ora fai un piccolo concerto con un cucchiaio come microfono.",
    fact: "Quando canti, due piccole pieghe nella gola si muovono centinaia di volte al secondo.",
    bravo: "Bis, bis! La tua voce ha reso più bella la giornata."
  },
  dancer: {
    name: "Ballerino/a",
    title: "Una storia senza parole",
    intro: "Balli su un palco. La musica parte dai piedi, sale alle spalle e tutto il corpo comincia a parlare.",
    ask: "Come racconti una storia con il movimento?",
    look: "Quale emozione mostrano con il corpo i ballerini?",
    act: "Metti della musica o canticchia. Balla la storia di un seme: dorme, sente la pioggia, cresce, si apre e dondola nel vento.",
    fact: "La punta delle scarpette da ballo è resa dura da strati di tela e colla.",
    bravo: "Applausi! Hai raccontato una storia senza una parola."
  },
  painter: {
    name: "Pittore/trice",
    title: "A caccia di colori",
    intro: "Dipingi quadri. Il pennello aspetta e il foglio è bianco. Quale colore viene per primo oggi?",
    ask: "Come ottieni dieci tonalità di verde?",
    look: "Quali colori vedi? Che cosa succede quando si incontrano?",
    act: "Prendi colori o matite colorate. Fai più verdi che puoi: più giallo, più blu, un po' di bianco. Dai a ognuno un nome buffo.",
    fact: "Con rosso, giallo, blu e bianco puoi creare tantissimi colori.",
    bravo: "Che colori! Il tuo disegno rende il mondo più bello."
  },
  photographer: {
    name: "Fotografo/a",
    title: "Catturare la luce",
    intro: "Scatti fotografie. Aspetti in silenzio. Poi, per un secondo, la luce è perfetta. Clic!",
    ask: "Come cambi una foto con la luce?",
    look: "Che cosa si fa per ottenere una bella foto?",
    act: "Illumina un giocattolo con una torcia di lato, dall'alto e dal basso. Come cambia la sua faccia? Disegna l'immagine che ti piace di più.",
    fact: "La parola «fotografia» vuol dire disegnare con la luce.",
    bravo: "Clic! Tu vedi cose che altri non notano."
  },
  animator: {
    name: "Animatore/trice",
    title: "Disegni che corrono",
    intro: "Fai cartoni animati. Il tuo disegno sta fermo sul foglio. Giri pagina, e un'altra, e all'improvviso salta!",
    ask: "Come fai muovere un disegno?",
    look: "Che cosa cambia da un disegno al successivo?",
    act: "Nell'angolo di dieci pagine di un quaderno disegna una palla, ogni volta un po' più in alto. Sfoglia in fretta con il pollice. Salta!",
    fact: "Un secondo di film può richiedere ventiquattro immagini.",
    bravo: "Si muove! Hai dato vita a un disegno."
  },
  fashion: {
    name: "Stilista",
    title: "Dal disegno al vestito",
    intro: "Crei vestiti. Sul tavolo hai stoffa, bottoni e una matita. Che cosa dovrebbe indossare chi esplora il mondo?",
    ask: "Come passa un vestito dal disegno alla passerella?",
    look: "Quali materiali e strumenti vedi?",
    act: "Disegna un vestito per un giocattolo. Poi fallo con tovaglioli, una sciarpa, calzini o un nastro, e organizza una sfilata sul tappeto.",
    fact: "Il filo di seta lo fanno dei bruchi.",
    bravo: "Che stile! Ora la tua idea si può indossare."
  },
  chef: {
    name: "Cuoco/a",
    title: "L'orchestra delle pentole",
    intro: "Lavori in cucina. Qualcosa bolle, qualcosa profuma. La tua squadra aspetta che tu dica: pronto!",
    ask: "Come unisci ingredienti croccanti e morbidi?",
    look: "Che cosa si prepara prima di cucinare?",
    act: "Con un adulto, scegli un cibo morbido e uno croccante che ti piacciono. Fai una faccia buffa sul piatto. Poi assaggia: quale fa rumore?",
    fact: "Il cappello bianco e alto del cuoco ha un nome: toque.",
    bravo: "Delizioso! Tutti vogliono il bis."
  },
  baker: {
    name: "Panettiere/a",
    title: "In piedi prima del sole",
    intro: "Fai il pane. La città dorme, ma le tue mani sono già nell'impasto. Presto la strada profumerà di pane.",
    ask: "Perché l'impasto cresce?",
    look: "Che cosa succede all'impasto prima di diventare pane?",
    act: "Con un adulto, mescola farina, acqua e un po' di sale. Impasta tre minuti e fai cinque panini. Sono per giocare, non da mangiare.",
    fact: "Il lievito è vivo! Fa le bollicine che sollevano l'impasto.",
    bravo: "Ben fatto! Il mattino comincia con te."
  },
  pastry: {
    name: "Pasticciere/a",
    title: "Una torta come un pianeta",
    intro: "Prepari dolci. Davanti a te c'è una torta bianca. Ancora un ricciolo, ancora una stella, ed è magia.",
    ask: "Come decori una torta come un pianeta?",
    look: "Quale passaggio ti piacerebbe provare?",
    act: "Capovolgi una ciotola: è la tua torta. Decorala come un pianeta con carta, bottoni e plastilina. Che pianeta è?",
    fact: "Il cioccolato si fa con semi che crescono su un albero.",
    bravo: "Uau! È quasi troppo bella da mangiare."
  },
  barber: {
    name: "Parrucchiere/a",
    title: "La danza delle forbici",
    intro: "Tagli i capelli. Pettine, un po' d'acqua, zac, zac! Il cliente si guarda allo specchio e sorride.",
    ask: "Come si fanno uguali i due lati di un taglio?",
    look: "Quali strumenti si usano per tagliare i capelli?",
    act: "Disegna una faccia e incolla strisce di carta come capelli. Tagliale in modo che i due lati siano uguali. Solo capelli di carta, mai quelli veri!",
    fact: "I tuoi capelli crescono circa un centimetro al mese.",
    bravo: "Che bel taglio! Il cliente si sente come nuovo."
  },
  footballer: {
    name: "Calciatore/trice",
    title: "Testa alta, palla vicina",
    intro: "Giochi a calcio. Hai la palla ai piedi, i compagni chiamano, la tribuna canta. A chi la passi?",
    ask: "Come vedi a chi passare la palla quando hai avversari tutto intorno?",
    look: "Che cosa ripetono tante volte i giocatori?",
    act: "Fai una palla con un paio di calzini. Passala dieci volte tra due sedie con l'interno del piede. Alza lo sguardo prima di ogni passaggio.",
    fact: "Un calciatore può correre circa dieci chilometri in una partita.",
    bravo: "Gol! E il passaggio più bello era il tuo."
  },
  coach: {
    name: "Allenatore/trice",
    title: "Chi fa la squadra",
    intro: "Alleni una squadra. Alcuni sono veloci, altri timidi, qualcuno ride. Insieme possono diventare una vera squadra.",
    ask: "Come aiuti una squadra a lavorare insieme?",
    look: "Come aiuta i giocatori a migliorare chi li allena?",
    act: "Inventa un allenamento con tre prove: salta, stai in equilibrio, lancia calzini in una scatola. Allena la famiglia e di' qualcosa di bello a ognuno.",
    fact: "Il tuo corpo impara anche mentre dormi. Per questo chi gioca deve riposare bene.",
    bravo: "Che allenamento! Grazie a te sono tutti un po' più bravi."
  },
  teacher: {
    name: "Maestro/a",
    title: "Chi sa spiegare",
    intro: "Insegni in una classe. Venti paia di occhi ti guardano. Prendi una pizza e all'improvviso i numeri sono facili.",
    ask: "Come spieghi le frazioni con una pizza?",
    look: "Come diventa facile una cosa difficile?",
    act: "Disegna e ritaglia una pizza di carta. Piegala a metà, poi in quarti. Spiega a un giocattolo o alla famiglia che cos'è una metà.",
    fact: "Quando spieghi qualcosa a un amico, la impari meglio anche tu.",
    bravo: "Grazie! Adesso abbiamo capito tutti."
  },
  writer: {
    name: "Scrittore/trice",
    title: "C'era una volta... tu",
    intro: "Scrivi storie. Hai una matita e nessuno sa ancora che cosa succederà. Nemmeno il drago.",
    ask: "Come inventi un eroe indimenticabile?",
    look: "Che cosa succede prima che una storia o un libro sia pronto?",
    act: "Inventa un eroe. Che cosa ama? Di che cosa ha paura? Che cosa ha in tasca? Disegnalo e scrivi due frasi.",
    fact: "Spesso chi scrive riscrive la stessa storia tante volte, finché va bene.",
    bravo: "Fine? No, inizio! Il tuo eroe vuole altre storie."
  },
  librarian: {
    name: "Bibliotecario/a",
    title: "La stanza dei tesori",
    intro: "Lavori in biblioteca. Sui tuoi scaffali ci sono migliaia di storie, e un bambino chiede: ne avete una sulle balene?",
    ask: "Come trovi un libro tra migliaia?",
    look: "Come si trova un libro in biblioteca?",
    act: "Prendi dieci libri. Ordinali per grandezza, poi per colore, poi per argomento. Come se ne trova uno più facilmente? Fai anche un segnalibro.",
    fact: "In alcuni posti i libri arrivano ai bambini in groppa a un asinello o a un cammello.",
    bravo: "Evviva! Grazie a te un libro ha trovato il suo lettore."
  },
  reporter: {
    name: "Giornalista",
    title: "A caccia di domande",
    intro: "Racconti le notizie. Taccuino, microfono, scarpe comode. Oggi è successo qualcosa e vuoi raccontare la verità.",
    ask: "Che cosa chiederesti a un esploratore?",
    look: "Che cosa si fa prima di parlare al microfono?",
    act: "Usa un cucchiaio come microfono. Fai cinque domande a qualcuno in casa: chi, che cosa, dove, quando, perché. Poi racconta la notizia a tutta la famiglia.",
    fact: "I bravi giornalisti controllano una storia con più di una persona.",
    bravo: "E ora le notizie: hai fatto un ottimo lavoro!"
  }
}
};
