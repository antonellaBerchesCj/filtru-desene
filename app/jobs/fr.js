// "Today I am…" in French. intro: at most 30 words. ask: before the video. look: the clue to watch for.
// act: 5 to 10 minutes without a screen. fact: "Did you know?". bravo: at the end of the mission.
window.SHOO_JOB_TEXT = window.SHOO_JOB_TEXT || {};
window.SHOO_JOB_TEXT.fr = {
worlds: { wild: "Animaux et nature", rescue: "Santé et secours", travel: "Voyages et exploration", build: "Construire et inventer", art: "Art et spectacle", daily: "Cuisine et métiers du quotidien", sport: "Sport et équipe", school: "École et histoires" },
skills: { animals: "Les animaux", nature: "La nature", help: "Aider les gens", listen: "Écouter", hands: "Des mains habiles", science: "La science", patience: "La patience", notice: "Voir les détails", calm: "Rester calme", plan: "Faire des plans", team: "L'esprit d'équipe", brave: "Le courage", move: "Bouger et faire du sport", explain: "Expliquer", machines: "Les machines", travel: "Les voyages", build: "Construire", measure: "Mesurer et compter", puzzles: "Résoudre des énigmes", draw: "Le dessin et les couleurs", imagine: "L'imagination", computers: "Les ordinateurs", stage: "La scène", music: "La musique", food: "La cuisine", words: "Les livres et les mots", ask: "Poser des questions" },
jobs: {
  vet: {
    name: "Vétérinaire",
    title: "Détective des pattes",
    intro: "Tu es vétérinaire. Un chiot boite et ne peut pas te dire pourquoi. Regarde, écoute et touche doucement pour résoudre le mystère.",
    ask: "Comment savoir ce qui gêne un chiot ?",
    look: "Trouve un outil qui aide à voir ou à entendre ce qui ne va pas.",
    act: "Ouvre une clinique pour une peluche. Écoute son cœur, entoure sa patte de papier toilette et écris l'ordonnance : du repos, de l'eau et deux câlins.",
    fact: "La truffe de chaque chien a son propre dessin, un peu comme ton empreinte de doigt.",
    bravo: "Bravo ! Ton patient à poils va déjà mieux."
  },
  dogtrainer: {
    name: "Éducateur/trice de chiens",
    title: "La langue des queues",
    intro: "Tu éduques des chiens. Un chiot joueur te regarde. Il ne connaît pas encore tes mots, mais il adore apprendre.",
    ask: "Comment un chiot apprend-il un nouvel ordre ?",
    look: "Regarde les oreilles et la queue du chien. Quand est-il attentif ?",
    act: "Demande à quelqu'un de jouer le chiot. Sans parler, apprends-lui trois signes de la main : assis, tourne, viens. Applaudis quand il réussit.",
    fact: "Les chiens guides commencent à apprendre tout petits et vivent dans une famille.",
    bravo: "Super ! Tu as eu de la patience et ton chiot a appris."
  },
  ranger: {
    name: "Garde forestier",
    title: "Protéger la forêt",
    intro: "Tu protèges la forêt. Tôt le matin, tu marches doucement et tu vois des traces fraîches. Toute la forêt compte sur toi.",
    ask: "Comment savoir quels animaux vivent dans une forêt ?",
    look: "De quoi s'occupe-t-on dans la forêt ? Trouve deux choses.",
    act: "Assieds-toi près d'une fenêtre ou au jardin et reste en silence trois minutes. Dessine ensuite tout ce que tu as vu et entendu : oiseaux, arbres, vent, nuages.",
    fact: "Un arbre fait un nouveau cercle chaque année. Compte les cercles et tu sais son âge.",
    bravo: "Bravo ! Avec toi, la forêt est bien protégée."
  },
  beekeeper: {
    name: "Apiculteur/trice",
    title: "Le secret de la ruche",
    intro: "Tu t'occupes d'abeilles. Tu mets la combinaison blanche et tu ouvres doucement la ruche. Des milliers d'abeilles travaillent.",
    ask: "Comment les abeilles retrouvent-elles leur ruche ?",
    look: "Où les abeilles gardent-elles leur miel ?",
    act: "Cache une fleur en papier dans la pièce. Danse comme une abeille pour montrer où elle est, sans parler ni montrer du doigt. Puis échangez.",
    fact: "Les abeilles dansent pour se dire où sont les fleurs.",
    bravo: "Bravo ! Les abeilles partageraient leur miel avec toi."
  },
  gardener: {
    name: "Jardinier/ère",
    title: "Le jardin se réveille",
    intro: "Tu soignes un jardin. Tu tiens une toute petite graine. Dedans dort une plante entière, et elle t'attend.",
    ask: "Comment choisir une bonne place pour une plante ?",
    look: "De quoi une plante a-t-elle besoin pour grandir ? Trouve deux choses.",
    act: "Pose un haricot sec sur du papier essuie-tout mouillé, dans un verre, près de la fenêtre. Dessine-le aujourd'hui. Regarde chaque jour et dessine ce qui change.",
    fact: "Un tournesol n'est pas une seule fleur. Au milieu, il y a des centaines de fleurs minuscules.",
    bravo: "Génial ! Grâce à toi, quelque chose de vert pousse."
  },
  doctor: {
    name: "Médecin de famille",
    title: "Écouter les cœurs",
    intro: "Tu es médecin. Un enfant tousse et il a un peu peur. Tu souris, tu écoutes bien et tu l'aides.",
    ask: "Qu'entend le médecin quand il écoute ton cœur ?",
    look: "Qu'utilise-t-on pour écouter le cœur ?",
    act: "Pose un rouleau en carton sur la poitrine de quelqu'un et écoute son cœur. Demande-lui de sauter dix fois. Écoute encore. Qu'est-ce qui a changé ?",
    fact: "Ton cœur est à peu près gros comme ton poing.",
    bravo: "Bravo ! Tu as écouté avec tes oreilles et avec ton cœur."
  },
  dentist: {
    name: "Dentiste",
    title: "Gardien des sourires",
    intro: "Tu es dentiste. La bouche s'ouvre en grand : aaaah ! Avec un petit miroir et des gestes doux, tu soignes chaque dent.",
    ask: "Comment voit-on l'arrière des dents ?",
    look: "Quels outils vois-tu près des dents ?",
    act: "Une boîte à œufs est une grande bouche. Mets des miettes de papier entre les « dents » et nettoie tout avec une vieille brosse. Compte jusqu'à soixante.",
    fact: "L'extérieur de tes dents est la partie la plus dure de tout ton corps.",
    bravo: "Ça brille ! Ton patient repart avec un grand sourire."
  },
  nurse: {
    name: "Infirmier/ère",
    title: "La tournée du matin",
    intro: "Tu travailles à l'hôpital. Tu vas de lit en lit avec un mot gentil pour chacun. Les petites choses aident beaucoup.",
    ask: "Comment mesure-t-on la température du corps ?",
    look: "Comment aide-t-on les gens à se sentir en sécurité ?",
    act: "Prépare une fiche pour un jouet malade. Mesure-le avec un ruban, mets-lui un foulard au bras et note s'il a bien dormi, bien mangé et s'il sourit.",
    fact: "Été comme hiver, ton corps est à environ 37 degrés.",
    bravo: "Merci ! Quand tu es là, tout le monde va mieux."
  },
  firefighter: {
    name: "Pompier/ère",
    title: "L'alarme sonne !",
    intro: "Tu es chez les pompiers. La sonnerie retentit. Bottes, veste, casque, et ton équipe est prête. Ensemble, vous partez aider.",
    ask: "Pourquoi les pompiers portent-ils une tenue spéciale ?",
    look: "Que portent les pompiers pour se protéger ? Trouve trois choses.",
    act: "Prépare une veste, des bottes et un bonnet. Compte le temps qu'il te faut pour les mettre. Puis trouve deux sorties de chez toi avec un adulte.",
    fact: "Les pompiers laissent leur pantalon déjà glissé dans les bottes, pour sauter dedans.",
    bravo: "Bravo ! Ton équipe peut compter sur toi."
  },
  lifeguard: {
    name: "Sauveteur/teuse en mer",
    title: "Les yeux sur les vagues",
    intro: "Tu surveilles la plage. De ta chaise haute, tu vois tout. Tu regardes l'eau pour que tout le monde puisse jouer.",
    ask: "Que veulent dire les drapeaux sur la plage ?",
    look: "Comment sait-on où nager en sécurité ?",
    act: "Fabrique trois drapeaux en papier : vert, jaune, rouge. Vert : tout le monde « nage » dans la pièce. Jaune : lentement. Rouge : on ne bouge plus ! Changez de rôle.",
    fact: "Sur beaucoup de plages, le drapeau rouge veut dire : ne va pas dans l'eau.",
    bravo: "Bravo ! Tu as bien regardé et tout le monde va bien."
  },
  police: {
    name: "Policier/ère",
    title: "Une aide dans la rue",
    intro: "Tu travailles près d'une école. Tu lèves la main, les voitures s'arrêtent et les enfants traversent en sécurité.",
    ask: "Comment la police aide-t-elle les enfants à traverser près de l'école ?",
    look: "Comment la police protège-t-elle les gens ? Trouve un exemple.",
    act: "Fais un passage piéton par terre avec des bandes de papier. Aide tes jouets à traverser : stop, regarde à gauche, à droite, encore une fois, puis avance.",
    fact: "Dans certaines villes, des policiers se déplacent à cheval.",
    bravo: "Merci ! Avec toi, toute la rue est plus sûre."
  },
  astronaut: {
    name: "Astronaute",
    title: "Au travail en flottant",
    intro: "Tu es astronaute. Tu flottes dans la station spatiale, ton crayon flotte aussi, et la Terre brille par la fenêtre.",
    ask: "Que fait l'eau quand on essore une serviette dans l'espace ?",
    look: "Regarde les objets que personne ne tient. Que font-ils ?",
    act: "Mets deux paires de chaussettes sur tes mains. Ce sont tes gants de l'espace ! Construis la plus haute tour possible. Les astronautes travaillent comme ça.",
    fact: "Dans la station spatiale, les astronautes voient environ seize levers de soleil par jour.",
    bravo: "Mission accomplie ! Bon retour sur Terre."
  },
  pilot: {
    name: "Pilote d'avion",
    title: "Au-dessus des nuages",
    intro: "Tu pilotes un avion. Tu vérifies chaque bouton, tu parles à la tour et tu décolles. D'en haut, les maisons ressemblent à des jouets.",
    ask: "Comment un pilote trouve-t-il sa route dans les nuages ?",
    look: "Trouve un bouton, un levier ou un écran dans le cockpit. À quoi peut-il servir ?",
    act: "Plie un avion en papier. Pose une feuille par terre : c'est la piste. Fais cinq atterrissages et compte combien arrivent dessus.",
    fact: "La boîte noire d'un avion est en réalité orange, pour la retrouver facilement.",
    bravo: "Atterrissage parfait ! Tes passagers applaudissent."
  },
  train: {
    name: "Conducteur/trice de train",
    title: "Prochain arrêt : l'aventure",
    intro: "Tu conduis un train. Les portes se ferment, le signal est vert. Des centaines de personnes voyagent avec toi.",
    ask: "Comment sait-on quand commencer à freiner ?",
    look: "Que regarde-t-on à l'avant du train pendant le trajet ?",
    act: "Pose une feuille par terre : c'est la gare. Fais rouler une petite voiture pour qu'elle s'arrête juste dessus. Essaie dix fois.",
    fact: "Un train rapide peut avoir besoin de plus d'un kilomètre pour s'arrêter. Alors reste loin des rails.",
    bravo: "Bravo ! Grâce à toi, tout le monde est bien arrivé."
  },
  bus: {
    name: "Conducteur/trice de bus",
    title: "La ville sur roues",
    intro: "Tu conduis un bus. Bonjour, bonjour ! Tu connais toutes les rues et tu emmènes chacun à bon port.",
    ask: "Comment voit-on ce qui se passe derrière le bus ?",
    look: "Quelles parties du bus protègent les gens ?",
    act: "Mets des chaises en file. Dessine un trajet avec quatre arrêts et fabrique des tickets. Annonce chaque arrêt et fais monter et descendre tes passagers.",
    fact: "Autour d'un bus, il y a des endroits où le conducteur ne te voit pas. Attends qu'il parte, puis traverse.",
    bravo: "Merci ! Tout le monde est arrivé avec le sourire."
  },
  diver: {
    name: "Plongeur/euse",
    title: "Le monde du silence",
    intro: "Tu plonges dans la mer. Tu respires l'air de ta bouteille et tu descends. Autour, tout est bleu, calme et plein de surprises.",
    ask: "Comment parle-t-on sous l'eau ?",
    look: "Que met-on avant d'entrer dans l'eau ?",
    act: "Plonge sur la terre ferme ! Bouge lentement et n'utilise que des signes : regarde, stop, viens, tout va bien. Trouvez ensemble trois objets cachés.",
    fact: "En plongée, le pouce levé ne veut pas dire « super ». Il veut dire « on remonte ».",
    bravo: "Belle plongée ! Tu as rapporté un trésor."
  },
  bridge: {
    name: "Ingénieur/e des ponts",
    title: "Le pont le plus solide",
    intro: "Tu inventes des ponts. Deux villages, une rivière entre les deux. Ton idée va réunir les gens.",
    ask: "Quelle forme rend un pont en papier plus solide ?",
    look: "Quelles formes vois-tu dans les ponts ?",
    act: "Pose une feuille sur deux piles de livres. Combien de pièces porte-t-elle ? Plie-la maintenant en éventail et essaie encore.",
    fact: "Le métal s'allonge un peu quand il fait chaud, alors les grands ponts grandissent en été.",
    bravo: "Bravo ! Ton pont tient bon."
  },
  architect: {
    name: "Architecte",
    title: "La maison dans ta tête",
    intro: "Tu es architecte. Ta feuille est encore blanche. Bientôt, il y aura des portes, des fenêtres et peut-être un toboggan dans la chambre.",
    ask: "Comment dessine-t-on une maison avant de la construire ?",
    look: "Que fait-on en premier, avant de construire une maison ?",
    act: "Dessine la maison de tes rêves comme un oiseau la voit d'en haut. Puis construis une pièce avec des boîtes, des livres ou des briques et offre-la à un jouet.",
    fact: "Les immeubles très hauts bougent un peu avec le vent, et c'est ainsi qu'ils restent sûrs.",
    bravo: "Quelle maison ! Quelqu'un adorerait y habiter."
  },
  mechanic: {
    name: "Mécanicien/ne",
    title: "Le docteur des voitures",
    intro: "Tu travailles au garage. Une voiture fait : clonc, clonc ! Tu écoutes, tu regardes dessous et tu trouves pourquoi.",
    ask: "Pourquoi une voiture a-t-elle besoin de suspensions ?",
    look: "Quels outils reconnais-tu ?",
    act: "Fais une rampe avec un livre et laisse descendre une petite voiture. Change une seule chose : plus haut, plus bas, une serviette sur la route. Quand va-t-elle le plus loin ?",
    fact: "Une voiture a des milliers de pièces, des grandes portes aux vis minuscules.",
    bravo: "Belle réparation ! La voiture ronronne comme un chat."
  },
  carpenter: {
    name: "Menuisier/ère",
    title: "L'odeur du bois",
    intro: "Tu travailles le bois. Devant toi, une simple planche. Tu mesures, tu réfléchis, tu assembles, et bientôt c'est une chaise.",
    ask: "Comment construire une chaise qui ne bouge pas ?",
    look: "Regarde le bois. Comment change-t-il ?",
    act: "Construis une chaise pour un jouet avec du carton ou des briques. Mesure d'abord le jouet avec tes doigts. Tient-il assis sans bouger ?",
    fact: "Certains très vieux bâtiments en bois ont été faits sans un seul clou.",
    bravo: "Beau travail ! Tu as bien mesuré et construit avec soin."
  },
  robotics: {
    name: "Ingénieur/e en robotique",
    title: "Réveille-toi, robot !",
    intro: "Tu construis des robots. Sur ta table : des roues, des fils et deux yeux brillants. Un clic, et il te dit bonjour !",
    ask: "Comment un robot sent-il un obstacle devant lui ?",
    look: "Que sait faire le robot ? Trouve deux choses.",
    act: "Quelqu'un à la maison est ton robot. Donne des ordres précis : deux pas en avant, tourne à droite, lève le bras. Peux-tu l'amener à la porte de la cuisine ?",
    fact: "Des robots ont roulé sur Mars et envoyé des photos sur la Terre.",
    bravo: "Bip bip, bravo ! Ton robot est fier de toi."
  },
  programmer: {
    name: "Programmeur/euse",
    title: "Les ordres secrets",
    intro: "Tu programmes. Tu écris de petits ordres, l'un après l'autre, et un personnage prend vie à l'écran.",
    ask: "Comment dire à un personnage de sauter ?",
    look: "Que se passe-t-il après chaque ordre ?",
    act: "Dessine des flèches qui guident un jouet dans la pièce : avance, avance, gauche. Une autre personne les suit. Mauvais chemin ? Trouve l'erreur et corrige-la.",
    fact: "Tout au fond, un ordinateur ne connaît que deux signes : 0 et 1.",
    bravo: "Code terminé ! Tu as trouvé les erreurs sans abandonner."
  },
  gamedesigner: {
    name: "Créateur/trice de jeux",
    title: "Inventer les règles",
    intro: "Tu inventes des jeux. Les joueurs attendent. Y aura-t-il un dragon, un labyrinthe ou un gâteau volant ? À toi de décider !",
    ask: "Comment inventer un niveau amusant ?",
    look: "Que faut-il décider avant de pouvoir jouer ?",
    act: "Dessine un chemin de vingt cases avec trois surprises. Joue avec quelqu'un et un dé. Puis change une règle pour que ce soit plus drôle.",
    fact: "Beaucoup de jeux vidéo commencent sur du papier, avec un crayon.",
    bravo: "Niveau réussi ! Tout le monde s'est amusé grâce à ton idée."
  },
  actor: {
    name: "Comédien/ne",
    title: "Mille visages",
    intro: "Tu es sur scène. Le rideau s'ouvre, la lumière est sur toi. Aujourd'hui, tu peux être roi, chat ou vent.",
    ask: "Comment montrer une émotion sans paroles ?",
    look: "Regarde les visages et les mains. Quelle émotion découvres-tu ?",
    act: "Dis « bonjour » de cinq façons : avec joie, avec sommeil, avec peur, avec fierté, en secret. Puis montre une émotion sans parler et fais deviner ta famille.",
    fact: "Dans la Grèce antique, les acteurs portaient des masques qui montraient une émotion.",
    bravo: "Bravo ! Salue, le public applaudit."
  },
  singer: {
    name: "Chanteur/euse",
    title: "La voix se réveille",
    intro: "Tu chantes ce soir. Derrière le rideau, tu fredonnes tout bas. Bientôt la salle se taira et tout le monde t'entendra.",
    ask: "Comment chauffe-t-on sa voix avant un concert ?",
    look: "Quels sons entends-tu : aigus, graves, forts, doux ?",
    act: "Bourdonne comme une abeille, monte et descends comme une sirène, puis fais vibrer tes lèvres. Donne maintenant un petit concert avec une cuillère comme micro.",
    fact: "Quand tu chantes, deux petits plis dans ta gorge bougent des centaines de fois par seconde.",
    bravo: "Une autre, une autre ! Ta voix a rendu la journée plus belle."
  },
  dancer: {
    name: "Danseur/euse",
    title: "Une histoire sans mots",
    intro: "Tu danses sur scène. La musique commence dans tes pieds, monte dans tes épaules, et tout ton corps se met à parler.",
    ask: "Comment raconter une histoire en bougeant ?",
    look: "Quelle émotion les danseurs montrent-ils avec leur corps ?",
    act: "Mets de la musique ou fredonne. Danse l'histoire d'une graine : elle dort, sent la pluie, grandit, s'ouvre et se balance dans le vent.",
    fact: "Le bout des chaussons de danse est durci avec des couches de toile et de colle.",
    bravo: "Bravo ! Tu as raconté une histoire sans un mot."
  },
  painter: {
    name: "Peintre",
    title: "La chasse aux couleurs",
    intro: "Tu es peintre. Ton pinceau attend, la feuille est blanche. Quelle couleur vient en premier aujourd'hui ?",
    ask: "Comment obtenir dix nuances de vert ?",
    look: "Quelles couleurs vois-tu ? Que se passe-t-il quand elles se rencontrent ?",
    act: "Prends de la peinture ou des crayons de couleur. Fais le plus de verts possible : plus de jaune, plus de bleu, un peu de blanc. Donne à chacun un nom rigolo.",
    fact: "Avec du rouge, du jaune, du bleu et du blanc, on peut mélanger énormément de couleurs.",
    bravo: "Quelles couleurs ! Ton dessin rend le monde plus beau."
  },
  photographer: {
    name: "Photographe",
    title: "Attraper la lumière",
    intro: "Tu es photographe. Tu attends en silence. Puis, pendant une seconde, la lumière est parfaite. Clic !",
    ask: "Comment changer une photo avec la lumière ?",
    look: "Que fait-on pour réussir une photo ?",
    act: "Éclaire un jouet avec une lampe de poche : de côté, d'en haut, d'en bas. Comment change son visage ? Dessine l'image que tu préfères.",
    fact: "Le mot « photographie » veut dire dessiner avec la lumière.",
    bravo: "Clic ! Tu vois des choses que d'autres ne remarquent pas."
  },
  animator: {
    name: "Créateur/trice de dessins animés",
    title: "Des dessins qui courent",
    intro: "Tu fais des dessins animés. Ton dessin ne bouge pas. Tu tournes la page, encore une, et soudain il saute !",
    ask: "Comment faire bouger un dessin ?",
    look: "Qu'est-ce qui change d'un dessin au suivant ?",
    act: "Dans le coin de dix pages d'un cahier, dessine une balle, chaque fois un peu plus haut. Fais défiler les pages avec ton pouce. Elle saute !",
    fact: "Une seconde de film peut demander vingt-quatre images.",
    bravo: "Ça bouge ! Tu as donné vie à un dessin."
  },
  fashion: {
    name: "Styliste",
    title: "Du dessin à la robe",
    intro: "Tu crées des vêtements. Sur ta table : du tissu, des boutons et un crayon. Que porter pour explorer le monde ?",
    ask: "Comment un vêtement passe-t-il du dessin au défilé ?",
    look: "Quels tissus et quels outils vois-tu ?",
    act: "Dessine une tenue pour un jouet. Fais-la avec des serviettes en papier, un foulard, des chaussettes ou un ruban, puis organise un défilé sur le tapis.",
    fact: "Le fil de soie est fabriqué par des chenilles.",
    bravo: "Quel style ! On peut maintenant porter ton idée."
  },
  chef: {
    name: "Cuisinier/ère",
    title: "L'orchestre des casseroles",
    intro: "Tu cuisines. Quelque chose bouillonne, quelque chose sent très bon. Ton équipe attend que tu dises : c'est prêt !",
    ask: "Comment associer du croquant et du moelleux ?",
    look: "Que prépare-t-on avant de cuisiner ?",
    act: "Avec un adulte, choisis un aliment mou et un aliment croquant que tu aimes. Fais un visage rigolo dans une assiette. Goûte : lequel entends-tu ?",
    fact: "Le grand chapeau blanc des cuisiniers a un nom : la toque.",
    bravo: "Délicieux ! Tout le monde en redemande."
  },
  baker: {
    name: "Boulanger/ère",
    title: "Debout avant le soleil",
    intro: "Tu fais du pain. La ville dort, mais tes mains sont déjà dans la pâte. Bientôt, la rue sentira bon le pain.",
    ask: "Pourquoi la pâte gonfle-t-elle ?",
    look: "Que se passe-t-il avec la pâte avant qu'elle devienne du pain ?",
    act: "Avec un adulte, mélange de la farine, de l'eau et un peu de sel. Pétris trois minutes et forme cinq petits pains. C'est pour jouer, pas pour manger.",
    fact: "La levure est vivante ! Elle fait les bulles qui soulèvent la pâte.",
    bravo: "Bravo ! Le matin commence avec toi."
  },
  pastry: {
    name: "Pâtissier/ère",
    title: "Un gâteau comme une planète",
    intro: "Tu fais des gâteaux. Devant toi, un gâteau tout blanc. Encore un tourbillon, encore une étoile, et c'est magique.",
    ask: "Comment décorer un gâteau comme une planète ?",
    look: "Quelle étape aimerais-tu essayer ?",
    act: "Retourne un bol : c'est ton gâteau. Décore-le comme une planète avec du papier, des boutons et de la pâte à modeler. Quelle planète est-ce ?",
    fact: "Le chocolat est fait avec des graines qui poussent sur un arbre.",
    bravo: "Waouh ! C'est presque trop beau pour être mangé."
  },
  barber: {
    name: "Coiffeur/euse",
    title: "La danse des ciseaux",
    intro: "Tu coiffes. Un peigne, un peu d'eau, clic, clac ! La personne se regarde dans le miroir et sourit.",
    ask: "Comment faire pour que les deux côtés soient pareils ?",
    look: "Quels outils utilise-t-on pour coiffer ?",
    act: "Dessine un visage et colle des bandes de papier comme cheveux. Coupe-les pour que les deux côtés soient pareils. Seulement en papier, jamais de vrais cheveux !",
    fact: "Tes cheveux poussent d'environ un centimètre par mois.",
    bravo: "Superbe coupe ! On se sent tout neuf."
  },
  footballer: {
    name: "Footballeur/euse",
    title: "Tête levée, ballon au pied",
    intro: "Tu joues au football. Le ballon est à tes pieds, ton équipe t'appelle, le public chante. À qui fais-tu la passe ?",
    ask: "Comment voir à qui passer le ballon quand on est entouré ?",
    look: "Que répètent les joueurs encore et encore ?",
    act: "Roule une paire de chaussettes : c'est ton ballon. Fais dix passes entre deux chaises avec l'intérieur du pied. Lève les yeux avant chaque passe.",
    fact: "Pendant un match, un joueur peut courir environ dix kilomètres.",
    bravo: "But ! Et la meilleure passe était la tienne."
  },
  coach: {
    name: "Entraîneur/euse",
    title: "Former une équipe",
    intro: "Tu entraînes une équipe. Certains sont rapides, d'autres timides, quelqu'un rit. Ensemble, ils peuvent devenir une vraie équipe.",
    ask: "Comment aider une équipe à jouer ensemble ?",
    look: "Comment l'entraîneur aide-t-il les joueurs à progresser ?",
    act: "Invente un entraînement en trois étapes : sauter, tenir en équilibre, lancer des chaussettes dans une boîte. Entraîne ta famille et dis quelque chose de gentil à chacun.",
    fact: "Ton corps apprend aussi quand tu dors. C'est pourquoi il faut bien se reposer avant un match.",
    bravo: "Quel entraînement ! Grâce à toi, chacun a un peu progressé."
  },
  teacher: {
    name: "Maître/Maîtresse d'école",
    title: "L'art d'expliquer",
    intro: "Tu fais la classe. Vingt paires d'yeux te regardent. Tu prends une pizza et, soudain, les nombres deviennent faciles.",
    ask: "Comment expliquer les fractions avec une pizza ?",
    look: "Comment une chose difficile devient-elle facile ?",
    act: "Dessine et découpe une pizza en papier. Plie-la en deux, puis en quatre. Explique à un jouet ou à ta famille ce qu'est une moitié.",
    fact: "Quand tu expliques quelque chose à un ami, tu l'apprends mieux toi aussi.",
    bravo: "Merci ! Maintenant, tout le monde a compris."
  },
  writer: {
    name: "Écrivain/e",
    title: "Il était une fois... toi",
    intro: "Tu écris des histoires. Tu as un crayon, et personne ne sait encore ce qui va arriver. Même pas le dragon.",
    ask: "Comment inventer un héros qu'on n'oublie pas ?",
    look: "Que se passe-t-il avant qu'une histoire ou un livre soit prêt ?",
    act: "Invente un héros. Qu'aime-t-il ? De quoi a-t-il peur ? Qu'a-t-il dans sa poche ? Dessine-le et écris deux phrases.",
    fact: "On réécrit souvent la même histoire plusieurs fois, jusqu'à ce qu'elle soit réussie.",
    bravo: "Fin ? Non, début ! Ton héros veut d'autres histoires."
  },
  librarian: {
    name: "Bibliothécaire",
    title: "La salle aux trésors",
    intro: "Tu travailles à la bibliothèque. Des milliers d'histoires sont sur tes étagères, et un enfant demande : tu en as une sur les baleines ?",
    ask: "Comment trouver un livre parmi des milliers ?",
    look: "Comment trouve-t-on un livre à la bibliothèque ?",
    act: "Prends dix livres. Range-les par taille, puis par couleur, puis par sujet. Comment en trouver un le plus facilement ? Fabrique aussi un marque-page.",
    fact: "Dans certains endroits, les livres voyagent jusqu'aux enfants à dos d'âne ou de chameau.",
    bravo: "Bravo ! Grâce à toi, un livre a trouvé son lecteur."
  },
  reporter: {
    name: "Reporter",
    title: "La chasse aux questions",
    intro: "Tu es reporter. Carnet, micro, bonnes chaussures. Il s'est passé quelque chose aujourd'hui et tu veux raconter la vérité.",
    ask: "Que demanderais-tu à un explorateur ?",
    look: "Que fait-on avant de parler dans le micro ?",
    act: "Prends une cuillère comme micro. Pose cinq questions à quelqu'un : qui, quoi, où, quand, pourquoi. Puis raconte la nouvelle à toute la famille.",
    fact: "Un bon reporter vérifie une histoire auprès de plusieurs personnes.",
    bravo: "Et maintenant, les nouvelles : tu as fait un travail formidable !"
  }
}
};
