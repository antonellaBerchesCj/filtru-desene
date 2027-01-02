// Shoo Monsters for Samsung TVs (TizenBrew module).
// TizenBrew opens YouTube's own TV interface (youtube.com/tv) and runs this file inside it.
//
// ====================== SETTINGS - edit here ======================
var SETTINGS = {
  // true = hide, false = show
  categories: {
    monsters: true,
    horror: true,
    characters: true,   // Siren Head, Huggy Wuggy, FNAF...
    violence: true,
    halloween: true,
    clickbait: true,    // pranks, "at 3 AM", scared emoji
    brainrot: false,
    odd: false,         // injections, pregnancy, toilet humor
    ai: false           // made with AI, when the title, description or tags say so
  },

  // Your own words, for example: ['spider', 'paianjen', '"gun"']
  // spider matches spider, spiders, spiderweb. "gun" in double quotes matches only that word.
  words: [],

  // Channel names, exactly as shown on YouTube, for example: ['Some Channel']
  channels: [],

  // Phrases that are fine even though they contain a blocked word, for example: ['monster truck']
  exceptions: [],

  // Also search the description and tags when a video is opened.
  checkDescription: true,

  // Hide every Shorts video.
  hideShorts: false
};
// ==================== end of SETTINGS ====================

// Kept in old-style JavaScript on purpose: 2017 TVs run a 2015 browser engine.
(function () {
  'use strict';
  if (window.__shooMonsters) return;
  window.__shooMonsters = true;

  var MESSAGE = "This video isn't available. Press Back and pick something else.";
  var cover = null;

  // The lists are in several languages on purpose, to match titles in those languages.
  // Keep them in step with CATEGORIES in core.js.
  var LISTS = {
    monsters: ['monstr', 'monster', 'monstruo', 'zombi', 'zombie', 'vampir', 'vampire', 'werewolf', 'varcolac',
      'demon', 'diavol', '"drac"', '"dracu"', 'dracii', 'dracula', 'devil', 'satan', 'bau bau', 'boogeyman',
      'hombre lobo', '"diablo"', '"diablos"', 'mostro', 'mostri', 'mostruos', 'lupo mannaro', 'lupi mannari',
      'werwolf', 'teufel', 'ungeheuer', 'loup garou', 'loups garous', '"diable"', '"diables"', 'croque mitaine',
      'szorny', 'verfarkas', '"ordog"', 'ordogi', 'mumus', 'монстр', 'зомби', '👹', '👺', '🧟', '🧛', '👾'],
    horror: ['horror', 'groaza', 'scary', 'creepy', 'spooky', 'jumpscare', 'nightmare', 'cosmar', 'infricos',
      'inspaimant', 'terifiant', 'teribil de speri', 'bantuit', 'haunted', 'blestem', 'cursed', 'paranormal',
      'creepypasta', 'thalassophobia', 'terror', 'terrifying', 'evil', 'de miedo', 'da miedo', 'dan miedo',
      'terrorific', 'aterrador', 'escalofriante', 'espeluznante', 'pesadilla', 'embrujad', 'maldit', 'orrore',
      'terrore', 'spaventos', 'pauros', '"incubo"', '"incubi"', 'infestat', 'maledett', 'maledizion', 'grusel',
      'schrecklich', 'albtraum', 'alptraum', 'unheimlich', 'verflucht', '"spuk"', 'grauenhaft', 'horreur', 'terreur',
      'effrayant', 'cauchemar', '"hante"', '"hantee"', 'maudit', 'epouvant', 'qui fait peur', 'flippant', 'ijeszto',
      'rettenet', 'remalom', 'atkozott', 'felelmetes', 'hatborzongato', 'borzalmas', 'страшн', 'ужас', 'хоррор'],
    characters: ['siren head', 'sirenhead', 'cartoon cat', 'cartoon dog', 'huggy wuggy', 'huggy', 'kissy missy',
      'poppy playtime', 'smiling critters', 'catnap', 'fnaf', 'five nights at freddy', 'freddy fazbear', 'skibidi',
      'slender', 'slenderman', 'momo challenge', 'garten of banban', 'banban', 'rainbow friends',
      'choo choo charles', 'sprunki', 'backrooms', 'chucky', 'pennywise', 'freddy krueger', 'killer clown',
      'scary teacher', 'grimace shake', 'hungry worm', 'stranger things', 'squid game', 'zoonomaly',
      'trevor henderson', '"exe"', '"scp"'],
    violence: ['sange', 'sangeros', 'blood', '"gore"', 'killer', '"kill"', 'killed', 'killing', 'murder', 'ucide',
      'ucis', 'ucig', 'omoar', 'omor', '"crima"', '"crime"', 'criminal', 'moarte', '"mort"', '"moarta"', '"dead"',
      'deadly', '"death"', 'pistol', '"arma"', '"arme"', '"gun"', '"guns"', 'impusc', '"sangre"', '"matar"',
      'asesin', 'muerte', '"muerto"', '"muerta"', '"muertos"', 'cadaver', '"disparo"', '"disparos"', '"sangue"',
      'sanguinos', 'assassin', 'uccid', 'uccis', 'omicid', '"morte"', '"morto"', '"morta"', '"morti"', '"fucile"',
      '"blut"', 'blutig', '"tod"', '"tote"', '"toten"', 'getotet', 'morder', 'ermord', 'leiche', '"waffe"',
      '"waffen"', '"morts"', '"sang"', 'sanglant', '"tuer"', 'tueur', 'meurtr', '"fusil"', 'gyilk', 'halalos',
      'megol', '"halott"', 'halottak', 'fegyver', '🩸', '🔪', '🔫', '💀', '☠'],
    halloween: ['halloween', 'fantom', 'ghost', 'stafi', 'schelet', 'skeleton', 'vrajitoar', 'witch', 'fantasm',
      'esqueleto', 'calavera', 'bruja', 'brujo', 'scheletr', '"strega"', '"streghe"', 'stregon', 'teschi',
      'gespenst', '"geist"', 'geister', 'skelett', '"hexe"', '"hexen"', 'squelette', '"sorciere"', '"sorcieres"',
      '"szellem"', '"szellemek"', 'kisertet', 'csontvaz', 'boszork', '👻', '🎃'],
    clickbait: ['prank', '"farsa"', '"farse"', 'gone wrong', '3am', '"3 am"', 'la 3 dimineata', 'la 5 dimineata',
      'ora 3 noaptea', 'nu incerca asta', '"broma"', '"bromas"', '3 de la manana', '"scherzo"', '"scherzi"',
      'alle 3 di notte', '"streich"', '"streiche"', 'um 3 uhr nachts', '"farce"', '"farces"', '3h du matin',
      'hajnali 3', '"atveres"', 'megtrefal', '😱', '🫣'],
    brainrot: ['brainrot', 'brain rot', 'tralalero', 'tung tung', 'bombardiro', 'ballerina cappuccina', 'gyatt',
      'rizz'],
    odd: ['injecti', 'injection', 'syringe', 'seringa', 'pregnant', 'gravida', 'insarcinat', '"poop"', '"caca"',
      '"fart"', 'toilet', 'embarazad', 'inyeccion', 'jeringa', 'inodoro', '"pedo"', '"pedos"', '"incinta"',
      'iniezion', 'siringa', '"cacca"', 'puzzett', 'schwanger', '"spritze"', '"spritzen"', '"kacka"', 'pupsen',
      '"klo"', '"enceinte"', 'piqure', 'seringue', '"prout"', '"prouts"', 'terhes', 'injekcio', 'fecskendo',
      '"puki"', '💉', '💩', '🤰'],
    ai: ['ai generat', 'generated by ai', 'generated with ai', 'generated using ai', 'made with ai', 'made by ai',
      'made using ai', 'created with ai', 'created by ai', 'created using ai', 'ai animation', 'ai animated',
      '"ai video"', '"ai videos"', 'ai cartoon', '"ai film"', 'ai movie', '"ai art"', '"ai song"', '"ai songs"',
      '"ai music"', 'ai story', 'ai stories', 'ai slop', 'generat cu ai', 'generata cu ai', 'generate cu ai',
      'generat de ai', 'creat cu ai', 'creata cu ai', 'create cu ai', 'creat de ai', 'facut cu ai', 'facuta cu ai',
      'facute cu ai', 'realizat cu ai', 'realizata cu ai', 'realizate cu ai', 'cu ajutorul ai',
      'inteligenta artificiala', 'inteligentei artificiale', 'artificial intelligence', 'inteligencia artificial',
      'hecho con ia', 'creado con ia', 'generado con ia', 'generado por ia', 'intelligenza artificiale',
      'creato con ia', 'creato con l ia', 'generato con ia', 'generato dall ia', 'kunstliche intelligenz',
      'kunstlicher intelligenz', 'mit ki erstellt', 'mit ki generiert', 'ki generiert', 'intelligence artificielle',
      'cree avec l ia', 'cree par ia', 'genere par ia', 'genere par l ia', 'mesterseges intelligencia',
      'ai val keszult', 'ai altal keszit', 'generative ai', 'genai', 'altered or synthetic', 'synthetic content',
      'synthetic media', 'aicartoon', 'aianimat', 'aivideo', 'aiart', 'aigenerated', 'aishorts', 'aistory',
      'aistories', 'aifilm', 'aimusic', 'openai', 'chatgpt', 'midjourney', 'stable diffusion', 'sora ai', 'veo 2',
      'veo 3', 'veo3', 'google veo', '"kling"', 'klingai', 'hailuo', 'runwayml', 'pika labs', 'seedance',
      'grok imagine', 'heygen', 'nano banana', 'suno ai', 'invideo ai', 'higgsfield']
  };
  var HARMLESS = ['demonstr', 'scary fast'];

  // ---------- matching ----------

  // Lowercase, no accents, no decorative fonts, no punctuation, emoji as separate words.
  function normalize(text) {
    return String(text || '')
      .normalize('NFKD')
      .replace(/[\u0300-\u036f\ufe00-\ufe0f\u200b-\u200f]/g, '')
      .toLowerCase()
      .replace(/([\ud800-\udbff][\udc00-\udfff]|[\u2190-\u2bff])/g, ' $1 ')
      .replace(/[\u0000-\u002f\u003a-\u0060\u007b-\u00a9\u00ab-\u00b4\u00b6-\u00b9\u00bb-\u00bf\u2000-\u206f\u3000-\u303f]+/g, ' ')
      .replace(/^ +| +$/g, '');
  }

  function term(raw) {
    raw = String(raw || '').trim();
    var t = normalize(raw);
    var exact = /^["„”“].+["„”“]$/.test(raw) || t.length <= 3;
    return t ? ' ' + t + (exact ? ' ' : '') : '';
  }
  function terms(list) {
    return list.map(term).filter(Boolean);
  }

  var bad = terms(SETTINGS.words);
  Object.keys(LISTS).forEach(function (k) {
    if (SETTINGS.categories[k]) bad = bad.concat(terms(LISTS[k]));
  });
  var fine = terms(HARMLESS.concat(SETTINGS.exceptions));
  var channels = SETTINGS.channels.map(normalize).filter(Boolean);

  // Capital AI counts only when the words around it are not in capitals too ("ai" is a common Romanian word).
  function shouted(x) { return !!x && x.length > 1 && x === x.toUpperCase() && x !== x.toLowerCase(); }
  function saysAI(raw) {
    var w = String(raw || '').split(/[\s|,.:;!?()\[\]"„”“#+&\/–—-]+/).filter(Boolean);
    return w.some(function (x, i) {
      return x === 'AI' && !shouted(w[i - 1]) && !shouted(w[i + 1]) && !/^(no|not|non|without|fara|fără)$/i.test(w[i - 1] || '');
    });
  }

  // Returns the matched word, or ''.
  function match(text) {
    var t = ' ' + normalize(text) + ' ';
    fine.forEach(function (f) {
      for (var i = t.indexOf(f); i >= 0; i = t.indexOf(f, i)) {
        var end = t.indexOf(' ', i + f.length - 1);
        t = t.slice(0, i) + ' ' + t.slice(end < 0 ? t.length : end);
        if (t.charAt(i + 1) === ' ') t = t.slice(0, i) + t.slice(i + 1);
      }
    });
    for (var j = 0; j < bad.length; j++) if (t.indexOf(bad[j]) >= 0) return bad[j].trim();
    return SETTINGS.categories.ai && saysAI(text) ? 'AI' : '';
  }
  function matchChannel(text) {
    var t = ' ' + normalize(text) + ' ';
    return channels.some(function (c) { return t.indexOf(' ' + c + ' ') >= 0; });
  }
  // Lines with links usually promote other videos, they don't describe this one.
  function matchDescription(text) {
    return match(String(text || '').split('\n').filter(function (l) {
      return !/https?:\/\/|www\./i.test(l);
    }).join('\n'));
  }

  // ---------- cleaning the data YouTube sends to the TV ----------

  var CARD = /^(tileRenderer|lockupViewModel|videoRenderer|compactVideoRenderer|gridVideoRenderer|pivotVideoRenderer|playlistVideoRenderer|playlistPanelVideoRenderer|compactPlaylistRenderer|gridPlaylistRenderer|playlistRenderer|radioRenderer|compactRadioRenderer|reelItemRenderer|shortsLockupViewModel|channelRenderer|gridChannelRenderer|compactChannelRenderer|endScreenVideoRenderer|endScreenPlaylistRenderer)$/;
  var SKIP = /command|endpoint|menu|tracking|logging|thumbnails|sources/i;
  var TEXT = /^(simpleText|text|content|label|title|accessibilityLabel)$/;
  var blocked = {}; // video id -> true

  function collect(o, out) {
    if (!o || typeof o !== 'object') return;
    Object.keys(o).forEach(function (k) {
      var v = o[k];
      if (typeof v === 'string') { if (TEXT.test(k)) out.push(v); }
      else if (!SKIP.test(k)) collect(v, out);
    });
  }

  function cardId(card) {
    if (typeof card.contentId === 'string') return card.contentId;
    if (typeof card.videoId === 'string') return card.videoId;
    var e = (card.onSelectCommand || card.navigationEndpoint || {}).watchEndpoint;
    return (e && e.videoId) || '';
  }

  function badItem(item) {
    if (!item || typeof item !== 'object') return false;
    var key = Object.keys(item).filter(function (k) { return CARD.test(k); })[0];
    if (!key) return false;
    var card = item[key];
    var id = cardId(card);
    if (blocked[id]) return true;
    if (SETTINGS.hideShorts && (/SHORT/.test(card.contentType || '') || /^(reelItemRenderer|shortsLockupViewModel)$/.test(key) ||
        (card.onSelectCommand && card.onSelectCommand.reelWatchEndpoint))) return true;
    var out = [];
    collect(card, out);
    var text = out.join(' \n ');
    if (!match(text) && !matchChannel(text)) return false;
    if (/^[\w-]{11}$/.test(id)) blocked[id] = true;
    return true;
  }

  // Removes blocked cards. Returns true if this value became empty and should go too.
  function clean(o) {
    if (!o || typeof o !== 'object') return false;
    if (Array.isArray(o)) {
      var before = o.length;
      for (var i = o.length - 1; i >= 0; i--) {
        if (badItem(o[i]) || clean(o[i])) o.splice(i, 1);
      }
      return before > 0 && o.length === 0;
    }
    Object.keys(o).forEach(function (k) {
      if (!SKIP.test(k)) clean(o[k]);
    });
    // A row left without any card would show an empty strip.
    var list = o.shelfRenderer && o.shelfRenderer.content && o.shelfRenderer.content.horizontalListRenderer;
    return !!(list && Array.isArray(list.items) && list.items.length === 0);
  }

  function textOf(t) {
    if (!t) return '';
    if (typeof t === 'string') return t;
    if (t.simpleText || t.content) return t.simpleText || t.content;
    return (t.runs || []).map(function (r) { return r.text; }).join('');
  }

  function judge(id, title, channel, keywords, description) {
    if (!id) return false;
    if (!blocked[id] && (match(title) || channels.indexOf(normalize(channel)) >= 0 ||
        (SETTINGS.checkDescription && ((keywords || []).some(function (k) { return match(k); }) || matchDescription(description))))) {
      blocked[id] = true;
    }
    return !!blocked[id];
  }

  function player(r) {
    var d = r.videoDetails;
    if (!judge(d.videoId, d.title, d.author, d.keywords, d.shortDescription)) return;
    delete r.streamingData;
    delete r.videoDetails;
    r.playabilityStatus = {
      status: 'ERROR',
      reason: MESSAGE,
      errorScreen: { playerErrorMessageRenderer: { reason: { simpleText: MESSAGE } } }
    };
  }

  function watchPage(r) {
    var id = r.currentVideoEndpoint && r.currentVideoEndpoint.watchEndpoint && r.currentVideoEndpoint.watchEndpoint.videoId;
    var box = {};
    (function find(o) {
      if (!o || typeof o !== 'object' || box.v) return;
      if (o.videoMetadataRenderer) { box.v = o.videoMetadataRenderer; return; }
      Object.keys(o).forEach(function (k) { find(o[k]); });
    })(r.contents.singleColumnWatchNextResults.results);
    var v = box.v;
    if (!v) return;
    var owner = v.owner && v.owner.videoOwnerRenderer;
    judge(id || v.videoId, textOf(v.title), owner && textOf(owner.title), [], textOf(v.description));
  }

  function process(r) {
    try {
      if (!r || typeof r !== 'object') return r;
      if (r.videoDetails && r.videoDetails.videoId && r.playabilityStatus) player(r);
      if (r.playerResponse && r.playerResponse.videoDetails) player(r.playerResponse);
      if (r.contents && r.contents.singleColumnWatchNextResults) watchPage(r);
      if (r.contents || r.continuationContents || r.onResponseReceivedActions || r.onResponseReceivedEndpoints ||
          r.onResponseReceivedCommands || r.playerOverlays || r.entries) clean(r);
      guard();
    } catch (e) {
      if (window.console) console.warn('Shoo Monsters', e);
    }
    return r;
  }

  var nativeParse = JSON.parse;
  JSON.parse = function () {
    return process(nativeParse.apply(this, arguments));
  };
  if (window.Response && Response.prototype.json) {
    var nativeJson = Response.prototype.json;
    Response.prototype.json = function () {
      return nativeJson.apply(this, arguments).then(process);
    };
  }
  ['ytInitialData', 'ytInitialPlayerResponse'].forEach(function (name) {
    var value = process(window[name]);
    try {
      Object.defineProperty(window, name, {
        configurable: true,
        get: function () { return value; },
        set: function (v) { value = process(v); }
      });
    } catch (e) { /* already fixed by the page */ }
  });

  // ---------- safety net: never let a blocked video play ----------

  function currentId() {
    var m = location.href.match(/[?&]v=([\w-]{11})/) || location.href.match(/\/shorts\/([\w-]{11})/);
    return m ? m[1] : '';
  }

  function box(text, css) {
    var d = document.createElement('div');
    d.textContent = text;
    d.style.cssText = 'position:fixed;z-index:2147483647;pointer-events:none;font-family:Roboto,Arial,sans-serif;text-align:center;' + css;
    document.body.appendChild(d);
    return d;
  }

  function guard() {
    if (!document.body) return;
    var stop = !!blocked[currentId()];
    if (stop) {
      var all = document.querySelectorAll('video');
      for (var i = 0; i < all.length; i++) if (!all[i].paused) all[i].pause();
      if (!cover) {
        cover = box(MESSAGE, 'left:0;top:0;width:100%;height:100%;box-sizing:border-box;padding:40vh 15% 0;' +
          'background:#0f2c40;color:#fff;font-size:4vh;line-height:1.4;');
      }
    } else if (cover) {
      cover.parentNode.removeChild(cover);
      cover = null;
    }
  }
  document.addEventListener('play', guard, true);
  document.addEventListener('playing', guard, true);
  window.addEventListener('hashchange', guard);
  window.addEventListener('popstate', guard);
  setInterval(guard, 250);

  // Shown at start, so a parent can see that the filter is running.
  (function hello() {
    if (!document.body) { setTimeout(hello, 200); return; }
    var t = box('Shoo Monsters is on', 'right:3vw;top:4vh;padding:1.6vh 2vw;border-radius:1vh;background:#14608f;color:#fff;font-size:2.6vh;');
    setTimeout(function () { t.parentNode.removeChild(t); }, 6000);
  })();

  window.__shooMonstersTest = { match: match, blocked: blocked };
})();
