'use strict';
const $ = s => document.querySelector(s);
const DAY = 864e5;
const COLORS = ['#f5c62c', '#4cc5d8', '#73c864', '#e58ac9', '#f28a6b', '#8fa8f5', '#c3cf3e']; // channel initials
const PREFIX = 'feed:';
const TOPICS = [
  { name: 'Cartoons', icon: '🎬', ro: 'desene animate pentru copii în română', en: 'cartoons for kids' },
  { name: 'Songs', icon: '🎵', ro: 'cântece pentru copii', en: 'nursery rhymes for kids' },
  { name: 'Stories', icon: '📖', ro: 'povești pentru copii în română', en: 'stories for kids' },
  { name: 'Cars', icon: '🚗', ro: 'desene animate cu mașini pentru copii', en: 'cars and trucks cartoons for kids' },
  { name: 'Animals', icon: '🐻', ro: 'animale pentru copii', en: 'animals for kids' },
  { name: 'Learning', icon: '🔤', ro: 'învățăm culorile și cifrele copii', en: 'learn colors and numbers for kids' }
];

// ---------- storage ----------

const store = {
  get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
  set(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { /* full */ }
    Object.keys(localStorage).filter(x => x.startsWith(PREFIX)).forEach(x => localStorage.removeItem(x));
    try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; }
  }
};
const OWN = { key: '', picks: [], topics: [], hiddenIds: [], onlyKids: true, search: true, autoNext: true, lang: 'ro' };
const load = raw => ({ ...OWN, ...FD.withDefaults(raw) });
let S = load(store.get('settings'));
let matcher = FD.createMatcher(S);
const reasons = new Map(); // video id -> why it is hidden, so each video is checked once
function save() {
  store.set('settings', S);
  matcher = FD.createMatcher(S);
  reasons.clear();
}

// ---------- YouTube ----------

class ApiError extends Error {}
async function api(path, params, key) {
  let r;
  try {
    r = await fetch('https://www.googleapis.com/youtube/v3/' + path + '?' + new URLSearchParams({ ...params, key: key || S.key }));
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
const FIELDS = 'items(id,snippet(title,channelTitle,channelId,tags,description,liveBroadcastContent,publishedAt),contentDetails/duration,status(madeForKids,embeddable),statistics/viewCount)';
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
      // Shorts and live streams are left out.
      ok: v.status.embeddable !== false && v.snippet.liveBroadcastContent === 'none' && time > 60
    };
  });
}

const feedKey = q => PREFIX + S.lang + ':' + FD.normalize(q);
const isFresh = list => !!list && Date.now() - list.at < DAY;
const running = new Map();

// One search costs one of the 100 free daily searches, so results are kept for a day.
function fetchList(q, more) {
  const k = feedKey(q);
  const id = k + (more ? '+' : '');
  if (!running.has(id)) running.set(id, load1(k, q, more).finally(() => running.delete(id)));
  return running.get(id);
}
async function load1(k, q, more) {
  const old = store.get(k);
  if (more && !(old && old.next)) return old;
  if (!more && isFresh(old)) return old;
  const p = { part: 'id', type: 'video', videoEmbeddable: 'true', safeSearch: 'strict', maxResults: 50, q, relevanceLanguage: S.lang, regionCode: S.lang === 'ro' ? 'RO' : 'US', fields: 'nextPageToken,items/id/videoId' };
  if (more) p.pageToken = old.next;
  const r = await api('search', p);
  const got = await details((r.items || []).map(i => i.id.videoId).filter(Boolean));
  const before = more ? old.videos : [];
  const have = new Set(before.map(v => v.id));
  const list = { at: more ? old.at : Date.now(), pages: more ? (old.pages || 1) + 1 : 1, next: r.nextPageToken || '', videos: [...before, ...got.filter(v => !have.has(v.id))] };
  store.set(k, list);
  return list;
}

