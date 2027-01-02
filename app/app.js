'use strict';
const { LANGUAGES, loadLanguage, setLanguage, tr, dateIn } = I18N; // i18n.js
const $ = s => document.querySelector(s);
const DAY = 864e5;
const COLORS = ['#f5c62c', '#4cc5d8', '#73c864', '#e58ac9', '#f28a6b', '#8fa8f5', '#c3cf3e']; // channel initials
const PREFIX = 'feed:ro:';
const TOPICS = [
  { name: 'Cartoons', icon: '🎬', q: 'desene animate pentru copii în română' },
  { name: 'Channels', icon: '📺', q: '', directory: true }, // the list in channels.js
  { name: 'Documentaries', icon: '🎥', q: 'mood:docs', docs: true, own: true, not: 0 }, // the themes in DOCS
  { name: 'Songs', icon: '🎵', q: 'cântece pentru copii', upTo: 2 },
  { name: 'Stories', icon: '📖', q: 'povești pentru copii în română' },
  { name: 'Lullabies', icon: '😴', q: 'cântece de leagăn pentru bebeluși somn', keepPlaying: true, upTo: 2 },
  { name: 'Cars', icon: '🚗', q: 'desene animate cu mașini pentru copii', upTo: 2 },
  { name: 'Animals', icon: '🐻', q: 'animale pentru copii' },
  { name: 'Learning', icon: '🔤', q: 'învățăm culorile și cifrele copii', upTo: 1 }
];
// Added when a child is old enough. The numbers are places in LEVELS.
const OLDER = [{ name: 'Experiments', icon: '🧪', q: 'experimente științifice pentru copii', levels: [2, 3] }];

// The themes under Documentaries. Each one mixes a search with the newest videos of its channels.
// only: channels where every video fits the theme. From the other channels, a video comes in when its title
// has one of the words. from: the youngest age group (a place in LEVELS) that the theme is offered to.
// videos: chosen by hand, shown first. Their ages are in VIDEO_AGES.
// To add a channel: put it in channels.js, then write its name here.
const DOCS = [
  { key: 'animals', name: 'Animals', face: '🦁', from: 1, q: 'documentar animale pentru copii', only: ['BBC Earth Kids', 'Wild Kratts', 'Earth Rangers', 'ZooMoo', 'Wilde Tierwelt (Annas und Paulas Tiere)'], channels: ['Academia lui Rio', "Smithsonian's National Zoo", 'Nat Geo Kids', 'Maddie Moate', 'Monterey Bay Aquarium Kids', 'Happy Learning Español', 'SciShow Kids', 'FreeSchool', 'Turn & Learn'],
    videos: ['JjsrY-hL30o', 'OHuLbRmaz_s', 'yDtxtOhDKis', 'aAeBbNTAZEI', 'oDwf5ByWmPA'],
    words: /\b(?:animal\w*|documentar\w*|conservation|pandas?|zebr\w*|giraf\w*|leii?|leul|tigr\w*|elefan\w*|lup\w*|wild\w*|bears?|lions?|tigers?|elephants?|giraffes?|wolf|wolves|birds?|insects?|bugs?|bees?|spiders?|snakes?|frogs?|cats?|dogs?|horses?|monkeys?|penguins?|owls?|bats?|urs\w*|pasari\w*|insect\w*|albin\w*)\b/ },
  { key: 'ocean', name: 'Ocean', face: '🐋', from: 1, q: 'documentar ocean animale marine pentru copii', only: ['Young Ocean Explorers', 'Monterey Bay Aquarium Kids'], channels: ['Earth Rangers', 'BBC Earth Kids', 'Nat Geo Kids', 'SciShow Kids', 'FreeSchool', 'NASA Space Place'],
    words: /\b(?:oceans?|seas?|marine|underwater|otters?|seals?|penguins?|sharks?|whales?|dolphins?|fish\w*|octopus\w*|turtles?|jellyfish|corals?|reefs?|ocean\w*|mare|marin\w*|balen\w*|delfin\w*|rechin\w*)\b/ },
  { key: 'dinosaurs', name: 'Dinosaurs', face: '🦕', from: 1, q: 'dinozauri documentar pentru copii', only: [], channels: ['Nat Geo Kids', 'SciShow Kids', 'BBC Earth Kids', 'FreeSchool', 'Peekaboo Kidz', 'Homeschool Pop'],
    words: /\b(?:dino\w*|fossils?|t rex|tyrannosaur\w*|triceratops|prehistoric|jurassic|fosil\w*|preistori\w*)\b/ },
  { key: 'space', name: 'Space', face: '🪐', from: 1, q: 'spațiul și planetele pentru copii documentar', only: ['NASA Space Place', 'Paxi (ESA Education)'], channels: ['SciShow Kids', 'Crash Course Kids', 'Peekaboo Kidz', 'FreeSchool', 'Homeschool Pop', 'Learn Bright'],
    videos: ['XIBlVNtzymU'],
    words: /\b(?:space|planets?|moon|sun|stars?|solar|galax\w*|rockets?|astronauts?|mars|comets?|asteroids?|universe|gravity|spatiu\w*|spatial\w*|planet\w*|luna|soare\w*|stele\w*|univers\w*|racheta|astronaut\w*)\b/ },
  { key: 'nature', name: 'Earth and nature', face: '🌋', from: 1, q: 'documentar natură vulcani vreme pentru copii', only: [], channels: ['Crash Course Kids', 'SciShow Kids', 'Nat Geo Kids', 'Earth Rangers', 'FreeSchool', 'Maddie Moate', 'NASA Space Place', 'Peekaboo Kidz', 'BBC Newsround', 'CNTV Infantil', 'Happy Learning Español'],
    words: /\b(?:earth|nature|volcano\w*|earthquakes?|weather|rain\w*|snow\w*|storms?|tornado\w*|plants?|trees?|forests?|rainforests?|rivers?|mountains?|deserts?|rocks?|seasons?|climate|water cycle|pamant\w*|natur\w*|vulcan\w*|cutremur\w*|vreme\w*|ploai\w*|padur\w*|munti\w*|plante\w*)\b/ },
  { key: 'history', name: 'History', face: '🏛️', from: 2, q: 'istorie pentru copii documentar', only: ['Istoria pe șleau', 'Horrible Histories', 'A Kid Explains History', 'The Daily Bell Ringer', 'Mundo Zamba'], channels: ['FreeSchool', 'Homeschool Pop', 'Learn Bright', 'Atenție, cad mere!', 'Peekaboo Kidz'],
    words: /\b(?:histor\w*|ancient|egypt\w*|rom(?:e|ans?)|gree(?:ce|ks?)|vikings?|knights?|castles?|pyramids?|kings?|queens?|pharaohs?|medieval|presidents?|explorers?|istori\w*|antic\w*|egipt\w*|roman\w*|dac(?:i|ii|ia)|cetat\w*|castel\w*|rege\w*|domnitor\w*|piramid\w*)\b/ },
  { key: 'body', name: 'Human body', face: '🫀', from: 2, q: 'corpul uman explicat pentru copii', only: [], channels: ['Operation Ouch', 'Peekaboo Kidz', 'SciShow Kids', 'Crash Course Kids', 'FreeSchool', 'Learn Bright'],
    words: /\b(?:body|bodies|brain|heart|bones?|skeleton|blood|lungs?|stomach|skin|teeth|tooth|eyes?|ears?|muscles?|germs?|digest\w*|sleep|corp\w*|creier\w*|inima|oase\w*|schelet\w*|sange\w*|plaman\w*|dinti\w*|piele\w*)\b/ },
  { key: 'how', name: 'How things work', face: '⚙️', from: 2, q: 'cum se fac lucrurile documentar pentru copii', only: ['Science Max', 'Checker Welt', 'C’est pas sorcier', 'Why & Wow? – Română'], channels: ['Maddie Moate', 'SciShow Kids', 'Crash Course Kids', 'Atenție, cad mere!'],
    words: /\b(?:how|why|made|make|works?|machines?|factory|factories|engines?|inventions?|inventors?|build|built|cum|ce|de ce|fabric\w*|masin\w*|motor\w*|invent\w*)\b/ }
];
const VIDEO_AGES = { aAeBbNTAZEI: [3, 6], XIBlVNtzymU: [5, 10], OHuLbRmaz_s: [5, 10], 'JjsrY-hL30o': [5, 10], yDtxtOhDKis: [5, 10], oDwf5ByWmPA: [6, 12] };
const NOISE = { name: 'White noise', icon: '🌧️', q: '', own: true, page: 'sounds' }; // a page of its own, only with a child under 3
const MISSIONS = { name: 'Today I am…', icon: '🚀', q: '', own: true, page: 'jobs' }; // also a page of its own, see jobs.js
const MUSIC = { name: 'Kingdom of music', icon: '🎻', q: '', own: true, page: 'music' }; // and this one, see music.js
const LULLABIES = TOPICS.find(t => t.keepPlaying); // right after white noise when a child under 3 is watching
const DOC_SEARCH = 'documentare pentru copii în română';
const DOC_TOPIC = 'mood:docs'; // all themes; "mood:docs-space" is one of them

// Children's channels, from channels.js, and the kinds they are grouped by.
let CHANNELS = [];
let CHANNEL = new Map();
// The parent's own channels come first. joinChannels runs again whenever they change.
function joinChannels() {
  const own = S.myChannels.map(c => ({ ...c, title: c.name, lang: 'Added by you', about: '', mine: true, unmarked: true }));
  const ids = new Set(own.map(c => c.id));
  CHANNELS = [...own, ...(window.SHOO_CHANNELS || []).filter(c => !ids.has(c.id))];
  CHANNEL = new Map(CHANNELS.map(c => [c.id, c]));
  none = null;
}
let none = null; // whether no channel is checked, worked out when needed
const KINDS = { Songs: '🎵', Cartoons: '🎬', Stories: '📖', Christian: '🕊️', 'Arts and activities': '🎨', 'Letters and numbers': '🔤', Lessons: '🎒', 'Science and nature': '🔬', 'Curious facts': '💡' };

// The faces on the kids' screen. Each feeling mixes a search (q) with the newest videos of a few channels from channels.js.
// gentle: leaves out fast channels and titles about fights, tears or monsters. short: nothing longer than MOOD_SHORT.
// stop: the next video waits, even when it usually starts by itself. breathe: starts with the flower.
const MOODS = [
  { key: 'energy', name: 'Full of energy', face: '🤩', q: 'cântece pentru copii cu mișcare și dans', channels: ['Cosmic Kids Yoga', 'GoNoodle', 'Danny Go!', 'The Learning Station'] },
  { key: 'playful', name: 'Playful', face: '😆', q: 'ghicitori cu animale pentru copii', channels: ['Hey Duggee', 'Pocoyo România', 'Steve and Maggie', 'Turn & Learn'] },
  { key: 'curious', name: 'Curious', face: '🤔', q: 'de ce curiozități pentru copii', channels: ['SciShow Kids', 'Nat Geo Kids', 'Why & Wow? – Română', 'Fixiki', 'Academia lui Rio'] },
  { key: 'bored', name: 'Bored', face: '😒', q: 'activități creative lucru manual pentru copii', channels: ['Art for Kids Hub', 'Mister Maker', 'Super Simple Draw!', 'PitiClic'] },
  { key: 'sad', name: 'Sad', face: '😢', gentle: true, q: 'poveste despre prietenie pentru copii', channels: ['Little Bear', 'Sarah and Duck', 'Bobiță și Buburuză', 'Povești cu FLOvsDYA'] },
  { key: 'upset', name: 'Upset', face: '😤', gentle: true, breathe: true, q: 'calm down songs for kids', channels: [] },
  { key: 'worried', name: 'Worried', face: '😟', gentle: true, q: 'prima zi de grădiniță poveste pentru copii', channels: ['Purcelușa Peppa', 'Peppa Pig', 'Puffin Rock'] },
  { key: 'calm', name: 'Calm', face: '😌', gentle: true, q: 'pictăm și modelăm cu plastilină pentru copii', channels: ['Storyline Online', 'Poveștile Elenei', 'Super Simple Draw!', 'Monterey Bay Aquarium Kids'] },
  { key: 'sleepy', name: 'Sleepy', face: '😴', gentle: true, short: true, stop: true, q: 'poveste de noapte bună pentru copii', channels: ['Povești cu FLOvsDYA', 'Poveștile Elenei', 'Sarah and Duck'] }
];
const MOOD_SHORT = 20 * 60;
const NOT_GENTLE = /\b(?:fight\w*|battles?|cry(?:ing)?|cries|scream\w*|tantrums?|scary|spooky|monsters?|zombies?|ghosts?|witch\w*|halloween|ceart\w*|cert(?:a|at|uri)|batai\w*|plang\w*|tip(?:a|and|ete)|monstr\w*|fantom\w*|vrajito\w*|pele(?:a|as|an)|llora\w*|grit(?:a|os?)|fantasmas?|brujas?|litig\w*|piang\w*|mostr[oi]|streiten|streit|weint?|weinen|gespenst\w*|hexen?|disput\w*|pleur\w*|fantomes?|sorcieres?|veszeked\w*|sir(?:as|nak)|szorny\w*|kisertet\w*|boszorkany\w*)\b/;
function moodFits(mood, v) {
  if (mood.short && v.time > MOOD_SHORT) return false;
  return !mood.gentle || !((CHANNEL.get(v.channelId) || {}).fast || NOT_GENTLE.test(FD.normalize(v.title)));
}

// What the child likes, from hobbies.js. Up to MAX_LIKES hobbies, each with its own list of videos.
const GROUPS = window.SHOO_HOBBIES || [];
const HOBBIES = new Map(GROUPS.flatMap(g => g.hobbies).map(h => [h.name, h]));
const BIBLE = ['Church choir', 'Bible plays', 'Parables', 'Christmas and Easter plays', 'Bible verses', 'Bible stories']; // follow the Christian channels switch
const MAX_LIKES = 5;
const HOBBY_SEARCHES = new Set(GROUPS.flatMap(g => [g.q, ...g.hobbies.map(h => h.q)]));
const LIKES = 'likes:'; // instead of search words: "likes:" mixes all chosen hobbies, "likes:Chess" is one of them

// ---------- storage ----------

const store = {
  get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
  set(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { /* full */ }
    Object.keys(localStorage).filter(x => x.startsWith(PREFIX)).forEach(x => localStorage.removeItem(x));
    try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; }
  }
};
const OWN = { christianOnly: false, key: '', picks: [], topics: [], hobbies: [], channelChoice: {}, myChannels: [], kids: [], plans: {}, fitAge: true, agesOnly: false, allFit: false, videoAges: {}, calm: false, calmSet: { color: 80, warm: true, evening: true, soft: true, speed: 0.9, volume: 70, screen: true, gentle: true }, session: 0, bedtime: '', young: false, jobs: null, jobsWhenOff: false, music: null, musicWhenOff: false, christian: true, hiddenIds: [], fade: true, lang: 'en', watch: '', onlyKids: true, search: true, autoNext: true, finish: true, prize: '', prizeStars: 5, off: null, limit: 0, theme: '' };
function load(raw) {
  const { age = null, age2 = null, ...rest } = raw || {}; // versions 36 and 37 had one or two ages
  const kids = rest.kids || [age, age2].filter(a => a !== null).map((a, i) => ({ id: i + 1, age: a, here: true }));
  return { ...OWN, ...FD.withDefaults(rest), kids, calmSet: { ...OWN.calmSet, ...rest.calmSet } };
}
let S = load(store.get('settings'));
joinChannels();
// The page stays hidden until the texts are in the right language, see index.html.
setLanguage(S.lang).catch(() => {}).finally(() => document.documentElement.classList.remove('waiting'));
let matcher = FD.createMatcher(S);
const reasons = new Map(); // video id -> why it is hidden, so each video is checked once
let savedText = localStorage.getItem('settings');
function save() {
  store.set('settings', S);
  savedText = localStorage.getItem('settings');
  matcher = FD.createMatcher(S);
  joinChannels();
  reasons.clear();
  levelCache.clear();
}

// ---------- YouTube ----------

const BUILT_IN = String((window.SHOO || {}).youtubeKey || '').trim();
const youtubeKey = () => S.key || BUILT_IN;

class ApiError extends Error {}
async function api(path, params, key) {
  let r;
  try {
    r = await fetch('https://www.googleapis.com/youtube/v3/' + path + '?' + new URLSearchParams({ ...params, key: key || youtubeKey() }));
  } catch (e) { throw new ApiError('offline'); }
  const j = await r.json().catch(() => ({}));
  if (r.ok) return j;
  const reason = (j.error && j.error.errors && j.error.errors[0] && j.error.errors[0].reason) || '';
  throw new ApiError(r.status === 429 || /quota|rateLimit/i.test(reason) ? 'quota' : 'key');
}

const seconds = iso => {
  const m = /^P(?:(\d+)D)?T?(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/.exec(iso || '') || [];
  return (+m[1] || 0) * 86400 + (+m[2] || 0) * 3600 + (+m[3] || 0) * 60 + (+m[4] || 0);
};

// "fields" asks YouTube only for what the app uses, which makes the answer much smaller.
const FIELDS = 'items(id,snippet(title,channelTitle,channelId,tags,description,liveBroadcastContent,publishedAt,defaultAudioLanguage,defaultLanguage),contentDetails/duration,status(madeForKids,embeddable),statistics/viewCount)';
async function details(ids) {
  if (!ids.length) return [];
  const j = await api('videos', { part: 'snippet,contentDetails,status,statistics', id: ids.join(','), maxResults: 50, fields: FIELDS });
  const byId = new Map((j.items || []).map(v => [v.id, v]));
  return ids.map(id => byId.get(id)).filter(Boolean).map(v => {
    const time = seconds(v.contentDetails.duration);
    return {
      id: v.id,
      title: v.snippet.title,
      channel: v.snippet.channelTitle,
      channelId: v.snippet.channelId || '',
      keywords: v.snippet.tags || [],
      description: (v.snippet.description || '').slice(0, 1500),
      kids: !!v.status.madeForKids,
      time,
      views: +((v.statistics || {}).viewCount || 0),
      date: v.snippet.publishedAt || '',
      audio: v.snippet.defaultAudioLanguage || '', text: v.snippet.defaultLanguage || '',
      // Shorts and live streams are left out.
      ok: v.status.embeddable !== false && v.snippet.liveBroadcastContent === 'none' && time > 60
    };
  });
}

const feedKey = q => PREFIX + FD.normalize(q) + (speech() && !channelOf(q) ? '@' + speech() : ''); // each language has its own lists
const isFresh = list => !!list && Date.now() - list.at < DAY * (list.days || 1);
const running = new Map();

// One search costs one of the 100 free daily searches, so results are kept for a day.
function fetchList(q, more) {
  if (q.startsWith(LIKES)) return fetchLikes(q, more);
  const k = feedKey(q);
  const id = k + (more ? '+' : '');
  if (!running.has(id)) running.set(id, load1(k, q, more).finally(() => running.delete(id)));
  return running.get(id);
}
// Lists stay in memory while the app is open; the start of each one is also saved on the phone.
const feeds = new Map();
function savedFeed(q) {
  if (q.startsWith(LIKES)) return mixLikes(q);
  const k = feedKey(q);
  if (!feeds.has(k)) { const l = store.get(k); if (l) feeds.set(k, l); }
  return feeds.get(k) || null;
}
// Channels of the videos on screen whose other videos were not loaded yet.
const channelsLeft = list => [...new Set(list.videos.filter(v => v.ok && !why(v) && spoken(v)).map(v => v.channelId))]
  .filter(c => /^UC/.test(c) && !(list.used || []).includes(c));
const hasMore = list => 'more' in list ? list.more : !list.local && !!(list.next || channelsLeft(list).length);

async function searchPage(q, token) {
  const code = speech() || 'ro';
  const p = { part: 'id', type: 'video', videoEmbeddable: 'true', safeSearch: 'strict', maxResults: 50, q: await inLanguage(q, speech()), relevanceLanguage: code, regionCode: LANGUAGES[code].region, fields: 'nextPageToken,items/id/videoId' };
  if (token) p.pageToken = token;
  const r = await api('search', p);
  return { ids: (r.items || []).map(i => i.id.videoId).filter(Boolean), next: r.nextPageToken || '' };
}
// "channel:UC..." instead of search words means the newest videos of that channel. This doesn't count as a search.
const channelOf = q => (/^channel:(UC.+)$/.exec(q) || [])[1] || '';
async function uploadsPage(channel, token) {
  const p = { part: 'contentDetails', playlistId: 'UU' + channel.slice(2), maxResults: 50, fields: 'nextPageToken,items/contentDetails/videoId' };
  if (token) p.pageToken = token;
  const r = await api('playlistItems', p);
  return { ids: (r.items || []).map(i => i.contentDetails.videoId), next: r.nextPageToken || '' };
}
// A mood mixes its search with the newest videos of its channels: two from the search, one from the channels.
const QUIET = { key: 'quiet', calm: true }; // the calm channels
const moodOf = q => q === 'mood:quiet' ? QUIET : q.startsWith(AGE_TOPIC) ? { key: 'age', ages: [...q.slice(AGE_TOPIC.length)].map(Number) } : q.startsWith(DOC_TOPIC) ? docMood(q.slice(DOC_TOPIC.length + 1)) : MOODS.find(m => 'mood:' + m.key === q);
const docsShown = () => DOCS.filter(d => (!childLevels().length || childLevels().some(l => l >= d.from)) && !matcher.text(d.name) && !matcher.text(d.q));
function docMood(key) {
  const d = DOCS.find(x => x.key === key);
  const themes = d ? [d] : docsShown();
  return { key: 'docs', docs: true, each: d ? 25 : 8, first: themes.flatMap(x => x.videos || []), q: d ? d.q : DOC_SEARCH, channels: [...new Set(themes.flatMap(x => [...x.only, ...(d ? x.channels : x.channels.slice(0, 2))]))],
    fits: v => { const c = (CHANNEL.get(v.channelId) || {}).name, t = FD.normalize(v.title); return themes.some(x => x.only.includes(c) || x.words.test(t)); } };
}
// When few channels speak the chosen language, a search in that language fills the list.
const moodSearch = (mood, channels) => mood.q || (speech() && channels.length < 4 ? (mood.ages ? mood.ages.every(l => l > 2) ? DOC_SEARCH : TOPICS[0].q : '') : '');
async function moodPage(mood) {
  const channels = (mood.ages ? ageChannels(mood.ages) : CHANNELS.filter(c => (mood.calm ? c.calm : (mood.channels || []).includes(c.name)) && channelShown(c))).map(c => c.id);
  const [found, own] = await Promise.all([moodSearch(mood, channels) ? searchPage(moodSearch(mood, channels)) : { ids: [], next: '' }, channelPage(channels, mood.face ? 10 : mood.each)]);
  const ids = [...(mood.first || [])];
  const [x, y] = mood.docs ? [1, 2] : [2, 1]; // documentaries lean on their channels
  for (let a = 0, b = 0; a < found.ids.length || b < own.length;) ids.push(...found.ids.slice(a, a += x), ...own.slice(b, b += y));
  return { ids, next: found.next, used: channels, sure: new Set([...found.ids, ...ids.slice(0, (mood.first || []).length)]) };
}
// A channel's own videos don't count as a search.
async function channelPage(channels, each = 25) {
  const rows = await Promise.all(channels.map(c => api('playlistItems', { part: 'contentDetails', playlistId: 'UU' + c.slice(2), maxResults: each, fields: 'items/contentDetails/videoId' })
    .then(r => (r.items || []).map(i => i.contentDetails.videoId), e => { if (e.message === 'offline') throw e; return []; })));
  const ids = [];
  for (let n = 0; n < 25; n++) rows.forEach(r => { if (r[n]) ids.push(r[n]); }); // mix the channels
  return ids;
}

// Chosen hobbies that the parent's filter allows.
const hobbyShown = h => (S.christian || !BIBLE.includes(h.name)) && !matcher.text(h.name) && !matcher.text(h.q) && !matcher.text(h.ro);
// A child who likes the piano wants to hear and see it. Videos that teach how to play are left out of the music hobbies.
const TEACHING = /\b(?:tutorial\w*|how to play|cum (?:sa|se) cant\w*|sheet music|partitur\w*|chords?|acord\w*|synthesia|incepator\w*|beginners?|curs|cursuri|cover|play along)\b/;
const LESSON = /\b(?:lessons?|lecti\w*|invata\w* (?:sa cant\w*|pianul|chitara|vioara))\b/;
function teaches(v) {
  const t = FD.normalize(v.title);
  return TEACHING.test(t) || (LESSON.test(t) && !/\b(?:cartoons?|episode|desene|masha|george|peppa|paddington)\b/.test(t) && (CHANNEL.get(v.channelId) || {}).cat !== 'Cartoons');
}
const forHobby = (h, v) => h.group !== 'Music' || !teaches(v);
const likes = () => S.hobbies.map(n => HOBBIES.get(n)).filter(h => h && hobbyShown(h));
// Many hobbies have few videos marked for children, so the group's own search fills the gaps.
const groupOf = h => GROUPS.find(g => g.name === h.group);
const fewVideos = (h, list) => !!list && visible(list).filter(v => forHobby(h, v)).length < 6;
const sourcesOf = h => [h.q, ...(fewVideos(h, savedFeed(h.q)) ? [groupOf(h).q] : [])];

// One video from each hobby in turn. Videos already on screen keep their place.
const mixed = new Map();
const chosenIn = q => likes().filter(h => q === LIKES || q === LIKES + h.name);
function mixLikes(q) {
  const chosen = chosenIn(q);
  const rows = chosen.map(h => sourcesOf(h).map(savedFeed).filter(Boolean));
  const lists = rows.flat();
  if (!lists.length) return null;
  const key = speech() + chosen.map(h => h.name).join('|') + '|' + lists.map(l => l.at).join('|');
  const old = mixed.get(q);
  const videos = old && old.key === key ? [...old.videos] : [];
  const have = new Set(videos.map(v => v.id));
  const left = rows.map((r, i) => r.flatMap(l => l.videos.filter(v => v.ok && !why(v) && spoken(v) && forHobby(chosen[i], v))));
  for (let n = 0; left.some(r => n < r.length); n++) left.forEach(r => { if (r[n] && !have.has(r[n].id)) { have.add(r[n].id); videos.push(r[n]); } });
  mixed.set(q, { key, videos });
  const complete = rows.every(r => r.length && r.every(isFresh));
  return { at: complete ? Date.now() : 0, videos, more: lists.some(hasMore) };
}
async function loadHobby(h, more) {
  const results = [];
  for (const q of sourcesOf(h)) {
    const old = savedFeed(q);
    if (!more || (old && hasMore(old))) results.push(await fetchList(q, more));
  }
  const extra = groupOf(h).q;
  if (!more && fewVideos(h, savedFeed(h.q)) && !savedFeed(extra)) results.push(await fetchList(extra));
  return results;
}
async function fetchLikes(q, more) {
  const done = await Promise.allSettled(chosenIn(q).map(h => loadHobby(h, more)));
  const list = mixLikes(q);
  const failed = done.find(d => d.status === 'rejected');
  if (failed && (!list || !list.videos.length || more)) throw failed.reason;
  return list || { at: Date.now(), videos: [], more: false };
}

async function load1(k, q, more) {
  const old = savedFeed(q);
  if (more && !(old && hasMore(old))) return old;
  if (!more && isFresh(old)) return old;
  const list = more ? { ...old, used: [...(old.used || [])] } : { at: Date.now(), next: '', used: channelOf(q) ? [channelOf(q)] : [], videos: [] };
  if (HOBBY_SEARCHES.has(q)) list.days = 3; // hobbies change slowly, and this saves searches
  if (speech()) list.days = 3; // every language has searches of its own, so its lists are kept longer
  const docs = q.startsWith(DOC_TOPIC) && moodOf(q);
  if (docs) list.days = 3; // new documentaries are rare
  const feeling = MOODS.find(m => 'mood:' + m.key === q);
  if (feeling) list.days = 3; // nine feelings, and searches are few
  const channels = more && !docs ? channelsLeft(old).slice(0, 4) : [];
  let ids, sure;
  if (channels.length) {
    ids = await channelPage(channels);
    list.used.push(...channels);
  } else {
    const mood = moodOf(q);
    const r = await (channelOf(q) ? uploadsPage(channelOf(q), list.next) : !mood ? searchPage(q, list.next) : more ? searchPage(moodSearch(mood, []), list.next) : moodPage(mood));
    ids = r.ids;
    sure = r.sure;
    if (r.used) list.used.push(...r.used);
    list.next = r.next;
  }
  const have = new Set(list.videos.map(v => v.id));
  ids = [...new Set(ids)].filter(id => !have.has(id));
  const parts = [];
  for (let n = 0; n < ids.length; n += 50) parts.push(details(ids.slice(n, n + 50)));
  let videos = (await Promise.all(parts)).flat();
  if (docs) {
    if (sure) videos = videos.filter(v => sure.has(v.id) || docs.fits(v)); // what the search found stays
    list.more = !!list.next; // only the search goes on, other videos of a channel may be about anything
  }
  if (feeling) videos = videos.filter(v => moodFits(feeling, v));
  list.videos = [...list.videos, ...videos];
  feeds.set(k, list);
  store.set(k, { ...list, videos: list.videos.slice(0, 120) });
  return list;
}

// Why a video is hidden, or '' if it may be shown.
function why(v) {
  if (v.mission) return missionOff(v);
  if (!reasons.has(v.id)) reasons.set(v.id, reasonFor(v));
  return reasons.get(v.id);
}
function reasonFor(v) {
  if (S.hiddenIds.some(h => h.id === v.id)) return 'hidden by you';
  if (matcher.allowed(v.id) || isPicked(v.id)) return '';
  const listed = CHANNEL.get(v.channelId);
  if (listed && channelOff(listed)) return channelOff(listed);
  const r = matcher.video({ ...v, handle: '' });
  if (r) return r;
  const other = wrongAge(v);
  if (other) return other;
  if (S.onlyKids && !v.kids && !(listed && listed.unmarked) && !VIDEO_AGES[v.id]) return 'not marked "made for kids"';
  return '';
}
const isPicked = id => S.picks.some(p => p.id === id);
const visible = list => list.videos.filter(v => v.ok && !why(v) && spoken(v));

// ---------- the language of the videos ----------

// Children tap a greeting on Home and see only videos in that language. A second tap takes it back. '' is all languages.
// With all languages, searches are in Romanian, or in the language of the app when it is another one.
const speech = () => S.watch || (['en', 'ro'].includes(S.lang) ? '' : S.lang);
const languageCode = name => Object.keys(LANGUAGES).find(c => LANGUAGES[c].name === name) || (name ? 'other' : '');
// The searches above are written once. lang/xx.js has them in the other languages.
async function inLanguage(q, code) {
  if (!code) return q;
  const l = await loadLanguage(code).catch(() => null);
  if (!l) return q;
  if (l.search[q]) return l.search[q];
  const g = GROUPS.find(x => x.q === q), h = [...HOBBIES.values()].find(x => x.q === q);
  if (!g && !h) return q; // typed by someone
  if (code === 'ro' && !(h && h.ro)) return q;
  const name = (h || g).name;
  return (l.text && l.text[name] || name) + ' ' + l.forKids;
}
// Small words that give a title's language away, for videos that don't say it.
const SMALL_WORDS = {
  en: /\b(?:the|and|for|kids|with|how|of|songs?|full episodes?|story|stories|learn|what|english|nursery|cartoons?)\b/g,
  ro: /\b(?:si|pentru|copii\w*|cantece\w*|desene|animate|povest\w*|lectia|invatam|din|este|sunt|roman[ae]\w*|episodul|gradinita|sezonul)\b/g,
  es: /\b(?:el|los|las|para|ninos|con|del|y|cancion\w*|cuentos?|dibujos|espanol\w*|aprende\w*|capitulos?|infantiles)\b/g,
  it: /\b(?:il|gli|per|bambini|della|delle|dei|canzon\w*|cartoni|animati|stori[ae]|italian\w*|che|impara\w*|episodio|favol\w*|fiab\w*)\b/g,
  de: /\b(?:der|die|das|und|fur|kinder\w*|mit|lieder|geschichten?|deutsch\w*|ist|ein|eine|folgen?|wir|marchen|ganze)\b/g,
  fr: /\b(?:le|les|pour|enfants|et|des|du|avec|chansons?|comptines?|dessins?|histoires?|francais\w*|une|apprendre|episode complet)\b/g,
  hu: /\b(?:egy|mes[ek]\w*|gyerek\w*|gyermek\w*|magyar\w*|resz|teljes|dalok|rajzfilm\w*|hogyan|nekunk|ovis\w*)\b/g,
  other: /\b(?:criancas|desenhos?|portugues\w*|nao|dos|uma|infantis|historinhas?|cocuk\w*|dla|dzieci|bajk\w*)\b/g
};
const tongues = new Map();
function languageOf(v) { // a code, '*' for a video without words, or '' when nobody knows
  if (!tongues.has(v.id)) tongues.set(v.id, guessLanguage(v));
  return tongues.get(v.id);
}
function guessLanguage(v) {
  const listed = CHANNEL.get(v.channelId);
  if (listed && !listed.mine) return languageCode(listed.lang);
  const code = x => x === 'zxx' ? '*' : x in LANGUAGES ? x : x ? 'other' : '';
  const said = code(String(v.audio || '').toLowerCase().split('-')[0]);
  if (said) return said;
  if (/[\p{Script=Cyrillic}\p{Script=Arabic}\p{Script=Devanagari}\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}\p{Script=Thai}\p{Script=Hebrew}\p{Script=Greek}]/u.test(v.title)) return 'other';
  const letter = Object.entries({ ro: /[ășşțţ]/i, es: /[ñ¿¡]/i, de: /ß/, hu: /[őű]/i }).find(x => x[1].test(v.title)); // letters that only one of them has
  if (letter) return letter[0];
  const t = FD.normalize(v.title);
  const found = Object.entries(SMALL_WORDS).map(([c, words]) => [c, (t.match(words) || []).length]).sort((a, b) => b[1] - a[1]);
  if (found[0][1] > found[1][1]) return found[0][0];
  return code(String(v.text || '').toLowerCase().split('-')[0]);
}
const spoken = v => !S.watch || ['', '*', S.watch].includes(languageOf(v));
const speaks = c => !S.watch || c.mine || languageCode(c.lang) === S.watch;
function drawTongues() {
  $('#hellos').replaceChildren(...['', ...Object.keys(LANGUAGES)].map(code => {
    const l = LANGUAGES[code];
    const b = el('button', { onclick: () => setWatch(S.watch === code ? '' : code) },
      el('b', l ? { textContent: l.hello, lang: code, translate: false } : { textContent: '🌍 All' }), el('small', l ? { textContent: l.own, lang: code, translate: false } : { textContent: 'languages' }));
    b.setAttribute('aria-pressed', String(S.watch === code));
    return b;
  }));
}
function setWatch(code) {
  const left = $('#hellos').scrollLeft;
  const at = [...$('#hellos').children].indexOf(document.activeElement);
  S.watch = code;
  save();
  listAges = null;
  drawTongues();
  $('#hellos').scrollLeft = left;
  ($('#hellos').children[at] || $('#hellos [aria-pressed=true]')).focus({ preventScroll: true });
  render();
}

