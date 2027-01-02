// Shared code: word lists, settings and the matching rule.
// How to write a word:
//   spider     -> matches any word starting this way: spider, spiders, spiderweb
//   "gun"      -> in quotes: only the exact word
//   up to 3 letters -> always exact
// A parent's word is also translated between Romanian and English (see DICTIONARY), unless it is in quotes.
// Accents and capital letters don't matter.
// The word lists are in several languages on purpose, to match titles in those languages.
// Category ids are saved in users' settings, so don't rename them.
(function (root) {
  'use strict';

  const CATEGORIES = [
    {
      id: 'monstri', on: true, name: 'Monsters and creatures',
      words: ['monstr', 'monster', 'monstruo', 'zombi', 'zombie', 'vampir', 'vampire', 'werewolf', 'varcolac',
        'demon', 'diavol', '"drac"', '"dracu"', 'dracii', 'dracula', 'devil', 'satan', 'bau bau', 'boogeyman',
        // Spanish, Italian, German, French, Hungarian
        'hombre lobo', '"diablo"', '"diablos"', 'mostro', 'mostri', 'mostruos', 'lupo mannaro', 'lupi mannari',
        'werwolf', 'teufel', 'ungeheuer', 'loup garou', 'loups garous', '"diable"', '"diables"', 'croque mitaine',
        'szorny', 'verfarkas', '"ordog"', 'ordogi', 'mumus',
        'монстр', 'зомби', '👹', '👺', '🧟', '🧛', '👾']
    },
    {
      id: 'groaza', on: true, name: 'Horror and scares',
      words: ['horror', 'groaza', 'scary', 'creepy', 'spooky', 'jumpscare', 'nightmare', 'cosmar', 'infricos',
        'inspaimant', 'terifiant', 'teribil de speri', 'bantuit', 'haunted', 'blestem', 'cursed', 'paranormal',
        'creepypasta', 'thalassophobia', 'terror', 'terrifying', 'evil', 
        // Spanish, Italian, German, French, Hungarian
        'de miedo', 'da miedo', 'dan miedo', 'terrorific', 'aterrador', 'escalofriante', 'espeluznante', 'pesadilla', 'embrujad', 'maldit',
        'orrore', 'terrore', 'spaventos', 'pauros', '"incubo"', '"incubi"', 'infestat', 'maledett', 'maledizion',
        'grusel', 'schrecklich', 'albtraum', 'alptraum', 'unheimlich', 'verflucht', '"spuk"', 'grauenhaft',
        'horreur', 'terreur', 'effrayant', 'cauchemar', '"hante"', '"hantee"', 'maudit', 'epouvant', 'qui fait peur', 'flippant',
        'ijeszto', 'rettenet', 'remalom', 'atkozott', 'felelmetes', 'hatborzongato', 'borzalmas',
        'страшн', 'ужас', 'хоррор']
    },
    {
      id: 'personaje', on: true, name: 'Internet horror characters',
      words: ['siren head', 'sirenhead', 'cartoon cat', 'cartoon dog', 'huggy wuggy', 'huggy', 'kissy missy',
        'poppy playtime', 'smiling critters', 'catnap', 'fnaf', 'five nights at freddy', 'freddy fazbear',
        'skibidi', 'slender', 'slenderman', 'momo challenge', 'garten of banban', 'banban', 'rainbow friends',
        'choo choo charles', 'sprunki', 'backrooms', 'chucky', 'pennywise', 'freddy krueger', 'killer clown',
        'scary teacher', 'grimace shake', 'hungry worm', 'stranger things', 'squid game', 'zoonomaly',
        'trevor henderson', '"exe"', '"scp"']
    },
    {
      id: 'violenta', on: true, name: 'Violence, blood, death',
      words: ['sange', 'sangeros', 'blood', '"gore"', 'killer', '"kill"', 'killed', 'killing', 'murder', 'ucide',
        'ucis', 'ucig', 'omoar', 'omor', '"crima"', '"crime"', 'criminal', 'moarte', '"mort"', '"moarta"',
        '"dead"', 'deadly', '"death"', 'pistol', '"arma"', '"arme"', '"gun"', '"guns"', 'impusc', 
        // Spanish, Italian, German, French, Hungarian. Hungarian "ver" (blood) is left out: in Spanish it means "to see".
        '"sangre"', '"matar"', 'asesin', 'muerte', '"muerto"', '"muerta"', '"muertos"', 'cadaver', '"disparo"', '"disparos"',
        '"sangue"', 'sanguinos', 'assassin', 'uccid', 'uccis', 'omicid', '"morte"', '"morto"', '"morta"', '"morti"', '"fucile"',
        '"blut"', 'blutig', '"tod"', '"tote"', '"toten"', 'getotet', 'morder', 'ermord', 'leiche', '"waffe"', '"waffen"',
        '"morts"', '"sang"', 'sanglant', '"tuer"', 'tueur', 'meurtr', '"fusil"',
        'gyilk', 'halalos', 'megol', '"halott"', 'halottak', 'fegyver',
        '🩸', '🔪', '🔫', '💀', '☠']
    },
    {
      id: 'halloween', on: true, name: 'Halloween, ghosts, skeletons',
      words: ['halloween', 'fantom', 'ghost', 'stafi', 'schelet', 'skeleton', 'vrajitoar', 'witch', 
        // Spanish, Italian, German, French, Hungarian. "Sorcier" alone is left out, because of C'est pas sorcier.
        'fantasm', 'esqueleto', 'calavera', 'bruja', 'brujo', 'scheletr', '"strega"', '"streghe"', 'stregon', 'teschi',
        'gespenst', '"geist"', 'geister', 'skelett', '"hexe"', '"hexen"', 'squelette', '"sorciere"', '"sorcieres"',
        '"szellem"', '"szellemek"', 'kisertet', 'csontvaz', 'boszork', '👻', '🎃']
    },
    {
      id: 'clickbait', on: true, name: 'Pranks and scary clickbait ("at 3 AM", 😱)',
      words: ['prank', '"farsa"', '"farse"', 'gone wrong', '3am', '"3 am"', 'la 3 dimineata', 'la 5 dimineata',
        'ora 3 noaptea', 'nu incerca asta', 
        '"broma"', '"bromas"', '3 de la manana', '"scherzo"', '"scherzi"', 'alle 3 di notte', '"streich"', '"streiche"', 'um 3 uhr nachts',
        '"farce"', '"farces"', '3h du matin', 'hajnali 3', '"atveres"', 'megtrefal', '😱', '🫣']
    },
    {
      id: 'brainrot', on: false, name: '"Brainrot" (Tralalero, Tung Tung...)',
      words: ['brainrot', 'brain rot', 'tralalero', 'tung tung', 'bombardiro', 'ballerina cappuccina', 'gyatt', 'rizz']
    },
    {
      id: 'ciudate', on: false, name: 'Injections, pregnancy, toilet humor and other odd videos',
      words: ['injecti', 'injection', 'syringe', 'seringa', 'pregnant', 'gravida', 'insarcinat', '"poop"', '"caca"',
        '"fart"', 'toilet', 
        'embarazad', 'inyeccion', 'jeringa', 'inodoro', '"pedo"', '"pedos"', '"incinta"', 'iniezion', 'siringa', '"cacca"', 'puzzett',
        'schwanger', '"spritze"', '"spritzen"', '"kacka"', 'pupsen', '"klo"', '"enceinte"', 'piqure', 'seringue', '"prout"', '"prouts"',
        'terhes', 'injekcio', 'fecskendo', '"puki"', '💉', '💩', '🤰']
    },
    {
      id: 'ai', on: false, name: 'Videos made with AI',
      note: 'Only when the title, description or tags say so. Many AI videos don\'t.',
      words: ['ai generat', 'generated by ai', 'generated with ai', 'generated using ai', 'made with ai', 'made by ai', 'made using ai',
        'created with ai', 'created by ai', 'created using ai', 'ai animation', 'ai animated', '"ai video"', '"ai videos"',
        'ai cartoon', '"ai film"', 'ai movie', '"ai art"', '"ai song"', '"ai songs"', '"ai music"',
        'ai story', 'ai stories', 'ai slop', 'generat cu ai', 'generata cu ai', 'generate cu ai', 'generat de ai',
        'creat cu ai', 'creata cu ai', 'create cu ai', 'creat de ai', 'facut cu ai', 'facuta cu ai', 'facute cu ai',
        'realizat cu ai', 'realizata cu ai', 'realizate cu ai', 'cu ajutorul ai', 'inteligenta artificiala', 'inteligentei artificiale', 'artificial intelligence',
        'inteligencia artificial', 'hecho con ia', 'creado con ia', 'generado con ia', 'generado por ia', 'intelligenza artificiale',
        'creato con ia', 'creato con l ia', 'generato con ia', 'generato dall ia', 'kunstliche intelligenz', 'kunstlicher intelligenz',
        'mit ki erstellt', 'mit ki generiert', 'ki generiert', 'intelligence artificielle', 'cree avec l ia', 'cree par ia', 'genere par ia',
        'genere par l ia', 'mesterseges intelligencia', 'ai val keszult', 'ai altal keszit',
        'generative ai', 'genai', 'altered or synthetic', 'synthetic content', 'synthetic media', 'aicartoon', 'aianimat',
        'aivideo', 'aiart', 'aigenerated', 'aishorts', 'aistory', 'aistories', 'aifilm',
        'aimusic', 'openai', 'chatgpt', 'midjourney', 'stable diffusion', 'sora ai', 'veo 2',
        'veo 3', 'veo3', 'google veo', '"kling"', 'klingai', 'hailuo', 'runwayml',
        'pika labs', 'seedance', 'grok imagine', 'heygen', 'nano banana', 'suno ai', 'invideo ai',
        'higgsfield']
    }
  ];

  // Harmless words that start like a blocked one.
  const BUILTIN_EXCEPTIONS = ['demonstr', 'scary fast'];

  const DEFAULTS = {
    enabled: true,
    cats: Object.fromEntries(CATEGORIES.map(c => [c.id, c.on])),
    words: [],
    channels: [],
    exceptions: [],
    allowIds: [],
    deep: true,
    hideShorts: false,
    pin: null
  };

  function withDefaults(s) {
    s = s || {};
    return { ...DEFAULTS, ...s, cats: { ...DEFAULTS.cats, ...(s.cats || {}) } };
  }

  // Lowercase, no accents, no decorative fonts, no punctuation. Emoji stay.
  function normalize(text) {
    return String(text || '')
      .normalize('NFKD')
      .replace(/\p{M}/gu, '')
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\p{Extended_Pictographic}]+/gu, ' ')
      .trim();
  }

  const escapeRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const START = '(?<![\\p{L}\\p{N}])';
  const END = '(?![\\p{L}\\p{N}])';

  const QUOTED = /^["„”“].+["„”“]$/;
  function termToPattern(raw) {
    raw = String(raw || '').trim();
    const quoted = QUOTED.test(raw);
    const t = normalize(raw);
    if (!t) return null;
    if (!/[\p{L}\p{N}]/u.test(t)) return escapeRe(t); // emoji only
    const exact = quoted || t.length <= 3;
    return START + escapeRe(t) + (exact ? END : '[\\p{L}\\p{N}]*');
  }

  // A small Romanian-English dictionary, so a word typed in one language also hides the other.
  // Each line: English name; Romanian name; English words; Romanian words (written like filter words).
  const DICTIONARY = `
ghost;fantomă;ghost;fantom,stafi,strigoi,👻
witch;vrăjitoare;witch;vrajitoar,🧙
wizard;vrăjitor;wizard,sorcerer;vrajitor
monster;monstru;monster;monstr,👹
zombie;zombi;zombie;zombi,🧟
vampire;vampir;vampire;vampir,🧛
werewolf;vârcolac;werewolf,werewolves;varcolac,pricolici
skeleton;schelet;skeleton;schelet
skull;craniu;skull;craniu,cranii,💀
bones;oase;bones;"oase","oasele"
demon;demon;demon;demon
devil;diavol;devil;diavol,"drac","dracul","draci"
mummy (Egypt);mumie;egyptian mummy,mummies;mumie,mumii
dragon;dragon;dragon;dragon,balaur,🐉,🐲
giant;uriaș;giant;urias,"gigant"
ogre;căpcăun;ogre;capcaun
goblin;goblin;goblin;goblin
troll;trol;troll;"trol","trolul","trolii"
alien;extraterestru;alien;extraterest,👽
robot;robot;robot;robot,robotei
creature;creatură;creature;creatur
beast;bestie;"beast","beasts";bestie,bestii
clown;clovn;clown;clovn,🤡
doll;păpușă;"doll","dolls";papus
puppet;marionetă;puppet;marionet
scarecrow;sperietoare;scarecrow;sperietoare,sperietori
mask;mască;"mask","masks";"masca","masti","mastile"
pirate;pirat;pirate;pirat
ninja;ninja;ninja;ninja
mermaid;sirenă;mermaid;"sirena","sirene","sirenele",sirenut
spider;păianjen;spider;paianjen,🕷
snake;șarpe;snake;"sarpe","sarpele",serpi,🐍
shark;rechin;shark;rechin,🦈
crocodile;crocodil;crocodile,alligator;crocodil,aligator,🐊
dinosaur;dinozaur;dinosaur;dinozaur,🦖,🦕
whale;balenă;whale;balen
octopus;caracatiță;octopus;caracatit,🐙
scorpion;scorpion;scorpion;scorpion
insect;insectă;insect,"bug","bugs";insect
cockroach;gândac;cockroach,"roach",beetle;gandac
worm;vierme;"worm","worms";"vierme","viermele",viermi
ant;furnică;"ant","ants";furnic
bee;albină;"bee","bees";albin
bat (animal);liliac;"bats",vampire bat;liliac,lilieci,🦇
rat;șobolan;"rat","rats";sobolan
mouse;șoarece;"mouse","mice";soarec,soricel
wolf;lup;wolf,wolves;"lup","lupul","lupi","lupii","lupului",🐺
bear;urs;"bear","bears";"urs","ursul","ursi","ursii","ursului",ursulet
lion;leu;lion;"leu","leul","lei","leii","leului",leut
tiger;tigru;tiger;tigru,tigri
monkey;maimuță;monkey,gorilla;maimut,goril
fox;vulpe;"fox","foxes";vulp
pig;porc;"pig","pigs",piggy;porc,purcel
dog;câine;"dog","dogs",doggy,puppy,puppies;caine,caini,catel
cat;pisică;"cat","cats",kitten,"kitty";pisic
crow;cioară;"crow","crows","raven";cioar,ciori
owl;bufniță;"owl","owls";bufnit
frog;broască;"frog","frogs";broasc,broast,broscut
blood;sânge;blood;sange,sangeros,🩸
knife;cuțit;knife,knives;cutit,🔪
gun;pistol;"gun","guns",pistol;pistol,"arma","arme","armele",🔫
sword;sabie;sword;"sabie","sabia",sabii
war;război;"war","wars",warfare;razboi,razboai
fight;bătaie;fight;"bataie","bataia",batai,"lupta","lupte"
soldier;soldat;soldier;soldat
bomb;bombă;"bomb","bombs";"bomba","bombe","bombele"
explosion;explozie;explosion,explode;exploz,explod
fire;foc;"fire","fires",wildfire;"foc","focul","focuri",incendi
death;moarte;"death","dead","dies";moarte,"mort","moarta","morti"
kill;ucide;"kill",killer,killed,killing;ucid,ucis,ucig,omoar,omor
coffin;sicriu;coffin;sicri,cosciug
grave;mormânt;"grave","graves",graveyard;mormant,morminte
cemetery;cimitir;cemetery;cimitir
haunted;bântuit;haunted;bantuit
curse;blestem;curse,cursed;blestem
nightmare;coșmar;nightmare;cosmar
scary;înfricoșător;scary,"scared",frightening;infricos,inspaimant
fear;frică;"fear","fears","afraid";"frica","fricos","fricoasa"
horror;groază;horror;groaza,groaznic
dark;întuneric;"dark",darkness;intuneric,intunecat
shadow;umbră;shadow;"umbra","umbre","umbrele"
hell;iad;"hell";"iad","iadul","iadului"
magic;magie;magic;magie,magic
storm;furtună;storm;furtun
thunder;tunet;thunder;tunet
earthquake;cutremur;earthquake;cutremur
volcano;vulcan;volcano;vulcan
tornado;tornadă;tornado;tornad
flood;inundație;flood;inundat
accident;accident;accident,"crash","crashes";accident
hospital;spital;hospital;spital
doctor;doctor;doctor;doctor,doctorit
injection;injecție;injection,syringe;injecti,"seringa",💉
vaccine;vaccin;vaccin;vaccin
dentist;dentist;dentist;dentist,stomatolog
pregnant;gravidă;pregnant;"gravida","gravide",insarcinat
kiss;sărut;"kiss",kisses,kissing;sarut,pupic,💋
love;dragoste;"love","lovers";dragoste,"iubire"
wedding;nuntă;wedding;"nunta","nunti"
naked;dezbrăcat;"naked","nude";dezbracat
beer;bere;"beer","beers";"bere","berea"
alcohol;alcool;alcohol;alcool
drunk;bețiv;"drunk";"betiv","betivul","betivi"
cigarette;țigară;cigarette,smoking;tigar,"tigari",fumat
drugs;droguri;"drug","drugs";"drog","droguri"
prison;închisoare;prison,"jail";inchisoare,inchisori,puscarie
thief;hoțul;thief,thieves,robber;"hotul","hotii","hotului"
police;poliție;police;politi
prank;farsă;prank;"farsa","farse"
challenge;provocare;challenge;provocar
toy;jucărie;"toy","toys";jucari
unboxing;despachetare;unboxing;despachet
game;joc;gameplay,gaming,"game","games";"joc","jocul","jocuri",jocuril
candy;bomboane;candy,candies,sweets;bomboan,dulciuri
surprise eggs;ouă cu surprize;surprise egg;ou cu surpriz,oua cu surpriz
princess;prințesă;princess;printes
superhero;supererou;superhero;supererou,supereroi
crying;plânge;"cry","cries","crying";plang,"plans"
toilet;toaletă;toilet,potty;toalet,olita
poop;caca;"poop","poo";"caca","rahat",💩
fart;bășini;"fart","farts";"basini","partait"
vomit;vomă;vomit;"voma",vomit,varsat
makeup;machiaj;makeup,make up;machiaj
santa;moș crăciun;"santa",santa claus;mos craciun
christmas;crăciun;christmas,xmas;craciun
halloween;halloween;halloween;halloween,🎃
`.trim().split('\n').map(line => {
    const [en, ro, enWords, roWords] = line.split(';');
    return { en, ro, enWords: enWords.split(','), roWords: roWords.split(',') };
  });

  // What else a typed word stands for: { words: to hide too, name: what to show the parent }.
  // A word in quotes means exactly that word, so it is not translated.
  function translate(raw) {
    const none = { words: [], name: '' };
    raw = String(raw || '').trim();
    const w = normalize(raw);
    if (!w || QUOTED.test(raw)) return none;
    const hit = t => {
      const c = normalize(t);
      return w === c || (!QUOTED.test(t) && c.length > 3 && w.startsWith(c) && w.length - c.length <= 5);
    };
    const words = [];
    const names = [];
    for (const d of DICTIONARY) {
      const inEn = normalize(d.en) === w || d.enWords.some(hit);
      const inRo = normalize(d.ro) === w || d.roWords.some(hit);
      if (!inEn && !inRo) continue;
      words.push(...d.enWords, ...d.roWords);
      const name = inRo ? d.en : d.ro;
      if (normalize(name) !== w) names.push(name);
    }
    return { words: [...new Set(words)].filter(t => normalize(t) !== w), name: names.join(', ') };
  }

  function union(terms) {
    const p = [...new Set(terms.map(termToPattern).filter(Boolean))];
    return p.length ? new RegExp(p.join('|'), 'u') : null;
  }

  function normHandle(h) {
    h = String(h || '').trim();
    try { h = decodeURIComponent(h); } catch (e) { /* keep as is */ }
    const m = h.match(/@([^/?#\s]+)/);
    return m ? '@' + m[1].normalize('NFC').toLowerCase() : '';
  }

  // "AI" on its own is hard: in Romanian "ai" is an everyday word ("Ai grija!", "CE AI FACUT").
  // So only capital AI counts, and only when the words around it are not in capitals too.
  function saysAI(raw) {
    const w = String(raw || '').split(/[\s|,.:;!?()\[\]"„”“#+&\/–—-]+/).filter(Boolean);
    const shouted = x => !!x && x.length > 1 && x === x.toUpperCase() && x !== x.toLowerCase();
    return w.some((x, i) => x === 'AI' && !shouted(w[i - 1]) && !shouted(w[i + 1]) && !/^(no|not|non|without|fara|fără)$/i.test(w[i - 1] || ''));
  }

  function createMatcher(settings) {
    const s = withDefaults(settings);
    const terms = [...s.words, ...s.words.flatMap(w => translate(w).words)];
    for (const c of CATEGORIES) if (s.cats[c.id]) terms.push(...c.words);
    const bad = union(terms);
    const exc = union([...BUILTIN_EXCEPTIONS, ...s.exceptions]);
    const excAll = exc && new RegExp(exc.source, 'gu');
    const handles = new Set(s.channels.map(normHandle).filter(Boolean));
    const names = s.channels.filter(c => !normHandle(c)).map(normalize).filter(Boolean);
    const allow = new Set(s.allowIds.map(a => (a && a.id) || a));

    // Returns the matched word, or null.
    function text(value) {
      if (!bad) return null; // with the AI category on there are always words
      let t = normalize(value);
      if (excAll) t = t.replace(excAll, ' ');
      const m = t.match(bad);
      return m ? m[0] : s.cats.ai && saysAI(value) ? 'AI' : null;
    }

    return {
      text,
      allowed: id => allow.has(id),
      channelHandle: h => handles.has(normHandle(h)),
      channelName: n => names.includes(normalize(n)),
      // The channel name appears as a whole phrase in a card's text.
      channelInText(value) {
        if (!names.length) return null;
        const t = ' ' + normalize(value) + ' ';
        return names.find(n => t.includes(' ' + n + ' ')) || null;
      },
      // Full check, when a video is opened.
      video(d) {
        if (allow.has(d.id)) return null;
        if (handles.has(normHandle(d.handle)) || names.includes(normalize(d.channel))) return 'channel: ' + d.channel;
        const inTitle = text(d.title);
        if (inTitle) return inTitle;
        if (!s.deep) return null;
        for (const k of d.keywords || []) {
          const r = text(k);
          if (r) return r + ' (in tags)';
        }
        // Lines with links usually promote other videos, they don't describe this one.
        const desc = String(d.description || '').split('\n').filter(l => !/https?:\/\/|www\./i.test(l)).join('\n');
        const r = text(desc);
        return r ? r + ' (in description)' : null;
      }
    };
  }

  async function hashPin(pin, salt) {
    const data = new TextEncoder().encode(salt + ':' + pin);
    const buf = await crypto.subtle.digest('SHA-256', data);
    return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
  }

  const FD = { CATEGORIES, DEFAULTS, withDefaults, normalize, normHandle, translate, createMatcher, hashPin };
  root.FD = FD;
  if (typeof module !== 'undefined' && module.exports) module.exports = FD;
})(globalThis);