// Why a video is hidden, or '' if it may be shown.
function why(v) {
  if (!reasons.has(v.id)) reasons.set(v.id, reasonFor(v));
  return reasons.get(v.id);
}
function reasonFor(v) {
  if (S.hiddenIds.some(h => h.id === v.id)) return 'hidden by you';
  if (matcher.allowed(v.id) || isPicked(v.id)) return '';
  const r = matcher.video({ ...v, handle: '' });
  if (r) return r;
  if (S.onlyKids && !v.kids) return 'not marked "made for kids"';
  return '';
}
const isPicked = id => S.picks.some(p => p.id === id);
const visible = list => list.videos.filter(v => v.ok && !why(v));

// ---------- screens ----------

const VIEWS = ['home', 'find', 'watch', 'parent', 'pick', 'setup'];
const places = { home: 0, pick: 0, parent: 0 }; // scroll positions, to come back to the same spot
history.scrollRestoration = 'manual';
let unlocked = false; // the PIN was entered and the parent has not gone back to the kids' screen
function show(name) {
  VIEWS.forEach(v => { $('#' + v).hidden = v !== name; });
  if (name !== 'watch') stop();
  if (name === 'home' || name === 'find' || name === 'setup') unlocked = false;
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
  if (!S.key || !S.pin) return;
  if (v === 'pick' || v === 'parent') {
    show(v === 'pick' && !unlocked ? 'parent' : v);
    if (v === 'pick') scrollTo(0, places.pick);
    else if (unlocked) { drawPanel(); scrollTo(0, places.parent); }
    return;
  }
  show(v === 'watch' ? 'home' : v);
  if ($('#home').hidden) return;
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
const signature = () => topic + '|' + query + '|' + JSON.stringify(S);

const topics = () => [...(S.picks.length ? [{ name: 'Picked for you', icon: '❤️', ro: '', en: '', picks: true }] : []), ...TOPICS, ...S.topics.map(t => ({ name: t, icon: '⭐', ro: t, en: t }))];

function drawChips() {
  const key = topics().map(t => t.name).join('|');
  const box = $('#chips');
  if (box.dataset.key !== key) {
    box.dataset.key = key;
    box.replaceChildren(...topics().map((t, i) => el('button', { textContent: t.icon + ' ' + t.name, onclick: () => openTopic(i) })));
    box.scrollLeft = 0;
  }
  [...box.children].forEach((b, i) => b.setAttribute('aria-current', String(i === topic)));
  $('#to-search').hidden = !S.search;
  $('#bar-form').style.visibility = S.search ? '' : 'hidden';
  $('#bar-in').value = topic < 0 ? query : '';
}

function openTopic(i) {
  topic = i;
  query = topics()[i][S.lang];
  scrollTo(0, 0);
  render();
}

function say(text) {
  $('#note').textContent = text || '';
  $('#note').hidden = !text;
}
const MESSAGES = {
  offline: 'No internet. Check the connection and try again.',
  quota: "Today's searches are used up. Topics you opened before still work.",
  key: 'YouTube did not accept the key. A parent can change it in settings.'
};

// ---------- cards ----------

const clock = t => {
  const h = Math.floor(t / 3600), m = Math.floor(t / 60) % 60, s = String(t % 60).padStart(2, '0');
  return h ? h + ':' + String(m).padStart(2, '0') + ':' + s : m + ':' + s;
};
const compact = new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 });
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
  const ids = [...new Set(videos.map(v => v.channelId))].filter(id => id && !avatars[id]).slice(0, 50);
  if (!ids.length) return;
  const j = await api('channels', { part: 'snippet', id: ids.join(','), maxResults: 50, fields: 'items(id,snippet/thumbnails/default/url)' }).catch(() => ({}));
  (j.items || []).forEach(c => { const t = c.snippet.thumbnails; if (t && t.default) avatars[c.id] = t.default.url; });
  store.set('avatars', avatars);
  document.querySelectorAll('.ava[data-channel]').forEach(e => {
    const src = avatars[e.dataset.channel];
    if (src && !e.querySelector('img')) e.replaceChildren(el('img', { src, alt: '' }));
  });
}

