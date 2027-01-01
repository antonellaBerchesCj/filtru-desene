'use strict';
const $ = s => document.querySelector(s);
const DAY = 864e5;
const COLORS = ['#f5c62c', '#4cc5d8', '#73c864', '#e58ac9', '#f28a6b', '#8fa8f5', '#c3cf3e'];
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
    Object.keys(localStorage).filter(x => x.startsWith('list:')).forEach(x => localStorage.removeItem(x));
    try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; }
  }
};
const OWN = { key: '', topics: [], hiddenIds: [], onlyKids: true, search: true, autoNext: true, lang: 'ro' };
const load = raw => ({ ...OWN, ...FD.withDefaults(raw) });
let S = load(store.get('settings'));
let matcher = FD.createMatcher(S);
function save() {
  store.set('settings', S);
  matcher = FD.createMatcher(S);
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

async function details(ids) {
  if (!ids.length) return [];
  const j = await api('videos', { part: 'snippet,contentDetails,status', id: ids.join(','), maxResults: 50 });
  const byId = new Map((j.items || []).map(v => [v.id, v]));
  return ids.map(id => byId.get(id)).filter(Boolean).map(v => ({
    id: v.id,
    title: v.snippet.title,
    channel: v.snippet.channelTitle,
    keywords: v.snippet.tags || [],
    description: (v.snippet.description || '').slice(0, 2000),
    kids: !!v.status.madeForKids,
    // Shorts and live streams are left out.
    ok: v.status.embeddable !== false && v.snippet.liveBroadcastContent === 'none' && seconds(v.contentDetails.duration) > 60
  }));
}

// One search costs one of the 100 free daily searches, so results are kept for a while.
async function fetchList(q, more) {
  const k = 'list:' + S.lang + ':' + FD.normalize(q);
  const old = store.get(k);
  if (old && !more && Date.now() - old.at < DAY) return old;
  if (more && !(old && old.next)) return old;
  try {
    const p = { part: 'id', type: 'video', videoEmbeddable: 'true', safeSearch: 'strict', maxResults: 50, q, relevanceLanguage: S.lang, regionCode: S.lang === 'ro' ? 'RO' : 'US' };
    if (more) p.pageToken = old.next;
    const r = await api('search', p);
    const got = await details((r.items || []).map(i => i.id.videoId).filter(Boolean));
    const before = more ? old.videos : [];
    const have = new Set(before.map(v => v.id));
    const list = { at: more ? old.at : Date.now(), next: r.nextPageToken || '', videos: [...before, ...got.filter(v => !have.has(v.id))] };
    store.set(k, list);
    return list;
  } catch (e) {
    if (old && !more) return old; // an older list is better than none
    throw e;
  }
}

// Why a video is hidden, or '' if it may be shown.
function why(v) {
  if (matcher.allowed(v.id)) return '';
  if (S.hiddenIds.some(h => h.id === v.id)) return 'hidden by you';
  const r = matcher.video({ ...v, handle: '' });
  if (r) return r;
  if (S.onlyKids && !v.kids) return 'not marked "made for kids"';
  return '';
}
const visible = list => list.videos.filter(v => v.ok && !why(v));

// ---------- screens ----------

const VIEWS = ['home', 'find', 'watch', 'parent', 'setup'];
function show(name) {
  VIEWS.forEach(v => { $('#' + v).hidden = v !== name; });
  if (name !== 'watch') stop();
  if (name !== 'parent') { $('#panel').hidden = true; $('#lock').hidden = false; $('#pin').value = ''; $('#pin-msg').textContent = ''; }
}
function go(name) {
  history.pushState({ v: name }, '');
  show(name);
  scrollTo(0, 0);
}
addEventListener('popstate', e => {
  const v = (e.state && e.state.v) || 'home';
  if (!S.key || !S.pin) return;
  show(v === 'watch' ? 'home' : v);
  if ($('#home').hidden) return;
  if (drawn === signature()) scrollTo(0, place); // same list as before, back to the same spot
  else render();
});
document.querySelectorAll('[data-back]').forEach(b => b.addEventListener('click', () => history.back()));

function el(tag, props, ...kids) {
  const e = Object.assign(document.createElement(tag), props || {});
  e.append(...kids);
  return e;
}

// ---------- home ----------

let query = '';    // what is on screen
let topic = 0;     // chosen bar, -1 for a search
let current = [];  // videos on screen
let turn = 0;
let drawn = '';    // what the list was drawn from
let place = 0;     // scroll position before a video was opened
const signature = () => topic + '|' + query + '|' + JSON.stringify(S);

const topics = () => [...TOPICS, ...S.topics.map(t => ({ name: t, icon: '⭐', ro: t, en: t }))];

function drawBars() {
  $('#bars').replaceChildren(...topics().map((t, i) => {
    const b = el('button', { onclick: () => openTopic(i) }, el('span', { textContent: t.icon, ariaHidden: 'true' }), t.name);
    b.style.setProperty('--bar', COLORS[i % COLORS.length]);
    b.setAttribute('aria-current', String(i === topic));
    return b;
  }));
  const c = topic < 0 ? '#dfe3f5' : COLORS[topic % COLORS.length];
  document.documentElement.style.setProperty('--c', c);
  $('meta[name=theme-color]').content = c;
  $('#to-search').hidden = !S.search;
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

function card(v, list) {
  return el('button', { className: 'card', onclick: () => play(v, list) },
    el('img', { src: 'https://i.ytimg.com/vi/' + v.id + '/mqdefault.jpg', alt: '', loading: 'lazy' }),
    el('b', { textContent: v.title }));
}

async function render(more) {
  const mine = ++turn;
  drawn = '';
  drawBars();
  if (!more) { $('#list').replaceChildren(); $('#more').hidden = true; }
  if (topic < 0 && matcher.text(query)) { say("Let's search for something else."); return; }
  $('#more').disabled = true;
  if (!more) say('Getting videos…');
  try {
    let list = await fetchList(query, more);
    if (!more && visible(list).length < 6 && list.next) list = await fetchList(query, true).catch(() => list);
    if (mine !== turn) return;
    current = visible(list);
    $('#list').replaceChildren(...current.map(v => card(v, current)));
    $('#more').hidden = !list.next;
    say(current.length ? '' : 'Nothing to show here. Try something else.');
    drawn = signature();
  } catch (e) {
    if (mine === turn) say(MESSAGES[e.message] || MESSAGES.offline);
  }
  $('#more').disabled = false;
}
$('#more').addEventListener('click', () => render(true));

$('#to-search').addEventListener('click', () => { go('find'); $('#find-in').value = ''; $('#find-in').focus(); });
$('#find-form').addEventListener('submit', e => {
  e.preventDefault();
  const q = $('#find-in').value.trim();
  if (!q) return;
  topic = -1;
  query = q;
  $('#find-in').blur();
  history.back(); // returns to home, which draws the results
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

async function play(v, list) {
  const first = $('#watch').hidden;
  now = v;
  queue = list;
  if (first) { place = scrollY; go('watch'); }
  scrollTo(0, 0);
  $('#now-title').textContent = v.title;
  $('#hide-box').open = false;
  $('#hide-channel').textContent = 'Hide everything from ' + v.channel;
  const i = list.indexOf(v);
  $('#next').replaceChildren(...[...list.slice(i + 1), ...list.slice(0, Math.max(i, 0))].slice(0, 20).map(x => card(x, list)));
  if (player && player.loadVideoById) { player.loadVideoById(v.id); return; }
  if (player) return; // still starting; onReady loads the latest choice
  try { await loadApi(); } catch (e) { $('#now-title').textContent = MESSAGES.offline; return; }
  if (!now || player) return;
  player = new YT.Player('player', {
    width: '100%', height: '100%', videoId: now.id,
    playerVars: { autoplay: 1, playsinline: 1, rel: 0, iv_load_policy: 3, origin: location.origin },
    events: {
      onReady: e => { if (now) { if (idOf(e.target) !== now.id) e.target.loadVideoById(now.id); else e.target.playVideo(); } else e.target.stopVideo(); },
      onStateChange: e => { if (e.data === 0 && now && S.autoNext) skip(); },
      onError: () => { if (now) skip(); }
    }
  });
}
function skip() {
  const i = queue.indexOf(now);
  const n = queue[i + 1];
  if (n) play(n, queue);
}
function stop() {
  now = null;
  if (player && player.stopVideo) player.stopVideo();
}
const idOf = p => ((p.getVideoUrl && p.getVideoUrl()) || '').replace(/^.*[?&]v=([\w-]{11}).*$/, '$1');

// YouTube's own player can suggest other videos. If one is opened, it goes through the filter too.
let checking = '';
setInterval(async () => {
  if (!now || !player || !player.getVideoUrl) return;
  const id = idOf(player);
  if (!/^[\w-]{11}$/.test(id) || id === now.id || id === checking) return;
  if (player.getPlayerState() !== 1) return;
  checking = id;
  const wanted = now;
  player.pauseVideo();
  const v = (await details([id]).catch(() => []))[0];
  checking = '';
  if (now !== wanted || idOf(player) !== id) return;
  if (v && !why(v)) { now = v; $('#now-title').textContent = v.title; $('#hide-channel').textContent = 'Hide everything from ' + v.channel; player.playVideo(); }
  else player.loadVideoById(wanted.id);
}, 700);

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

$('#to-parent').addEventListener('click', () => { go('parent'); $('#pin').focus(); });
$('#lock').addEventListener('submit', async e => {
  e.preventDefault();
  if (await FD.hashPin($('#pin').value, S.pin.salt) !== S.pin.hash) {
    $('#pin-msg').textContent = 'Wrong PIN. Try again.';
    $('#pin').value = '';
    return;
  }
  $('#pin').blur();
  $('#lock').hidden = true;
  $('#panel').hidden = false;
  drawPanel();
  scrollTo(0, 0);
});

function drawPanel() {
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
  Object.keys(localStorage).filter(k => k.startsWith('list:')).forEach(k => {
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

const b64 = s => btoa(String.fromCharCode(...new TextEncoder().encode(s)));
const unb64 = s => new TextDecoder().decode(Uint8Array.from(atob(s), c => c.charCodeAt(0)));
$('#share').addEventListener('click', async () => {
  const { pin, ...rest } = S;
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