// ---------- screens ----------

const VIEWS = ['home', 'find', 'breathe', 'sounds', 'likes', 'jobs', 'music', 'watch', 'timeup', 'parent', 'settings', 'stats', 'channels', 'calm', 'pick', 'jobset', 'musicset', 'setup'];
const FOR_PARENTS = ['parent', 'settings', 'stats', 'channels', 'calm', 'pick', 'jobset', 'musicset'];
const places = { home: 0, pick: 0, parent: 0, jobs: 0, jobset: 0, music: 0, musicset: 0 }; // scroll positions, to come back to the same spot
history.scrollRestoration = 'manual';
let unlocked = false; // the PIN was entered and the parent has not gone back to the kids' screen
function show(name) {
  if (name === 'home' || name === 'find' || name === 'jobs' || name === 'music' || name === 'setup') unlocked = false;
  if (['home', 'find', 'breathe', 'likes', 'watch'].includes(name) && stopReason()) name = 'timeup';
  if (name === 'jobs' && !jobsOpen()) name = jobsStop() ? 'timeup' : 'home';
  if (name === 'music' && !musicOpen()) name = musicStop() ? 'timeup' : 'home';
  if (name === 'timeup') drawStop();
  if (name !== 'music') quiet();
  if (name !== 'breathe') stopBreathing();
  if (name !== 'sounds') stopSound();
  VIEWS.forEach(v => { $('#' + v).hidden = v !== name; });
  if (name !== 'watch') { stop(); setFull(false); if ($('#hide-box').open) $('#hide-box').close(); }
  if (name === 'parent' || name === 'settings') $('#toast').hidden = true;
  $('#to-settings').hidden = !unlocked;
  $('#panel').hidden = !unlocked;
  $('#lock').hidden = unlocked;
  $('#pin').value = $('#pin-msg').textContent = '';
}
function go(name) {
  const from = VIEWS.find(v => !$('#' + v).hidden);
  if (from in places) places[from] = scrollY;
  history.pushState({ v: name }, '');
  show(name);
  scrollTo(0, 0);
}
addEventListener('popstate', e => {
  const v = (e.state && e.state.v) || 'home';
  if (!youtubeKey() || !S.pin) return;
  if (FOR_PARENTS.includes(v)) {
    show(unlocked ? v : 'parent');
    if (unlocked && v === 'parent') drawPanel();
    if (unlocked && v === 'settings') drawSettings();
    if (unlocked && v === 'stats') drawStats();
    if (unlocked && v === 'channels') drawChannels();
    if (unlocked && v === 'calm') drawCalm();
    if (unlocked && v === 'jobset') drawJobSet();
    if (unlocked && v === 'musicset') drawMusicSet();
    if (unlocked && v === 'pick') repaintPicks();
    scrollTo(0, unlocked && places[v] || 0);
    return;
  }
  if (v === 'jobs') {
    const next = afterVideo; // the step that comes after the video
    afterVideo = null;
    if (next) history.replaceState(next, '');
    show('jobs');
    if ($('#jobs').hidden) { if (!$('#home').hidden) render(); return; }
    drawJobs(next || e.state);
    scrollTo(0, next || e.state.job ? 0 : places.jobs);
    return;
  }
  if (v === 'music') {
    show('music');
    if ($('#music').hidden) { if (!$('#home').hidden) render(); return; }
    drawMusic(e.state);
    scrollTo(0, e.state.at ? 0 : places.music);
    return;
  }
  if (v === 'watch' && kidsVideo && !why(kidsVideo.v)) { // back from Parents to the video that was playing
    unlocked = false;
    show('watch');
    if (!$('#watch').hidden) play(kidsVideo.v, kidsVideo.list, kidsVideo.at);
    return;
  }
  show(v === 'watch' ? 'home' : v);
  if ($('#home').hidden) return;
  fixTopic();
  if (topic >= 0 && topics()[topic].directory) { // between the channel list and one channel
    const q = e.state && e.state.channel ? 'channel:' + e.state.channel : '';
    if (q !== query) {
      query = q;
      render();
      scrollTo(0, q ? 0 : listPlace);
      return;
    }
  }
  if (drawn === signature()) scrollTo(0, places.home); // same list as before, back to the same spot
  else { scrollTo(0, 0); render(); }
});
document.querySelectorAll('[data-back]').forEach(b => b.addEventListener('click', () => history.back()));

function el(tag, props, ...kids) {
  const e = Object.assign(document.createElement(tag), props || {});
  e.append(...kids);
  return e;
}

// ---------- home ----------

let query = '';    // what is on screen
let topic = 0;     // chosen topic, -1 for a search
let current = [];  // videos on screen
let turn = 0;
let drawn = '';    // what the list was drawn from
const signature = () => topic + '|' + query + '|' + JSON.stringify({ ...S, theme: 0 });

const topics = () => withMissions([...(hasBaby() ? [NOISE, LULLABIES] : []), ...(S.picks.length ? [{ name: 'Picked for you', icon: '❤️', q: '', picks: true }] : []),
  ...(S.calm && CHANNELS.some(c => c.calm && channelShown(c)) ? [{ name: 'Calm cartoons', icon: '🍃', q: 'mood:quiet', own: true }] : []),
  ...(childLevels().length ? [{ name: 'For your age', icon: '🎈', q: AGE_TOPIC + childLevels().join(''), own: true }] : []),
  ...(likes().length && !onlyBabies() ? [{ name: 'I like', icon: '💛', q: LIKES, likes: true }] : []), ...ageTopics().filter(t => t !== LULLABIES || !hasBaby()), ...S.topics.map(t => ({ name: t, icon: '⭐', q: t })),
  ...MOODS.map(m => ({ ...m, q: 'mood:' + m.key, mood: true }))]); // moods come last and have faces instead of buttons
// The missions and the music come second and third, right after the topic that Home opens with.
function withMissions(list) {
  list.splice(list.findIndex(t => !t.page && t !== LULLABIES) + 1, 0, ...(jobsOn() ? [MISSIONS] : []), ...(musicOn() ? [MUSIC] : []));
  return list;
}
const firstTopic = () => topics().findIndex(t => !t.page && t !== LULLABIES); // Home opens with this one, not with sleep
// Topics that are only for younger children go away, and older ones get their own.
function ageTopics() {
  const child = childLevels();
  if (!child.length) return TOPICS;
  return [...TOPICS.filter(t => child[0] <= (t.upTo === undefined ? 3 : t.upTo) && !(t.docs && child.every(l => l === t.not))), ...OLDER.filter(t => child.some(l => t.levels.includes(l)))];
}


function drawChips() {
  const key = topics().map(t => t.name).join('|');
  const box = $('#chips');
  if (box.dataset.key !== key) {
    box.dataset.key = key;
    box.replaceChildren(...topics().filter(t => !t.mood).map((t, i) => el('button', { textContent: t.icon + ' ' + t.name, onclick: () => openTopic(i) })));
    box.scrollLeft = 0;
  }
  [...box.children].forEach((b, i) => b.setAttribute('aria-current', String(i === topic)));
  drawTongues();
  drawMoods();
  drawLikes();
  drawHomeAge();
  $('#free-now').hidden = !store.get('wasOff') || isOff(today());
  applyCalm(); // the pictures in the lists too
  $('#to-search').hidden = !S.search;
  $('#bar-form').classList.toggle('off', !S.search);
  $('#bar-in').value = topic < 0 ? query : '';
}

// ---------- what the child likes ----------

const plain = t => t.q && !t.mood && !t.likes && !t.own; // topics that are an ordinary search
function drawLikes() {
  const on = topic >= 0 && topics()[topic];
  const chosen = likes();
  $('#ask-likes').hidden = !on || !!on.directory || !!on.mood || !!chosen.length || onlyBabies();
  $('#my-likes').hidden = !(on && on.likes);
  $('#themes-row').hidden = !(on && on.docs);
  if (on && on.docs) drawDocs();
  if (!(on && on.likes)) return;
  const pill = (text, q) => {
    const b = el('button', { className: 'pill', textContent: text, onclick: () => { query = q; render(); } });
    b.setAttribute('aria-pressed', String(query === q));
    return b;
  };
  $('#my-likes').replaceChildren(...(chosen.length > 1 ? [pill('All', LIKES)] : []),
    ...chosen.map(h => pill(h.face + ' ' + h.name, chosen.length > 1 ? LIKES + h.name : LIKES)),
    el('button', { className: 'pill change', textContent: '✏️ Change', onclick: askLikes }), el('button', { className: 'pill clear', textContent: 'Clear', onclick: clearLikes }));
}
function drawDocs() {
  const pill = (text, q) => {
    const b = el('button', { className: 'pill', textContent: text, onclick: () => { query = q; scrollTo(0, 0); render(); } });
    b.setAttribute('aria-pressed', String(query === q));
    return b;
  };
  const row = $('#themes-row'), left = row.scrollLeft;
  row.replaceChildren(pill('All', DOC_TOPIC), ...docsShown().map(d => pill(d.face + ' ' + d.name, DOC_TOPIC + '-' + d.key)));
  row.scrollLeft = left;
}
// One button takes out every hobby; Undo brings them back.
function clearLikes() {
  const before = S.hobbies;
  const set = list => {
    S.hobbies = list;
    save();
    openLikes();
    if ($('#likes').hidden) render();
    else markHobbies();
  };
  set([]);
  toast('Hobbies cleared.', 'Undo', () => set(before));
}
// Home opens with the chosen hobbies, or with the first topic when there are none.
function openLikes() {
  topic = Math.max(firstTopic(), topics().findIndex(t => t.likes));
  query = topics()[topic].q;
  places.home = 0;
}
function askLikes() {
  go('likes');
  drawHobbies();
}
function drawHobbies() {
  const tile = name => {
    const h = HOBBIES.get(name);
    const b = el('button', { className: 'hobby', onclick: () => pickHobby(name) }, el('span', { textContent: h.face, ariaHidden: 'true' }), h.name);
    b.dataset.hobby = name;
    return b;
  };
  const fold = (face, name, names, open) => {
    const shown = names.filter(n => hobbyShown(HOBBIES.get(n)));
    const d = el('details', { className: 'group', open: !!open }, el('summary', {}, el('span', { textContent: face, ariaHidden: 'true' }), name),
      el('div', { className: 'hobbies' }, ...shown.map(tile)));
    d.hidden = !shown.length;
    return d;
  };
  $('#groups').replaceChildren(fold('⭐', 'Start here', window.SHOO_FIRST || [], true),
    ...GROUPS.map(g => fold(g.face, g.name, g.hobbies.map(h => h.name))));
  markHobbies();
}
function markHobbies() {
  document.querySelectorAll('[data-hobby]').forEach(b => b.setAttribute('aria-pressed', String(S.hobbies.includes(b.dataset.hobby))));
  const n = likes().length;
  $('#likes-clear').hidden = !n;
  $('#likes-done').disabled = !n;
  $('#likes-done').textContent = n ? 'Show my videos' : 'Choose something you like';
  $('#likes-mine').textContent = likes().map(h => h.face).join(' ');
}
function pickHobby(name) {
  const allowed = likes().map(h => h.name); // also drops hobbies that a parent hid later
  if (allowed.includes(name)) S.hobbies = allowed.filter(n => n !== name);
  else if (allowed.length >= MAX_LIKES) { toast('You can choose ' + MAX_LIKES + '. Tap one to take it out.'); return; }
  else S.hobbies = [...allowed, name];
  save();
  openLikes();
  markHobbies();
}
$('#ask-likes').addEventListener('click', askLikes);
$('#likes-clear').addEventListener('click', clearLikes);
$('#likes-done').addEventListener('click', () => { $('#toast').hidden = true; history.back(); });

// Home says for which age the videos are. A tap leads to the parents' page, behind the PIN.
$('#free-now button').addEventListener('click', () => { store.set('wasOff', false); $('#free-now').hidden = true; });
function drawHomeAge() {
  const ages = S.fitAge ? childAges() : []; // youngest first
  const short = a => a ? String(a) : 'under 1';
  const all = ages.map(short).join(', ');
  $('#home-age').textContent = !ages.length ? 'All ages' : ages.length === 1 ? ages[0] ? 'Age ' + ages[0] : 'Under 1' : ages.length === 2 ? 'Ages ' + ages.join(', ') : 'Ages ' + ages[0] + '–' + ages[ages.length - 1];
  $('#home-age').setAttribute('aria-label', 'Videos for ' + (ages.length ? 'age ' + all : 'all ages') + '. Parents can change it.');
}
function drawMoods() {
  const on = topic >= 0 && topics()[topic];
  $('#moods').hidden = !on || !!on.directory || onlyBabies();
  $('#faces').replaceChildren(...MOODS.map(m => {
    const b = el('button', { onclick: () => on.key === m.key ? leaveMood() : openMood(m) }, el('span', { textContent: m.face, ariaHidden: 'true' }), m.name);
    b.setAttribute('aria-pressed', String(on.key === m.key));
    b.dataset.mood = m.key;
    return b;
  }));
}
// The feeling is kept only while the app is open: no record, no statistics.
let beforeMood = ''; // the topic to go back to
function openMood(m) {
  const on = topic >= 0 && topics()[topic];
  if (!on || !on.mood) beforeMood = on ? on.name : '';
  if (m.breathe) { go('breathe'); breathe(); }
  else { openTopic(topics().findIndex(t => t.key === m.key)); showMood(); }
}
// The faces move to the top, so the first video for them is on the screen too.
const showMood = () => scrollTo(0, scrollY + $('#moods').getBoundingClientRect().top - $('#chips').offsetHeight);
// A tap on the chosen face takes it back.
function leaveMood() {
  const back = topics().findIndex(t => t.name === beforeMood && !t.mood && !t.page);
  const y = scrollY;
  openTopic(back < 0 ? firstTopic() : back);
  scrollTo(0, y);
}

// One video at random, from the feelings that are always welcome. In the evening and in calm mode, only quiet ones.
const quietNow = () => { const h = new Date().getHours(); return S.calm || h >= 19 || h < 6; };
const SURPRISES = 60; // the last ones don't come again
$('#surprise').addEventListener('click', async () => {
  const button = $('#surprise');
  if (button.disabled) return;
  button.disabled = true;
  const lately = store.get('surprised') || [], all = [];
  for (const key of shuffle(quietNow() ? ['calm', 'sleepy'] : ['energy', 'playful', 'curious', 'bored', 'calm'])) {
    const list = await fetchList('mood:' + key).catch(() => null);
    if (!list) continue;
    all.push(...visible(list));
    if (all.some(v => !lately.includes(v.id))) break;
  }
  button.disabled = false;
  if ($('#home').hidden) return; // the child went somewhere else meanwhile
  const ids = new Set(), some = shuffle(all.filter(v => !ids.has(v.id) && ids.add(v.id)));
  const mix = [...some.filter(v => !lately.includes(v.id)), ...some.filter(v => lately.includes(v.id))];
  if (!mix.length) { toast('No videos here now. Try another feeling.'); return; }
  store.set('surprised', [mix[0].id, ...lately.filter(id => id !== mix[0].id)].slice(0, SURPRISES));
  mix.waits = quietNow();
  play(mix[0], mix);
});

// One minute of slow breathing. Each breath colours one petal.
const BREATHS = 6, IN = 4000, OUT = 6000;
let breath = 0; // timer
function stopBreathing() { clearTimeout(breath); }
function breathe() {
  stopBreathing();
  const flower = $('#flower');
  const petals = [...flower.querySelectorAll('.petal')];
  petals.forEach(p => { p.style.fill = ''; });
  $('#breathe-done').hidden = true;
  flower.className.baseVal = '';
  let n = 0;
  const inhale = () => {
    if (n === BREATHS) {
      flower.className.baseVal = 'in';
      $('#breathe-say').textContent = 'Well done!';
      $('#breathe-done').hidden = false;
      return;
    }
    $('#breathe-say').textContent = 'Smell the flower';
    flower.className.baseVal = 'in';
    breath = setTimeout(() => {
      $('#breathe-say').textContent = 'Blow softly';
      flower.className.baseVal = 'out';
      petals[n].style.fill = COLORS[n];
      n++;
      breath = setTimeout(inhale, OUT);
    }, IN);
  };
  $('#breathe-say').textContent = 'Breathe with the flower';
  breath = setTimeout(inhale, 1500);
}
$('#breathe-again').addEventListener('click', breathe);
$('#breathe-next').addEventListener('click', () => {
  topic = topics().findIndex(t => t.breathe);
  query = topics()[topic].q;
  places.home = 0;
  history.back(); // returns to home, which draws the songs
});

function openTopic(i) {
  const own = topics()[i].page;
  if (own) { if (own === 'jobs') openJobs(); else if (own === 'music') openMusic(); else openSounds(); return; }
  if (history.state && history.state.channel) history.replaceState({ v: 'home' }, '');
  topic = i;
  query = topics()[i].q;
  scrollTo(0, 0);
  render();
}

function say(text) {
  $('#note').textContent = text || '';
  $('#note').hidden = !text;
}
const MESSAGES = {
  offline: 'No internet. Check the connection and try again.',
  quota: "Today's searches are used up. New ones come tomorrow. Topics you opened before still work.",
  key: 'YouTube did not accept the key. A parent can change it in settings.'
};

// ---------- ages ----------

// The parent enters exact ages. Videos are sorted into four age groups, and one video can be in several.
const LEVELS = [
  { from: 0, to: 2, name: 'Under 3', what: 'Songs, simple pictures and first words. Also white noise for sleep: rain, waves, heartbeat and soft ASMR sounds.' },
  { from: 3, to: 5, name: '3–5', what: 'Songs, simple stories, animals, letters and numbers.' },
  { from: 6, to: 8, name: '6–8', what: 'Experiments, mini documentaries and stories with more detail.' },
  { from: 9, to: 12, name: '9–12', what: 'Longer documentaries: history, space, the human body and why things happen.' }
];
const levelOf = age => LEVELS.findIndex(l => age <= l.to);
const party = () => S.kids.filter(k => k.here); // the children watching now
const childAges = () => party().map(k => k.age).sort((a, b) => a - b);
// The youngest child from two years up decides the time, the breaks and calm mode.
const lead = () => [...party()].sort((a, b) => (a.age < 2) - (b.age < 2) || a.age - b.age)[0];
// Groups of the children that watch here. Empty when no age is set or the parent turned it off.
const childLevels = () => S.fitAge ? [...new Set(childAges().filter((a, i, all) => a >= 2 || all.every(b => b < 2)).map(levelOf))].sort() : [];
// A group counts when at least half of its years fit. Two-year-olds count as "under 3".
const levelsBetween = (from, to) => LEVELS.map((l, i) => i).filter(i => i ? Math.min(to, LEVELS[i].to) - Math.max(from, LEVELS[i].from) + 1 >= 2 : from <= 2);
function channelLevels(c) { // null when a parent added it without an age
  if (!c.age) return null;
  const [from, end] = c.age.match(/\d+/g).map(Number);
  const to = end || (from < 9 ? from + 6 : 99); // "5+"
  const all = levelsBetween(from, to);
  // Under 3 is a small selection: songs, calm cartoons and channels made only for little ones.
  const tiny = to <= 5 || c.calm || (to <= 8 && (c.cat === 'Songs' || /\bsongs\b/i.test(c.about)));
  return tiny ? all : all.filter(i => i);
}

// Ages written in the title, or after "ages", "for" or "pentru" in the description.
const SPAN = '(\\d{1,2})\\s*(?:-|–|—|to|and|la|și|si)\\s*(\\d{1,2})';
const IN_TITLE = [new RegExp('\\b(?:ages?|aged|v[âa]rst[ae])\\s*:?\\s*' + SPAN, 'i'), new RegExp('\\b' + SPAN + '\\s*(?:de\\s+)?(?:ani|years?|yrs?|year[- ]olds?)\\b(?!\\s*(?:ago|în urmă|in urma))', 'i')];
const IN_TEXT = [IN_TITLE[0], new RegExp('\\b(?:for|pentru|copii)\\b[^.\\n]{0,40}?' + SPAN + '\\s*(?:ani|years?|yrs?|year[- ]olds?)\\b', 'i')];
const spread = (from, to) => { const l = levelsBetween(from, to); return l.length ? l : [...new Set([from, Math.min(to, 12)].map(levelOf))]; };
function writtenAges(v) {
  for (const [text, rules] of [[v.title, IN_TITLE], [v.description || '', IN_TEXT]]) {
    for (const r of rules) {
      const m = r.exec(text);
      if (m && +m[1] <= 12 && +m[2] <= 18 && +m[1] < +m[2]) return spread(+m[1], +m[2]);
    }
  }
  const one = /\b(?:ages?|for|pentru copii de)\s+(\d{1,2})(?:\s*\+|[- ]years?[- ]olds?\b|\s*ani\b)/i.exec(v.title) || /\b(?:de la|peste|over)\s+(\d{1,2})\s*(?:ani|years)\b/i.exec(v.title);
  if (one && +one[1] <= 12) return /\+|de la|peste|over/i.test(one[0]) ? spread(+one[1], +one[1] + 6) : [levelOf(+one[1])];
  const t = FD.normalize(v.title);
  const grade = /\bgrades? (\d)\b/.exec(t) || /\b(\d)(?:st|nd|rd|th) grade\b/.exec(t);
  if (grade) return [+grade[1] <= 3 ? 2 : 3];
  if (/\bclasa (?:pregatitoare|0|i|1|a ii a|a 2 a|ii)\b/.test(t)) return [2];
  if (/\bclasa (?:a )?(?:iii|iv|v|vi|3|4|5|6)\b/.test(t)) return [3];
  if (/\b(?:primele cuvinte|first words|baby sensory)\b/.test(t)) return [0];
  if (/\b(?:toddlers?|bebelus\w*)\b/.test(t)) return [0, 1];
  if (/\b(?:prescolar\w*|gradinit\w*|preschool\w*|kindergarten)\b/.test(t)) return [1];
  return null;
}