// WebP pictures are smaller; the few videos without one fall back to JPG.
function thumb(v, first) {
  const img = el('img', { alt: '', decoding: 'async', loading: first ? 'eager' : 'lazy' });
  if (first) img.fetchPriority = 'high';
  img.onerror = () => { img.onerror = null; img.src = 'https://i.ytimg.com/vi/' + v.id + '/hqdefault.jpg'; };
  img.src = 'https://i.ytimg.com/vi_webp/' + v.id + '/hqdefault.webp';
  return el('span', { className: 'thumb' }, img, el('span', { className: 'dur', textContent: clock(v.time) }));
}
function card(v, list, first) {
  return el('button', { className: 'card', onclick: () => play(v, list) }, thumb(v, first),
    el('span', { className: 'meta' }, avatar(v),
      el('span', {}, el('b', { textContent: v.title }), el('small', { textContent: [v.channel, info(v)].filter(Boolean).join(' · ') }))));
}
const blank = () => el('div', { className: 'card wait' }, el('span', { className: 'thumb' }),
  el('span', { className: 'meta' }, el('span', { className: 'ava' }), el('span', {}, el('i'), el('i'))));

function draw(list, append) {
  const videos = visible(list);
  const have = append ? current.length : 0;
  const same = append && videos.slice(0, have).every((v, i) => v.id === current[i].id);
  if (same) {
    const added = videos.slice(have);
    current.push(...added);
    $('#list').append(...added.map(v => card(v, current)));
  } else {
    current = videos;
    $('#list').replaceChildren(...current.map((v, i) => card(v, current, i < 3)));
  }
  $('#more').hidden = !list.next;
  $('#more').disabled = false;
  auto = !!list.next && list.pages < 3; // further pages need a tap, to save searches
  say(current.length ? '' : 'Nothing to show here. Try something else.');
  drawn = signature();
  loadAvatars(current);
}

async function render() {
  const mine = ++turn;
  drawn = '';
  auto = false;
  drawChips();
  $('#more').hidden = true;
  if (topic < 0 && matcher.text(query)) { $('#list').replaceChildren(); say("Let's search for something else."); return; }
  say('');
  if (topic >= 0 && topics()[topic].picks) { // chosen by the parent, already on the phone
    draw({ videos: S.picks, next: '', pages: 1 });
    idle(warmUp);
    return;
  }
  const old = store.get(feedKey(query));
  if (old) draw(old); // shown at once, even if a newer list is on the way
  else $('#list').replaceChildren(...Array.from({ length: 6 }, blank));
  if (!isFresh(old)) {
    try {
      let list = await fetchList(query);
      if (visible(list).length < 6 && list.next) list = await fetchList(query, true).catch(() => list);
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
  $('#more').disabled = true;
  try {
    const list = await fetchList(query, true);
    if (mine === turn) draw(list, true);
  } catch (e) {
    $('#more').disabled = false;
  }
}
$('#more').addEventListener('click', addMore);
new IntersectionObserver(e => { if (e[0].isIntersecting && auto && !$('#home').hidden) addMore(); }, { rootMargin: '900px' }).observe($('#more'));

// Once the first list is up, get the player and the other topics ready in the background.
const idle = fn => (window.requestIdleCallback ? requestIdleCallback(fn, { timeout: 2000 }) : setTimeout(fn, 400));
let warm = false;
async function warmUp() {
  if (warm) return;
  warm = true;
  Object.keys(localStorage).filter(k => k.startsWith('list:')).forEach(k => localStorage.removeItem(k)); // lists from the first version
  startPlayer().catch(() => {});
  if (navigator.connection && navigator.connection.saveData) return;
  for (const t of topics().filter(t => !t.picks).slice(0, 10)) {
    try { await fetchList(t[S.lang]); } catch (e) { return; }
  }
}

document.querySelectorAll('[data-home]').forEach(b => b.addEventListener('click', () => openTopic(0)));
document.querySelectorAll('[data-parent]').forEach(b => b.addEventListener('click', () => { go('parent'); $('#pin').focus(); }));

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
    frame.src = 'https://www.youtube.com/embed/?' + new URLSearchParams({ enablejsapi: 1, autoplay: 1, playsinline: 1, rel: 0, iv_load_policy: 3, origin: location.origin });
    $('#player').replaceWith(frame);
    player = new YT.Player(frame, {
      events: {
        onReady: e => { playerReady = true; if (now) e.target.loadVideoById(now.id); },
        onStateChange: e => { if (e.data === 0 && now && S.autoNext) skip(); },
        onError: () => { if (now) skip(); }
      }
    });
  }).catch(e => { starting = null; throw e; }));
}
let playerReady = false;

