(function () {
  'use strict';

  const CARDS = [
    'ytd-rich-item-renderer', 'ytd-video-renderer', 'ytd-grid-video-renderer', 'ytd-compact-video-renderer',
    'ytd-playlist-renderer', 'ytd-radio-renderer', 'ytd-compact-radio-renderer', 'ytd-playlist-video-renderer',
    'ytd-playlist-panel-video-renderer', 'yt-lockup-view-model', 'ytm-shorts-lockup-view-model',
    'ytd-reel-item-renderer', 'ytd-movie-renderer', 'ytd-grid-movie-renderer', 'ytd-channel-renderer',
    // suggestions shown over the player at the end of a video
    '.ytp-videowall-still', '.ytp-modern-videowall-still', '.ytp-ce-element', '.ytp-autonav-endscreen-upnext-container'
  ].join(',');

  const html = document.documentElement;
  let settings = null;
  let matcher = null;
  let rev = '';
  let verdicts = {};          // id -> reason ('' = fine), for videos already opened
  const seen = new WeakMap(); // card -> last text checked
  const hidden = new Map();   // what was hidden on this page
  let currentVideo = null;    // for the popup

  // ---------- cards in lists ----------

  function videoId(href) {
    const m = String(href || '').match(/(?:[?&]v=|\/shorts\/|\/live\/)([\w-]{11})/);
    return m ? m[1] : '';
  }

  function readCard(card) {
    const parts = [];
    const w = document.createTreeWalker(card, NodeFilter.SHOW_TEXT);
    for (let n = w.nextNode(); n; n = w.nextNode()) {
      const tag = n.parentElement && n.parentElement.localName;
      if (tag !== 'style' && tag !== 'script' && n.data.trim()) parts.push(n.data);
    }
    let id = '';
    const handles = [];
    const els = [card, ...card.querySelectorAll('[aria-label],[title],[alt],a[href]')];
    for (const el of els) {
      for (const a of ['aria-label', 'title', 'alt']) {
        const v = el.getAttribute(a);
        if (v) parts.push(v);
      }
      const href = el.localName === 'a' && el.getAttribute('href');
      if (href) {
        if (!id) id = videoId(href);
        if (href.includes('/@')) handles.push(href);
      }
    }
    return { text: parts.join(' \n '), id, handles };
  }

  function check(card) {
    if (!matcher) return;
    const c = readCard(card);
    const sig = c.id + '|' + c.text;
    if (seen.get(card) === sig) return;
    seen.set(card, sig);
    if (!c.text.trim()) { card.removeAttribute('data-fd'); return; }

    let reason = null;
    if (settings.enabled && !(c.id && matcher.allowed(c.id))) {
      const ch = c.handles.find(matcher.channelHandle) || matcher.channelInText(c.text);
      reason = ch ? 'blocked channel' : matcher.text(c.text) || (c.id && verdicts[c.id]) || null;
    }
    card.setAttribute('data-fd', reason ? 'no' : 'ok');
    if (reason) {
      const t = card.querySelector('#video-title, h3, .ytp-videowall-still-info-title');
      const title = ((t && t.textContent) || c.text).replace(/\s+/g, ' ').trim().slice(0, 140);
      note(c.id, title, reason, 'hidden from list');
    }
  }

  function checkAll(force) {
    document.querySelectorAll(CARDS).forEach(c => { if (force) seen.delete(c); check(c); });
  }

  // Runs before the browser paints the changes, so blocked cards don't flash.
  const observer = new MutationObserver(list => {
    if (!matcher) return;
    const todo = new Set();
    for (const m of list) {
      const el = m.target.nodeType === 1 ? m.target : m.target.parentElement;
      for (let c = el && el.closest(CARDS); c; c = c.parentElement && c.parentElement.closest(CARDS)) todo.add(c);
      for (const n of m.addedNodes) {
        if (n.nodeType === 1 && n.firstElementChild) n.querySelectorAll(CARDS).forEach(c => todo.add(c));
      }
    }
    todo.forEach(check);
  });
  observer.observe(html, {
    subtree: true, childList: true, characterData: true,
    attributes: true, attributeFilter: ['href', 'title', 'aria-label', 'alt']
  });

  // ---------- log for the parent ----------

  let pending = [];
  let timer = 0;
  function note(id, title, reason, where) {
    const key = id || title;
    if (hidden.has(key + where)) return;
    hidden.set(key + where, true);
    pending.push({ id, title, reason, where, ts: Date.now() });
    clearTimeout(timer);
    timer = setTimeout(flush, 800);
  }
  async function flush() {
    const add = pending.reverse();
    pending = [];
    try {
      const { log = [] } = await chrome.storage.local.get('log');
      const keys = new Set(add.map(e => e.id || e.title));
      await chrome.storage.local.set({ log: [...add, ...log.filter(e => !keys.has(e.id || e.title))].slice(0, 200) });
    } catch (e) { /* the extension was reloaded */ }
  }

  // ---------- screen that covers the page ----------

  let overlay = null;
  function show(state, heading, text, buttons) {
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.id = 'fd-overlay';
      overlay.lang = 'en';
      overlay.setAttribute('popover', 'manual'); // also sits above a fullscreen player
      overlay.setAttribute('role', 'alert');
    }
    overlay.dataset.state = state;
    overlay.replaceChildren();
    const h = document.createElement('h1');
    h.textContent = heading;
    overlay.append(h);
    if (text) {
      const p = document.createElement('p');
      p.textContent = text;
      overlay.append(p);
    }
    if (buttons) {
      const row = document.createElement('div');
      row.className = 'fd-row';
      for (const [label, fn] of buttons) {
        const b = document.createElement('button');
        b.textContent = label;
        b.addEventListener('click', fn);
        row.append(b);
      }
      overlay.append(row);
    }
    if (!overlay.isConnected) html.append(overlay);
    try { overlay.hidePopover(); } catch (e) { /* it was not open */ }
    try { overlay.showPopover(); } catch (e) { /* z-index still covers the page */ }
    const first = overlay.querySelector('button');
    if (first) first.focus();
  }
  function hide() {
    if (!overlay) return;
    try { overlay.hidePopover(); } catch (e) { /* it was not open */ }
    overlay.remove();
    delete overlay.dataset.state;
  }
  const goHome = () => location.assign('https://www.youtube.com/');

  // ---------- check of the opened video ----------

  let locked = false;
  let stopped = false; // we paused playback
  function pauseAll() {
    document.querySelectorAll('video').forEach(v => { if (!v.paused) { v.pause(); stopped = true; } });
  }
  document.addEventListener('play', e => {
    if (locked && e.target.pause) { e.target.pause(); stopped = true; }
  }, true);
  setInterval(() => { if (locked) pauseAll(); }, 200);

  // Extracts the JSON object that starts at the given position.
  function jsonAt(s, i) {
    let depth = 0;
    let str = false;
    for (let k = i; k < s.length; k++) {
      const c = s[k];
      if (str) {
        if (c === '\\') k++;
        else if (c === '"') str = false;
      } else if (c === '"') str = true;
      else if (c === '{') depth++;
      else if (c === '}' && --depth === 0) return JSON.parse(s.slice(i, k + 1));
    }
    return null;
  }

  async function inspect(id) {
    try {
      const page = await (await fetch('/watch?v=' + id, { signal: AbortSignal.timeout(8000) })).text();
      const tag = '"videoDetails":{"videoId":"' + id + '"';
      const at = page.indexOf(tag);
      if (at >= 0) {
        const d = jsonAt(page, at + '"videoDetails":'.length);
        const owner = page.match(/"ownerProfileUrl":"([^"]+)"/);
        return {
          id, title: d.title, channel: d.author || '', keywords: d.keywords || [],
          description: d.shortDescription || '', handle: owner ? FD.normHandle(owner[1]) : ''
        };
      }
    } catch (e) { /* fall back to the short version */ }
    const url = 'https://www.youtube.com/watch?v=' + id;
    const r = await fetch('/oembed?format=json&url=' + encodeURIComponent(url), { signal: AbortSignal.timeout(8000) });
    if (!r.ok) throw new Error('oembed ' + r.status);
    const o = await r.json();
    return { id, title: o.title, channel: o.author_name || '', handle: FD.normHandle(o.author_url), keywords: [], description: '' };
  }

  let route = null;
  let blockedVideo = false;

  function routeKey() {
    const id = /^\/(watch|shorts|live)/.test(location.pathname) ? videoId(location.pathname + location.search) : '';
    if (id) return 'v:' + id;
    if (location.pathname === '/results') return 's:' + (new URLSearchParams(location.search).get('search_query') || '');
    if (location.pathname.startsWith('/@')) return 'c:' + FD.normHandle(location.pathname);
    return 'p:' + location.pathname;
  }

  async function onRoute(force) {
    if (!matcher) return;
    const key = routeKey();
    if (key === route && !force) return;
    if (blockedVideo && key !== route) { location.reload(); return; } // otherwise the blocked video stays in the miniplayer
    route = key;
    blockedVideo = false;
    currentVideo = null;
    if (!settings.enabled) { release(); return; }

    const [kind, value] = [key[0], key.slice(2)];
    const home = [['Back to cartoons', goHome]];
    if (kind === 's' && matcher.text(value)) {
      show('blocked', "Let's search for something else", "This search isn't available.", home);
      return;
    }
    if (kind === 'c' && matcher.channelHandle(value)) {
      show('blocked', "This channel isn't available", 'Pick something else to watch.', home);
      return;
    }
    if (kind !== 'v') { release(); return; }

    if (settings.hideShorts && location.pathname.startsWith('/shorts')) { block('Shorts are off', value, ''); return; }
    if (matcher.allowed(value) || verdicts[value] === '') { release(); learnChannel(value, key); return; }

    locked = true;
    pauseAll();
    show('check', 'One moment…');
    try {
      const d = await inspect(value);
      if (routeKey() !== key) return;
      currentVideo = d;
      const reason = matcher.video(d);
      remember(value, reason || '');
      if (reason) block(reason, value, d.title);
      else release();
    } catch (e) {
      if (routeKey() !== key) return;
      show('error', "Couldn't check this video", 'Check the internet connection and try again.',
        [['Try again', () => onRoute(true)], ['Back to cartoons', goHome]]);
    }
  }

  function learnChannel(id, key) {
    inspect(id).then(d => { if (routeKey() === key) currentVideo = d; }).catch(() => {});
  }

  function block(reason, id, title) {
    locked = true;
    blockedVideo = true;
    pauseAll();
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    show('blocked', "This video isn't available", 'Pick something else to watch.', [['Back to cartoons', goHome]]);
    if (title) note(id, title, reason, 'stopped on opening');
  }

  function release() {
    const wasLocked = locked;
    locked = false;
    hide();
    if (wasLocked && stopped) {
      const v = document.querySelector('#movie_player video, #shorts-player video, video');
      if (v) v.play().catch(() => {});
    }
    stopped = false;
  }

  function remember(id, reason) {
    verdicts[id] = reason;
    const keys = Object.keys(verdicts);
    if (keys.length > 2000) keys.slice(0, 500).forEach(k => delete verdicts[k]);
    try { chrome.storage.local.set({ verdicts: { rev, map: verdicts } }); } catch (e) { /* the extension was reloaded */ }
  }

  document.addEventListener('yt-navigate-start', () => setTimeout(onRoute));
  document.addEventListener('yt-navigate-finish', () => onRoute());
  setInterval(() => onRoute(), 300);

  // ---------- settings ----------

  function apply(s, saved) {
    settings = FD.withDefaults(s);
    matcher = FD.createMatcher(settings);
    const { pin, ...rest } = settings;
    rev = JSON.stringify(rest);
    verdicts = saved && saved.rev === rev ? saved.map : {};
    html.toggleAttribute('data-fd-off', !settings.enabled);
    html.toggleAttribute('data-fd-noshorts', settings.hideShorts);
    checkAll(true);
    onRoute(true);
  }

  chrome.storage.local.get(['settings', 'verdicts']).then(r => apply(r.settings, r.verdicts));
  chrome.storage.onChanged.addListener((ch, area) => {
    if (area === 'local' && ch.settings) apply(ch.settings.newValue, null);
  });

  chrome.runtime.onMessage.addListener((msg, sender, reply) => {
    if (msg === 'status') {
      reply({
        hidden: document.querySelectorAll('[data-fd="no"]').length,
        video: currentVideo && { title: currentVideo.title, channel: currentVideo.channel, handle: currentVideo.handle }
      });
    }
  });
})();