// What the title is about. Used for factual channels and for channels that are not in the list.
const HARD = /\b(?:secet\w*|drought|clima\w*|climate|incalzirea globala|global warming|poluar\w*|pollution|razboi\w*|war|wars|revoluti\w*|revolution|imperiu\w*|empire|econom\w*|adn|dna|chimi\w*|chemistry|algebra|ecosistem\w*|ecosystems?|extinct\w*|disparitie)\b/;
const DEEP = /\b(?:istori\w*|history|ancient|antic\w*|spatiu\w*|spatial\w*|outer space|nasa|galaxi\w*|galaxy|galaxies|planet\w*|sistemul solar|solar system|black holes?|corpul uman|human body|creier\w*|brain|celul\w*|cells?|vulcan\w*|volcano\w*|geografi\w*|geography|documentar\w*|documentary)\b/;
const TRY = /\b(?:experiment\w*|experient\w*|science|stiinta)\b/;
const BEASTS = /\b(?:animal\w*|giraf\w*|giraffes?|elefan\w*|elephants?|urs\w*|bears?|lei|leu\w*|lions?|pisic\w*|cats?|cain\w*|caini\w*|dogs?|pasari\w*|birds?|pesti\w*|fish|delfin\w*|dolphins?|pinguin\w*|penguins?|maimut\w*|monkeys?|fluturi\w*|butterfl\w*|cai|horses?)\b/;
const SUNG = /\b(?:cantec\w*|cantece\w*|songs?|rhymes?|lullab\w*|leagan)\b/;
const BASIC = /\b(?:alfabet\w*|alphabet|abc|phonics|liter\w*|letters?|culori\w*|colou?rs?|cifre\w*|numer\w*|numbers?|counting|form(?:e|ele)|shapes?)\b/;
function subject(v, listed) {
  const t = FD.normalize(v.title);
  const sung = !listed && SUNG.test(t);
  if (sung) return HARD.test(t) || DEEP.test(t) ? [1, 2] : [0, 1];
  if (HARD.test(t)) return [3];
  if (DEEP.test(t)) return v.time >= 600 ? [3] : [2, 3];
  if (TRY.test(t)) return [2, 3];
  if (listed && listed.cat === 'Science and nature' && parseInt(listed.age) <= 6 && BEASTS.test(t) && v.time < 480) return [1, 2]; // a short film about an animal
  return !listed && BASIC.test(t) ? [1] : null;
}
const FACTUAL = ['Science and nature', 'Curious facts', 'Lessons'];
const levelCache = new Map();
// Age groups of a video, or null when nothing tells: first the parent's own choice, then ages that
// the video itself gives, then its subject together with its channel, then only its channel.
function levelsOf(v) {
  if (S.videoAges[v.id]) return S.videoAges[v.id];
  if (!levelCache.has(v.id)) levelCache.set(v.id, guessLevels(v));
  return levelCache.get(v.id);
}
function guessLevels(v) {
  const hand = VIDEO_AGES[v.id];
  if (hand) return [...new Set([0, 1, 2, 3].filter(i => hand[0] <= LEVELS[i].to && hand[1] >= LEVELS[i].from))];
  const listed = CHANNEL.get(v.channelId);
  const base = listed ? channelLevels(listed) : null;
  const written = writtenAges(v);
  if (written && written.length) return written;
  const about = !base || FACTUAL.includes(listed.cat) ? subject(v, base && listed) : null;
  if (!base || !about) return base && base.length ? base : about;
  const both = about.filter(i => base.includes(i));
  if (about[0] === 1 && both.length) return about; // animals, one group below the channel too
  return both.length ? both : about[0] > base[base.length - 1] ? about : base;
}
function levelsText(levels) {
  const all = [...levels].sort();
  const joined = all.every((l, i) => !i || l === all[i - 1] + 1);
  return !joined ? all.map(l => LEVELS[l].name).join(', ') : all.length === 1 ? LEVELS[all[0]].name : (LEVELS[all[0]].from || 2) + '–' + LEVELS[all[all.length - 1]].to;
}
const ageText = v => { const l = levelsOf(v); return !l ? '' : l.length === 1 && !l[0] ? 'Under 3' : 'Age ' + levelsText(l); };
const shared = (levels, child) => child.filter(l => levels.includes(l)).length;
const otherAge = c => { const l = channelLevels(c), child = childLevels(); return !!l && !!child.length && !shared(l, child); };
const byParent = v => !!(CHANNEL.get(v.channelId) || {}).mine; // from a channel the parent added
function wrongAge(v) {
  const child = childLevels();
  if (!child.length) return '';
  const l = levelsOf(v);
  if (!l) return S.agesOnly && !byParent(v) ? 'no known age' : '';
  if (S.allFit && shared(l, child) < child.length) return 'for another age, it does not fit all children';
  return shared(l, child) ? '' : 'for another age, ' + levelsText(l);
}
// For brothers and sisters, videos that fit all of them come first. Videos without a known age come last,
// and for little ones long videos come after the short ones.
function byAge(videos) {
  const child = childLevels();
  if (!child.length) return videos;
  const little = child.every(l => l < 2);
  const score = v => { const l = levelsOf(v); return (l ? shared(l, child) : byParent(v) ? child.length : 0) - (little && v.time > 1200 ? .5 : 0); };
  return videos.map(v => [v, score(v)]).sort((a, b) => b[1] - a[1]).map(x => x[0]);
}
// Channels for the "For your age" topic. The rest of each age's channels follow when a child scrolls on.
const BEST = [
  ['Ms Rachel', 'Oița Mița', 'Super Simple Songs', 'Cântece Copilași', 'Puffin Rock', 'Alinușca', 'Little Baby Bum'],
  ['Oița Mița', 'Super Simple Songs', 'Alphablocks', 'Numberblocks', 'Căsuța Dianei (Grădinița Virtuală)', 'Povești Animate', 'Pocoyo România', 'Puffin Rock'],
  ['BBC Earth Kids', 'SciShow Kids', 'Paxi (ESA Education)', 'MiniExperiențe', 'Why & Wow? – Română', 'Povești și Basme Românești (Louie)', 'Octonauts', 'Art for Kids Hub'],
  ['Young Ocean Explorers', 'NASA Space Place', 'Science Max', 'Nat Geo Kids', 'Operation Ouch', 'Peekaboo Kidz', 'Istoria pe șleau', 'Homeschool Pop']
];
const AGE_TOPIC = 'mood:age';
function ageChannels(child) {
  const names = [];
  for (let n = 0; n < 8; n++) child.forEach(l => { if (BEST[l][n]) names.push(BEST[l][n]); });
  const fit = CHANNELS.filter(c => !channelOff(c) && !channelWord(c) && speaks(c) && shared(channelLevels(c) || [], child));
  const rank = c => { const i = names.indexOf(c.name); return (c.mine ? -2000 : i < 0 ? 1000 : i) - 100 * shared(channelLevels(c), child); };
  return fit.map(c => [c, rank(c)]).sort((a, b) => a[1] - b[1]).slice(0, 12).map(x => x[0]);
}

// ---------- channel list ----------

// A parent checks the channels; until then the Romanian and English ones are checked, and those in the language
// of the app or of the greeting chosen on Home.
const isChosen = c => c.id in S.channelChoice ? S.channelChoice[c.id] : c.mine || ['Romanian', 'English'].includes(c.lang) || (!!speech() && languageCode(c.lang) === speech());
const isChristian = c => c.cat === 'Christian';
// Why a listed channel and its videos are left out, or ''.
const onlyChristian = () => S.christian && S.christianOnly;
const switchedOff = c => isChristian(c) ? !S.christian : onlyChristian();
// With no channel checked there is no channel filter: children's videos from everywhere are shown.
function noneChosen() {
  if (none === null) none = !CHANNELS.some(c => isChosen(c) && !switchedOff(c));
  return none;
}
const tooFast = c => S.calm && S.calmSet.gentle && c.fast;
const channelOff = c => switchedOff(c) ? isChristian(c) ? 'Christian channels are turned off' : 'only Christian channels are on' : tooFast(c) ? 'too fast for calm mode' : isChosen(c) || noneChosen() ? '' : 'channel not checked by you';
// Channels are hidden by the name that YouTube shows, which can differ from the one in the list.
const realNames = store.get('names') || {};
const youtubeName = c => realNames[c.id] || c.title || c.name;
function keepName(v) {
  if (!CHANNEL.has(v.channelId)) return;
  realNames[v.channelId] = v.channel;
  store.set('names', realNames);
}
const channelWord = c => matcher.video({ id: '', title: c.name, channel: youtubeName(c), channelId: c.id, keywords: [], description: '', handle: '' });
const channelFits = c => !channelOff(c) && !otherAge(c) && !channelWord(c);
const channelShown = c => channelFits(c) && speaks(c);
const suits = (c, level) => level === null || (channelLevels(c) || []).includes(level);
function channelBox(c, tag, props, ...more) {
  return el(tag, { className: 'ch', ...props }, avatar({ channel: c.name, channelId: c.id }),
    el('span', {}, el('b', { textContent: c.name, translate: false }), el('span', { textContent: c.about }), el('small', { textContent: c.mine ? '' : c.lang }), ...more),
    ...(c.age ? [el('span', { className: 'from', textContent: c.age, title: 'For ages ' + c.age })] : []));
}
const openKinds = new Set(['Songs']); // parts of the list that are open
let listAges = null;
function drawDirectory() {
  const all = CHANNELS.filter(c => channelShown(c) && suits(c, listAges));
  const pill = (name, level) => {
    const b = el('button', { className: 'pill', textContent: name, onclick: () => { listAges = level; drawDirectory(); } });
    b.setAttribute('aria-pressed', String(listAges === level));
    return b;
  };
  const bar = el('div', { className: 'choices', ariaLabel: 'Age' }, pill('All ages', null), ...LEVELS.map((l, i) => pill(l.name, i)));
  $('#directory').replaceChildren(
    el('p', { textContent: 'The numbers are the ages a channel suits. Tap a channel to see its videos.' }), bar,
    ...Object.entries(KINDS).map(([kind, face]) => {
      const list = all.filter(c => c.cat === kind);
      if (!list.length) return '';
      const d = el('details', { className: 'group', open: openKinds.has(kind) }, el('summary', {}, el('span', { textContent: face, ariaHidden: 'true' }), kind + ' (' + list.length + ')'),
        el('div', { className: 'chs' }, ...list.map(c => channelBox(c, 'button', { onclick: () => openChannel(c) }))));
      d.addEventListener('toggle', () => { if (d.open) { openKinds.add(kind); loadAvatars(list.map(c => ({ channelId: c.id }))); } else openKinds.delete(kind); });
      return d;
    }));
  if (!all.length) $('#directory').append(el('p', { className: 'note', textContent: S.watch && listAges === null ? 'No channels in this language here. Tap 🌍 All to see the others.' : 'No channels for this age. Try another one.' }));
  drawn = signature();
}
let listPlace = 0; // where the channel list was scrolled
function openChannel(c) {
  listPlace = scrollY;
  history.pushState({ v: 'home', channel: c.id }, '');
  query = 'channel:' + c.id;
  scrollTo(0, 0);
  render();
}
$('#all-channels').addEventListener('click', () => history.back());

// ---------- white noise for babies ----------

// Made here in the browser, not on YouTube: no ads, no search, no picture, and it works without internet.
// Shown only when a child under 3 is watching. It isn't a video, so it doesn't use up the viewing time,
// and it can be opened from the "time is up" screen too.
const onlyBabies = () => party().length > 0 && party().every(k => k.age < 3); // too small for feelings, hobbies, stars and prizes
const hasBaby = () => party().some(k => k.age < 3);
const SOUNDS = [['white', 'White noise', '⚪'], ['rain', 'Rain', '🌧️'], ['waves', 'Waves', '🌊'], ['fan', 'Fan', '💨'], ['heart', 'Heartbeat', '💗'], ['shush', 'Shhh', '🤫'],
  ['brush', 'ASMR brushing', '🖌️'], ['taps', 'ASMR tapping', '🪵'], ['drops', 'ASMR water drops', '💧']];
const LOUD = [['Very quiet', 0.015], ['Quiet', 0.03], ['Louder', 0.07]];
const SOUND_TIMES = [15, 30, 45, 60];
const RATE = 22050, LOOP = 60, BLEND = RATE; // one minute that repeats, its last second melts into the start
function makeSound(kind, level) {
  const n = RATE * LOOP, x = new Float32Array(n + BLEND);
  let low = 0, deep = 0, b0 = 0, b1 = 0, b2 = 0;
  for (let i = 0; i < x.length; i++) {
    const t = (i % n) / RATE, w = Math.random() * 2 - 1;
    low += 0.45 * (w - low);           // softer white
    deep = 0.985 * deep + 0.1 * w;     // low rumble
    b0 = 0.99765 * b0 + w * 0.099046; b1 = 0.963 * b1 + w * 0.2965164; b2 = 0.57 * b2 + w * 1.0526913;
    const pink = (b0 + b1 + b2 + w * 0.1848) * 0.2;
    const swell = Math.sin(Math.PI * t / 10) ** 2; // a wave every 10 seconds
    const beat = (at, d = (t % 1) - at) => d < 0 || d > 0.25 ? 0 : Math.sin(2 * Math.PI * 55 * d) * Math.sin(Math.PI * d / 0.25) ** 2;
    const hush = Math.min(1, Math.max(0, Math.sin(2 * Math.PI * t / 3) * 1.6)); // every 3 seconds
    const stroke = Math.sin(Math.PI * (t % 1.5) / 1.5) ** 2; // one brush stroke
    x[i] = kind === 'taps' || kind === 'drops' ? deep * 0.01 : kind === 'brush' ? (low - deep * 0.3) * (0.06 + 0.94 * stroke) : kind === 'white' ? low : kind === 'rain' ? pink * 0.8 + (Math.random() < 0.0015 ? w * 1.5 : 0) + low * 0.15
      : kind === 'waves' ? (pink * 0.8 + deep * 0.4) * (0.12 + 0.88 * swell) : kind === 'fan' ? deep + low * 0.08
      : kind === 'heart' ? beat(0.05) + 0.7 * beat(0.35) + deep * 0.05 : (w - low) * hush + low * 0.05;
  }
  // Soft single sounds, a little irregular, never in the last second so that the loop stays clean.
  if (kind === 'taps' || kind === 'drops') {
    for (let at = 0.3; at < LOOP - 1.3; at += kind === 'taps' ? 0.3 + Math.random() * 0.35 : 0.7 + Math.random() * 0.9) {
      const pitch = kind === 'taps' ? 500 + Math.random() * 300 : 600 + Math.random() * 400, loud = 0.5 + Math.random() * 0.5, from = Math.round((at + 1) * RATE) % n;
      for (let k = 0, phase = 0; k < RATE * 0.25 && from + k < n; k++) {
        const d = k / RATE;
        phase += 2 * Math.PI * (kind === 'taps' ? pitch : pitch * (1 + 5 * d)) / RATE;
        x[from + k] += loud * Math.sin(phase) * Math.min(1, d / 0.004) * Math.exp(-d * (kind === 'taps' ? 45 : 22));
      }
    }
  }
  let sum = 0, top = 0;
  for (let i = 0; i < n; i++) {
    if (i < BLEND) { const k = i / BLEND; x[i] = x[i] * Math.sqrt(k) + x[n + i] * Math.sqrt(1 - k); }
    sum += x[i] * x[i];
    top = Math.max(top, Math.abs(x[i]));
  }
  const gain = Math.min(level / Math.sqrt(sum / n), 8 * level / top); // single sounds must not stand out
  const wav = new DataView(new ArrayBuffer(44 + n * 2));
  const word = (at, s) => [...s].forEach((c, i) => wav.setUint8(at + i, c.charCodeAt(0)));
  word(0, 'RIFF'); wav.setUint32(4, 36 + n * 2, true); word(8, 'WAVEfmt '); wav.setUint32(16, 16, true);
  wav.setUint16(20, 1, true); wav.setUint16(22, 1, true); wav.setUint32(24, RATE, true); wav.setUint32(28, RATE * 2, true);
  wav.setUint16(32, 2, true); wav.setUint16(34, 16, true); word(36, 'data'); wav.setUint32(40, n * 2, true);
  for (let i = 0; i < n; i++) wav.setInt16(44 + i * 2, x[i] * gain * 32767, true);
  return new Blob([wav.buffer], { type: 'audio/wav' });
}
const noise = new Audio();
noise.loop = true;
let sounding = ''; // which one is playing
let soundEnd = 0;
const soundSet = () => ({ level: 0.03, time: 30, ...store.get('sound') });
function startSound(kind) {
  const old = noise.src;
  noise.src = URL.createObjectURL(makeSound(kind, soundSet().level));
  if (old) URL.revokeObjectURL(old);
  sounding = kind;
  noise.play().catch(() => stopSound());
  if (navigator.mediaSession && window.MediaMetadata) {
    navigator.mediaSession.metadata = new MediaMetadata({ title: SOUNDS.find(s => s[0] === kind)[1], artist: 'Shoo Monsters' });
    ['pause', 'stop'].forEach(a => { try { navigator.mediaSession.setActionHandler(a, stopSound); } catch (e) { /* not known here */ } });
  }
}
function stopSound() {
  if (!sounding) return;
  noise.pause();
  sounding = '';
  if (!$('#sounds').hidden) drawSounds();
}
const checkSound = () => { if (sounding && Date.now() >= soundEnd) stopSound(); else if (sounding) soundLeft(); };
noise.addEventListener('timeupdate', checkSound); // goes on when the phone is locked, unlike a timer
function soundLeft() { $('#sound-left').textContent = sounding ? 'Stops in ' + minutes((soundEnd - Date.now()) / 1000) : 'Tap a sound.'; }
function drawSounds() {
  const set = soundSet();
  const change = (key, v) => { store.set('sound', { ...set, [key]: v }); if (sounding && key === 'level') startSound(sounding); if (key === 'time') soundEnd = Date.now() + v * 60000; drawSounds(); };
  const row = (id, items, value, key) => $(id).replaceChildren(...items.map(([name, v]) => {
    const b = el('button', { className: 'pill', textContent: name, onclick: () => change(key, v) });
    b.setAttribute('aria-pressed', String(v === value));
    return b;
  }));
  $('#sound-tiles').replaceChildren(...SOUNDS.map(([kind, name, face]) => {
    const b = el('button', { className: 'hobby', onclick: () => {
      if (sounding === kind) { stopSound(); return; }
      soundEnd = Date.now() + soundSet().time * 60000;
      startSound(kind);
      drawSounds();
    } }, el('span', { textContent: face, ariaHidden: 'true' }), name);
    b.setAttribute('aria-pressed', String(sounding === kind));
    return b;
  }));
  row('#sound-level', LOUD, set.level, 'level');
  row('#sound-time', SOUND_TIMES.map(m => [m === 60 ? '1 hour' : m + ' min', m]), set.time, 'time');
  $('#sound-stop').hidden = !sounding;
  soundLeft();
}
function openSounds() { go('sounds'); drawSounds(); }
$('#sound-stop').addEventListener('click', stopSound);
$('#stop-sounds').addEventListener('click', openSounds);

// ---------- "Today I am…": missions about jobs ----------

// Choose a job, step into the role, watch a video with a clue in mind, do something without a screen, say how it was,
// and get an idea for the next job. The jobs and their videos are in jobs.js, the texts in jobs/xx.js.
const JOBS = window.SHOO_JOBS || [];
const JOB = new Map(JOBS.map(j => [j.id, j]));
// On by itself, except when only children under 3 are watching. A parent's own choice always counts.
const jobsOn = () => JOBS.length > 0 && (S.jobs === null ? !onlyBabies() : S.jobs);
// While grounded the page can stay open without its videos. The other reasons close it.
const jobsStop = () => { const r = stopReason(); return r === 'off' && S.jobsWhenOff ? '' : r; };
const jobsOpen = () => jobsOn() && !jobsStop();
const STEPS = 5;

const jobLanguage = () => (window.SHOO_JOB_TEXT || {})[S.lang] ? S.lang : 'en';
const jobTexts = () => (window.SHOO_JOB_TEXT || {})[jobLanguage()];
const jobText = id => jobTexts().jobs[id];
// Files that are loaded only when their page is opened. there: says whether the file did its work.
const scripts = new Map();
function loadScript(file, there) {
  if (there()) return Promise.resolve();
  if (!scripts.has(file)) scripts.set(file, new Promise((done, fail) => {
    const gone = () => { scripts.delete(file); s.remove(); fail(new ApiError('offline')); };
    const s = el('script', { src: file + '?' + (I18N.version || ''), onload: () => there() ? done() : gone(), onerror: gone });
    document.head.append(s);
  }));
  return scripts.get(file);
}
const loadJobTexts = code => loadScript('jobs/' + code + '.js', () => !!(window.SHOO_JOB_TEXT || {})[code]);
const jobTextsReady = () => loadJobTexts(S.lang).catch(() => loadJobTexts('en'));

// These videos were chosen by hand, so the ready-made topics of the filter and the age don't apply to them.
// What a parent hid does: words, videos, channels, and channels that were unchecked.
let ownWords = null, ownFrom = '';
function parentWords() {
  const key = JSON.stringify([S.words, S.exceptions, S.channels]);
  if (ownFrom !== key) { ownFrom = key; ownWords = FD.createMatcher({ ...S, cats: Object.fromEntries(FD.CATEGORIES.map(c => [c.id, false])) }); }
  return ownWords;
}
const missionOff = v => S.hiddenIds.some(h => h.id === v.id) ? 'hidden by you' : S.channelChoice[v.channelId] === false ? 'channel not checked by you' : parentWords().video({ ...v, handle: '' }) || '';
const jobsShown = () => JOBS.filter(j => !parentWords().text(jobText(j.id).name));

// Videos of a job: first in the language of the app, then in English.
const jobVideoIds = (j, codes = [S.lang, 'en']) => [...new Set(codes)].filter(c => j.videos[c]).map(c => ({ code: c, id: j.videos[c][0], time: j.videos[c][1], first: !!j.videos[c][3] }));
// YouTube is asked about each video before it is shown, so a deleted one is never offered. Answers are kept for three days.
async function jobVideos(wanted) {
  const saved = store.get('jobVideos') || {};
  const old = wanted.filter(w => !saved[w.id] || Date.now() - saved[w.id].at > 3 * DAY).map(w => w.id);
  let failed = null;
  for (let n = 0; n < old.length; n += 50) {
    const part = old.slice(n, n + 50);
    try {
      const found = new Map((await details(part)).map(v => [v.id, v]));
      part.forEach(id => { const v = found.get(id); saved[id] = { at: Date.now(), v: v ? { ...slim(v), ok: v.ok } : null }; });
      store.set('jobVideos', saved);
    } catch (e) { failed = e; }
  }
  const list = wanted.map(w => ({ ...w, v: saved[w.id] && saved[w.id].v })).filter(w => w.v && w.v.ok).map(w => ({ ...w, v: { ...w.v, mission: true } })).filter(w => !why(w.v));
  return { list, failed: !list.length && failed };
}

// What the child finished and liked, on this device: job -> { at, feel: 0 to 2, liked: [interests] }.
const missions = () => store.get('jobs') || {};
const missionsDone = () => Object.keys(missions()).filter(id => JOB.has(id));
function interests() { // interest -> points, the strongest first
  const points = {};
  for (const id of missionsDone()) {
    const m = missions()[id];
    for (const k of JOB.get(id).skills) points[k] = (points[k] || 0) + (m.feel || 0) + (m.liked || []).includes(k) * 2;
  }
  return Object.entries(points).filter(x => x[1] > 0).sort((a, b) => b[1] - a[1]);
}
// The next job: one of the three similar ones, or something different when this one was not fun.
function nextJobs(j) {
  const shown = new Set(jobsShown().map(x => x.id)), done = missions(), likes = new Map(interests());
  const points = x => x.skills.reduce((n, k) => n + (likes.get(k) || 0), 0) - (done[x.id] ? 1000 : 0);
  const best = list => list.filter(x => shown.has(x.id) && x.id !== j.id).sort((a, b) => points(b) - points(a));
  const similar = best(j.next.map(id => JOB.get(id)));
  const bored = (done[j.id] || {}).feel === 0, all = similar.every(x => done[x.id]);
  if (!bored && !all) return similar;
  const others = best(JOBS.filter(x => (bored ? x.world !== j.world : true) && !j.next.includes(x.id)));
  const fresh = others.filter(x => !done[x.id]);
  const first = (fresh.length ? fresh : others)[bored ? Math.floor(Math.random() * Math.min(5, (fresh.length || others.length))) : 0];
  return [first, ...similar].filter(Boolean).slice(0, 3);
}

let mission = { job: '', step: 0, feel: null, liked: [] }; // what is open now
let afterVideo = null;
function openJobs(job = '', step = 1) {
  const from = VIEWS.find(v => !$('#' + v).hidden);
  if (from in places) places[from] = scrollY;
  const state = { v: 'jobs', job, step };
  history.pushState(state, '');
  show('jobs');
  if (!$('#jobs').hidden) drawJobs(state);
  scrollTo(0, 0);
}
async function drawJobs(state) {
  const box = $('#mission');
  try { if (!(window.SHOO_JOB_TEXT || {})[S.lang]) await jobTextsReady(); } catch (e) {
    box.replaceChildren(el('p', { className: 'note', textContent: MESSAGES.offline }));
    return;
  }
  if ($('#jobs').hidden) return;
  const j = JOB.get(state.job);
  if (j && (mission.job !== j.id || state.step === 1)) mission = { job: j.id, step: 0, feel: null, liked: [] };
  mission.step = j ? state.step : 0;
  box.className = j ? 'on' : '';
  box.dataset.world = j ? j.world : '';
  box.lang = jobLanguage();
  if (!j) drawJobList(box);
  else [drawRole, drawLook, drawTry, drawFeel, drawBravo][state.step - 1](box, j, jobText(j.id));
  const h = box.querySelector('h1');
  if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } // so that a screen reader says the new step
}
const own = (tag, text, props) => el(tag, { textContent: text, translate: false, ...props }); // already in the right language
const picture = (text, className) => el('span', { textContent: text, ariaHidden: 'true', className: className || '' });
function jobTile(j, className = 'hobby') {
  const b = el('button', { className: className + (missions()[j.id] ? ' done' : ''), onclick: () => openJobs(j.id, 1) }, picture(j.icon), own('b', jobText(j.id).name.replace(/([/-])/g, '$1\u200b')));
  if (missions()[j.id]) b.append(el('small', { textContent: '✅', title: 'Done', ariaLabel: 'Done' }));
  b.dataset.job = j.id;
  b.dataset.world = j.world;
  return b;
}
function drawJobList(box) {
  const shown = jobsShown(), t = jobTexts(), n = missionsDone().length, top = interests().slice(0, 3);
  const surprise = () => { const left = shown.filter(j => !missions()[j.id]); const from = left.length ? left : shown; openJobs(from[Math.floor(Math.random() * from.length)].id, 1); };
  box.replaceChildren(el('div', { className: 'job-head' }, el('h1', { textContent: 'Today I am…' }), el('span', { className: 'age-tag', textContent: 'Best for ages 6 to 9' })),
    el('p', { textContent: 'Choose a job and start your mission!' }),
    el('button', { className: 'pill', id: 'job-surprise', textContent: '🎲 Surprise me', onclick: surprise }),
    ...(n ? [el('div', { className: 'job-mine' }, el('p', {}, el('b', { textContent: 'Missions done: ' + n + ' of ' + JOBS.length })),
      ...(top.length ? [el('p', { textContent: 'You seem to like:' }), el('div', { className: 'choices' }, ...top.map(([k]) => own('span', t.skills[k], { className: 'tag' })))] : []))] : []),
    ...Object.keys(t.worlds).filter(w => shown.some(j => j.world === w)).flatMap(w => [own('h2', t.worlds[w]), el('div', { className: 'hobbies' }, ...shown.filter(j => j.world === w).map(j => jobTile(j)))]));
}
function goStep(step) {
  const state = { v: 'jobs', job: mission.job, step };
  history.replaceState(state, ''); // Back leaves the mission, it does not go through every step again
  drawJobs(state);
  scrollTo(0, 0);
}
function steps(n) {
  const row = el('div', { className: 'job-steps' }, ...Array.from({ length: STEPS }, (_, i) => el('i', { className: i < n ? 'past' : '' })));
  row.setAttribute('role', 'img');
  row.setAttribute('aria-label', 'Step ' + n + ' of ' + STEPS);
  return row;
}
const nextButton = (text, step, plain) => el('button', { className: 'wide' + (plain ? ' plain' : ''), textContent: text, onclick: () => goStep(step) });
// 1. The role, on a badge like the one people wear at work.
function drawRole(box, j, t) {
  box.replaceChildren(steps(1), el('div', { className: 'job-badge' }, picture(j.icon, 'job-face'), el('p', { textContent: 'Today I am…' }), own('h1', t.name)),
    own('h2', t.title), own('p', t.intro, { className: 'job-say' }), nextButton('Start the mission', 2));
}
// 2. A question, a clue to look for, and the video.
async function drawLook(box, j, t) {
  const place = el('div', { className: 'job-videos' }, blank());
  const go = nextButton('Next', 3, true);
  box.replaceChildren(steps(2), own('h1', t.ask), el('p', { textContent: 'What do you think? Say it out loud, then find out.' }), clueBox(t.look), place, go);
  const only = text => { place.replaceChildren(el('p', { textContent: text })); go.classList.remove('plain'); };
  if (stopReason() === 'off') { only('Videos are resting now. Talk about the question with someone, then go on.'); return; }
  const { list, failed } = await jobVideos(jobVideoIds(j));
  if (mission.job !== j.id || mission.step !== 2) return;
  if (!list.length) { only(failed ? 'The video does not open now. Talk about the question with someone, then go on.' : 'There is no video for this job now. Talk about the question with someone, then go on.'); return; }
  place.replaceChildren(...list.map(w => {
    const c = card({ ...w.v }, [w.v], true);
    c.onclick = () => play(w.v, [w.v]);
    c.dataset.lang = w.code;
    return el('div', {}, own('p', LANGUAGES[w.code].own, { className: 'job-lang', lang: w.code }), c);
  }));
}
const clueBox = (text, name = 'Your clue', face = '🔎') => el('div', { className: 'job-clue' }, picture(face), el('div', {}, el('b', { textContent: name }), own('p', text)));
function drawClue(v) {
  const box = $('#clue');
  box.hidden = !v.mission || unlocked || !(v.music || mission.job);
  if (box.hidden) return;
  if (v.music) { box.replaceChildren(...(v.tip ? [clueBox(v.tip, v.tipName, v.tipFace)] : []), el('button', { className: 'wide', textContent: 'Back to the music', onclick: leaveVideo })); return; }
  box.replaceChildren(clueBox(jobText(mission.job).look), el('button', { className: 'wide', textContent: 'Continue the mission', onclick: leaveVideo }));
}
function leaveVideo() {
  if (unlocked || (now && now.music)) { history.back(); return; } // a parent's preview, or a video from the music page
  afterVideo = { v: 'jobs', job: mission.job, step: 3 };
  history.back();
}
// 3. Something to do with the hands. It can be skipped.
function drawTry(box, j, t) {
  box.replaceChildren(steps(3), el('h1', { textContent: 'Your turn!' }), el('p', { className: 'job-time', textContent: '⏱️ 5 to 10 minutes, without a screen' }),
    own('p', t.act, { className: 'job-say job-task' }), el('p', { className: 'small', textContent: 'Put the phone or tablet away while you play. Ask a grown-up if you need help.' }),
    nextButton('I did it!', 4), nextButton('Skip this step', 4, true));
}
// 4. How it was, and which part was the most fun.
const FEELINGS = [['😍', 'I loved it', 2], ['🙂', 'It was OK', 1], ['😐', 'Not for me', 0]];
function drawFeel(box, j) {
  const done = el('button', { className: 'wide', textContent: 'Finish the mission', onclick: () => {
    store.set('jobs', { ...missions(), [j.id]: { at: Date.now(), feel: mission.feel, liked: mission.liked } });
    goStep(5);
  } });
  const press = (b, on) => b.setAttribute('aria-pressed', String(on));
  const faces = FEELINGS.map(([face, name, n]) => el('button', { onclick: () => { mission.feel = n; mark(); } }, picture(face), name));
  const likes = j.skills.map(k => own('button', jobTexts().skills[k], { className: 'pill', onclick: () => { mission.liked = mission.liked.includes(k) ? mission.liked.filter(x => x !== k) : [...mission.liked, k]; mark(); } }));
  const mark = () => {
    faces.forEach((b, i) => press(b, mission.feel === FEELINGS[i][2]));
    likes.forEach((b, i) => press(b, mission.liked.includes(j.skills[i])));
    done.disabled = mission.feel === null;
  };
  mark();
  box.replaceChildren(steps(4), el('h1', { textContent: 'How was this mission?' }), el('div', { className: 'job-feel' }, ...faces),
    el('h2', { textContent: 'What did you like most?' }), el('p', { textContent: 'Tap as many as you want, or none.' }), el('div', { className: 'choices' }, ...likes), done);
}
// 5. Well done, something to remember, and the next job.
function drawBravo(box, j, t) {
  const [first, ...rest] = nextJobs(j);
  box.replaceChildren(steps(5), el('div', { className: 'job-badge won' }, picture('🎉', 'job-face'), own('h1', t.bravo)),
    el('div', { className: 'job-clue' }, picture('💡'), el('div', {}, el('b', { textContent: 'Did you know?' }), own('p', t.fact))),
    ...(first ? [el('h2', { textContent: 'Your next mission' }), jobTile(first, 'job-next')] : []),
    ...(rest.length ? [el('h2', { textContent: 'You may also like' }), el('div', { className: 'hobbies' }, ...rest.map(x => jobTile(x)))] : []),
    el('button', { className: 'wide plain', textContent: 'All jobs', onclick: () => goList() }));
}
function goList() {
  history.replaceState({ v: 'jobs', job: '', step: 0 }, '');
  drawJobs(history.state);
  scrollTo(0, 0);
}
$('#stop-jobs').addEventListener('click', () => openJobs());