function describe(v) {
  $('#now-title').textContent = v.title;
  $('#now-info').textContent = info(v);
  $('#now-channel').textContent = v.channel;
  $('#now-ava').replaceChildren(avatar(v));
  $('#hide-channel').textContent = 'Hide everything from ' + v.channel;
  $('#hide-box').hidden = true;
  $('#hide-open').setAttribute('aria-expanded', 'false');
}

function play(v, list) {
  const first = $('#watch').hidden;
  now = v;
  queue = list;
  if (playerReady) player.loadVideoById(v.id); // first, so the video starts while the page is drawn
  if (first) go('watch');
  scrollTo(0, 0);
  describe(v);
  const i = list.indexOf(v);
  $('#next').replaceChildren(...[...list.slice(i + 1), ...list.slice(0, Math.max(i, 0))].slice(0, 20).map(x => card(x, list)));
  if (!playerReady) startPlayer().catch(() => { if (now === v) $('#now-info').textContent = MESSAGES.offline; });
}
function skip() {
  const i = queue.indexOf(now);
  const n = queue[i + 1];
  if (n) play(n, queue);
}
function stop() {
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

$('#hide-open').addEventListener('click', () => {
  const box = $('#hide-box');
  box.hidden = !box.hidden;
  $('#hide-open').setAttribute('aria-expanded', String(!box.hidden));
});
function hideNow(change) {
  const v = now;
  change(v);
  save();
  const rest = queue.filter(x => !why(x));
  const after = queue.slice(queue.indexOf(v) + 1).find(x => !why(x)) || rest[0];
  if (after) play(after, rest); else history.back();
}
$('#hide-video').addEventListener('click', () => hideNow(v => S.hiddenIds.push({ id: v.id, title: v.title })));
$('#hide-channel').addEventListener('click', () => hideNow(v => { if (!S.channels.includes(v.channel)) S.channels.push(v.channel); }));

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

function drawPanel() {
  $('#pick-first').value = '';
  drawPicks();
  drawSuggest();
  $('#cats').replaceChildren(...FD.CATEGORIES.map(c => {
    const i = el('input', { type: 'checkbox', checked: S.cats[c.id], onchange: () => { S.cats[c.id] = i.checked; save(); drawHidden(); } });
    i.setAttribute('role', 'switch');
    return el('label', {}, el('span', { textContent: c.name }), i);
  }));
  document.querySelectorAll('[data-set]').forEach(i => {
    i.checked = S[i.dataset.set];
    i.onchange = () => { S[i.dataset.set] = i.checked; save(); drawHidden(); };
  });
  $('#lang').value = S.lang;
  $('#share-msg').textContent = $('#pin-done').textContent = '';
  document.querySelectorAll('[data-list]').forEach(drawList);
  drawHidden();
}
$('#lang').addEventListener('change', e => { S.lang = e.target.value; save(); restart(); });
function restart() { topic = 0; query = topics()[0][S.lang]; }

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
  });
  const chips = S[key].map((t, i) => {
    const x = el('button', { type: 'button', textContent: '×', onclick: () => { S[key].splice(i, 1); save(); if (key === 'topics') restart(); drawList(box); drawHidden(); } });
    x.setAttribute('aria-label', 'Remove ' + t);
    return el('li', {}, t, x);
  });
  box.replaceChildren(form, el('ul', { className: 'chips' }, ...chips));
}

