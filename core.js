// Shared code: word lists, settings and the matching rule.
// How to write a word:
//   spider     -> matches any word starting this way: spider, spiders, spiderweb
//   "gun"      -> in quotes: only the exact word
//   up to 3 letters -> always exact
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
        'монстр', 'зомби', '👹', '👺', '🧟', '🧛', '👾']
    },
    {
      id: 'groaza', on: true, name: 'Horror and scares',
      words: ['horror', 'groaza', 'scary', 'creepy', 'spooky', 'jumpscare', 'nightmare', 'cosmar', 'infricos',
        'inspaimant', 'terifiant', 'teribil de speri', 'bantuit', 'haunted', 'blestem', 'cursed', 'paranormal',
        'creepypasta', 'thalassophobia', 'terror', 'terrifying', 'evil', 'страшн', 'ужас', 'хоррор']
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
        '"dead"', 'deadly', '"death"', 'pistol', '"arma"', '"arme"', '"gun"', '"guns"', 'impusc', '🩸', '🔪', '🔫', '💀', '☠']
    },
    {
      id: 'halloween', on: true, name: 'Halloween, ghosts, skeletons',
      words: ['halloween', 'fantom', 'ghost', 'stafi', 'schelet', 'skeleton', 'vrajitoar', 'witch', '👻', '🎃']
    },
    {
      id: 'clickbait', on: true, name: 'Pranks and scary clickbait ("at 3 AM", 😱)',
      words: ['prank', '"farsa"', '"farse"', 'gone wrong', '3am', '"3 am"', 'la 3 dimineata', 'la 5 dimineata',
        'ora 3 noaptea', 'nu incerca asta', '😱', '🫣']
    },
    {
      id: 'brainrot', on: false, name: '"Brainrot" (Tralalero, Tung Tung...)',
      words: ['brainrot', 'brain rot', 'tralalero', 'tung tung', 'bombardiro', 'ballerina cappuccina', 'gyatt', 'rizz']
    },
    {
      id: 'ciudate', on: false, name: 'Injections, pregnancy, toilet humor and other odd videos',
      words: ['injecti', 'injection', 'syringe', 'seringa', 'pregnant', 'gravida', 'insarcinat', '"poop"', '"caca"',
        '"fart"', 'toilet', '💉', '💩', '🤰']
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

  function termToPattern(raw) {
    raw = String(raw || '').trim();
    const quoted = /^["„”“].+["„”“]$/.test(raw);
    const t = normalize(raw);
    if (!t) return null;
    if (!/[\p{L}\p{N}]/u.test(t)) return escapeRe(t); // emoji only
    const exact = quoted || t.length <= 3;
    return START + escapeRe(t) + (exact ? END : '[\\p{L}\\p{N}]*');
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

  function createMatcher(settings) {
    const s = withDefaults(settings);
    const terms = [...s.words];
    for (const c of CATEGORIES) if (s.cats[c.id]) terms.push(...c.words);
    const bad = union(terms);
    const exc = union([...BUILTIN_EXCEPTIONS, ...s.exceptions]);
    const excAll = exc && new RegExp(exc.source, 'gu');
    const handles = new Set(s.channels.map(normHandle).filter(Boolean));
    const names = s.channels.filter(c => !normHandle(c)).map(normalize).filter(Boolean);
    const allow = new Set(s.allowIds.map(a => (a && a.id) || a));

    // Returns the matched word, or null.
    function text(value) {
      if (!bad) return null;
      let t = normalize(value);
      if (excAll) t = t.replace(excAll, ' ');
      const m = t.match(bad);
      return m ? m[0] : null;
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

  const FD = { CATEGORIES, DEFAULTS, withDefaults, normalize, normHandle, createMatcher, hashPin };
  root.FD = FD;
  if (typeof module !== 'undefined' && module.exports) module.exports = FD;
})(globalThis);