// ---------- the missions, for parents ----------

const jobsSay = () => jobsOn() ? 'Children can open it from Home.' : S.jobs === null ? 'Hidden now, because only children under 3 are watching. Turn it on to show it anyway.' : 'Children can\'t open it.';
function drawJobCard() {
  const n = missionsDone().length;
  $('#jobs-state').textContent = jobsSay() + (n ? ' Missions done: ' + n + ' of ' + JOBS.length + '.' : '');
}
$('#to-jobset').addEventListener('click', () => { go('jobset'); drawJobSet(); });
$('#jobs-on').addEventListener('change', () => { S.jobs = $('#jobs-on').checked; save(); drawJobSet(); drawOff(); });
async function drawJobSet() {
  $('#jobs-on').checked = jobsOn();
  $('#jobs-on-say').textContent = jobsSay();
  drawJobCard();
  await jobTextsReady().catch(() => {});
  if (!jobTexts()) return;
  const t = jobTexts(), all = missions(), done = missionsDone().sort((a, b) => all[b].at - all[a].at);
  const top = interests().slice(0, 6);
  $('#jobs-found').replaceChildren(...(!done.length ? [el('p', { textContent: 'No missions done yet.' })] : [
    el('p', {}, el('b', { textContent: 'Missions done: ' + done.length + ' of ' + JOBS.length })),
    ...(top.length ? [el('p', { textContent: 'What was the most fun so far:' }), el('div', { className: 'choices' }, ...top.map(([k]) => own('span', t.skills[k], { className: 'tag' })))] : []),
    el('ul', { className: 'log' }, ...done.slice(0, 10).map(id => el('li', {}, picture(JOB.get(id).icon), el('div', {}, own('b', jobText(id).name), el('small', { textContent: (FEELINGS.find(f => f[2] === all[id].feel) || FEELINGS[1]).slice(0, 2).join(' ') }))))),
    el('p', { className: 'small', textContent: 'This shows what was fun, not what your child will become. It is counted on this device, for all children together.' }),
    el('button', { className: 'wide plain', id: 'jobs-clear', textContent: 'Start over', onclick: () => {
      const before = missions();
      store.set('jobs', {});
      drawJobSet();
      toast('Missions cleared.', 'Undo', () => { store.set('jobs', before); drawJobSet(); });
    } })]));
  if ($('#jobs-videos').open) drawJobVideos();
}
$('#jobs-videos').addEventListener('toggle', () => { if ($('#jobs-videos').open) drawJobVideos(); });
async function drawJobVideos() {
  const rows = JOBS.flatMap(j => jobVideoIds(j).map(w => ({ ...w, j })));
  const box = $('#jobs-list');
  if (!box.children.length) $('#jobs-list-say').textContent = 'Loading…';
  const { list, failed } = await jobVideos(rows);
  if (failed) { $('#jobs-list-say').textContent = MESSAGES[failed.message] || MESSAGES.offline; return; }
  $('#jobs-list-say').textContent = list.length + (list.length === 1 ? ' video' : ' videos') + (list.length < rows.length ? '. ' + (rows.length - list.length) + ' more can\'t be shown: hidden by you or no longer on YouTube.' : '');
  box.replaceChildren(...list.sort((a, b) => b.first - a.first).map(w => el('li', {}, thumb(w.v), el('div', {}, own('b', jobText(w.j.id).name), own('small', LANGUAGES[w.code].own + ', ' + clock(w.v.time) + '. ' + w.v.title),
    ...(w.first ? [el('small', { className: 'look-first', textContent: '👀 Watch it first' })] : [])), el('button', { textContent: 'Watch', onclick: () => play(w.v, [w.v]) }))));
}

// ---------- "Kingdom of music": classical music for children ----------

// Instruments with photos, pieces to imagine things to, a small orchestra to conduct, animals, feelings, an opera and games.
// Everything about them is in music.js, the texts in music/xx.js. Both are loaded when the page is opened.
// The melodies and the conductor game are played by the app itself (SHOO_BAND), so they work without YouTube.
const musicOn = () => S.music === null ? !onlyBabies() : S.music;
const musicStop = () => { const r = stopReason(); return r === 'off' && S.musicWhenOff ? '' : r; };
const musicOpen = () => musicOn() && !musicStop();
const noVideos = () => stopReason() === 'off'; // grounded, with the page left open
const MU = () => window.SHOO_MUSIC;
const musicLanguage = () => (window.SHOO_MUSIC_TEXT || {})[S.lang] ? S.lang : 'en';
const MT = () => window.SHOO_MUSIC_TEXT[musicLanguage()];
const loadMusicText = code => loadScript('music/' + code + '.js', () => !!(window.SHOO_MUSIC_TEXT || {})[code]);
const musicReady = () => Promise.all([loadScript('music.js', () => !!(window.SHOO_MUSIC && window.SHOO_BAND)), loadMusicText(S.lang).catch(() => loadMusicText('en'))]);
const musicHere = () => !!(MU() && window.SHOO_BAND && (window.SHOO_MUSIC_TEXT || {})[S.lang]);
const FAMILY_PHOTO = { strings: 'violin', woodwind: 'oboe', brass: 'trumpet', percussion: 'snare', keys: 'piano' };
const instrument = id => MU().instruments.find(x => x.id === id);
const quiet = () => { if (window.SHOO_BAND) SHOO_BAND.stop(); clearInterval(listening); };
let listening = 0; // the timer of the conductor game

// What the child discovered, on this device: { met, heard, games: [ids], want: { instrument: 'yes', 'maybe' or 'show' } }.
const passport = () => ({ met: [], heard: [], games: [], want: {}, ...store.get('music') });
function stamp(kind, id) {
  const p = passport();
  if (!p[kind].includes(id)) store.set('music', { ...p, [kind]: [...p[kind], id] });
}
const musicDone = () => { const p = passport(); return p.met.length + p.heard.length + p.games.length; };

function openMusic(at = '', id = '') {
  const from = VIEWS.find(v => !$('#' + v).hidden);
  if (from in places && !(from === 'music' && history.state && history.state.at)) places[from] = scrollY;
  const state = { v: 'music', at, id };
  history.pushState(state, '');
  show('music');
  if (!$('#music').hidden) drawMusic(state);
  scrollTo(0, 0);
}
const ROOMS = { orchestra: drawOrchestra, seats: drawSeats, instrument: drawInstrument, dream: drawDream, conduct: drawConduct, animals: drawAnimals, moods: drawMoodMusic, opera: drawOpera, games: drawGames, who: drawWhoAmI, seat: drawFindSeat, high: drawHigher, match: drawMatch };
let roomNow = null; // so that an answer from YouTube is not drawn into another room
async function drawMusic(state) {
  quiet();
  const box = $('#hall');
  if (!musicHere()) {
    box.replaceChildren();
    try { await musicReady(); } catch (e) { box.replaceChildren(el('p', { className: 'note', textContent: MESSAGES.offline })); return; }
    if ($('#music').hidden) return;
  }
  const room = roomNow = { at: state.at || '', id: state.id || '' };
  box.lang = musicLanguage();
  box.className = room.at ? 'on room-' + room.at : '';
  (ROOMS[room.at] || drawHall)(box, room.id);
  const h = box.querySelector('h1');
  if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
}

// A photo from Wikimedia Commons. Without internet a note stands in its place.
function photo(x, width) {
  const { file, at } = x.photo, name = encodeURIComponent(file.replace(/ /g, '_'));
  const img = el('img', { alt: '', loading: 'lazy', decoding: 'async', referrerPolicy: 'no-referrer' });
  img.onerror = () => { const e = picture('🎵', 'no-photo'); img.replaceWith(e); };
  img.src = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/' + at + '/' + name + '/' + (/\.tif$/.test(file) ? 'lossy-page1-' : '') + width + 'px-' + name + (/\.tif$/.test(file) ? '.jpg' : '');
  return el('span', { className: 'photo' }, img);
}
function musicTile(x, onclick) {
  const met = passport().met.includes(x.id);
  const b = el('button', { className: 'hobby tile' + (met ? ' done' : ''), onclick: onclick || (() => openMusic('instrument', x.id)) }, photo(x, 330), own('b', MT().instruments[x.id].name));
  if (met && !onclick) b.append(el('small', { textContent: '✅', title: 'Done', ariaLabel: 'Done' }));
  b.dataset.instrument = x.id;
  b.dataset.family = x.family;
  return b;
}
const door = (face, title, text, at) => { const b = el('button', { className: 'door', onclick: () => openMusic(at) }, picture(face), el('b', { textContent: title }), el('small', { textContent: text })); b.dataset.door = at; return b; };
function drawHall(box) {
  const p = passport(), all = MU().instruments, day = all[Math.floor(Date.now() / DAY) % all.length];
  const rooms = [['🎻', 'Meet the orchestra', '25 instruments with photos and videos', 'orchestra'], ['🎧', 'What do you imagine?', 'Close your eyes and listen', 'dream'], ['🪄', 'Be the conductor', 'The orchestra follows you', 'conduct'],
    ...(noVideos() ? [] : [['🐘', 'Animals in the music', 'Listen and move like them', 'animals'], ['💛', 'Music for a feeling', 'What do you need now?', 'moods'], ['🎭', 'A story from the opera', 'The Magic Flute by Mozart', 'opera']]),
    ['🎮', 'Music games', 'Who am I? Where do I sit?', 'games'], ['🧭', 'Which instrument suits me?', 'Three questions, three ideas', 'match']];
  const surprise = () => { const r = [...rooms.map(x => [x[3], '']), ...all.filter(x => !p.met.includes(x.id)).slice(0, 8).map(x => ['instrument', x.id])]; openMusic(...r[Math.floor(Math.random() * r.length)]); };
  const today = el('button', { className: 'of-day', onclick: () => openMusic('instrument', day.id) }, photo(day, 330), el('span', {}, el('small', { textContent: 'Instrument of the day' }), own('b', MT().instruments[day.id].name), own('span', MT().instruments[day.id].ask)));
  today.dataset.family = day.family;
  box.replaceChildren(el('div', { className: 'job-head' }, el('h1', { textContent: 'Kingdom of music' }), el('span', { className: 'age-tag', textContent: 'Best for ages 6 to 9' })),
    el('p', { textContent: 'Which adventure do you choose today?' }), today, el('div', { className: 'doors' }, ...rooms.map(r => door(...r))),
    el('button', { className: 'pill', id: 'music-surprise', textContent: '🎲 Surprise me', onclick: surprise }),
    ...(musicDone() ? [el('div', { className: 'job-mine' }, el('p', {}, el('b', { textContent: '🎫 My music passport' })),
      el('p', { textContent: 'Instruments met: ' + p.met.length + ' of ' + all.length }), ...(p.heard.length ? [el('p', { textContent: 'Music heard: ' + p.heard.length })] : []), ...(p.games.length ? [el('p', { textContent: 'Games won: ' + p.games.length })] : []))] : []));
}

// ---------- videos on the music page ----------

// rows: { id, kind, tip, tipName, tipFace, code }. Each one becomes a card under its own small heading.
async function musicVideos(place, rows, after) {
  if (noVideos()) { place.replaceChildren(el('p', { textContent: 'Videos are resting now.' })); return; }
  place.replaceChildren(blank());
  const room = roomNow, { list, failed } = await jobVideos(rows.map(r => ({ ...r, code: 'en' })));
  if (roomNow !== room) return;
  if (!list.length) { place.replaceChildren(el('p', { textContent: failed ? 'The video does not open now.' : 'There is no video here now.' })); return; }
  place.replaceChildren(...list.map(w => {
    const v = { ...w.v, music: true, tip: w.tip, tipName: w.tipName, tipFace: w.tipFace };
    const c = card(v, [v], true);
    c.onclick = () => { if (after) after(w); play(v, [v]); };
    c.dataset.kind = w.name || '';
    return el('div', {}, ...(w.kind ? [el('p', { className: 'job-lang', textContent: w.kind })] : []), c);
  }));
}

// ---------- the instruments ----------

function drawOrchestra(box) {
  const t = MT();
  box.replaceChildren(el('h1', { textContent: 'Meet the orchestra' }), el('p', { textContent: 'Tap an instrument. It tells you about itself.' }),
    el('button', { className: 'pill', textContent: '🪑 Where do they sit?', onclick: () => openMusic('seats') }),
    ...SHOO_BAND.FAMILIES.flatMap(f => [own('h2', t.families[f]), el('div', { className: 'hobbies' }, ...MU().instruments.filter(x => x.family === f).map(x => musicTile(x)))]),
    el('p', { className: 'small', textContent: 'Photos: Wikimedia Commons. The author is named on the page of each instrument.' }));
}
function drawInstrument(box, id) {
  const x = instrument(id) || MU().instruments[0], t = MT().instruments[x.id], p = passport();
  stamp('met', x.id);
  const place = el('div', { className: 'job-videos' });
  const answers = [['😍', 'Yes, very much!', 'yes'], ['🤔', 'Maybe, I want to see more', 'maybe'], ['❤️', 'I want to show my parents', 'show']];
  const buttons = answers.map(([face, name, key]) => el('button', { onclick: () => { const q = passport(), want = { ...q.want }; if (want[x.id] === key) delete want[x.id]; else want[x.id] = key; store.set('music', { ...q, want }); mark(); } }, picture(face), name));
  const say = el('p', { className: 'small' });
  say.setAttribute('role', 'status');
  const mark = () => { const w = passport().want[x.id]; buttons.forEach((b, i) => b.setAttribute('aria-pressed', String(w === answers[i][2]))); say.textContent = w ? 'Saved. Your parents can see it on their page.' : ''; };
  mark();
  const family = MU().instruments.filter(o => o.family === x.family && o.id !== x.id), rest = MU().instruments.filter(o => o.id !== x.id && !p.met.includes(o.id));
  const other = (rest.length ? rest : family)[Math.floor(Math.random() * (rest.length || family.length))];
  const badge = el('div', { className: 'who' }, photo(x, 500), el('p', { textContent: 'Hello! I am…' }), own('h1', t.name), own('span', MT().families[x.family], { className: 'tag' }));
  badge.dataset.family = x.family;
  box.replaceChildren(badge, own('p', t.about, { className: 'job-say' }), place,
    el('details', { className: 'think' }, el('summary', {}, picture('💭'), own('span', t.ask)), own('p', t.fact)),
    el('div', { className: 'job-clue' }, picture('👂'), el('div', {}, el('b', { textContent: 'Your mission' }), el('p', { textContent: 'Listen to me with your eyes closed. If I were an animal, which one would I be?' }))),
    el('h2', { textContent: 'Would you like to try me?' }), el('div', { className: 'job-feel' }, ...buttons), say,
    el('button', { className: 'wide', textContent: 'Another instrument', onclick: () => openMusic('instrument', other.id) }), el('button', { className: 'wide plain', textContent: '🪑 Where do I sit?', onclick: () => openMusic('seats', x.id) }),
    el('h2', { textContent: 'My family' }), el('div', { className: 'hobbies' }, ...family.map(o => musicTile(o))),
    el('p', { className: 'small', translate: false, textContent: '📷 ' + x.photo.by + ', ' + x.photo.licence + ', Wikimedia Commons' }));
  const kinds = { meet: '👀 How do you play me?', kids: '🧒 Kids like you', stage: '🎼 On the big stage' };
  const tip = { tip: t.riddle, tipName: t.name, tipFace: '🎵' };
  musicVideos(place, Object.entries(x.videos).map(([name, v]) => ({ id: v, name, kind: kinds[name], ...(name === 'kids' ? {} : tip) })));
}

// The places in the orchestra, seen from the audience: [from, to] in degrees from the right, and the inner and outer edge.
const SEATS = { violins: [116, 180, 52, 108], violas: [66, 114, 52, 108], cellos: [0, 64, 52, 108], keys: [144, 180, 112, 158], woodwinds: [54, 142, 112, 158], basses: [0, 52, 112, 158], brass: [34, 146, 162, 200], percussion: [48, 132, 204, 242] };
const SEAT_FACE = { violins: 'violin', violas: 'viola', cellos: 'cello', keys: 'piano', woodwinds: 'oboe', basses: 'bass', brass: 'trumpet', percussion: 'timpani' };
const seatFamily = s => instrument(SEAT_FACE[s]).family;
const seatName = s => s === 'keys' ? [instrument('harp'), instrument('piano'), instrument('celesta')].map(x => MT().instruments[x.id].name).join(', ') : ['woodwinds', 'brass', 'percussion'].includes(s) ? MT().families[seatFamily(s)] : MT().instruments[SEAT_FACE[s]].name;
function seatMap(pick) {
  const NS = 'http://www.w3.org/2000/svg';
  const svg = (tag, a) => { const e = document.createElementNS(NS, tag); Object.entries(a).forEach(([k, v]) => e.setAttribute(k, v)); return e; };
  const map = svg('svg', { viewBox: '-4 0 508 290', class: 'seats', role: 'group' });
  map.setAttribute('aria-label', 'The orchestra, seen from the audience');
  const at = (deg, r) => { const a = deg * Math.PI / 180; return [250 + r * Math.cos(a), 248 - r * Math.sin(a)].map(n => n.toFixed(1)).join(' '); };
  for (const [name, [a, b, r1, r2]] of Object.entries(SEATS)) {
    const g = svg('g', { tabindex: 0, role: 'button', 'data-seat': name, 'data-family': seatFamily(name) });
    g.setAttribute('aria-label', seatName(name));
    g.append(svg('path', { d: 'M' + at(a, r2) + 'A' + r2 + ' ' + r2 + ' 0 0 0 ' + at(b, r2) + 'L' + at(b, r1) + 'A' + r1 + ' ' + r1 + ' 0 0 1 ' + at(a, r1) + 'Z' }));
    const few = { violins: 5, violas: 3, cellos: 4, keys: 2, woodwinds: 7, basses: 3, brass: 8, percussion: 5 }[name];
    for (let i = 0; i < few; i++) { const [cx, cy] = at(a + (b - a) * (i + 0.5) / few, (r1 + r2) / 2).split(' '); g.append(svg('circle', { cx, cy, r: 9 })); }
    const go = () => pick(name, g);
    g.addEventListener('click', go);
    g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
    map.append(g);
  }
  map.append(svg('circle', { cx: 250, cy: 246, r: 14, class: 'leader' }));
  const stick = svg('text', { x: 250, y: 280, 'text-anchor': 'middle' });
  stick.textContent = tr('Conductor');
  stick.setAttribute('translate', 'no');
  map.append(stick);
  return map;
}
function drawSeats(box, id) {
  const say = el('div', { className: 'seat-say' });
  say.setAttribute('role', 'status');
  const pick = (name, g) => {
    map.querySelectorAll('[data-seat]').forEach(e => e.setAttribute('aria-pressed', String(e === g)));
    say.replaceChildren(own('h2', seatName(name)), el('div', { className: 'hobbies' }, ...MU().instruments.filter(x => x.seat === name).map(x => musicTile(x))));
  };
  const map = seatMap(pick);
  box.replaceChildren(el('h1', { textContent: 'Where do they sit?' }), el('p', { textContent: 'You sit in the audience. Tap a place and see who plays there.' }), map, say,
    el('p', { className: 'small', textContent: 'This is one way to arrange an orchestra. Every orchestra can choose its own.' }));
  const x = id && instrument(id);
  if (x) pick(x.seat, map.querySelector('[data-seat=' + x.seat + ']'));
}

// ---------- listening ----------

const composer = x => x.by === 'Tchaikovsky' ? MT().tchaikovsky : x.by;
const pieceRow = (x, more) => ({ id: x.video, name: x.id, kind: '', tip: MT().pieces[x.id].story, tipName: MT().pieces[x.id].name, tipFace: '🎼', ...more });
// First the app plays the melody without saying what it is. The child chooses a picture, and then the title comes.
function drawDream(box, id) {
  const all = MU().pieces.filter(x => x.dream), fresh = all.filter(x => !passport().heard.includes(x.id));
  const x = all.find(o => o.id === id) || (fresh.length ? fresh : all)[Math.floor(Math.random() * (fresh.length || all.length))], t = MT();
  const listen = el('button', { className: 'wide', id: 'dream-play', textContent: '▶️ Listen', onclick: () => {
    if (SHOO_BAND.playing) { SHOO_BAND.stop(); ready(); return; }
    SHOO_BAND.play(MU().tunes[x.id], { onEnd: ready });
    listen.textContent = '⏹️ Stop';
    choices.hidden = false;
  } });
  const ready = () => { listen.textContent = '🔁 Listen again'; };
  const end = el('div', {});
  const pictures = x.dream.map(k => { const b = el('button', { className: 'dream', onclick: () => { buttons.forEach(o => o.setAttribute('aria-pressed', String(o === b))); tell(); } }, picture(MU().pictures[k]), own('span', t.pictures[k])); return b; });
  const buttons = pictures;
  const choices = el('div', { className: 'dreams', hidden: true }, ...pictures);
  const tell = () => {
    stamp('heard', x.id);
    const place = el('div', { className: 'job-videos' });
    end.replaceChildren(el('p', { textContent: 'What a picture! There is no wrong answer: music tells everyone another story.' }), el('div', { className: 'job-clue' }, picture('🎼'), el('div', {}, own('b', t.pieces[x.id].name + (x.by ? ', ' + composer(x) : '')), own('p', t.pieces[x.id].story))),
      el('h2', { textContent: 'And now with a real orchestra' }), place, el('button', { className: 'wide plain', textContent: 'Another melody', onclick: () => openMusic('dream', all[(all.indexOf(x) + 1) % all.length].id) }));
    musicVideos(place, [pieceRow(x)]);
  };
  box.replaceChildren(el('h1', { textContent: 'What do you imagine?' }), el('p', { className: 'job-say', textContent: 'Close your eyes and listen. What is happening in this music?' }), listen, choices, end);
}
function drawAnimals(box) {
  const t = MT().animals;
  const place = el('div', { className: 'job-videos many' });
  box.replaceChildren(el('h1', { textContent: 'Animals in the music' }), el('p', { textContent: 'Stand up! First listen, then move like the animal.' }), place);
  musicVideos(place, MU().animals.map(a => ({ id: a.video, name: a.id, kind: '', tip: t[a.id].move, tipName: 'Move with the music', tipFace: a.face })), w => stamp('heard', w.name)).then(() => {
    place.querySelectorAll('.card').forEach(c => { const a = MU().animals.find(y => y.id === c.dataset.kind); if (a) c.before(own('p', a.face + ' ' + t[a.id].name, { className: 'job-lang' }), own('p', t[a.id].about)); });
  });
}
function drawMoodMusic(box, id) {
  const t = MT(), m = MU().moods.find(x => x.id === id);
  const faces = MU().moods.map(x => { const b = el('button', { className: 'hobby', onclick: () => { history.replaceState({ v: 'music', at: 'moods', id: x.id }, ''); drawMusic(history.state); } }, picture(x.face), own('b', t.moods[x.id])); b.setAttribute('aria-pressed', String(x === m)); b.dataset.mood = x.id; return b; });
  const place = el('div', { className: 'job-videos many' });
  box.replaceChildren(el('h1', { textContent: 'What do you need now?' }), el('div', { className: 'hobbies' }, ...faces), place, ...(m ? [el('p', { textContent: 'The same music can feel different on another day. What did you feel?' })] : []));
  if (m) musicVideos(place, m.pieces.map(k => pieceRow(MU().pieces.find(x => x.id === k))), w => stamp('heard', w.name)).then(() => {
    place.querySelectorAll('.card').forEach(c => { const x = MU().pieces.find(y => y.id === c.dataset.kind); if (x) c.before(own('p', t.pieces[x.id].name + (x.by ? ', ' + composer(x) : ''), { className: 'job-lang' }), own('p', t.pieces[x.id].story)); });
  });
}
function drawOpera(box, id) {
  const all = MU().opera, n = Math.max(0, all.findIndex(x => x.id === id)), x = all[n], t = MT().opera[x.id];
  const place = el('div', { className: 'job-videos' });
  box.replaceChildren(el('p', { className: 'job-time', textContent: 'The Magic Flute by Mozart' }), own('h1', x.face + ' ' + t.name), el('p', { className: 'small', textContent: 'Part ' + (n + 1) + ' of ' + all.length }), own('p', t.story, { className: 'job-say' }), place,
    el('div', { className: 'job-clue' }, picture('💭'), el('div', {}, el('b', { textContent: 'And you?' }), own('p', t.ask))),
    n + 1 < all.length ? el('button', { className: 'wide', textContent: 'Next part', onclick: () => openMusic('opera', all[n + 1].id) }) : el('button', { className: 'wide plain', textContent: 'Back to the start of the story', onclick: () => openMusic('opera', all[0].id) }));
  musicVideos(place, [{ id: x.video, name: 'opera' + x.id, kind: '', tip: t.story, tipName: 'In this part', tipFace: x.face }], w => stamp('heard', w.name));
}

// ---------- the conductor ----------

// Two sliders and five families. The app listens to what the child does and answers when the task is done.
function drawConduct(box, id) {
  const all = MU().conductor;
  const key = all.includes(id) ? id : all[0], t = MT().conductor[key], tune = MU().tunes[key];
  const set = { tempo: 1, volume: 0.6, on: new Set(key === 'ode' ? ['strings'] : SHOO_BAND.FAMILIES) };
  let stage = 0, good = 0, won = false;
  const say = el('p', { className: 'bravo' });
  say.setAttribute('role', 'status');
  const go = el('button', { className: 'wide', id: 'band-go', textContent: '▶️ Start the orchestra', onclick: () => { if (SHOO_BAND.playing) { halt(); return; } begin(); } });
  const slider = (name, low, high, value, change) => {
    const i = el('input', { type: 'range', min: 0, max: 100, value, oninput: () => change(+i.value / 100) });
    i.setAttribute('aria-label', name);
    return el('label', { className: 'slide' }, el('span', { textContent: low }), i, el('span', { textContent: high }));
  };
  const players = SHOO_BAND.FAMILIES.map(f => {
    const b = el('button', { className: 'player', onclick: () => { if (set.on.has(f)) set.on.delete(f); else set.on.add(f); mark(); } }, photo(instrument(FAMILY_PHOTO[f]), 330), own('b', MT().families[f]));
    b.dataset.family = f;
    return b;
  });
  const mark = () => players.forEach((b, i) => { const on = set.on.has(SHOO_BAND.FAMILIES[i]); b.setAttribute('aria-pressed', String(on)); SHOO_BAND.turn(SHOO_BAND.FAMILIES[i], on); });
  const scene = picture({ lullaby: '🐻', mountain: '🧌', surprise: '😴', cancan: '💃', ode: '🎉' }[key], 'scene');
  const beat = n => { if (won && key === 'lullaby') return; scene.classList.toggle('left', n % 2 === 0); players.forEach(b => b.classList.toggle('hop', n % 2 === 0)); };
  const begin = () => {
    SHOO_BAND.play(tune, { all: true, loop: true, tempo: set.tempo, volume: set.volume, onBeat: beat });
    mark();
    go.textContent = '⏹️ Stop';
    clearInterval(listening);
    listening = setInterval(check, 500);
  };
  const halt = () => { quiet(); go.textContent = '▶️ Start the orchestra'; };
  const slow = () => set.tempo <= 0.85, soft = () => set.volume <= 0.4, fast = () => set.tempo >= 1.25, strong = () => set.volume >= 0.85;
  // Each task is a list of moments: what must be true, and for how many half seconds.
  const TASKS = { lullaby: [[() => slow() && soft(), 12]], mountain: [[() => slow() && soft(), 6], [() => fast() && strong(), 6]], surprise: [[soft, 6], [strong, 1]], cancan: [[() => fast() && set.on.size === 5, 10]], ode: [[() => set.on.size === 1, 4], [() => set.on.size === 5, 6]] };
  const check = () => {
    if (won || !SHOO_BAND.playing) return;
    const [ok, time] = TASKS[key][stage];
    good = ok() ? good + 1 : 0;
    if (good < time) return;
    good = 0;
    if (++stage < TASKS[key].length) { say.textContent = '👍 Good, go on!'; return; }
    won = true;
    stamp('games', 'conduct-' + key);
    if (key === 'lullaby') scene.textContent = '💤';
    if (key === 'surprise') scene.textContent = '😱';
    say.textContent = '👏 Bravo, maestro! The orchestra followed you.';
  };
  const place = el('div', { className: 'job-videos' });
  const tasks = all.map(k => { const b = own('button', MT().conductor[k].name, { className: 'pill', onclick: () => { history.replaceState({ v: 'music', at: 'conduct', id: k }, ''); drawMusic(history.state); } }); b.setAttribute('aria-pressed', String(k === key)); b.dataset.task = k; return b; });
  box.replaceChildren(el('h1', { textContent: 'Be the conductor' }), el('div', { className: 'choices' }, ...tasks), own('p', t.task, { className: 'job-say job-task' }), scene, say, go,
    el('div', { className: 'board' }, slider('Speed', '🐢 Slow', 'Fast 🐇', 50, v => { set.tempo = 0.5 * 4 ** v; SHOO_BAND.tempo(set.tempo); }), slider('Loudness', '🤫 Soft', 'Loud 📣', 60, v => { set.volume = Math.max(0.12, v); SHOO_BAND.loud(set.volume); })),
    el('h2', { textContent: 'Who plays?' }), el('div', { className: 'players' }, ...players),
    el('p', { className: 'small', textContent: 'The app makes these sounds by itself. They are toy instruments, not real ones.' }),
    ...(noVideos() ? [] : [el('h2', { textContent: 'And now with a real orchestra' }), place]));
  mark();
  if (!noVideos()) musicVideos(place, [pieceRow(MU().pieces.find(x => x.id === key))], w => stamp('heard', w.name));
}