function drawHidden() {
  const seen = new Map();
  Object.keys(localStorage).filter(k => k.startsWith(PREFIX)).forEach(k => {
    ((store.get(k) || {}).videos || []).forEach(v => { if (v.ok && !seen.has(v.id)) { const r = why(v); if (r) seen.set(v.id, [v, r]); } });
  });
  S.hiddenIds.forEach(h => { if (!seen.has(h.id)) seen.set(h.id, [h, 'hidden by you']); });
  // Videos stopped by a word come first, they are the ones worth checking.
  const rows = [...seen.values()].sort((a, b) => a[1].startsWith('not marked') - b[1].startsWith('not marked'));
  $('#hidden-box').firstElementChild.textContent = 'What was hidden (' + rows.length + ')';
  $('#hidden').replaceChildren(...rows.slice(0, 100).map(([v, r]) => el('li', {},
    el('div', {}, v.title, el('small', { textContent: 'Reason: ' + r })),
    el('button', { textContent: 'Allow', onclick: () => {
      S.hiddenIds = S.hiddenIds.filter(h => h.id !== v.id);
      S.allowIds.push({ id: v.id, title: v.title });
      save();
      drawHidden();
    } }))));
}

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
function drawPicks() {
  $('#picks-box').hidden = !S.picks.length;
  $('#picks-box').firstElementChild.textContent = 'Videos you picked (' + S.picks.length + ')';
  $('#picks').replaceChildren(...S.picks.map(v => el('li', {},
    el('div', {}, v.title, el('small', { textContent: v.channel })),
    el('button', { textContent: 'Remove', onclick: () => { setPick(v, false); drawPicks(); drawHidden(); } }))));
}

let pickQuery = '';
let pickTurn = 0;
function pickNote(text) { $('#pick-note').textContent = text; $('#pick-note').hidden = !text; }

function pickCard(v) {
  const reason = el('small', { className: 'why' });
  const b = el('button', { className: 'pill' });
  const paint = () => {
    const on = isPicked(v.id);
    b.textContent = on ? 'Added' : 'Add';
    b.setAttribute('aria-pressed', String(on));
    b.setAttribute('aria-label', (on ? 'Added, tap to remove: ' : 'Add: ') + v.title);
    const r = why(v);
    reason.textContent = r ? 'Hidden from kids: ' + r + '. Add it to show it.' : '';
  };
  b.onclick = () => { setPick(v, !isPicked(v.id)); paint(); drawPicks(); };
  paint();
  const look = el('button', { className: 'look', onclick: () => play(v, [v]) }, thumb(v));
  look.setAttribute('aria-label', 'Watch: ' + v.title);
  return el('li', { className: 'pc' }, look, el('div', { className: 'meta' }, avatar(v),
    el('span', {}, el('b', { textContent: v.title }), el('small', { textContent: [v.channel, info(v)].filter(Boolean).join(' · ') }), reason), b));
}

// Ideas on the settings page: a few from each topic already on the phone, so they cost no search.
async function drawSuggest() {
  const feeds = topics().filter(t => !t.picks);
  let lists = feeds.map(t => store.get(feedKey(t[S.lang]))).filter(Boolean);
  if (!lists.length) lists = [await fetchList(feeds[0][S.lang]).catch(() => null)].filter(Boolean);
  const rows = lists.map(l => visible(l).filter(v => !isPicked(v.id)));
  const out = [];
  for (let i = 0; out.length < 6 && rows.some(r => r[i]); i++) {
    for (const r of rows) if (r[i] && out.length < 6 && !out.some(v => v.id === r[i].id)) out.push(r[i]);
  }
  $('#suggest').replaceChildren(...out.map(pickCard));
}

