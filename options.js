'use strict';
const $ = s => document.querySelector(s);
let S;

const save = () => chrome.storage.local.set({ settings: S });

function el(tag, text, attrs) {
  const e = document.createElement(tag);
  if (text) e.textContent = text;
  return Object.assign(e, attrs || {});
}

function renderCats() {
  const box = $('#cats');
  box.replaceChildren();
  for (const c of FD.CATEGORIES) {
    const wrap = el('div', '', { className: 'cat' });
    const label = el('label', '', { className: 'opt' });
    const input = el('input', '', { type: 'checkbox', checked: S.cats[c.id] });
    input.dataset.cat = c.id;
    input.addEventListener('change', () => { S.cats[c.id] = input.checked; save(); tryTitle(); });
    label.append(input, el('span', c.name));
    const d = el('details');
    d.append(el('summary', 'Vezi cuvintele'), el('span', c.words.join(', ')));
    wrap.append(label, d);
    box.append(wrap);
  }
}

function renderList(sec) {
  const key = sec.dataset.list;
  const ul = sec.querySelector('.chips');
  ul.replaceChildren();
  S[key].forEach((item, i) => {
    const text = item.title || item.id || item;
    const li = el('li', text);
    const x = el('button', '×', { type: 'button' });
    x.setAttribute('aria-label', 'Șterge ' + text);
    x.addEventListener('click', () => { S[key].splice(i, 1); save(); renderList(sec); tryTitle(); });
    li.append(x);
    ul.append(li);
  });
  if (key === 'allowIds') sec.hidden = !S.allowIds.length;
}

function tryTitle() {
  const v = $('#try-in').value.trim();
  const out = $('#try-out');
  if (!v) { out.textContent = ''; return; }
  const r = FD.createMatcher(S).text(v);
  out.textContent = r ? 'Ar fi ascuns. Motiv: ' + r : 'Ar apărea în listă.';
  out.className = 'verdict ' + (r ? 'no' : 'ok');
}

async function renderLog() {
  const { log = [] } = await chrome.storage.local.get('log');
  const ok = new Set(S.allowIds.map(a => a.id || a));
  const ul = $('#log');
  ul.replaceChildren();
  $('#log-empty').hidden = log.length > 0;
  $('#log-clear').hidden = !log.length;
  for (const e of log) {
    const li = el('li');
    const d = el('div', e.title);
    d.append(el('small', e.where + ' · motiv: ' + e.reason));
    li.append(d);
    if (e.id && ok.has(e.id)) li.append(el('small', 'Permis'));
    else if (e.id) {
      const b = el('button', 'Permite', { className: 'plain small' });
      b.addEventListener('click', () => {
        S.allowIds.push({ id: e.id, title: e.title });
        save();
        renderList($('#allowed'));
        renderLog();
      });
      li.append(b);
    }
    ul.append(li);
  }
}

function renderPin() {
  $('#pin-state').textContent = S.pin
    ? 'Setările sunt protejate cu un cod.'
    : 'Fără cod, oricine poate deschide pagina asta și opri filtrul.';
  $('#pin-off').hidden = !S.pin;
}

function start() {
  $('#lock').hidden = true;
  $('#app').hidden = false;
  for (const id of ['enabled', 'deep', 'hideShorts']) {
    $('#' + id).checked = S[id];
    $('#' + id).addEventListener('change', e => { S[id] = e.target.checked; save(); });
  }
  renderCats();
  document.querySelectorAll('[data-list]').forEach(sec => {
    renderList(sec);
    const form = sec.querySelector('form');
    if (!form) return;
    form.addEventListener('submit', e => {
      e.preventDefault();
      const input = form.querySelector('input');
      const key = sec.dataset.list;
      // mai multe deodată, separate prin virgulă (numele de canale pot conține virgulă)
      const items = key === 'channels' ? [input.value] : input.value.split(',');
      for (let v of items) {
        v = v.trim();
        if (key === 'channels') v = FD.normHandle(v) || v;
        if (v && (FD.normalize(v) || FD.normHandle(v)) && !S[key].includes(v)) S[key].push(v);
      }
      input.value = '';
      save();
      renderList(sec);
      tryTitle();
    });
  });
  $('#try').addEventListener('submit', e => e.preventDefault());
  $('#try-in').addEventListener('input', tryTitle);
  $('#log-clear').addEventListener('click', async () => { await chrome.storage.local.set({ log: [] }); renderLog(); });

  $('#pin-form').addEventListener('submit', async e => {
    e.preventDefault();
    const v = $('#pin-new').value;
    const out = $('#pin-out');
    if (!/^\d{4,}$/.test(v)) {
      out.textContent = 'Codul trebuie să aibă minimum 4 cifre.';
      out.className = 'verdict no';
      return;
    }
    const salt = crypto.randomUUID();
    S.pin = { salt, hash: await FD.hashPin(v, salt) };
    await save();
    $('#pin-new').value = '';
    out.textContent = 'Cod salvat.';
    out.className = 'verdict ok';
    renderPin();
  });
  $('#pin-off').addEventListener('click', () => { S.pin = null; save(); $('#pin-out').textContent = ''; renderPin(); });
  renderPin();
  renderLog();

  chrome.storage.onChanged.addListener(ch => {
    if (ch.log) renderLog();
    // cuvinte sau canale adăugate între timp din fereastra extensiei
    if (ch.settings && JSON.stringify(ch.settings.newValue) !== JSON.stringify(S)) {
      S = FD.withDefaults(ch.settings.newValue);
      renderCats();
      document.querySelectorAll('[data-list]').forEach(renderList);
    }
  });
}

chrome.storage.local.get('settings').then(r => {
  S = structuredClone(FD.withDefaults(r.settings));
  if (!S.pin) { start(); return; }
  $('#lock').hidden = false;
  $('#pin-in').focus();
  $('#unlock').addEventListener('submit', async e => {
    e.preventDefault();
    if (await FD.hashPin($('#pin-in').value, S.pin.salt) === S.pin.hash) start();
    else { $('#pin-msg').textContent = 'Cod greșit.'; $('#pin-in').value = ''; }
  });
});