// ---------- games ----------

function drawGames(box) {
  const games = [['🕵️', 'Who am I?', 'Read the riddle and find the instrument', 'who'], ['🪑', 'Find my seat', 'Put the instrument in its place', 'seat'], ['🎵', 'Higher or lower?', 'Two notes, one question', 'high'], ['🪄', 'Be the conductor', 'The orchestra follows you', 'conduct']];
  box.replaceChildren(el('h1', { textContent: 'Music games' }), el('div', { className: 'doors' }, ...games.map(g => door(...g))),
    el('h2', { textContent: 'Without a screen' }), el('ul', { className: 'tips' }, ...['Musical statues: dance, and freeze when the music stops.', 'Kitchen orchestra: make a rhythm with spoons, boxes and plastic cups.', 'Opera at home: sing "Where are my socks?" as if it were the most dramatic thing in the world.', 'Sound hunt: find something that sounds like a drum, a triangle and the wind.'].map(x => el('li', { textContent: x }))));
}
const shuffle = list => list.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
const ROUNDS = 5;
// A game is five questions. A wrong answer can be tried again, and nobody counts mistakes.
function playRounds(box, key, title, rounds) {
  let n = 0;
  const say = el('p', { className: 'bravo' });
  say.setAttribute('role', 'status');
  const area = el('div', {}), row = el('div', { className: 'job-steps' }, ...rounds.map(() => el('i')));
  const next = () => {
    say.textContent = '';
    [...row.children].forEach((e, i) => { e.className = i < n ? 'past' : ''; });
    if (n === rounds.length) {
      stamp('games', key);
      area.replaceChildren(el('div', { className: 'job-badge won' }, picture('🏆', 'job-face'), el('h1', { textContent: 'You did it!' })), el('button', { className: 'wide', textContent: 'Play again', onclick: () => drawMusic(history.state) }), el('button', { className: 'wide plain', textContent: 'Music games', onclick: () => history.back() }));
      return;
    }
    rounds[n](area, right, wrong);
  };
  let done = false;
  const right = text => { if (done) return; done = true; n++; say.textContent = '✅ ' + tr('Yes!') + (text ? ' ' + text : ''); setTimeout(() => { done = false; if (area.isConnected) next(); }, 1700); };
  const wrong = () => { if (!done) say.textContent = '🙂 ' + tr('Almost! Try again.'); };
  say.setAttribute('translate', 'no'); // the name of an instrument is already in the right language
  box.replaceChildren(el('h1', { textContent: title }), row, area, say);
  next();
}
function drawWhoAmI(box) {
  const all = MU().instruments, t = MT().instruments;
  playRounds(box, 'who', 'Who am I?', shuffle(all).slice(0, ROUNDS).map(x => (area, right, wrong) => {
    const near = shuffle(all.filter(o => o.id !== x.id && o.family === x.family)).slice(0, 1), far = shuffle(all.filter(o => o.id !== x.id && !near.includes(o))).slice(0, 2);
    area.replaceChildren(own('p', t[x.id].riddle, { className: 'job-say job-task' }), el('div', { className: 'hobbies answers' }, ...shuffle([x, ...near, ...far]).slice(0, 4).map(o => musicTile(o, () => o === x ? right(t[x.id].name) : wrong()))));
  }));
}
function drawFindSeat(box) {
  const t = MT().instruments;
  playRounds(box, 'seat', 'Find my seat', shuffle(MU().instruments).slice(0, ROUNDS).map(x => (area, right, wrong) => {
    const who = el('div', { className: 'who small-who' }, photo(x, 330), own('b', t[x.id].name));
    who.dataset.family = x.family;
    area.replaceChildren(el('p', { textContent: 'Where does this instrument sit? Tap its place.' }), who, seatMap((name, g) => { if (name === x.seat) { g.setAttribute('aria-pressed', 'true'); right(); } else wrong(); }));
  }));
}
function drawHigher(box) {
  const NOTES = ['C4', 'E4', 'G4', 'C5', 'E5', 'G5', 'C6'];
  playRounds(box, 'high', 'Higher or lower?', [4, 3, 2, 2, 1].map(gap => (area, right, wrong) => {
    const i = Math.floor(Math.random() * (NOTES.length - gap)), up = Math.random() < 0.5, pair = up ? [NOTES[i], NOTES[i + gap]] : [NOTES[i + gap], NOTES[i]];
    const hear = () => SHOO_BAND.two(...pair);
    area.replaceChildren(el('p', { className: 'job-say', textContent: 'Listen to two notes. Does the second one go up or down?' }), el('button', { className: 'wide', id: 'hear', textContent: '▶️ Listen', onclick: hear }),
      el('div', { className: 'job-feel two' }, el('button', { onclick: () => up ? right() : wrong() }, picture('⬆️'), 'Up'), el('button', { onclick: () => up ? wrong() : right() }, picture('⬇️'), 'Down')));
    area.dataset.up = up;
  }));
}
// Three questions. Every answer gives points to the instruments that fit it.
function drawMatch(box) {
  const QUESTIONS = [['How would you like to make music?', 'how', [['🌬️', 'Blow', 'blow'], ['🎹', 'Press keys', 'press'], ['🎻', 'Use a bow', 'bow'], ['🥁', 'Tap and hit', 'hit'], ['👆', 'Pluck strings', 'pluck']]],
    ['Which sounds do you like?', 'sounds', [['✨', 'High and sparkling', 'high'], ['🌊', 'Low and deep', 'low'], ['📣', 'Loud and proud', 'loud'], ['🪶', 'Soft and gentle', 'soft']]],
    ['How big may it be?', 'size', [['🎒', 'Small, so I can take it along', 1], ['🧍', 'About as big as me', 2], ['🐘', 'Huge!', 3]]]];
  const chosen = {};
  const ask = n => {
    if (n === QUESTIONS.length) { answer(); return; }
    const [text, key, items] = QUESTIONS[n];
    const row = el('div', { className: 'job-steps' }, ...QUESTIONS.map((_, i) => el('i', { className: i <= n ? 'past' : '' })));
    box.replaceChildren(el('p', { className: 'job-time', textContent: 'Which instrument suits me?' }), row, el('h1', { textContent: text }), el('div', { className: 'doors' }, ...items.map(([face, name, v]) => el('button', { className: 'door', onclick: () => { chosen[key] = v; ask(n + 1); } }, picture(face), el('b', { textContent: name })))));
  };
  const answer = () => {
    const points = x => (x.how.includes(chosen.how) ? 4 : 0) + (x.sounds.includes(chosen.sounds) ? 2 : 0) + (x.size === chosen.size ? 1.5 : 0);
    const best = shuffle(MU().instruments).sort((a, b) => points(b) - points(a)).slice(0, 3);
    stamp('games', 'match');
    box.replaceChildren(el('h1', { textContent: 'Today you could discover' }), el('div', { className: 'hobbies' }, ...best.map(x => musicTile(x))), el('p', { textContent: 'This is a game. You can fall in love with any instrument.' }), el('button', { className: 'wide plain', textContent: 'Play again', onclick: () => ask(0) }));
  };
  ask(0);
}
$('#stop-music').addEventListener('click', () => openMusic());
document.addEventListener('visibilitychange', () => { if (document.hidden && !$('#music').hidden && window.SHOO_BAND && SHOO_BAND.playing) drawMusic(history.state); });

// ---------- the music page, for parents ----------

const musicSay = () => musicOn() ? 'Children can open it from Home.' : S.music === null ? 'Hidden now, because only children under 3 are watching. Turn it on to show it anyway.' : 'Children can\'t open it.';
function drawMusicCard() { $('#music-state').textContent = musicSay(); }
$('#to-musicset').addEventListener('click', () => { go('musicset'); drawMusicSet(); });
$('#music-on').addEventListener('change', () => { S.music = $('#music-on').checked; save(); drawMusicSet(); drawOff(); });
async function drawMusicSet() {
  $('#music-on').checked = musicOn();
  $('#music-on-say').textContent = musicSay();
  drawMusicCard();
  await musicReady().catch(() => {});
  if (!musicHere() && !(MU() && (window.SHOO_MUSIC_TEXT || {}).en)) return;
  const p = passport(), t = MT(), wishes = Object.entries(p.want).filter(([id]) => instrument(id));
  const FACE = { yes: '😍 Yes, very much!', maybe: '🤔 Maybe, I want to see more', show: '❤️ I want to show my parents' };
  $('#music-found').replaceChildren(...(!musicDone() ? [el('p', { textContent: 'Nothing discovered yet.' })] : [
    el('p', { textContent: 'Instruments met: ' + p.met.length + ' of ' + MU().instruments.length }), el('p', { textContent: 'Music heard: ' + p.heard.length }), el('p', { textContent: 'Games won: ' + p.games.length }),
    el('h3', { textContent: 'What my child would like to try' }), ...(wishes.length ? [el('ul', { className: 'log' }, ...wishes.map(([id, w]) => el('li', {}, photo(instrument(id), 330), el('div', {}, own('b', t.instruments[id].name), el('small', { textContent: FACE[w] })))))] : [el('p', { textContent: 'Nothing chosen yet.' })]),
    el('button', { className: 'wide plain', id: 'music-clear', textContent: 'Start over', onclick: () => { const before = passport(); store.set('music', null); drawMusicSet(); toast('Music passport cleared.', 'Undo', () => { store.set('music', before); drawMusicSet(); }); } })]));
  if ($('#music-videos').open) drawMusicList();
}
$('#music-videos').addEventListener('toggle', () => { if ($('#music-videos').open) drawMusicList(); });
async function drawMusicList() {
  const box = $('#music-list'), say = $('#music-list-say'), t = MT();
  if (!box.children.length) say.textContent = 'Loading…';
  const rows = [...MU().instruments.flatMap(x => Object.values(x.videos).map(id => ({ id, name: t.instruments[x.id].name }))), ...MU().pieces.map(x => ({ id: x.video, name: t.pieces[x.id].name })), ...MU().animals.map(x => ({ id: x.video, name: t.animals[x.id].name })), ...MU().opera.map(x => ({ id: x.video, name: t.opera[x.id].name }))];
  const once = [...new Map(rows.map(r => [r.id, { ...r, name: [...new Set(rows.filter(o => o.id === r.id).map(o => o.name))].slice(0, 3).join(', ') }])).values()];
  const { list, failed } = await jobVideos(once);
  if (failed) { say.textContent = MESSAGES[failed.message] || MESSAGES.offline; return; }
  say.textContent = list.length + (list.length === 1 ? ' video' : ' videos') + (list.length < once.length ? '. ' + (once.length - list.length) + ' more can\'t be shown: hidden by you or no longer on YouTube.' : '');
  const first = w => MU().first.includes(w.id);
  box.replaceChildren(...list.sort((a, b) => first(b) - first(a)).map(w => el('li', {}, thumb(w.v), el('div', {}, own('b', w.name), own('small', clock(w.v.time) + '. ' + w.v.title), ...(first(w) ? [el('small', { className: 'look-first', textContent: '👀 Watch it first' })] : [])), el('button', { textContent: 'Watch', onclick: () => play(w.v, [w.v]) }))));
}

// ---------- cards ----------

const clock = t => {
  const h = Math.floor(t / 3600), m = Math.floor(t / 60) % 60, s = String(t % 60).padStart(2, '0');
  return h ? h + ':' + String(m).padStart(2, '0') + ':' + s : m + ':' + s;
};
const compact = { format: n => new Intl.NumberFormat(I18N.code, { notation: 'compact', maximumFractionDigits: 1 }).format(n) };
function age(date) {
  const d = (Date.now() - Date.parse(date)) / DAY;
  if (!(d >= 0)) return '';
  const [n, unit] = d < 1 ? [0, ''] : d < 30 ? [d, 'day'] : d < 365 ? [d / 30.4, 'month'] : [d / 365, 'year'];
  const k = Math.floor(n);
  return k ? k + ' ' + unit + (k > 1 ? 's' : '') + ' ago' : 'Today';
}
const info = v => [v.views ? compact.format(v.views) + ' views' : '', age(v.date)].filter(Boolean).join(' · ');

const avatars = store.get('avatars') || {};
function avatar(v) {
  const e = el('span', { className: 'ava' });
  e.dataset.channel = v.channelId;
  if (avatars[v.channelId]) e.append(el('img', { src: avatars[v.channelId], alt: '', loading: 'lazy' }));
  else {
    e.textContent = (v.channel.trim()[0] || '').toUpperCase();
    e.style.background = COLORS[[...v.channel].reduce((n, c) => n + c.codePointAt(0), 0) % COLORS.length];
  }
  return e;
}
// Channel pictures arrive after the videos are already on screen.
async function loadAvatars(videos) {
  const all = [...new Set(videos.map(v => v.channelId))].filter(id => id && !avatars[id]);
  const ids = all.slice(0, 50);
  if (!ids.length) return;
  const j = await api('channels', { part: 'snippet', id: ids.join(','), maxResults: 50, fields: 'items(id,snippet/thumbnails/default/url)' }).catch(() => ({}));
  (j.items || []).forEach(c => { const t = c.snippet.thumbnails; if (t && t.default) avatars[c.id] = t.default.url; });
  store.set('avatars', avatars);
  document.querySelectorAll('.ava[data-channel]').forEach(e => {
    const src = avatars[e.dataset.channel];
    if (src && !e.querySelector('img')) e.replaceChildren(el('img', { src, alt: '' }));
  });
  if (j.items && all.length > 50) loadAvatars(all.slice(50).map(channelId => ({ channelId })));
}

// WebP pictures are smaller; the few videos without one fall back to JPG.
function thumb(v, first) {
  const img = el('img', { alt: '', decoding: 'async', loading: first ? 'eager' : 'lazy' });
  if (first) img.fetchPriority = 'high';
  img.onerror = () => { img.onerror = null; img.src = 'https://i.ytimg.com/vi/' + v.id + '/hqdefault.jpg'; };
  img.src = 'https://i.ytimg.com/vi_webp/' + v.id + '/hqdefault.webp';
  const age = ageText(v);
  return el('span', { className: 'thumb' }, img, ...(age ? [el('span', { className: 'age', textContent: age })] : []), el('span', { className: 'dur', textContent: clock(v.time) }));
}
function card(v, list, first) {
  return el('button', { className: 'card', onclick: () => play(v, list) }, thumb(v, first),
    el('span', { className: 'meta' }, avatar(v),
      el('span', {}, el('b', { textContent: v.title, translate: false }), el('small', { textContent: [v.channel, info(v)].filter(Boolean).join(' · ') }))));
}
const blank = () => el('div', { className: 'card wait' }, el('span', { className: 'thumb' }),
  el('span', { className: 'meta' }, el('span', { className: 'ava' }), el('span', {}, el('i'), el('i'))));

// A feeling opens with three videos from three channels.
function threeFirst(videos) {
  const first = [], from = new Set();
  for (const v of videos) if (first.length < 3 && !from.has(v.channelId)) { first.push(v); from.add(v.channelId); }
  return [...first, ...videos.filter(v => !first.includes(v))];
}

function draw(list, append) {
  let videos = visible(list);
  const have = append ? current.length : 0;
  if (!list.local) { // videos already on screen keep their place
    const seen = new Set(append ? current.map(v => v.id) : []);
    const kept = append ? current.filter(v => videos.some(x => x.id === v.id)) : [];
    let fresh = byAge(videos.filter(v => !seen.has(v.id)));
    if (!append && topic >= 0 && topics()[topic].mood) fresh = threeFirst(fresh);
    videos = [...kept, ...(S.watch ? [...fresh.filter(languageOf), ...fresh.filter(v => !languageOf(v))] : fresh)]; // unknown language last
  }
  const same = append && videos.length >= have && videos.slice(0, have).every((v, i) => v.id === current[i].id);
  if (same) {
    const added = videos.slice(have);
    current.push(...added);
    $('#list').append(...added.map(v => card(v, current)));
  } else {
    current = videos;
    current.keepPlaying = topic >= 0 && !!topics()[topic].keepPlaying; // lullabies go on by themselves
    current.waits = topic >= 0 && !!topics()[topic].stop; // the last video before sleep is really the last
    $('#list').replaceChildren(...current.map((v, i) => card(v, current, i < 3)));
  }
  const more = hasMore(list);
  $('#more').hidden = !more;
  busy($('#more'), false);
  auto = more;
  say(current.length ? '' : topic >= 0 && topics()[topic].mood ? 'No videos here now. Try another feeling.' : channelOf(query) ? 'The filter hides all videos of this channel. Try another one.' : S.watch ? 'No videos in this language here. Try another topic, or tap 🌍 All.' : 'Nothing to show here. Try something else.');
  drawn = signature();
  loadAvatars(current);
  if (auto) setTimeout(() => { if (auto && !$('#home').hidden && $('#more').getBoundingClientRect().top < innerHeight + 900) addMore(); }, 250);
}

// A hidden word or a new setting can remove a topic, so the screen looks for its topic again.
function fixTopic() {
  if (topic < 0) return;
  const all = topics();
  const fits = t => !!t && !t.page && (t.directory ? !query || !!channelOf(query) : t.likes ? !!chosenIn(query).length : t.docs ? query === t.q || docsShown().some(d => query === DOC_TOPIC + '-' + d.key) : t.q === query);
  if (fits(all[topic])) return;
  const i = all.findIndex(fits);
  if (i < 0) restart();
  else topic = i;
}

async function render() {
  fixTopic();
  const mine = ++turn;
  drawn = '';
  auto = false;
  drawChips();
  drawTime();
  $('#more').hidden = true;
  const inList = topic >= 0 && !!topics()[topic].directory;
  const one = inList && CHANNELS.find(c => c.id === channelOf(query) && channelShown(c));
  if (inList && !one) query = '';
  $('#directory').hidden = !inList || !!one;
  $('#channel-head').hidden = !one;
  if (one) $('#channel-now').replaceChildren(channelBox(one, 'div'));
  if (inList && !one) {
    $('#list').replaceChildren();
    say('');
    drawDirectory();
    idle(warmUp);
    return;
  }
  if (topic < 0 && matcher.text(query)) { $('#list').replaceChildren(); say("Let's search for something else."); return; }
  say('');
  if (topic >= 0 && topics()[topic].picks) { // chosen by the parent, already on the phone
    draw({ videos: S.picks, local: true });
    idle(warmUp);
    return;
  }
  const old = savedFeed(query);
  if (old) draw(old); // shown at once, even if a newer list is on the way
  else $('#list').replaceChildren(...Array.from({ length: 6 }, blank));
  if (!isFresh(old)) {
    try {
      let list = await fetchList(query);
      if (visible(list).length < 6 && hasMore(list)) list = await fetchList(query, true).catch(() => list);
      if (mine !== turn) return;
      // Don't move the list under a child who is already scrolling; the new one shows next time.
      if (!old || (scrollY < 80 && !$('#home').hidden)) draw(list);
    } catch (e) {
      if (mine !== turn || old) return;
      $('#list').replaceChildren();
      say(MESSAGES[e.message] || MESSAGES.offline);
      return;
    }
  }
  idle(warmUp);
}

let auto = false;
async function addMore() {
  const mine = turn;
  auto = false;
  busy($('#more'), true);
  const before = current.length;
  try {
    // A page can be hidden completely by the filter; then look a little further.
    let list;
    for (let n = 0; n < 3; n++) {
      list = await fetchList(query, true);
      if (mine !== turn) return;
      if (visible(list).length > before || !hasMore(list)) break;
    }
    draw(list, true);
    if (current.length === before) { auto = false; $('#more').hidden = true; toast('No more videos here. Try another topic.'); }
  } catch (e) {
    if (mine !== turn) return;
    busy($('#more'), false);
    toast(MESSAGES[e.message] || MESSAGES.offline);
  }
}
function busy(button, on) {
  button.disabled = on;
  button.textContent = on ? 'Loading…' : 'More videos';
}
let toastTimer = 0;
function toast(text, action, run) {
  $('#toast').textContent = text;
  if (action) $('#toast').append(el('button', { textContent: action, onclick: () => { $('#toast').hidden = true; run(); } }));
  $('#toast').hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { $('#toast').hidden = true; }, action ? 4000 : 3000);
}
$('#more').addEventListener('click', addMore);
new IntersectionObserver(e => { if (e[0].isIntersecting && auto && !$('#home').hidden) addMore(); }, { rootMargin: '900px' }).observe($('#more'));

// Once the first list is up, get the player and the other topics ready in the background.
const idle = fn => (window.requestIdleCallback ? requestIdleCallback(fn, { timeout: 2000 }) : setTimeout(fn, 400));
let warm = false;
async function warmUp() {
  if (warm) return;
  warm = true;
  Object.keys(localStorage).filter(k => /^(list|feed:en):/.test(k)).forEach(k => localStorage.removeItem(k)); // lists from older versions
  startPlayer().catch(() => {});
  if (navigator.connection && navigator.connection.saveData) return;
  if (S.watch) return; // each language costs searches of its own, so only what is opened gets loaded
  for (const t of topics().filter(plain).slice(0, 10)) {
    try { await fetchList(t.q); } catch (e) { return; }
  }
}

document.querySelectorAll('[data-home]').forEach(b => b.addEventListener('click', () => openTopic(firstTopic())));
document.querySelectorAll('[data-parent]').forEach(b => b.addEventListener('click', () => {
  if (unlocked && !$('#watch').hidden) { history.back(); return; } // a parent's preview was opened from there
  go('parent');
  if (!unlocked) $('#pin').focus();
}));

// ---------- search ----------

const recent = () => store.get('recent') || [];
function remember(q) { store.set('recent', [q, ...recent().filter(x => x !== q)].slice(0, 8)); }
function search(q) {
  topic = -1;
  query = q;
  if (!matcher.text(q)) remember(q);
  places.home = 0;
}
$('#bar-form').addEventListener('submit', e => {
  e.preventDefault();
  const q = $('#bar-in').value.trim();
  if (!q) return;
  $('#bar-in').blur();
  search(q);
  scrollTo(0, 0);
  render();
});
function leaveFind(q) {
  search(q);
  $('#find-in').blur();
  history.back(); // returns to home, which draws the results
}
$('#to-search').addEventListener('click', () => {
  go('find');
  $('#recent').replaceChildren(...recent().filter(q => !matcher.text(q)).map(q => {
    const b = el('button', { onclick: () => leaveFind(q) }, $('#to-search svg').cloneNode(true), q);
    return el('li', {}, b);
  }));
  $('#find-in').value = '';
  $('#find-in').focus();
});
$('#find-form').addEventListener('submit', e => {
  e.preventDefault();
  const q = $('#find-in').value.trim();
  if (q) leaveFind(q);
});

// ---------- player ----------

let player = null;
let ready = null;
let now = null;
let queue = [];

function loadApi() {
  return ready || (ready = new Promise((ok, no) => {
    window.onYouTubeIframeAPIReady = ok;
    document.head.append(el('script', { src: 'https://www.youtube.com/iframe_api', onerror: () => { ready = null; no(new ApiError('offline')); } }));
  }));
}

// The player is created once, ahead of time, and then only switches videos.
let starting = null;
function startPlayer() {
  return starting || (starting = loadApi().then(() => {
    // The sandbox lets the player play, but not open YouTube or any other page.
    const frame = el('iframe', { id: 'player', title: 'Video player', allow: 'autoplay; encrypted-media; fullscreen; picture-in-picture', allowFullscreen: true, referrerPolicy: 'strict-origin-when-cross-origin' });
    frame.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-presentation');
    frame.src = 'https://www.youtube.com/embed/?' + new URLSearchParams({ enablejsapi: 1, autoplay: 1, playsinline: 1, rel: 0, iv_load_policy: 3, fs: 0, origin: location.origin }); // fs: 0, the app has its own full screen button
    $('#player').replaceWith(frame);
    player = new YT.Player(frame, {
      events: {
        onReady: e => { playerReady = true; calmPlayer(); if (now) e.target.loadVideoById(now.id); },
        onStateChange: e => {
          if (e.data === 1) calmPlayer();
          if (e.data !== 0 || !now) return;
          if (lastOne && lastOne === now) endTime();
          else if (now.mission) theEnd(true);
          else if (queue.waits) theEnd(true);
          else if ((S.autoNext && !S.calm) || queue.keepPlaying) skip(queue.keepPlaying);
          else if (S.calm) theEnd(true);
        },
        onError: () => { if (now && now.mission) theEnd(true); else if (now) skip(); }
      }
    });
  }).catch(e => { starting = null; throw e; }));
}
let playerReady = false;

// ---------- full screen ----------

// The page lays the video out over the whole screen by itself, and also asks the browser to hide its bars.
// On iPhones the second part is not available, the first still works.
const page = document.documentElement;
const isFull = () => page.classList.contains('full');
function setFull(on) {
  if (on === isFull()) return;
  page.classList.toggle('full', on);
  if (on) {
    const ask = page.requestFullscreen || page.webkitRequestFullscreen;
    if (!ask) return;
    Promise.resolve(ask.call(page)).then(() => screen.orientation && screen.orientation.lock && screen.orientation.lock('landscape')).catch(() => {});
  } else if (document.fullscreenElement || document.webkitFullscreenElement) {
    Promise.resolve((document.exitFullscreen || document.webkitExitFullscreen).call(document)).catch(() => {});
  }
}
$('#full-on').addEventListener('click', () => { setFull(true); $('#full-off').focus({ preventScroll: true }); });
$('#full-off').addEventListener('click', () => setFull(false));
// Esc on a computer, or Back on Android
['fullscreenchange', 'webkitfullscreenchange'].forEach(n => document.addEventListener(n, () => {
  if (!document.fullscreenElement && !document.webkitFullscreenElement) setFull(false);
}));
document.addEventListener('keydown', e => { if (e.key === 'Escape') setFull(false); });

function describe(v) {
  $('#now-title').textContent = v.title;
  $('#now-info').textContent = [ageText(v), info(v)].filter(Boolean).join(' · ');
  $('#now-channel').textContent = v.channel;
  $('#now-ava').replaceChildren(avatar(v));
  $('#hide-open span').textContent = isHiddenVideo(v) || isHiddenChannel(v) ? 'Unhide' : 'Hide';
  $('#age-open').hidden = !unlocked; // only in a parent's preview
  if ($('#hide-box').open) $('#hide-box').close();
}

// ---------- calm mode ----------

// The picture is softened by the browser, on top of YouTube's player. It can't see or change the video itself.
function calmFilter() {
  const c = S.calmSet, hour = new Date().getHours();
  const light = !c.evening ? 1 : hour >= 20 || hour < 6 ? 0.75 : hour >= 18 ? 0.85 : 0.95;
  return ['saturate(' + c.color / 100 + ')', ...(c.soft ? ['contrast(.9)'] : []), ...(c.warm ? ['sepia(.15)'] : []), 'brightness(' + light + ')'].join(' ');
}
function applyCalm() {
  page.classList.toggle('calm', S.calm);
  page.classList.toggle('calm-screen', S.calm && S.calmSet.screen);
  page.classList.toggle('fading', fading());
  page.style.setProperty('--pictures', S.calm ? calmFilter() : 'none');
  page.style.setProperty('--calm', [...(S.calm ? [calmFilter()] : []), ...(fading() ? ['brightness(' + (1 - 0.75 * fadePart()).toFixed(3) + ')'] : [])].join(' ') || 'none');
}
// YouTube's own speed and sound are left alone until calm mode or a fade-out changes them. YouTube can remember the
// sound, so this is saved: if the app is closed during a fade-out, the next video still starts at full sound.
let changedPlayer = store.get('player') === true;
function calmPlayer() {
  applyCalm();
  const change = S.calm || fading();
  if (!playerReady || (!change && !changedPlayer)) return;
  if (player.setPlaybackRate) player.setPlaybackRate(S.calm ? S.calmSet.speed : 1);
  const full = S.calm ? S.calmSet.volume : 100;
  if (player.setVolume) player.setVolume(Math.round(fading() ? full * fadeVolume() : full));
  if (change !== changedPlayer) store.set('player', changedPlayer = change);
}

// Lullabies fade out over their whole length: the sound gets softer and the picture darker, little by little.
// The next lullaby comes in softly and is never louder than half, so that it doesn't wake the child.
let softly = false; // this lullaby started by itself after another one
const fading = () => !!now && !!queue.keepPlaying && S.fade;
const fadePart = () => now && now.time && playerReady && player.getCurrentTime ? Math.min(1, Math.max(0, player.getCurrentTime() / now.time)) : 0;
const fadeVolume = () => (1 - fadePart()) ** 1.5 * (softly ? 0.5 * Math.min(1, player.getCurrentTime() / 15) : 1);
setInterval(() => { if (fading() && playerReady && player.getPlayerState() === 1) calmPlayer(); }, 1000);
function drawFade() {
  $('#fade').hidden = !(now && queue.keepPlaying);
  $('#fade span').textContent = S.fade ? 'Fade out: on' : 'Fade out: off';
  $('#fade').setAttribute('aria-pressed', String(S.fade));
}
$('#fade').addEventListener('click', () => {
  S.fade = !S.fade;
  save();
  drawFade();
  calmPlayer();
  toast(!S.fade ? 'Fade out is off.' : isIos ? 'The picture gets darker until the end. Lower the sound with the side buttons.' : 'The sound gets softer and the picture darker, until the end.');
});

// Instead of YouTube's own suggestions after a video.
function theEnd(on) {
  $('#ended').hidden = !on;
  $('.stage > .frame:not(#ended)').hidden = on;
  $('#another').textContent = !now || !now.mission || unlocked ? 'Choose another' : now.music ? 'Back to the music' : 'Continue the mission';
}
$('#again').addEventListener('click', () => { if (now) play(now, queue); });
$('#another').addEventListener('click', () => { if (now && now.mission) leaveVideo(); else history.back(); });