function drawPickChips() {
  $('#pick-chips').replaceChildren(...topics().filter(t => !t.picks).map(t => {
    const b = el('button', { textContent: t.icon + ' ' + t.name, onclick: () => pickSearch(t[S.lang], false, true) });
    b.setAttribute('aria-current', String(t[S.lang] === pickQuery));
    return b;
  }));
}

let pickCount = 0;
async function pickSearch(q, more, fromTopic) {
  const mine = ++pickTurn;
  pickQuery = q;
  if (!more) {
    $('#pick-in').value = fromTopic ? '' : q;
    const left = $('#pick-chips').scrollLeft;
    drawPickChips();
    $('#pick-chips').scrollLeft = left;
    scrollTo(0, 0);
    $('#pick-list').replaceChildren(...Array.from({ length: 4 }, blank));
    $('#pick-more').hidden = $('#pick-topic').hidden = true;
    pickNote('');
  }
  $('#pick-more').disabled = true;
  const link = /(?:youtu\.be\/|[?&]v=|\/shorts\/|\/embed\/|\/live\/)([\w-]{11})/.exec(q);
  try {
    const list = link ? { videos: await details([link[1]]), next: '' } : await fetchList(q, more);
    if (mine !== pickTurn) return;
    // A pasted link may be a Short; only videos that can't be played here are left out.
    const videos = link ? list.videos : list.videos.filter(v => v.ok);
    if (more) $('#pick-list').append(...videos.slice(pickCount).map(pickCard));
    else $('#pick-list').replaceChildren(...videos.map(pickCard));
    pickCount = videos.length;
    $('#pick-more').hidden = !list.next;
    const t = $('#pick-topic');
    t.disabled = topics().some(x => x[S.lang] === q);
    t.hidden = !!link || !videos.length || t.disabled;
    t.textContent = 'Add "' + q + '" as a topic on Home';
    pickNote(videos.length ? '' : link ? 'This video was not found.' : 'Nothing found. Try other words.');
    loadAvatars(videos);
  } catch (e) {
    if (mine !== pickTurn) return;
    if (!more) $('#pick-list').replaceChildren();
    pickNote(MESSAGES[e.message] || MESSAGES.offline);
  }
  $('#pick-more').disabled = false;
}
$('#browse').addEventListener('click', () => {
  go('pick');
  pickSearch(topics().find(t => !t.picks)[S.lang], false, true);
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
  const { pin, ...rest } = S;
  rest.picks = S.picks.map(p => p.id); // ids only, to keep the link short
  const url = location.href.split('#')[0] + '#setup=' + encodeURIComponent(b64(JSON.stringify(rest)));
  try {
    await navigator.clipboard.writeText(url);
    $('#share-msg').textContent = 'Copied. Paste it in the app on the other phone.';
  } catch (e) { prompt('Copy this link:', url); }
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

// ---------- setup ----------

const standalone = navigator.standalone || matchMedia('(display-mode: standalone)').matches;
const isIos = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

function step(name) { ['install', 'key', 'pin'].forEach(s => { $('#s-' + s).hidden = s !== name; }); }
function start() {
  if (S.key && S.pin) {
    history.replaceState({ v: 'home' }, '', location.pathname);
    show('home');
    restart();
    render();
    return;
  }
  show('setup');
  step(!S.key && isIos && !standalone ? 'install' : !S.key ? 'key' : 'pin');
}
$('#origin').textContent = location.origin + '/*';
$('#skip-install').addEventListener('click', () => step('key'));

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
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