let kidsVideo = null; // the last video opened by the children, and where it stopped
function play(v, list, at, next) {
  if (stopReason()) { show('timeup'); return; }
  const first = $('#watch').hidden;
  theEnd(false);
  now = v;
  queue = list;
  softly = !!next;
  drawFade();
  if (!unlocked) kidsVideo = { v, list, at: at || 0 };
  if (playerReady) player.loadVideoById(v.id, at || 0); // first, so the video starts while the page is drawn
  if (first) go('watch');
  scrollTo(0, 0);
  describe(v);
  drawClue(v);
  const i = list.indexOf(v);
  $('#next').replaceChildren(...[...list.slice(i + 1), ...list.slice(0, Math.max(i, 0))].slice(0, 20).map(x => card(x, list)));
  if (!playerReady) startPlayer().catch(() => { if (now === v) $('#now-info').textContent = MESSAGES.offline; });
}
function skip(around) {
  const i = queue.indexOf(now);
  const n = queue[i + 1] || (around && queue[0]); // lullabies start over after the last one
  if (!n) return;
  play(n, queue, 0, true);
}
function keepPlace() {
  if (now && playerReady && kidsVideo && kidsVideo.v === now && player.getCurrentTime) kidsVideo.at = Math.max(0, Math.floor(player.getCurrentTime()) - 2);
}
function stop() {
  keepPlace();
  lastOne = null;
  now = null;
  if (playerReady) player.stopVideo();
}
const idOf = p => ((p.getVideoUrl && p.getVideoUrl()) || '').replace(/^.*[?&]v=([\w-]{11}).*$/, '$1');

// YouTube's own player can suggest other videos. If one is opened, it goes through the filter too.
let checking = '';
setInterval(async () => {
  if (!now || !playerReady) return;
  const id = idOf(player);
  if (!/^[\w-]{11}$/.test(id) || id === now.id || id === checking) return;
  if (player.getPlayerState() !== 1) return;
  checking = id;
  const wanted = now;
  player.pauseVideo();
  const v = (await details([id]).catch(() => []))[0];
  checking = '';
  if (now !== wanted || idOf(player) !== id) return;
  if (v && !why(v)) { now = v; describe(v); player.playVideo(); }
  else player.loadVideoById(wanted.id);
}, 700);

// One question, two clear answers: only this video, or everything from its channel.
function askHide() {
  const v = now;
  const video = isHiddenVideo(v);
  const channel = isHiddenChannel(v);
  const say2 = (id, title, text) => { $(id + ' b').textContent = title; $(id + ' small').textContent = text; };
  $('#hide-head').textContent = video || channel ? 'Hidden from kids' : 'What should disappear?';
  say2('#hide-video', video ? 'Show this video again' : 'Only this video', v.title);
  say2('#hide-channel', channel ? 'Show the channel again' : 'The whole channel', channel ? 'All videos from ' + v.channel + ' come back' : 'All videos from ' + v.channel);
  $('#hide-box').showModal();
}
$('#hide-open').addEventListener('click', askHide);
$('#hide-cancel').addEventListener('click', () => $('#hide-box').close());
$('#hide-box').addEventListener('click', e => { if (e.target === $('#hide-box')) $('#hide-box').close(); }); // a tap outside
const isHiddenVideo = v => S.hiddenIds.some(h => h.id === v.id);
const isHiddenChannel = v => S.channels.includes(v.channel);
const unhideVideo = id => { S.hiddenIds = S.hiddenIds.filter(h => h.id !== id); };
const unhideChannel = name => { S.channels = S.channels.filter(c => c !== name); };

function hideNow(hide, unhide, text) {
  const v = now;
  const list = queue;
  hide(v);
  save();
  toast(text, 'Undo', () => {
    unhide(v);
    save();
    if (!$('#watch').hidden) play(v, list);
    else if (!$('#home').hidden) render();
    repaintPicks();
  });
  const rest = queue.filter(x => !why(x));
  rest.keepPlaying = queue.keepPlaying;
  rest.waits = queue.waits;
  const after = queue.slice(queue.indexOf(v) + 1).find(x => !why(x)) || rest[0];
  if (after) play(after, rest); else history.back();
}
// The same answers bring it back when a parent opens something that is hidden.
function unhideNow(unhide, text) {
  unhide(now);
  save();
  describe(now);
  toast(text);
}
$('#hide-video').addEventListener('click', () => {
  const unhide = v => unhideVideo(v.id);
  if (isHiddenVideo(now)) unhideNow(unhide, 'Video is no longer hidden');
  else hideNow(v => S.hiddenIds.push({ id: v.id, title: v.title }), unhide, 'Video hidden');
});
$('#hide-channel').addEventListener('click', () => {
  const unhide = v => unhideChannel(v.channel);
  if (isHiddenChannel(now)) unhideNow(unhide, 'Channel is no longer hidden');
  else hideNow(v => { keepName(v); S.channels.push(v.channel); }, unhide, 'Channel hidden');
});
const repaintPicks = () => document.querySelectorAll('.pc').forEach(e => e.repaint && e.repaint());

// ---------- background ----------

const SUN = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M5.300 18.700l1.400-1.400M17.300 6.700l1.400-1.400"/></svg>';
const MOON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.500A8.500 8.500 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500z"/></svg>';
const systemDark = matchMedia('(prefers-color-scheme: dark)');
function applyTheme() {
  applyCalm();
  document.documentElement.dataset.theme = S.theme;
  const black = S.theme ? S.theme === 'dark' : systemDark.matches;
  $('meta[name=theme-color]').content = black ? '#000000' : '#ffffff';
  document.querySelectorAll('[data-theme-switch]').forEach(b => {
    b.innerHTML = black ? SUN : MOON;
    b.setAttribute('aria-label', black ? 'White background' : 'Black background');
    b.onclick = () => { S.theme = black ? 'light' : 'dark'; save(); applyTheme(); drawThemes(); };
  });
}
function drawThemes() { $('#theme-follow').checked = !S.theme; }
$('#theme-follow').addEventListener('change', () => { S.theme = $('#theme-follow').checked ? '' : systemDark.matches ? 'dark' : 'light'; save(); applyTheme(); });
systemDark.addEventListener('change', applyTheme);

// ---------- viewing time ----------

// Only minutes when a video is really playing count. Parents' previews don't.
const LIMITS = [0, 5, 15, 30, 45, 60, 90, 120];
const dayKey = d => d.toLocaleDateString('sv'); // 2027-01-31
const today = () => dayKey(new Date());
function watched() {
  const w = store.get('watched');
  return w && w.day === today() ? w : { day: today(), seconds: 0, extra: 0 };
}
// With more children each one has their own time. What they watch together counts for everyone who is there.
const times = () => { const t = store.get('times'); return t && t.day === today() ? t.of : {}; };
const timeOf = id => times()[id] || { seconds: 0, extra: 0 };
function shareTime() {
  const first = lead();
  if (!first) return;
  const { day, base, ...w } = watched(); // base: where the time stood when these children started
  const of = { ...times(), [first.id]: w };
  for (const k of party()) if (k.id !== first.id) of[k.id] = { ...timeOf(k.id), seconds: timeOf(k.id).seconds + Math.max(0, w.seconds - (base || 0)) };
  store.set('times', { day, of });
  store.set('watched', { day, ...w, base: w.seconds });
}
const secondsLeft = () => { const w = watched(); return S.limit * 60 + w.extra - w.seconds; };
const isOff = day => !!S.off && day >= S.off.from && day <= S.off.until; // a break set by the parent
// Why children can't watch now: 'off' (break), 'done' (the child chose to stop), 'time' (limit), or '' if they can.
// 'young' (under two), 'night' (an hour before bed), 'rest' (a break after one sitting) come from the calm mode page.
const stopReason = () => unlocked ? '' : S.young && childAges().length && childAges().every(a => a < 2) ? 'young' : isOff(today()) ? 'off' : watched().done ? 'done'
  : S.limit && secondsLeft() <= 0 ? 'time' : isNight() ? 'night' : sitting().until > Date.now() ? 'rest' : '';
const clockText = ms => new Date(ms).toLocaleTimeString(I18N.code === 'en' ? 'en-GB' : I18N.code, { hour: '2-digit', minute: '2-digit' });
const toMinutes = t => +t.slice(0, 2) * 60 + +t.slice(3);
function isNight() {
  if (!S.bedtime || store.get('nightPass') === today()) return false;
  const d = new Date(), m = d.getHours() * 60 + d.getMinutes();
  return m >= toMinutes(S.bedtime) - 60 || m < 360;
}
// One sitting: seconds of video since the last long pause, and when a break ends.
const REST = 30 * 60000;
function sitting() {
  const s = store.get('sitting') || { used: 0, last: 0, until: 0 };
  return s.until <= Date.now() && (s.until || Date.now() - s.last > REST) ? { used: 0, last: 0, until: 0 } : s;
}
const minutes = s => { const m = Math.ceil(Math.max(0, Math.round(s * 10) / 10) / 60); return m + (m === 1 ? ' minute' : ' minutes'); };

function drawTime() {
  const left = secondsLeft();
  const text = !S.limit ? '' : watched().done ? 'The child chose to stop for today' : left > 0 ? minutes(left) + ' left today' : "Today's time is over";
  $('#time-now').hidden = !S.limit;
  $('#time-now span').textContent = text;
  drawStars();
  drawToday();
  $('#time-state').textContent = S.limit ? text + '.' : 'There is no limit now.';
  $('#time-state').hidden = !!S.limit; // said next to the buttons
  $('#time-box summary').textContent = 'Viewing time' + forWhom() + ': ' + (S.limit ? minutes(S.limit * 60) + ' a day' : 'no limit');
  $('#limits').replaceChildren(...[...new Set([...LIMITS, S.limit])].sort((a, b) => a - b).map(m => {
    const b = el('button', { className: 'pill', textContent: m ? m + ' min' : 'No limit', onclick: () => { setLimit(m); if (m) toast('Timer set: ' + minutes(m * 60) + ' from now'); } });
    b.setAttribute('aria-pressed', String(m === S.limit));
    return b;
  }));
}
function setLimit(m) {
  S.limit = m;
  shareTime();
  store.set('watched', { day: today(), seconds: 0, extra: 0 }); // the chosen time always counts from now
  save();
  $('#limit-in').value = $('#limit-msg').textContent = '';
  drawTime();
}
$('#limit-form').addEventListener('submit', e => {
  e.preventDefault();
  const m = Number($('#limit-in').value.trim());
  if (Number.isInteger(m) && m >= 1 && m <= 1440) { $('#limit-in').blur(); setLimit(m); toast('Timer set: ' + minutes(m * 60) + ' from now'); }
  else $('#limit-msg').textContent = 'Type a whole number of minutes, from 1 to 1440.';
});
document.querySelectorAll('[data-extra]').forEach(b => b.addEventListener('click', () => {
  const w = watched();
  w.done = false;
  store.set('sitting', null);
  // From now on, even if the time ran out a while ago.
  w.extra += 15 * 60 - Math.min(0, secondsLeft());
  store.set('watched', w);
  drawTime();
}));
document.querySelectorAll('[data-off]').forEach(b => b.addEventListener('click', () => {
  setLimit(0);
  toast('Timer is off. Children can watch without a limit.');
}));

// Removing the player also closes a full-screen video.
function endTime() {
  keepPlace();
  lastOne = null;
  now = null;
  if (player && player.destroy) player.destroy();
  player = null;
  playerReady = false;
  starting = null;
  theEnd(false);
  $('.stage > .frame:not(#ended)').replaceChildren(el('div', { id: 'player' }));
  show('timeup');
}

// When the time runs out, a video that ends soon may finish: a natural ending is easier to accept than a cut.
const FINISH = 600; // seconds
let lastOne = null; // the video that may finish
const mayFinish = () => S.finish && now && now.time - player.getCurrentTime() <= FINISH;

let lastTick = 0;
let wasPlaying = false;
let lastReason = '';
let lastSince = 0;
setInterval(() => {
  const t = Date.now();
  const playing = !!(now && playerReady && !unlocked && player.getPlayerState() === 1);
  const passed = Math.min(90, Math.max(0, (t - lastTick) / 1000));
  if (playing && wasPlaying) { count.w += passed; count.o += passed; }
  else if (!unlocked && !document.hidden && $('#setup').hidden && $('#timeup').hidden) count.o += Math.min(2, passed);
  if (count.o >= 10) saveCount();
  if ((S.limit || S.kids.length > 1) && playing && wasPlaying) {
    const before = S.limit ? secondsLeft() : 1;
    const w = watched();
    w.seconds += passed;
    store.set('watched', w);
    const left = S.limit ? secondsLeft() : 1;
    if (before > 0 && left <= 0) editDay(today(), r => { r.reached = true; r.limit = S.limit; });
    if (before > 0 && left <= 0 && mayFinish()) lastOne = now;
    if (left <= 0 && (lastOne !== now || left <= -FINISH)) endTime();
    else if (Math.ceil(before / 60) !== Math.ceil(left / 60)) drawTime();
  }
  if (S.session && playing && wasPlaying) {
    const s = sitting();
    s.used += passed;
    s.last = t;
    if (!s.until && s.used >= S.session * 60) s.until = t + REST;
    store.set('sitting', s);
  }
  lastTick = t;
  wasPlaying = playing;
  const reason = stopReason();
  if ((reason === 'rest' || reason === 'night') && reason !== lastReason && playing && mayFinish()) lastOne = now;
  if (lastOne && !lastSince) lastSince = t;
  if (!lastOne) lastSince = 0;
  else if (t - lastSince > (FINISH + 300) * 1000) lastOne = null; // paused for too long
  lastReason = reason;
  const over = !!reason;
  settle();
  const closed = (!$('#jobs').hidden && !jobsOpen()) || (!$('#music').hidden && !musicOpen());
  if (closed) { if (over) endTime(); else { history.replaceState({ v: 'home' }, ''); show('home'); render(); } }
  else if (over && (['home', 'find', 'breathe', 'likes'].some(v => !$('#' + v).hidden) || (!$('#watch').hidden && !(['time', 'rest', 'night'].includes(reason) && lastOne && lastOne === now)))) endTime();
  if (!over && !$('#timeup').hidden) { show('home'); drawTime(); render(); } // a new day
  else if (over && !$('#timeup').hidden && $('#timeup').dataset.reason !== reason) drawStop();
}, 1000);

// ---------- statistics and stars ----------

// One record per day, kept for 60 days on this device only:
// w and o: seconds of video and seconds with the app open; h: seconds of video by hour;
// limit: minutes allowed; reached: the limit ran out; done: the child stopped alone; off: a break; star: won that day.
const shift = (day, n) => { const d = new Date(day + 'T12:00'); d.setDate(d.getDate() + n); return dayKey(d); };
const allDays = () => store.get('days') || {};
function editDay(day, change) {
  const all = allDays();
  const r = all[day] = { w: 0, o: 0, h: {}, ...all[day] };
  change(r);
  Object.keys(all).sort().slice(0, -60).forEach(d => delete all[d]);
  store.set('days', all);
}
const count = { w: 0, o: 0 }; // seconds not saved yet
function saveCount() {
  if (!count.o) return;
  const { w, o } = count;
  count.w = count.o = 0;
  editDay(today(), r => {
    r.w += w;
    r.o += o;
    const hour = new Date().getHours();
    if (w) r.h[hour] = (r.h[hour] || 0) + w;
    r.limit = S.limit;
  });
}
document.addEventListener('visibilitychange', () => { if (document.hidden) saveCount(); });
addEventListener('pagehide', saveCount);

const rewards = () => store.get('rewards') || { stars: 0, upTo: shift(today(), -1), news: 0 };
// Every finished day under the limit wins a star, also when the app was not opened at all.
// Days in a break win nothing and cost nothing.
function settle() {
  const yesterday = shift(today(), -1);
  const r = rewards();
  if (r.upTo >= yesterday) { if (!store.get('rewards')) store.set('rewards', r); return; }
  const oldest = shift(yesterday, -6); // a long absence brings 7 stars at most
  for (let d = shift(r.upTo, 1) < oldest ? oldest : shift(r.upTo, 1); d <= yesterday; d = shift(d, 1)) {
    editDay(d, x => {
      if (x.limit === undefined) x.limit = S.limit;
      if (isOff(d)) x.off = true;
      else if (x.limit && !x.reached && !x.star) { x.star = true; r.stars++; r.news++; }
    });
  }
  r.upTo = yesterday;
  store.set('rewards', r);
}
function finishToday() {
  settle();
  saveCount();
  store.set('watched', { ...watched(), done: true });
  editDay(today(), x => {
    x.done = true;
    x.limit = S.limit;
    if (!S.limit || x.reached || x.star) return;
    x.star = true;
    const r = rewards();
    store.set('rewards', { ...r, stars: r.stars + 1 });
  });
  endTime();
}
$('#done-open').addEventListener('click', () => {
  const t = allDays()[today()] || {};
  $('#done-say').textContent = (t.reached || t.star ? '' : 'You get your star now. ') + 'Videos come back tomorrow.';
  $('#done-box').showModal();
});
$('#done-no').addEventListener('click', () => $('#done-box').close());
$('#done-yes').addEventListener('click', () => { $('#done-box').close(); finishToday(); });
$('#done-box').addEventListener('click', e => { if (e.target === e.currentTarget) e.currentTarget.close(); });

function starRow() {
  const { stars } = rewards();
  const row = el('div', { className: 'stars' }, ...Array.from({ length: S.prizeStars }, (_, i) => el('i', { textContent: '★', className: i < stars ? 'won' : '' })));
  row.setAttribute('role', 'img');
  row.setAttribute('aria-label', Math.min(stars, S.prizeStars) + ' of ' + S.prizeStars + ' stars');
  return row;
}
const prizeWon = () => rewards().stars >= S.prizeStars;
// What the child is working for, or has won.
function prizeLine() {
  const { given } = rewards();
  const won = prizeWon();
  return el('p', { className: 'prize' + (won ? ' got' : '') }, won ? '🎁 You won: ' + (S.prize || 'a surprise') + '! Show this to a grown-up.' : '🎁 ' + (S.prize || 'A surprise'),
    ...(given ? [el('small', { textContent: '🏆 ' + given + (given === 1 ? ' prize' : ' prizes') + ' so far' })] : []));
}
// The last 7 days as pictures, for the child.
const MARKS = { star: ['⭐', 'star'], off: ['🔒', 'grounded'], time: ['🌙', 'time ran out'] };
function dayMark(day) {
  const r = allDays()[day] || {};
  return r.off || isOff(day) ? 'off' : r.star ? 'star' : r.reached ? 'time' : '';
}
function weekStrip() {
  const days = Array.from({ length: 7 }, (_, i) => shift(today(), i - 6));
  const marks = days.map(dayMark);
  const row = el('ol', { className: 'strip' }, ...days.map((d, i) => {
    const li = el('li', { className: d === today() ? 'is-today' : '' }, el('span', { textContent: marks[i] ? MARKS[marks[i]][0] : '' }), el('small', { textContent: d === today() ? 'Today' : weekday(d, 'short') }));
    li.setAttribute('aria-label', (d === today() ? 'Today' : weekday(d, 'long')) + ': ' + (marks[i] ? MARKS[marks[i]][1] : 'nothing yet'));
    return li;
  }));
  const used = Object.keys(MARKS).filter(k => marks.includes(k));
  return [row, ...(used.length ? [el('p', { className: 'key' }, ...used.map(k => el('span', { textContent: MARKS[k].join(' ') })))] : [])];
}
// Days of being grounded that are over, today's and the ones left.
function groundedDays() {
  if (S.off.until > '9000') return [];
  const count = (a, b) => Math.round((new Date(b + 'T12:00') - new Date(a + 'T12:00')) / DAY) + 1;
  const all = count(S.off.from, S.off.until), at = count(S.off.from, today());
  const bar = el('div', { className: 'steps' }, ...Array.from({ length: Math.min(all, 31) }, (_, i) => el('i', { className: i < at ? 'past' : '' })));
  return [el('p', { className: 'day-of', textContent: all === 1 ? 'Only today' : at === all ? 'Last day!' : 'Day ' + at + ' of ' + all }), bar];
}
function drawStars() {
  const on = topic >= 0 && topics()[topic];
  $('#star-card').hidden = onlyBabies() || !(S.limit || rewards().stars || rewards().given) || !on || !!on.directory;
  if ($('#star-card').hidden) return;
  const lost = (allDays()[today()] || {}).reached;
  for (const s of ['.fuel-row', '#star-say', '#done-open']) $(s).hidden = !S.limit;
  const all = S.limit * 60 + watched().extra || 1;
  const left = Math.max(0, Math.min(100, Math.round(secondsLeft() / all * 100)));
  $('#fuel').firstElementChild.style.width = left + '%';
  $('#fuel').setAttribute('aria-valuenow', left);
  $('#star-say').textContent = lost ? 'No star today. Tomorrow is a new chance!' : 'Stop while there is still green, and win a star!';
  $('#star-row').replaceChildren(starRow(), prizeLine());
  $('#star-week').replaceChildren(...weekStrip());
  const r = rewards();
  if (r.news && !$('#home').hidden) {
    toast(r.news === 1 ? '⭐ You won a star!' : '⭐ You won ' + r.news + ' stars!');
    store.set('rewards', { ...r, news: 0 });
  }
}

// The screen without videos always offers something to do instead.
const ON_SCREEN = ['Digital drawing', 'Scratch', 'Making video games', 'Video editing', '3D models', 'Family radio', 'Audiobooks'];
const IDEAS = ['Clay', 'Puppet theater', 'Treasure hunts', 'Coloring', 'Jump rope', 'Puzzles', 'Paper planes', 'Obstacle courses', 'Picture books', 'Sock puppets'];
function ideas() {
  const names = [...new Set([...likes().map(h => h.name), ...IDEAS])].filter(n => HOBBIES.has(n) && !ON_SCREEN.includes(n) && hobbyShown(HOBBIES.get(n)));
  const own = names.filter(n => S.hobbies.includes(n)).slice(0, 2);
  const rest = names.filter(n => !S.hobbies.includes(n));
  const day = Math.floor(Date.now() / DAY);
  while (own.length < 3 && rest.length) own.push(rest.splice(day % rest.length, 1)[0]);
  return own.map(n => HOBBIES.get(n));
}
function backOn() {
  if (S.off.until > '9000') return 'A grown-up will tell you when they come back.';
  const d = shift(S.off.until, 1);
  return 'They come back ' + (d === shift(today(), 1) ? 'tomorrow.' : 'on ' + dateIn(new Date(d + 'T12:00'), { weekday: 'long' }) + '.');
}
function drawStop() {
  const reason = stopReason() || 'time';
  const box = $('#timeup');
  box.dataset.reason = reason;
  const won = (allDays()[today()] || {}).star;
  const [face, title, text] = reason === 'off' ? ['🔒', "You're grounded", 'No videos for now. ' + backOn() + (rewards().stars && !onlyBabies() ? ' Your stars are safe.' : '')]
    : reason === 'young' ? ['🧸', 'Videos can wait', 'For now, playing, singing and stories together are better.']
    : reason === 'rest' ? ['🍃', 'Time for a break', 'Videos come back at ' + clockText(sitting().until) + '. Move around, drink some water, look out of the window.']
    : reason === 'night' ? ['🌜', 'Screens are sleeping', 'Videos come back tomorrow. Now it is time to get ready for bed.']
    : reason === 'done' ? ['🌟', 'Great choice!', won && !onlyBabies() ? 'You stopped by yourself and won a star.' : 'You stopped by yourself. See you tomorrow!']
    : ['🌙', "Time's up for today", 'More videos tomorrow. ' + (onlyBabies() ? '' : won ? 'You already have your star for today.' : 'Stop a little earlier and win a star!')];
  if (reason === 'off') store.set('wasOff', true); // so that Home can say when it is over
  $('#stop-sounds').hidden = !hasBaby();
  $('#stop-jobs').hidden = !(reason === 'off' && jobsOn() && S.jobsWhenOff);
  $('#stop-music').hidden = !(reason === 'off' && musicOn() && S.musicWhenOff);
  $('#stop-face').textContent = face;
  $('#stop-title').textContent = title;
  $('#stop-text').textContent = text;
  $('#stop-days').replaceChildren(...(reason === 'off' ? groundedDays() : []));
  const { stars, given } = rewards();
  $('#stop-stars').replaceChildren(...(onlyBabies() ? [] : [...(S.limit || stars || given ? [starRow(), prizeLine()] : []), ...weekStrip()]));
  $('#ideas').replaceChildren(...ideas().map(h => el('li', {}, el('span', { textContent: h.face, ariaHidden: 'true' }), h.name)));
}

// ---------- statistics for parents ----------

// What parents call the device that these numbers belong to.
function deviceName() {
  const ua = navigator.userAgent;
  return /iPhone|iPod/.test(ua) ? 'iPhone' : isIos ? 'iPad' : /Android/.test(ua) ? /Mobile/.test(ua) ? 'Android phone' : 'Android tablet'
    : /CrOS/.test(ua) ? 'Chromebook' : /Windows/.test(ua) ? 'Windows computer' : /Macintosh/.test(ua) ? 'Mac' : 'device';
}
document.addEventListener('DOMContentLoaded', () => document.querySelectorAll('[data-device]').forEach(e => { e.textContent = deviceName(); }));

const spent = s => { const m = Math.round(s / 60); return s > 0 && m < 1 ? 'under 1 min' : m < 60 ? m + ' min' : Math.floor(m / 60) + ' h' + (m % 60 ? ' ' + m % 60 + ' min' : ''); };
function meter(used, limit) {
  const m = el('div', { className: 'meter' }, el('i'));
  m.firstElementChild.style.width = Math.min(100, used / limit * 100) + '%';
  m.setAttribute('role', 'progressbar');
  m.setAttribute('aria-label', 'Viewing time used today');
  m.setAttribute('aria-valuenow', Math.round(Math.min(100, used / limit * 100)));
  return m;
}
const usedToday = () => Math.min(watched().seconds, S.limit * 60 + watched().extra);
function drawToday() {
  const t = allDays()[today()] || { w: 0, o: 0 };
  $('#today-text').textContent = 'Today: ' + spent(t.w + count.w) + ' of videos' + (isOff(today()) ? ', grounded' : S.limit ? ', limit ' + spent(S.limit * 60) : '');
  $('#today-bar').replaceChildren(...(S.limit ? [meter(usedToday(), S.limit * 60 + watched().extra)] : []));
}
$('#to-stats').addEventListener('click', () => { go('stats'); drawStats(); });

// Columns that can be tapped; the line under the chart says what the chosen one means.
function columns(rows, chosen, top) {
  const say = el('p', { className: 'chart-say' });
  say.setAttribute('role', 'status');
  const bars = rows.map((r, i) => {
    const b = el('button', { type: 'button', title: r.say, onclick: () => pick(i) },
      el('span', { className: 'plot' }, ...(r.mark ? [el('em')] : []), el('u'), el('i')), el('small', { textContent: r.label }));
    b.setAttribute('aria-label', r.say);
    const [rest, main] = [b.querySelector('u'), b.querySelector('i')];
    rest.style.height = (r.total - r.value) / top * 100 + '%';
    main.style.height = r.value / top * 100 + '%';
    if (r.mark) b.querySelector('em').style.bottom = Math.min(100, r.mark / top * 100) + '%';
    return b;
  });
  const pick = i => { bars.forEach((b, n) => b.setAttribute('aria-pressed', String(n === i))); say.textContent = rows[i].say; };
  pick(chosen);
  return [el('div', { className: 'chart' }, ...bars), say];
}
const weekday = (d, style) => dateIn(new Date(d + 'T12:00'), { weekday: style });
function drawStats() {
  saveCount();
  settle();
  const all = allDays();
  const t = all[today()] || { w: 0, o: 0 };
  $('#now-watched').textContent = spent(t.w);
  $('#now-open').textContent = spent(t.o);
  $('#now-bar').replaceChildren(...(S.limit ? [meter(usedToday(), S.limit * 60 + watched().extra), el('p', { textContent: spent(usedToday()) + ' of the ' + spent(S.limit * 60 + watched().extra) + ' allowed' })]
    : [el('p', { textContent: 'There is no limit now. Stars need one: choose it on the Parents page, Viewing time.' })]));

  const week = Array.from({ length: 7 }, (_, i) => shift(today(), i - 6));
  const get = d => ({ w: 0, o: 0, h: {}, ...all[d] });
  const mark = (d, r) => r.off || isOff(d) ? ', grounded' : r.star ? ', star won' : r.reached ? ', limit reached' : '';
  const rows = week.map(d => {
    const r = get(d);
    return { label: weekday(d, 'short'), value: r.w, total: Math.max(r.w, r.o), mark: (r.limit || 0) * 60, say: (d === today() ? 'Today' : weekday(d, 'long')) + ': ' + spent(r.w) + ' of videos, app open ' + spent(r.o) + mark(d, r) };
  });
  $('#week').replaceChildren(...columns(rows, 6, Math.max(600, ...rows.map(r => Math.max(r.total, r.mark)))));
  const first = Object.keys(all).sort()[0] || today();
  const mean = days => { const d = days.filter(x => x >= first); return d.length ? d.reduce((n, x) => n + get(x).w, 0) / d.length : 0; };
  const full = week.map(d => shift(d, -1)); // today is not over yet, so it stays out of the average
  const before = full.map(d => shift(d, -7));
  const change = before[0] >= first ? mean(full) - mean(before) : 0;
  $('#week-sum').textContent = full[6] < first ? 'The daily average appears tomorrow.' : 'On average ' + spent(mean(full)) + ' of videos a day' + (Math.abs(change) >= 60 ? ', ' + spent(Math.abs(change)) + (change < 0 ? ' less' : ' more') + ' than the week before.' : '.');

  const hours = Array.from({ length: 24 }, (_, h) => week.reduce((n, d) => n + (get(d).h[h] || 0), 0));
  const busiest = hours.indexOf(Math.max(...hours));
  const clock2 = h => String(h).padStart(2, '0') + ':00';
  $('#hours').replaceChildren(...(hours[busiest] ? columns(hours.map((v, h) => ({ label: h % 6 ? '' : String(h), value: v, total: v, say: clock2(h) + ' to ' + clock2((h + 1) % 24) + ': ' + spent(v) + ' in the last 7 days' })), busiest, hours[busiest]) : [el('p', { textContent: 'Nothing watched in the last 7 days.' })]));
  const late = hours.slice(20).reduce((a, b) => a + b, 0);
  $('#late').hidden = late < 300;
  $('#late').textContent = spent(late) + ' after 20:00. Screens in the evening often go together with poor sleep.';

  const head = names => el('tr', {}, ...names.map(n => el('th', { textContent: n, scope: 'col' })));
  $('#days-table').replaceChildren(head(['Day', 'Videos', 'App open', 'Limit', '']), ...Object.keys(all).sort().reverse().slice(0, 30).map(d => {
    const r = get(d);
    return el('tr', {}, ...[dateIn(new Date(d + 'T12:00'), { day: 'numeric', month: 'short' }), spent(r.w), spent(r.o), r.limit ? spent(r.limit * 60) : 'none',
      r.off || isOff(d) ? '🔒 Grounded' : r.star ? '⭐ Star' : r.reached ? 'Limit reached' : ''].map(x => el('td', { textContent: x })));
  }));
  drawPrize();
  drawOff();
}
function drawPrize() {
  const { stars } = rewards();
  $('#prize-now').replaceChildren(starRow(), el('p', { textContent: stars + (stars === 1 ? ' star' : ' stars') + (prizeWon() ? '. The prize is won!' : ', ' + (S.prizeStars - stars) + ' more to go.') }));
  $('#prize-in').value = S.prize;
  $('#prize-given').hidden = !prizeWon();
  $('#prize-size').replaceChildren(...[3, 5, 7, 10].map(n => {
    const b = el('button', { className: 'pill', textContent: n + ' stars', onclick: () => { S.prizeStars = n; save(); drawPrize(); } });
    b.setAttribute('aria-pressed', String(n === S.prizeStars));
    return b;
  }));
}
$('#prize-form').addEventListener('submit', e => { e.preventDefault(); S.prize = $('#prize-in').value.trim(); save(); $('#prize-in').blur(); drawPrize(); toast('Saved'); });
$('#prize-given').addEventListener('click', () => { const r = rewards(); store.set('rewards', { ...r, stars: Math.max(0, r.stars - S.prizeStars), given: (r.given || 0) + 1 }); drawPrize(); });
function drawOff() {
  const on = isOff(today());
  const text = !on ? '' : S.off.until > '9000' ? 'Grounded until you end it.' : S.off.until === today() ? 'Grounded today.' : 'Grounded until ' + dateIn(new Date(S.off.until + 'T12:00'), { weekday: 'long', day: 'numeric', month: 'long' }) + ', that day included.';
  const pills = () => [['Today', today()], ['3 days', shift(today(), 2)], ['1 week', shift(today(), 6)], ['Until I end it', '9999-12-31']].map(([name, until]) => {
    const b = el('button', { className: 'pill', textContent: name, onclick: () => ground(until) });
    b.setAttribute('aria-pressed', String(on && S.off.until === until));
    return b;
  });
  $('#off-on').checked = on;
  $('#off-card').classList.toggle('on', on);
  $('#off-card-name').textContent = on ? '🔒 Grounded' : '✅ Not grounded';
  $('#off-card-text').textContent = on ? (S.off.until === today() ? 'Today. ' : text.replace('Grounded u', 'U') + ' ') + 'No videos. Turn this off to end it now.' : 'Videos are allowed. Turn on to stop them for a while.';
  $('#off-card-set').hidden = !on;
  $('#off-card-jobs').hidden = !on || !jobsOn();
  $('#off-card-music').hidden = !on || !musicOn();
  $('#off-card-set').replaceChildren(...pills());
}
function ground(until) {
  const before = isOff(today()) ? S.off : null;
  settle();
  S.off = until ? { from: isOff(today()) ? S.off.from : today(), until } : null;
  save();
  drawOff();
  if (!$('#stats').hidden) drawStats();
  drawTime();
  drawToday();
  if (before && !S.off) { // ended: said clearly, in the middle of the screen
    $('#free-undo').onclick = () => { $('#free-box').close(); S.off = before; ground(before.until); };
    $('#free-box').showModal();
  } else if (!before && S.off) toast('Grounded. Videos are stopped.');
}
$('#free-ok').addEventListener('click', () => $('#free-box').close());
$('#free-box').addEventListener('click', e => { if (e.target === e.currentTarget) e.currentTarget.close(); });
$('#off-on').addEventListener('change', () => ground($('#off-on').checked ? today() : ''));

// ---------- parents ----------

$('#lock').addEventListener('submit', async e => {
  e.preventDefault();
  if (await FD.hashPin($('#pin').value, S.pin.salt) !== S.pin.hash) {
    $('#pin-msg').textContent = 'Wrong PIN. Try again.';
    $('#pin').value = '';
    return;
  }
  $('#pin').blur();
  unlocked = true;
  show('parent');
  drawPanel();
  scrollTo(0, 0);
});

// What the filter hides now, said on its card.
function drawFilterCard() {
  const topics = FD.CATEGORIES.filter(c => S.cats[c.id]).length, words = S.words.length;
  const some = (n, one) => n + ' ' + one + (n === 1 ? '' : 's');
  $('#filter-text').textContent = 'Hides ' + some(topics, 'scary or unsuitable topic') + (words ? ' and ' + some(words, 'word') + ' of yours' : '') + '.' + (S.onlyKids ? ' Only "made for kids" videos.' : ' "Made for kids" only is off.');
}
function drawPanel() {
  drawSettings();
  drawFilterCard();
  drawOff();
  if (isOff(today())) $('#panel').prepend($('#off-card')); // first thing to see while it is on
  else $('#calm-card').after($('#off-card'));
  $('#calm-fold').open = false;
  drawJobCard();
  drawMusicCard();
  drawPickAges();
  drawCalm();
  drawCalmCard();
  drawPause();
  drawChosen();
  $('#pick-first').value = '';
  drawPicks();
  drawMine();
  drawSuggest();
  drawTime();
}
$('#to-settings').addEventListener('click', () => { go('settings'); drawSettings(); });

// ---------- calm mode and age, for parents ----------

// Starting points by age. WHO: no screens before 2, at most 60 minutes a day from 2 to 4 and less is better.
// It gives no number from 5 up, so those, and the length of one sitting, are our own choice.
function adviceFor(age) {
  if (age < 2) return null;
  if (age === 2) return { limit: 30, session: 10, calm: true, color: 60, speed: 0.9 };
  if (age === 3) return { limit: 45, session: 15, calm: true, color: 80, speed: 0.9 };
  if (age === 4) return { limit: 60, session: 15, calm: true, color: 80, speed: 1 };
  if (age <= 6) return { limit: 60, session: 20, calm: true, color: 80, speed: 1 };
  return { limit: age <= 9 ? 90 : 120, session: 30, calm: false };
}
const forWhom = () => S.kids.length > 1 ? ', age ' + years(lead().age) : '';
const years = a => a === 0 ? 'under 1' : String(a);
function drawCalmCard() {
  const ages = childAges().map(years);
  $('#calm-text').textContent = !ages.length ? "Your child's age: not set" : ages.length > 1 ? 'Ages ' + ages.slice(0, -1).join(', ') + ' and ' + ages[ages.length - 1] : 'Age ' + ages[0];
  $('#calm-more').textContent = !ages.length ? 'Videos for all ages are shown. Enter the age to get fitting videos and settings.' : 'Children, videos by age, breaks and bedtime';
}
function drawPause() {
  unlocked = false; // what the children would see now
  const reason = stopReason();
  unlocked = true;
  const night = reason === 'night';
  $('#pause-now').hidden = !night && reason !== 'rest';
  $('#pause-now span').textContent = night ? 'Screens are off before bedtime' : 'On a break until ' + clockText(sitting().until);
  $('#pause-end').textContent = night ? 'Allow tonight' : 'End the break';
  $('#pause-end').onclick = () => { if (night) store.set('nightPass', today()); else store.set('sitting', null); drawPause(); };
}
function pills(box, items, value, set) {
  $(box).replaceChildren(...items.map(([name, v]) => {
    const b = el('button', { type: 'button', className: 'pill', textContent: name, onclick: () => { set(v); save(); drawCalm(); } });
    b.setAttribute('aria-pressed', String(v === value));
    return b;
  }));
}
function drawCalm() {
  const c = S.calmSet;
  drawKids();
  drawWho();
  drawAgeVideos();
  drawAdvice();
  $('#calm-on').checked = S.calm;
  $('#calm-fold').hidden = !S.calm;
  $('[data-set=autoNext]').disabled = S.calm;
  $('#next-say').textContent = S.calm ? 'Calm mode is on, so the next video waits. Lullabies continue.' : 'Lullabies always continue, even when this is off.';
  $('#calm-fold > summary').textContent = 'Calm mode settings' + forWhom();
  pills('#calm-color', [['Normal', 100], ['Softer, −20%', 80], ['Very soft, −40%', 60]], c.color, v => { c.color = v; });
  pills('#calm-speed', [['Normal', 1], ['0.9×', 0.9], ['0.8×', 0.8]], c.speed, v => { c.speed = v; });
  pills('#calm-volume', [['Normal', 100], ['Softer', 70], ['Quiet', 50]], c.volume, v => { c.volume = v; });
  document.querySelectorAll('[data-calm]').forEach(i => { i.checked = c[i.dataset.calm]; i.onchange = () => { c[i.dataset.calm] = i.checked; save(); drawCalm(); }; });
  pills('#sessions', [['No breaks', 0], ['10 min', 10], ['15 min', 15], ['20 min', 20], ['30 min', 30]], S.session, v => { S.session = v; store.set('sitting', null); });
  const bed = $('#bedtime');
  if (!bed.options.length) bed.append(new Option('Not set', ''), ...Array.from({ length: 10 }, (_, i) => { const t = String(18 + (i + 1 >> 1)).padStart(2, '0') + (i % 2 ? ':00' : ':30'); return new Option(t, t); }));
  bed.value = S.bedtime;
  $('#bed-say').textContent = S.bedtime ? 'Videos stop at ' + clockText(new Date(2027, 0, 1, 0, toMinutes(S.bedtime) - 60)) + ' and come back at 06:00.' : 'Choose a time and videos stop an hour before it.';
  applyCalm();
  calmPlayer();
  $('#sample').style.filter = S.calm ? calmFilter() : '';
}
function drawAdvice() {
  const box = $('#advice');
  box.hidden = !lead();
  if (!lead()) return;
  const older = childAges().filter(x => x >= 2);
  const age = lead().age;
  const a = adviceFor(age);
  const row = (name, want, have) => el('li', {}, el('b', { textContent: name + ': ' }), want, ...(have && have !== want ? [el('small', { textContent: 'Now: ' + have })] : []));
  const use = el('button', { className: 'big', textContent: a ? 'Use these settings' : 'Turn videos off' });
  const say = el('p', { className: 'done' });
  say.setAttribute('role', 'status');
  if (!a) {
    use.textContent = S.young ? 'Allow videos anyway' : 'Turn videos off';
    use.onclick = () => { S.young = !S.young; save(); drawCalm(); drawCalmCard(); };
    box.replaceChildren(el('h3', { textContent: 'Before 2 years' }), el('p', { textContent: 'The World Health Organization advises no screen time before the age of 2. Video calls with family are fine.' }), ...(S.young ? [el('p', {}, el('b', { textContent: 'Videos are off for this age.' }))] : []), use);
    return;
  }
  const time = m => m ? m + ' min' : 'none';
  use.onclick = () => {
    Object.assign(S, { session: a.session, calm: a.calm || S.calm, autoNext: false, young: false });
    if (a.calm) Object.assign(S.calmSet, { ...OWN.calmSet, color: a.color, speed: a.speed });
    store.set('sitting', null);
    setLimit(a.limit);
    drawCalm();
    drawCalmCard();
    $('#advice .done').textContent = 'Done. These settings are on, and the time for today starts now.';
  };
  box.replaceChildren(el('h3', { textContent: 'Suggested at ' + age + ' years' }), ...(childAges().length > 1 ? [el('p', { textContent: older.length > 1 ? 'The time and breaks follow the youngest child.' : 'Before 2 years the World Health Organization advises no screen time, so this is for the older child.' })] : []), el('ul', {},
    row('Viewing time a day', 'at most ' + time(a.limit), S.limit ? 'at most ' + time(S.limit) : 'no limit'),
    row('One sitting', a.session + ' min, then a 30 min break', S.session ? S.session + ' min, then a 30 min break' : 'no breaks'),
    row('Calm mode', a.calm ? 'on' : 'your choice', a.calm ? S.calm ? 'on' : 'off' : ''),
    row('Next video', 'does not start by itself', S.autoNext && !S.calm ? 'starts by itself' : '')),
  el('p', { className: 'small', textContent: age < 5 ? 'The World Health Organization advises at most 60 minutes a day at this age, and less is better. The rest is our starting point.' : 'From 5 years up there is no official number of minutes. Keep enough time for sleep, movement and play. These values are our starting point.' }), use, say);
}
// Every child has an age and is watching now or not. The list is always replaced, never changed in place,
// so that the settings and the time of the child who decides can be put away and brought back.
const PLAN = ['limit', 'session', 'calm', 'calmSet', 'autoNext', 'bedtime', 'young'];
function changeKids(kids) {
  const old = lead();
  shareTime();
  if (old) S.plans = { ...S.plans, [old.id]: Object.fromEntries(PLAN.map(k => [k, S[k]])) };
  S.kids = kids;
  pickAges = null; // the suggestions follow the children again
  store.set('pickAges', null);
  S.plans = Object.fromEntries(Object.entries(S.plans).filter(([id]) => kids.some(k => String(k.id) === id)));
  const next = lead();
  if (old && next && old.id !== next.id) {
    usePlan(next);
    store.set('watched', { day: today(), ...timeOf(next.id), base: timeOf(next.id).seconds });
    store.set('sitting', null);
    toast('Settings for age ' + years(next.age) + ' are on.');
  }
  if (!childAges().length || childAges().some(a => a >= 2)) S.young = false;
  save();
  drawCalm();
  drawCalmCard();
  drawTime();
  restart();
}
// The child's own settings, or the suggested ones the first time.
function usePlan(kid) {
  const a = adviceFor(kid.age);
  if (S.plans[kid.id]) Object.assign(S, S.plans[kid.id]);
  else if (a) Object.assign(S, { limit: a.limit, session: a.session, calm: a.calm, calmSet: { ...OWN.calmSet, ...(a.calm ? { color: a.color, speed: a.speed } : {}) }, autoNext: false, young: false });
}
const MAX_KIDS = 6;
let adding = false; // an empty row waits for an age
function drawKids() {
  const rows = [...S.kids, ...(adding || !S.kids.length ? [null] : [])];
  $('#kids').replaceChildren(...rows.map((kid, i) => {
    const pick = el('select', { id: 'child-age' + (i ? i + 1 : '') }, new Option('Choose the age', ''),
      ...Array.from({ length: 13 }, (_, a) => new Option(a === 0 ? 'Under 1 year' : a === 1 ? '1 year' : a + ' years', a)));
    pick.setAttribute('aria-label', 'Age of child ' + (i + 1));
    pick.value = kid ? kid.age : '';
    const without = () => S.kids.filter(k => k !== kid);
    pick.onchange = () => {
      const age = pick.value === '' ? null : +pick.value;
      if (!kid) adding = false;
      changeKids(age === null ? wake(without()) : kid ? S.kids.map(k => k === kid ? { ...k, age } : k) : [...S.kids, { id: Date.now(), age, here: true }]);
    };
    const gone = el('button', { type: 'button', className: 'pill', textContent: 'Remove', hidden: rows.length < 2, onclick: () => { if (kid) changeKids(wake(without())); else { adding = false; drawCalm(); } } });
    gone.setAttribute('aria-label', 'Remove child ' + (i + 1));
    return el('li', {}, pick, gone);
  }));
  $('#add-kid').hidden = adding || !S.kids.length || S.kids.length >= MAX_KIDS;
}
const wake = kids => kids.some(k => k.here) ? kids : kids.map(k => ({ ...k, here: true })); // somebody is always watching
$('#add-kid').addEventListener('click', () => { adding = true; drawCalm(); $('#kids li:last-child select').focus(); });
// Who is watching now: on the parents' page and on the age page.
function drawWho() {
  document.querySelectorAll('[data-who]').forEach(box => {
    box.hidden = S.kids.length < 2;
    box.replaceChildren(el('h3', { textContent: 'Who is watching now?' }), el('div', { className: 'choices' }, ...S.kids.map(kid => {
      const b = el('button', { type: 'button', className: 'pill', textContent: kid.age ? 'Age ' + kid.age : 'Under 1', onclick: () => {
        const next = S.kids.map(k => k === kid ? { ...k, here: !k.here } : k);
        if (next.some(k => k.here)) changeKids(next);
        else toast('At least one child has to be chosen.');
      } });
      b.setAttribute('aria-pressed', String(kid.here));
      return b;
    })), el('p', { className: 'small', textContent: party().length > 1 ? 'Time, breaks and calm mode follow the youngest: age ' + years(lead().age) + '.' : 'Tap another age to add that child. Each child has their own time, breaks and calm mode.' }));
  });
}
// One button for everything on this page, and for what "Use these settings" turned on.
$('#age-clear').addEventListener('click', () => {
  const before = S, time = store.get('watched'), each = store.get('times');
  const change = (next, w, t) => {
    S = next;
    store.set('watched', w);
    store.set('times', t);
    store.set('sitting', null);
    store.set('nightPass', null);
    pickAges = null;
    store.set('pickAges', null);
    save();
    adding = false;
    drawCalm();
    drawCalmCard();
    drawTime();
    restart();
  };
  const keys = ['kids', 'plans', 'fitAge', 'agesOnly', 'allFit', 'session', 'bedtime', 'young', 'limit', 'calm', 'calmSet', 'autoNext'];
  change({ ...S, ...Object.fromEntries(keys.map(k => [k, OWN[k]])), calmSet: { ...OWN.calmSet } }, null, null);
  scrollTo(0, 0);
  toast('Cleared. Videos for all ages are shown.', 'Undo', () => change(before, time, each));
});
// What the children see at these ages, and the videos whose age the parent set.
function drawAgeVideos() {
  $('#age-videos').hidden = !lead();
  $('#no-age').hidden = !!lead();
  if (!lead()) return;
  const levels = [...new Set(childAges().map(levelOf))].sort();
  $('#age-what').replaceChildren(...levels.map(l => el('li', {}, el('b', { textContent: LEVELS[l].name + ': ' }), LEVELS[l].what)), ...(levels.every(l => l < 2) ? [el('li', { textContent: 'Videos over 20 minutes come after the shorter ones.' })] : []));
  $('#age-both').hidden = levels.length < 2 || S.allFit;
  $('#all-fit').hidden = levels.length < 2;
  document.querySelectorAll('[data-age]').forEach(i => { i.checked = S[i.dataset.age]; i.onchange = () => { S[i.dataset.age] = i.checked; save(); drawCalm(); restart(); }; });
  $('[data-age=agesOnly]').disabled = $('[data-age=allFit]').disabled = !S.fitAge;
  drawChangedAges();
}
// The videos whose age the parent changed by hand, each with its picture, so it is clear which ones they are.
const videoNames = new Map(); // id -> title
async function drawChangedAges() {
  const ids = Object.keys(S.videoAges);
  $('#age-mine').hidden = !ids.length;
  if (!ids.length) return;
  $('#age-mine > summary').textContent = ids.length === 1 ? '1 video has an age chosen by you' : ids.length + ' videos have an age chosen by you';
  const change = next => { const before = S.videoAges; S.videoAges = next; save(); drawCalm(); restart(); toast('Age is automatic again.', 'Undo', () => { S.videoAges = before; save(); drawCalm(); restart(); }); };
  const paint = () => $('#age-changed').replaceChildren(...ids.map(id => {
    const title = videoNames.get(id) || 'Video';
    const b = el('button', { type: 'button', textContent: 'Undo', onclick: () => { const { [id]: old, ...others } = S.videoAges; change(others); } });
    b.setAttribute('aria-label', 'Back to the automatic age: ' + title);
    return el('li', {}, small(id), el('div', {}, title, el('small', { textContent: 'Your choice: ' + levelsText(S.videoAges[id]) })), b);
  }));
  S.picks.forEach(v => videoNames.set(v.id, v.title));
  Object.keys(localStorage).filter(k => k.startsWith(PREFIX)).forEach(k => ((store.get(k) || {}).videos || []).forEach(v => { if (S.videoAges[v.id]) videoNames.set(v.id, v.title); }));
  paint();
  const unknown = ids.filter(id => !videoNames.has(id)).slice(0, 50);
  if (!unknown.length) return;
  (await details(unknown).catch(() => [])).forEach(v => videoNames.set(v.id, v.title));
  if (ids.every(id => S.videoAges[id])) paint();
}
// A parent can correct the age of one video, for one or more groups.
let aging = null;
function askAge(v) {
  aging = v;
  const now = levelsOf(v) || [];
  $('#age-title').textContent = v.title;
  $('#age-groups').replaceChildren(...LEVELS.map((l, i) => el('label', {}, el('input', { type: 'checkbox', value: i, checked: now.includes(i) }), l.name)));
  $('#age-how').textContent = S.videoAges[v.id] ? 'You set this.' : now.length ? 'Estimated from the title and the channel. Correct it if needed.' : 'The app could not tell the age. Set it here.';
  $('#age-auto').hidden = !S.videoAges[v.id];
  $('#age-box').showModal();
}
function setAge(levels) {
  const v = aging;
  const { [v.id]: old, ...others } = S.videoAges;
  S.videoAges = levels && levels.length ? { ...others, [v.id]: levels } : others;
  save();
  $('#age-box').close();
  repaintPicks();
  if (now === v) describe(v);
  toast(levels && levels.length ? 'Age saved: ' + levelsText(levels) : 'Age is automatic again.');
}
$('#age-save').addEventListener('click', () => setAge([...document.querySelectorAll('#age-groups input:checked')].map(i => +i.value)));
$('#age-auto').addEventListener('click', () => setAge(null));
$('#age-cancel').addEventListener('click', () => $('#age-box').close());
$('#age-box').addEventListener('click', e => { if (e.target === $('#age-box')) $('#age-box').close(); });
$('#age-open').addEventListener('click', () => askAge(now));
// Turning it on opens its settings right below; a tap on their title closes them.
$('#calm-on').addEventListener('change', () => { S.calm = $('#calm-on').checked; save(); drawCalm(); $('#calm-fold').open = S.calm; restart(); });
$('#calm-reset').addEventListener('click', () => {
  const before = S.calmSet;
  const a = lead() ? adviceFor(lead().age) : null;
  S.calmSet = { ...OWN.calmSet, ...(a && a.calm ? { color: a.color, speed: a.speed } : {}) };
  save();
  drawCalm();
  toast('Calm mode settings are reset.', 'Undo', () => { S.calmSet = before; save(); drawCalm(); });
});
// Back to the first settings. What the parent wrote, picked or hid stays, so nothing scary comes back.
const KEPT = ['key', 'pin', 'lang', 'words', 'exceptions', 'hiddenIds', 'channels', 'allowIds', 'picks', 'topics', 'hobbies', 'myChannels', 'videoAges', 'off', 'prize', 'prizeStars'];
function useSettings(next) {
  S = next;
  save();
  applyTheme();
  drawPanel();
  drawTime();
  restart();
}
$('#reset').addEventListener('click', () => $('#reset-box').showModal());
$('#reset-no').addEventListener('click', () => $('#reset-box').close());
$('#reset-box').addEventListener('click', e => { if (e.target === $('#reset-box')) $('#reset-box').close(); });
$('#reset-yes').addEventListener('click', () => {
  const before = S;
  useSettings(load(Object.fromEntries(KEPT.filter(k => k in S).map(k => [k, S[k]]))));
  store.set('sitting', null);
  store.set('nightPass', null);
  store.set('times', null);
  store.set('pickAges', pickAges = null);
  $('#reset-box').close();
  toast('Settings are reset.', 'Undo', () => useSettings(before));
});
$('#bedtime').addEventListener('change', () => { S.bedtime = $('#bedtime').value; store.set('nightPass', null); save(); drawCalm(); });
$('#to-calm').addEventListener('click', () => { go('calm'); drawCalm(); });

// ---------- parents check the channels ----------

const byHand = c => S.channels.includes(youtubeName(c)); // hidden with the Hide button
const isOn = c => isChosen(c) && !byHand(c);
function drawChosen() {
  const on = CHANNELS.filter(c => isOn(c) && !switchedOff(c)).length;
  $('#channels-text').textContent = noneChosen() ? 'No channel filter: all children\'s videos' : onlyChristian() ? on + ' Christian ' + (on === 1 ? 'channel' : 'channels') + ' checked' : on + ' of ' + CHANNELS.length + ' channels checked';
  $('#channels-more').textContent = onlyChristian() ? 'Only Christian channels are on. All others are off.' : 'Choose channels. Christian channels are ' + (S.christian ? 'on.' : 'off.');
}
function setChannels(list, on) {
  for (const c of list) {
    S.channelChoice[c.id] = on;
    if (on) S.channels = S.channels.filter(n => n !== youtubeName(c));
  }
  save();
  paintChannels();
}
function channelsShown() {
  const words = FD.normalize($('#channel-find').value).split(' ').filter(Boolean);
  const level = $('#channel-age').value === '' ? null : +$('#channel-age').value;
  return CHANNELS.filter(c => (!onlyChristian() || isChristian(c)) && (!$('#channel-lang').value || c.lang === $('#channel-lang').value) && (!$('#channel-kind').value || c.cat === $('#channel-kind').value)
    && suits(c, level) && words.every(w => FD.normalize([c.name, c.about, c.lang, c.cat, tr(c.about), tr(c.lang), tr(c.cat)].join(' ')).includes(w)));
}
function paintChannels() {
  const off = switchedOff;
  document.querySelectorAll('#channel-list input').forEach(i => {
    const c = CHANNEL.get(i.value);
    i.checked = isOn(c) && !off(c);
    i.disabled = off(c);
    const word = channelWord(c);
    i.closest('label').querySelector('.why').textContent = off(c) ? 'Christian channels are off' : byHand(c) ? 'You hid this channel' : isOn(c) && otherAge(c) ? 'Left out: for another age' : isOn(c) && tooFast(c) ? 'Left out: fast, and calm mode is on' : isOn(c) && word ? 'Hidden by your filter: ' + word : '';
  });
  $('#christian').replaceChildren(...[['With the others', 'with'], ['Only Christian', 'only'], ['None', 'none']].map(([name, v]) => {
    const b = el('button', { type: 'button', className: 'pill', textContent: name, onclick: () => setChristian(v) });
    b.setAttribute('aria-pressed', String(v === (!S.christian ? 'none' : S.christianOnly ? 'only' : 'with')));
    return b;
  }));
  $('#christian-say').textContent = !S.christian ? 'Christian channels, their videos and the Bible hobbies are left out.' : S.christianOnly ? 'The list below has only Christian channels. All other listed channels are off. Your choices for them come back when you tap another button.' : 'Christian channels are in the list below, together with the others.';
  $('#channel-kind').hidden = onlyChristian(); // one kind is left
  const filtered = FILTERS.some(id => $(id).value);
  $('#clear-filters').hidden = !filtered;
  $('#check-all').textContent = filtered ? 'Check all shown' : 'Check all';
  $('#check-none').textContent = filtered ? 'Uncheck all shown' : 'Uncheck all';
  $('#none-say').hidden = !noneChosen();
  const n = document.querySelectorAll('#channel-list input:checked').length, all = document.querySelectorAll('#channel-list input').length;
  $('#channel-count').textContent = all ? n + ' checked of ' + all + ' shown' : 'Nothing found. Try another word or filter.';
}
function listChannels() {
  const list = channelsShown();
  $('#channel-list').replaceChildren(...list.map(c => {
    const i = el('input', { type: 'checkbox', value: c.id, onchange: () => setChannels([c], i.checked) });
    const row = channelBox(c, 'label', {}, el('small', { className: 'why' }));
    row.querySelector('small').textContent = c.lang + ', ' + (isChristian(c) ? c.cat : c.cat.toLowerCase());
    row.prepend(i);
    if (c.mine) {
      const x = el('button', { type: 'button', className: 'pill', textContent: 'Remove', onclick: e => { e.preventDefault(); removeChannel(c); } });
      x.setAttribute('aria-label', 'Remove ' + c.name);
      row.append(x);
    }
    return row;
  }));
  paintChannels();
  loadAvatars(list.map(c => ({ channelId: c.id })));
}
function drawChannels() {
  $('#add-channel').value = $('#add-say').textContent = '';
  $('#add-found').replaceChildren();
  fillFilters();
  listChannels();
}
function fillFilters() {
  const fill = (id, first, names) => {
    const kept = $(id).value;
    $(id).replaceChildren(new Option(first, ''), ...names.map(n => Array.isArray(n) ? new Option(n[0], n[1]) : new Option(n, n)));
    $(id).value = [...$(id).options].some(o => o.value === kept) ? kept : '';
  };
  fill('#channel-lang', 'All languages', [...new Set(CHANNELS.map(c => c.lang))]);
  fill('#channel-kind', 'All kinds', Object.keys(KINDS).filter(k => k !== 'Christian')); // these have their own switch
  fill('#channel-age', 'All ages', LEVELS.map((l, i) => [i ? 'Ages ' + l.name : l.name, i]));
}
$('#to-channels').addEventListener('click', () => { go('channels'); for (const id of FILTERS) $(id).value = ''; drawChannels(); });
const FILTERS = ['#channel-find', '#channel-lang', '#channel-kind', '#channel-age'];
for (const id of FILTERS) $(id).addEventListener('input', listChannels);
function clearFilters() {
  for (const id of FILTERS) $(id).value = '';
  listChannels();
}
$('#clear-filters').addEventListener('click', clearFilters);

// ---------- a parent adds a channel ----------

// Accepts a channel link, a link to one of its videos, @name, or words to search for.
async function findChannels(text) {
  const wanted = { part: 'snippet,statistics', fields: 'items(id,snippet(title,thumbnails/default/url),statistics/subscriberCount)' };
  const ask = async p => ((await api('channels', { ...wanted, ...p })).items || []).map(c => {
    const t = c.snippet.thumbnails;
    if (t && t.default) avatars[c.id] = t.default.url;
    return { id: c.id, name: c.snippet.title, fans: +((c.statistics || {}).subscriberCount || 0) };
  });
  let m;
  if ((m = /(?:^|\/channel\/)(UC[\w-]{22})(?![\w-])/.exec(text))) return ask({ id: m[1] });
  if ((m = /(?:youtu\.be\/|[?&]v=|\/shorts\/|\/embed\/|\/live\/)([\w-]{11})/.exec(text))) {
    const v = (await details([m[1]]))[0];
    return v ? ask({ id: v.channelId }) : [];
  }
  if ((m = /(?:^|youtube\.com\/)@([^\s\/?#]+)/i.exec(text))) {
    let name = m[1];
    try { name = decodeURIComponent(name); } catch (e) { /* already plain */ }
    return ask({ forHandle: '@' + name });
  }
  if ((m = /youtube\.com\/user\/([^\s\/?#]+)/i.exec(text))) return ask({ forUsername: m[1] });
  const words = (/youtube\.com\/(?:c\/)?([^\s\/?#]+)/i.exec(text) || [])[1] || text;
  const r = await api('search', { part: 'id', type: 'channel', maxResults: 5, q: words, safeSearch: 'strict', fields: 'items/id/channelId' });
  const ids = (r.items || []).map(i => i.id.channelId).filter(Boolean);
  const found = ids.length ? await ask({ id: ids.join(',') }) : [];
  return ids.map(id => found.find(c => c.id === id)).filter(Boolean);
}
let addTurn = 0;
$('#add-form').addEventListener('submit', async e => {
  e.preventDefault();
  const text = $('#add-channel').value.trim();
  if (!text) return;
  const mine = ++addTurn;
  $('#add-channel').blur();
  $('#add-found').replaceChildren();
  $('#add-say').textContent = 'Looking…';
  try {
    const found = await findChannels(text);
    if (mine !== addTurn) return;
    store.set('avatars', avatars);
    $('#add-say').textContent = found.length ? 'Is this the one? Choose its kind and age, then add it.' : 'No channel found. Open it on YouTube, tap Share, then Copy link, and paste the link here.';
    $('#add-found').replaceChildren(...found.map(foundRow));
  } catch (err) {
    if (mine === addTurn) $('#add-say').textContent = MESSAGES[err.message] || MESSAGES.offline;
  }
});
function foundRow(c) {
  const listed = CHANNEL.get(c.id);
  const kind = el('select', { ariaLabel: 'Kind' }, ...Object.keys(KINDS).map(k => new Option(k, k)));
  const age = el('select', { ariaLabel: 'Age' }, new Option('No age', ''), ...['1–3', '2–6', '4–6', '4–10', '7–10', '11+'].map(a => new Option('Ages ' + a, a)));
  const add = el('button', { type: 'button', className: 'pill', textContent: listed ? (isOn(listed) ? 'Already checked' : 'Check it') : 'Add' });
  add.disabled = !!listed && isOn(listed);
  add.onclick = () => {
    if (listed) setChannels([listed], true);
    else S.myChannels.push({ id: c.id, name: c.name, cat: kind.value, age: age.value });
    save();
    $('#add-channel').value = '';
    $('#add-found').replaceChildren();
    $('#add-say').textContent = c.name + ' is in the list now.' + (!listed && kind.value === 'Christian' && !S.christian ? ' Turn on Christian channels to show it.' : onlyChristian() && kind.value !== 'Christian' ? ' It is off while only Christian channels are on.' : '');
    fillFilters();
    clearFilters();
  };
  return el('div', { className: 'found' }, avatar({ channel: c.name, channelId: c.id }),
    el('span', {}, el('b', { textContent: c.name, translate: false }), el('small', { textContent: [c.fans ? compact.format(c.fans) + ' subscribers' : '', listed ? 'already in the list' : ''].filter(Boolean).join(', ') })),
    ...(listed ? [] : [kind, age]), add);
}
function removeChannel(c) {
  const before = S.myChannels;
  const set = list => { S.myChannels = list; save(); fillFilters(); listChannels(); };
  set(before.filter(x => x.id !== c.id));
  toast(c.name + ' removed.', 'Undo', () => set(before));
}
$('#channel-form2').addEventListener('submit', e => { e.preventDefault(); $('#channel-find').blur(); });
$('#check-all').addEventListener('click', () => setChannels(channelsShown().filter(c => !switchedOff(c)), true));
$('#check-none').addEventListener('click', () => setChannels(channelsShown().filter(c => !switchedOff(c)), false));
function setChristian(v) {
  S.christian = v !== 'none';
  S.christianOnly = v === 'only';
  save();
  // Lists mixed from channels, such as "For your age", were made with the channels from before.
  const mixed = PREFIX + 'mood';
  Object.keys(localStorage).filter(k => k.startsWith(mixed)).forEach(k => localStorage.removeItem(k));
  [...feeds.keys()].filter(k => k.startsWith(mixed)).forEach(k => feeds.delete(k));
  if (v === 'only') $('#channel-kind').value = '';
  listChannels();
}

function drawSettings() {
  $('#version').textContent = 'Version ' + (/v=(\d+)/.exec($('script[src*="app.js"]').src) || [])[1];
  drawThemes();
  $('#cats').replaceChildren(...FD.CATEGORIES.map(c => {
    const i = el('input', { type: 'checkbox', checked: S.cats[c.id], onchange: () => { S.cats[c.id] = i.checked; save(); drawHidden(); } });
    i.setAttribute('role', 'switch');
    return el('label', {}, el('span', {}, c.name, ...(c.note ? [el('small', { textContent: c.note })] : [])), i);
  }));
  document.querySelectorAll('[data-set]').forEach(i => {
    i.checked = S[i.dataset.set];
    i.onchange = () => { S[i.dataset.set] = i.checked; save(); drawHidden(); document.querySelectorAll('[data-set=' + i.dataset.set + ']').forEach(x => { x.checked = i.checked; }); };
  });
  $('#share-msg').textContent = $('#pin-done').textContent = '';
  document.querySelectorAll('[data-list]').forEach(drawList);
  drawHidden();
}
function setCats(on) {
  const before = S.cats;
  const change = cats => { S.cats = cats; save(); drawSettings(); };
  change(Object.fromEntries(FD.CATEGORIES.map(c => [c.id, on])));
  toast(on ? 'Everything in the list is hidden.' : 'Nothing in the list is hidden. Scary videos can appear.', 'Undo', () => change(before));
}
$('#cats-all').addEventListener('click', () => setCats(true));
$('#cats-none').addEventListener('click', () => setCats(false));
function restart() { topic = firstTopic(); query = topics()[topic].q; }

function drawList(box) {
  const key = box.dataset.list;
  const input = el('input', { type: 'text', placeholder: box.dataset.hint, autocomplete: 'off' });
  input.setAttribute('aria-label', box.dataset.hint);
  const form = el('form', { className: 'row' }, input, el('button', { textContent: 'Add' }));
  form.addEventListener('submit', e => {
    e.preventDefault();
    const v = input.value.trim();
    if (!FD.normalize(v)) return;
    if (!S[key].includes(v)) S[key].push(v);
    save();
    drawList(box);
    drawHidden();
    box.querySelector('input').focus();
    if (key === 'words') {
      const also = FD.translate(v).name;
      box.append(el('p', { className: 'done', textContent: also ? 'Hidden in both languages: ' + v + ' and ' + also + '.'
        : /["„”“]/.test(v) ? 'Only the exact word ' + v + ' is hidden.' : 'Added. This word is not in the dictionary, so add its translation yourself if you need it.' }));
    }
  });
  const chips = S[key].map((t, i) => {
    const x = el('button', { type: 'button', textContent: '×', onclick: () => { S[key].splice(i, 1); save(); if (key === 'topics') restart(); drawList(box); drawHidden(); } });
    x.setAttribute('aria-label', 'Remove ' + t);
    const also = key === 'words' && FD.translate(t).name;
    return el('li', {}, t, ...(also ? [el('small', { textContent: '+ ' + also })] : []), x);
  });
  box.replaceChildren(form, el('ul', { className: 'chips' }, ...chips));
}

function drawHidden() {
  const seen = new Map();
  Object.keys(localStorage).filter(k => k.startsWith(PREFIX)).forEach(k => {
    ((store.get(k) || {}).videos || []).forEach(v => { if (v.ok && !seen.has(v.id)) { const r = why(v); if (r) seen.set(v.id, [v, r]); } });
  });
  S.hiddenIds.forEach(h => seen.delete(h.id)); // these have their own list
  drawMine();
  // By reason, so that it is clear which setting hides what. Only the first two belong to the filter page.
  const groups = { words: [], kids: [], age: [], channels: [] };
  for (const row of seen.values()) groups[hiddenBy(...row)].push(row);
  $('#hidden-box').firstElementChild.textContent = 'Hidden by the filter (' + (groups.words.length + groups.kids.length) + ')';
  const open = [...document.querySelectorAll('#hidden details')].map(d => d.open);
  $('#hidden').replaceChildren(...[
    ['words', 'Scary topics and your words', (Object.values(S.cats).some(Boolean) || S.words.length ? 'No loaded video has them.' : 'Nothing is chosen under What to hide, and you have no hidden words.')],
    ['kids', 'Not marked "made for kids"', S.onlyKids ? 'Nothing.' : 'Nothing. This rule is off.'],
    ['age', 'Left out by age, not by this filter', 'Nothing.'],
    ['channels', 'Left out because the channel is off', 'Nothing.']
  ].map(([key, name, empty], i) => {
    const rows = groups[key];
    const box = el('details', { open: open.length ? open[i] : !i }, el('summary', { textContent: name + ' (' + rows.length + ')' }));
    if (!rows.length) box.append(el('p', { textContent: empty }));
    else box.append(el('ul', { className: 'log' }, ...rows.slice(0, 100).map(([v, r]) => el('li', {},
      el('div', {}, el('span', { textContent: v.title, translate: false }), el('small', { textContent: 'Reason: ' + r })),
      el('button', { textContent: 'Allow', onclick: () => {
        S.allowIds.push({ id: v.id, title: v.title });
        save();
        drawHidden();
      } })))));
    return box;
  }));
}
function hiddenBy(v, reason) {
  const listed = CHANNEL.get(v.channelId);
  if ((listed && channelOff(listed) === reason) || reason.startsWith('channel: ')) return 'channels';
  return /^not marked/.test(reason) ? 'kids' : /^(for another age|no known age)/.test(reason) ? 'age' : 'words';
}

// Videos and channels hidden with the Hide button.
function drawMine() {
  const count = S.hiddenIds.length + S.channels.length;
  $('#mine-box').firstElementChild.textContent = 'Hidden videos and channels (' + count + ')';
  const row = (img, name, kind, unhide) => el('li', {}, ...img, el('div', {}, name, el('small', { textContent: kind })),
    el('button', { textContent: 'Unhide', onclick: () => { unhide(); save(); drawMine(); drawSeen(true); drawChosen(); repaintPicks(); toast(kind + ' is no longer hidden'); } }));
  $('#mine').replaceChildren(
    ...S.hiddenIds.map(h => row([small(h.id)], h.title || h.id, 'Video', () => unhideVideo(h.id))).reverse(),
    ...S.channels.map(c => row([], c, 'Channel', () => unhideChannel(c))).reverse());
  $('#mine-none').hidden = !!count;
}
// Every channel the children can see now: the checked ones from the list and those of the videos already loaded.
function seenChannels() {
  const all = new Map();
  CHANNELS.filter(channelFits).forEach(c => all.set(youtubeName(c), { channel: youtubeName(c), channelId: c.id, about: [c.mine ? '' : c.lang, c.cat].filter(Boolean).join(', ') }));
  Object.keys(localStorage).filter(k => k.startsWith(PREFIX)).forEach(k => (store.get(k) || { videos: [] }).videos.filter(v => v.ok && !why(v)).forEach(v => {
    if (v.channel && !all.has(v.channel)) all.set(v.channel, { channel: v.channel, channelId: v.channelId, about: 'From a search' });
  }));
  return [...all.values()].sort((a, b) => a.channel.localeCompare(b.channel, 'ro'));
}
let seen = [];
function drawSeen(again) {
  if (!$('#hide-list').open) return;
  if (again) seen = seenChannels();
  const words = FD.normalize($('#seen-find').value).split(' ').filter(Boolean);
  const list = seen.filter(c => words.every(w => FD.normalize(c.channel).includes(w)));
  $('#seen-count').textContent = list.length ? list.length + (list.length === 1 ? ' channel' : ' channels') : 'No channel with this name here.';
  $('#seen').replaceChildren(...list.map(c => {
    const b = el('button', { type: 'button', textContent: 'Hide', onclick: () => {
      const set = on => {
        S.channels = on ? [...S.channels.filter(n => n !== c.channel), c.channel] : S.channels.filter(n => n !== c.channel);
        save();
        const at = $('#seen').scrollTop;
        drawMine();
        drawSeen(true);
        $('#seen').scrollTop = at;
        drawChosen();
        repaintPicks();
      };
      set(true);
      toast(c.channel + ' is hidden.', 'Undo', () => set(false));
    } });
    b.setAttribute('aria-label', 'Hide ' + c.channel);
    return el('li', {}, avatar(c), el('div', {}, el('span', { textContent: c.channel, translate: false }), el('small', { textContent: c.about })), b);
  }));
  loadAvatars(list);
}
$('#hide-list').addEventListener('toggle', () => { $('#seen-find').value = ''; drawSeen(true); });
$('#seen-find').addEventListener('input', () => drawSeen());

// ---------- parents choose videos ----------

const slim = v => ({ id: v.id, title: v.title, channel: v.channel, channelId: v.channelId, time: v.time, views: v.views, date: v.date, keywords: [], description: '', kids: v.kids, ok: true });
function setPick(v, on) {
  S.picks = S.picks.filter(p => p.id !== v.id);
  if (on) {
    S.picks.unshift(slim(v));
    S.hiddenIds = S.hiddenIds.filter(h => h.id !== v.id);
  }
  save();
  restart();
}
const small = id => el('img', { src: 'https://i.ytimg.com/vi/' + id + '/mqdefault.jpg', alt: '', loading: 'lazy' });
function drawPicks() {
  $('#picks-box').hidden = !S.picks.length;
  $('#picks-box').firstElementChild.textContent = 'Videos you picked (' + S.picks.length + ')';
  $('#picks').replaceChildren(...S.picks.map(v => el('li', {}, small(v.id),
    el('div', {}, el('span', { textContent: v.title, translate: false }), el('small', { textContent: v.channel })),
    el('button', { textContent: 'Remove', onclick: () => { setPick(v, false); drawPicks(); drawHidden(); } }))));
}

let pickQuery = '';
let pickTurn = 0;
let pickTopic = false; // the search came from a topic button
function pickNote(text) { $('#pick-note').textContent = text; $('#pick-note').hidden = !text; }

function pickCard(v) {
  const reason = el('small', { className: 'why' });
  const look = el('button', { className: 'look', onclick: () => play(v, [v]) }, thumb(v));
  const ages = el('button', { className: 'set-age', onclick: () => askAge(v) });
  const b = el('button', { className: 'pill' });
  const paint = () => {
    ages.textContent = (ageText(v) || 'No known age') + (S.videoAges[v.id] ? ', set by you' : '') + ' (change)';
    ages.setAttribute('aria-label', 'Change the age of ' + v.title);
    look.replaceChildren(thumb(v));
    const on = isPicked(v.id);
    b.textContent = on ? 'Added' : 'Add';
    b.setAttribute('aria-pressed', String(on));
    b.setAttribute('aria-label', (on ? 'Added, tap to remove: ' : 'Add: ') + v.title);
    const r = why(v);
    reason.textContent = r ? 'Hidden from kids: ' + r + '. Add it to show it.' : '';
  };
  b.onclick = () => { setPick(v, !isPicked(v.id)); paint(); drawPicks(); };
  paint();
  look.setAttribute('aria-label', 'Watch: ' + v.title);
  const card = el('li', { className: 'pc' }, look, el('div', { className: 'meta' }, avatar(v),
    el('span', {}, el('b', { textContent: v.title, translate: false }), el('small', { textContent: [v.channel, info(v)].filter(Boolean).join(' · ') }), ages, reason), b));
  card.repaint = paint;
  return card;
}

// The ages a parent looks for videos for: places in LEVELS. null follows the ages of the children.
// None checked, or all of them, means videos for every age.
let pickAges = store.get('pickAges');
const askedAges = () => { const l = pickAges || childLevels(); return l.length === LEVELS.length ? [] : l; };
const pickFits = v => !askedAges().length || shared(levelsOf(v) || [], askedAges()) > 0;
// Whether a video can be suggested. Another age is no reason to leave it out when the parent asked for that age.
const canSuggest = v => pickFits(v) && (!why(v) || /^(for another age|no known age)/.test(why(v)));
function drawPickAges() {
  document.querySelectorAll('[data-pick-ages]').forEach(box => {
    const on = pickAges || childLevels();
    const checks = LEVELS.map((l, i) => {
      const c = el('input', { type: 'checkbox', value: i, checked: on.includes(i) });
      c.addEventListener('change', () => {
        pickAges = [...box.querySelectorAll('input')].filter(x => x.checked).map(x => +x.value);
        store.set('pickAges', pickAges);
        drawPickAges();
        if ($('#pick').hidden) drawSuggest();
        else pickSearch(pickQuery.startsWith(AGE_TOPIC) || pickQuery === topics().find(plain).q ? pickStart() : pickQuery, false, pickTopic);
      });
      return el('label', {}, c, l.name);
    });
    const focused = [...box.querySelectorAll('input')].indexOf(document.activeElement);
    box.replaceChildren(el('legend', { textContent: 'Choose videos for ages' }), el('div', {}, ...checks),
      el('small', { textContent: !askedAges().length ? 'Videos for all ages are suggested. Check one or more ages to narrow them.' : pickAges ? 'Only videos for the checked ages are suggested.' : 'These are the ages of your children. You can check others too.' }));
    if (focused >= 0) checks[focused].firstChild.focus();
  });
}
const pickStart = () => askedAges().length ? AGE_TOPIC + askedAges().join('') : topics().find(plain).q; // for some ages: their own channels, no search

// Ideas on the settings page: a few from each topic already on the phone, so they cost no search.
let suggestTurn = 0;
async function drawSuggest() {
  const sources = topics().filter(plain);
  let lists = sources.map(t => savedFeed(t.q)).filter(Boolean);
  if (!lists.length) lists = [await fetchList(sources[0].q).catch(() => null)].filter(Boolean);
  const mine = ++suggestTurn;
  if (askedAges().length) {
    const own = await fetchList(pickStart()).catch(() => null);
    if (mine !== suggestTurn) return;
    if (own) lists.unshift(own);
  }
  const rows = lists.map(l => l.videos.filter(v => v.ok && !isPicked(v.id) && canSuggest(v)));
  const out = [];
  // Enough for two rows on a wide screen; twoRows hides the rest.
  for (let i = 0; out.length < 24 && rows.some(r => r[i]); i++) {
    for (const r of rows) if (r[i] && out.length < 24 && !out.some(v => v.id === r[i].id)) out.push(r[i]);
  }
  $('#suggest').replaceChildren(...out.map(pickCard));
  $('#suggest-none').hidden = !!out.length;
  twoRows();
}
// At most two full rows, however many videos fit in one. "Show more videos" opens the rest.
function twoRows() {
  const box = $('#suggest');
  if (!box.offsetWidth) return; // not on the screen yet
  const columns = getComputedStyle(box).gridTemplateColumns.split(' ').length;
  [...box.children].forEach((card, i) => card.classList.toggle('rest', i >= columns * 2));
}
new ResizeObserver(twoRows).observe($('#suggest'));

function drawPickChips() {
  $('#pick-chips').replaceChildren(...topics().filter(plain).map(t => {
    const b = el('button', { textContent: t.icon + ' ' + t.name, onclick: () => pickSearch(t.q, false, true) });
    b.setAttribute('aria-current', String(t.q === pickQuery));
    return b;
  }));
}

let pickCount = 0;
async function pickSearch(q, more, fromTopic) {
  const mine = ++pickTurn;
  pickQuery = q;
  if (!more) {
    pickTopic = !!fromTopic;
    $('#pick-in').value = fromTopic ? '' : q;
    const left = $('#pick-chips').scrollLeft;
    drawPickChips();
    $('#pick-chips').scrollLeft = left;
    scrollTo(0, 0);
    $('#pick-list').replaceChildren(...Array.from({ length: 4 }, blank));
    $('#pick-more').hidden = $('#pick-topic').hidden = true;
    pickNote('');
  }
  busy($('#pick-more'), true);
  const link = /(?:youtu\.be\/|[?&]v=|\/shorts\/|\/embed\/|\/live\/)([\w-]{11})/.exec(q);
  try {
    const list = link ? { videos: await details([link[1]]), local: true } : await fetchList(q, more);
    if (mine !== pickTurn) return;
    // A pasted link may be a Short; only videos that can't be played here are left out.
    const videos = link ? list.videos : list.videos.filter(v => v.ok);
    // Videos for the checked ages first, then those of an unknown age. The others are only counted.
    const chosen = list => link || !askedAges().length ? list : [...list.filter(pickFits), ...list.filter(v => !levelsOf(v))];
    const left = videos.length - chosen(videos).length;
    if (more) $('#pick-list').append(...chosen(videos.slice(pickCount)).map(pickCard));
    else $('#pick-list').replaceChildren(...chosen(videos).map(pickCard));
    if (more && videos.length === pickCount) toast('No more videos here. Try another search.');
    $('#pick-more').hidden = !hasMore(list) || (more && videos.length === pickCount);
    pickCount = videos.length;
    const t = $('#pick-topic');
    t.disabled = topics().some(x => x.q === q);
    t.hidden = !!link || !videos.length || t.disabled || q.startsWith('mood:');
    t.textContent = 'Add "' + q + '" as a topic on Home';
    pickNote(videos.length && !$('#pick-list').children.length ? 'Nothing here for these ages. Check another age above, or look for more videos.' : left ? left + ' videos for other ages are not shown.' : videos.length ? '' : link ? 'This video was not found.' : 'Nothing found. Try other words.');
    loadAvatars(videos);
  } catch (e) {
    if (mine !== pickTurn) return;
    const text = MESSAGES[e.message] || MESSAGES.offline;
    if (more) toast(text);
    else { $('#pick-list').replaceChildren(); pickNote(text); }
  }
  busy($('#pick-more'), false);
}
$('#browse').addEventListener('click', () => {
  go('pick');
  pickSearch(pickStart(), false, true);
});
$('#pick-start').addEventListener('submit', e => {
  e.preventDefault();
  const q = $('#pick-first').value.trim();
  if (!q) return;
  $('#pick-first').blur();
  go('pick');
  pickSearch(q);
});
$('#pick-form').addEventListener('submit', e => {
  e.preventDefault();
  const q = $('#pick-in').value.trim();
  if (!q) return;
  $('#pick-in').blur();
  pickSearch(q);
});
$('#pick-more').addEventListener('click', () => pickSearch(pickQuery, true));
$('#pick-topic').addEventListener('click', () => {
  if (!S.topics.includes(pickQuery)) S.topics.push(pickQuery);
  save();
  $('#pick-topic').disabled = true;
  $('#pick-topic').textContent = 'Added to Home';
  drawPickChips();
});

const b64 = s => btoa(String.fromCharCode(...new TextEncoder().encode(s)));
const unb64 = s => new TextDecoder().decode(Uint8Array.from(atob(s), c => c.charCodeAt(0)));
$('#share').addEventListener('click', async () => {
  const { pin, off, ...rest } = S;
  rest.key = youtubeKey();
  rest.picks = S.picks.map(p => p.id); // ids only, to keep the link short
  const url = location.href.split('#')[0] + '#setup=' + encodeURIComponent(b64(JSON.stringify(rest)));
  try {
    await navigator.clipboard.writeText(url);
    $('#share-msg').textContent = 'Copied. Paste it in the app on the other phone.';
  } catch (e) { prompt(tr('Copy this link:'), url); }
});

async function setPin(value) {
  if (!/^\d{4,}$/.test(value)) return false;
  const salt = crypto.randomUUID();
  S.pin = { salt, hash: await FD.hashPin(value, salt) };
  save();
  return true;
}
$('#pin-form').addEventListener('submit', async e => {
  e.preventDefault();
  const ok = await setPin($('#pin-new').value);
  $('#pin-done').textContent = ok ? 'PIN saved.' : 'Use at least 4 digits.';
  if (ok) $('#pin-new').value = '';
});
$('#rekey').addEventListener('click', () => { show('setup'); step('key'); $('#key-back').hidden = false; });

// ---------- the app open in two places ----------

// The installed app and a browser tab share the same settings. Without this, the copy that was
// opened first keeps old settings on screen and would write them back at its next change.
function syncSettings() {
  const text = localStorage.getItem('settings');
  if (text !== savedText) {
    savedText = text;
    if (!text) { location.reload(); return; }
    const names = topics().map(t => t.name).join('|');
    S = load(JSON.parse(text));
    matcher = FD.createMatcher(S);
    joinChannels();
    reasons.clear();
    applyTheme();
    drawLanguage();
    setLanguage(S.lang).catch(() => {});
    if (topics().map(t => t.name).join('|') !== names && topic >= 0) restart();
    if (unlocked && !$('#parent').hidden) drawPanel();
    if (unlocked && !$('#settings').hidden) drawSettings();
    if (!$('#home').hidden && drawn !== signature()) render();
  }
  drawTime();
}
addEventListener('storage', e => { if (!e.key || e.key === 'settings' || e.key === 'watched') syncSettings(); });
addEventListener('focus', syncSettings);
addEventListener('pageshow', syncSettings);
document.addEventListener('visibilitychange', () => { if (!document.hidden) syncSettings(); });

// ---------- the language of the app ----------

function drawLanguage() {
  document.querySelectorAll('[data-language]').forEach(box => {
    if (!box.options.length) box.append(...Object.entries(LANGUAGES).map(([code, l]) => Object.assign(new Option(l.own, code), { lang: code, translate: false })));
    box.value = S.lang;
  });
}
document.querySelectorAll('[data-language]').forEach(box => box.addEventListener('change', async () => {
  const old = S.lang, code = box.value;
  try { await setLanguage(code); } catch (e) { box.value = old; toast(MESSAGES.offline); return; }
  S.lang = code;
  save();
  drawLanguage();
  if (unlocked) drawPanel(); // dates and numbers
}));
drawLanguage();

// ---------- setup ----------

const standalone = navigator.standalone || matchMedia('(display-mode: standalone)').matches;
const isIos = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

let skipped = false;
function step(name) { ['install', 'key', 'pin'].forEach(s => { $('#s-' + s).hidden = s !== name; }); }
function start() {
  applyTheme();
  if (youtubeKey() && S.pin) {
    history.replaceState({ v: 'home' }, '', location.pathname);
    show('home');
    restart();
    render();
    return;
  }
  show('setup');
  step(!S.pin && isIos && !standalone && !skipped ? 'install' : !youtubeKey() ? 'key' : 'pin');
}
$('#origin').textContent = location.origin + '/*';
$('#skip-install').addEventListener('click', () => { skipped = true; start(); });

function readLink(text) {
  const m = /#setup=([^&\s]+)/.exec(text);
  if (!m) return null;
  try { return JSON.parse(unb64(decodeURIComponent(m[1]))); } catch (e) { return null; }
}
$('#s-key').addEventListener('submit', async e => {
  e.preventDefault();
  const text = $('#key').value.trim();
  const msg = $('#key-msg');
  const linked = readLink(text);
  const key = linked ? linked.key : text;
  if (!/^[\w-]{20,}$/.test(key || '')) { msg.textContent = 'This does not look like a YouTube key or a setup link.'; return; }
  msg.textContent = 'Checking…';
  try {
    await api('videos', { part: 'id', id: 'jNQXAC9IVRw' }, key);
  } catch (err) {
    if (err.message !== 'quota') { msg.textContent = err.message === 'offline' ? MESSAGES.offline : 'YouTube did not accept this key. Check that the API is enabled and the website is allowed.'; return; }
  }
  const pin = S.pin;
  if (linked && linked.picks && linked.picks.length) {
    S.key = key;
    const found = [];
    for (let i = 0; i < linked.picks.length; i += 50) found.push(...await details(linked.picks.slice(i, i + 50)).catch(() => []));
    linked.picks = found.map(slim);
  }
  S = linked ? load({ ...linked, pin }) : { ...S, key };
  save();
  drawLanguage();
  setLanguage(S.lang).catch(() => {});
  msg.textContent = '';
  $('#key').value = '';
  start();
});
$('#s-pin').addEventListener('submit', async e => {
  e.preventDefault();
  if (await setPin($('#pin1').value)) start();
  else $('#pin1-msg').textContent = 'Use at least 4 digits.';
});

if (location.hash.startsWith('#setup=')) {
  $('#key').value = location.href;
  history.replaceState(null, '', location.pathname);
}
start();
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
  // A new version was just downloaded: show it at once, or as soon as nobody is watching or choosing.
  let waiting = false;
  const useNew = () => { if (waiting && !$('#home').hidden && scrollY < 200) location.reload(); };
  navigator.serviceWorker.addEventListener('message', e => { if (e.data === 'updated') { waiting = true; useNew(); } });
  setInterval(useNew, 3000);
  let asked = Date.now();
  document.addEventListener('visibilitychange', () => {
    if (document.hidden || Date.now() - asked < 60000) return;
    asked = Date.now();
    navigator.serviceWorker.ready.then(r => { r.update().catch(() => {}); if (r.active) r.active.postMessage('check'); });
  });
}
