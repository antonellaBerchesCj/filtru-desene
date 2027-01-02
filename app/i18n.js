'use strict';
// The languages of the app. The app is written in English. lang/xx.js holds one translation, and it is loaded
// only when a parent chooses that language or a child chooses videos in it.
// Texts are translated on the page itself: app.js and index.html keep writing English, and this file swaps every
// text before it is drawn. To correct a translation, change its line in lang/xx.js and raise v= in index.html.
const I18N = (() => {
const LANGUAGES = {
  en: { name: 'English', own: 'English', hello: 'Hello!', region: 'US' },
  ro: { name: 'Romanian', own: 'Română', hello: 'Bună!', region: 'RO' },
  it: { name: 'Italian', own: 'Italiano', hello: 'Ciao!', region: 'IT' },
  es: { name: 'Spanish', own: 'Español', hello: '¡Hola!', region: 'ES' },
  de: { name: 'German', own: 'Deutsch', hello: 'Hallo!', region: 'DE' },
  fr: { name: 'French', own: 'Français', hello: 'Salut !', region: 'FR' },
  hu: { name: 'Hungarian', own: 'Magyar', hello: 'Szia!', region: 'HU' }
};

const I18N_VERSION = ((document.currentScript || {}).src || '').split('?')[1] || '';
const languageFiles = new Map();
window.SHOO_LANG = window.SHOO_LANG || {};
function loadLanguage(code) {
  if (window.SHOO_LANG[code]) return Promise.resolve(window.SHOO_LANG[code]);
  if (!languageFiles.has(code)) languageFiles.set(code, new Promise((done, fail) => {
    const s = document.createElement('script');
    s.src = 'lang/' + code + '.js?' + I18N_VERSION;
    s.onload = () => window.SHOO_LANG[code] ? done(window.SHOO_LANG[code]) : fail(new Error(code));
    s.onerror = () => { languageFiles.delete(code); s.remove(); fail(new Error(code)); };
    document.head.append(s);
  }));
  return languageFiles.get(code);
}

// ---------- finding the translation of a text ----------

let appLanguage = 'en';
let round = 0;         // goes up at each change of language, so every text is translated again
let texts = null;      // English -> translation
let patterns = [];     // texts with {0}, {1}: the longest first
let plural = null;
const known = new Map();
// "{0} videos" stands for "12 videos". In a translation, {0#film|films} picks the word that goes with the number:
// one|other, or one|few|other in Romanian.
const escapeText = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
function prepare(l) {
  texts = l && l.text;
  known.clear();
  patterns = !texts ? [] : Object.keys(texts).filter(k => /\{\d\}/.test(k)).sort((a, b) => b.replace(/\{\d\}/g, '').length - a.replace(/\{\d\}/g, '').length)
    .map(k => {
      const order = [], part = /[.!?]$/.test(k) ? '((?:(?![.!?] ).)+?)' : '(.+?)'; // a sentence ends where its full stop is
      return { test: new RegExp('^' + k.split(/(\{\d\})/).map(x => /^\{\d\}$/.test(x) ? (order.push(x[1]), part) : escapeText(x)).join('') + '$', 's'), order, to: texts[k] };
    });
}
function fill(to, values) {
  return to.replace(/\{(\d)(?:#([^}]*))?\}/g, (_, n, forms) => {
    if (!forms) return tr(values[n]);
    const f = forms.split('|'), count = Number(String(values[n]).replace(',', '.'));
    const kind = isNaN(count) ? 'other' : plural.select(count);
    return kind === 'one' ? f[0] : kind === 'few' && f.length > 2 ? f[1] : f[f.length - 1];
  });
}
function tr(text) {
  if (!texts || !/\p{L}/u.test(text)) return text;
  if (known.has(text)) return known.get(text);
  const [, before, core, after] = /^(\s*)([^]*?)(\s*)$/.exec(text);
  const out = before + look(core) + after;
  if (known.size > 4000) known.clear();
  known.set(text, out);
  return out;
}
function look(text) {
  const clean = text.replace(/\s+/g, ' ');
  if (Object.hasOwn(texts, clean)) return texts[clean];
  const row = clean.split(' · '); // a channel, its views and its date
  if (row.length > 1) return row.map(tr).join(' · ');
  const face = /^([^\p{L}\p{N}\p{P}]\S*\s+)(.+)$/su.exec(clean); // a picture before the text
  if (face) return face[1] + tr(face[2]);
  const big = clean[0].toUpperCase() + clean.slice(1); // "songs" when only "Songs" is in the list
  if (big !== clean && Object.hasOwn(texts, big)) return appLanguage === 'de' ? texts[big] : texts[big][0].toLowerCase() + texts[big].slice(1);
  for (const p of patterns) {
    const m = p.test.exec(clean);
    if (!m) continue;
    const values = {};
    p.order.forEach((n, i) => { values[n] = m[i + 1]; });
    return fill(p.to, values);
  }
  // A text put together from parts: try the parts.
  const said = clean.split(/(?<=[.!?:]) /);
  for (let n = said.length - 1; n > 0; n--) { // as many sentences as are known together, then the rest
    const first = said.slice(0, n).join(' ');
    if (n === 1 || Object.hasOwn(texts, first)) return tr(first) + ' ' + tr(said.slice(n).join(' '));
  }
  const items = clean.split(', ');
  if (items.length > 1) return items.map(tr).join(', ');
  return text;
}

// ---------- keeping the page in the chosen language ----------

const ATTRIBUTES = ['aria-label', 'placeholder', 'title', 'aria-valuetext', 'alt'];
const written = new WeakMap(); // text node -> { from: English, to: what is on screen }
const attributes = new WeakMap(); // element -> the same for each attribute
const skip = e => !e || !!e.closest('[translate=no], script, style');
function textNode(n) {
  const last = written.get(n);
  if (last && last.to === n.data) { if (last.round === round) return; } else if (skip(n.parentElement)) return;
  const from = last && last.to === n.data ? last.from : n.data;
  const to = tr(from);
  if (to === from && !last) { written.set(n, { from, to, round }); return; }
  written.set(n, { from, to, round });
  if (n.data !== to) n.data = to;
}
function attribute(e, name) {
  const now = e.getAttribute(name);
  if (!now || skip(e)) return;
  const all = attributes.get(e) || {};
  const last = all[name];
  if (last && last.to === now && last.round === round) return;
  const from = last && last.to === now ? last.from : now;
  const to = tr(from);
  all[name] = { from, to, round };
  attributes.set(e, all);
  if (to !== now) e.setAttribute(name, to);
}
function walk(root) {
  if (root.nodeType === 3) { textNode(root); return; }
  if (root.nodeType !== 1) return;
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while (w.nextNode()) textNode(w.currentNode);
  [root, ...root.querySelectorAll(ATTRIBUTES.map(a => '[' + a + ']').join())].forEach(e => ATTRIBUTES.forEach(a => { if (e.hasAttribute(a)) attribute(e, a); }));
}
const watcher = new MutationObserver(list => list.forEach(m => {
  if (m.type === 'attributes') attribute(m.target, m.attributeName);
  else if (m.type === 'characterData') textNode(m.target);
  else m.addedNodes.forEach(walk);
}));
let watching = false;
async function setLanguage(code) {
  if (!LANGUAGES[code]) code = 'en';
  const before = appLanguage;
  appLanguage = code; // dates and numbers at once, texts as soon as the file is here
  let l = null;
  try { if (code !== 'en') l = await loadLanguage(code); } catch (e) { if (appLanguage === code) appLanguage = before; throw e; }
  if (appLanguage !== code) return; // changed again in the meantime
  plural = new Intl.PluralRules(code);
  prepare(l);
  round++;
  document.documentElement.lang = code;
  if (code !== 'en' && !watching) {
    watching = true;
    watcher.observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRIBUTES });
  }
  if (watching) walk(document.body);
}
const dateIn = (date, options) => date.toLocaleDateString(appLanguage, options);

return { LANGUAGES, loadLanguage, setLanguage, tr, dateIn, version: I18N_VERSION, get code() { return appLanguage; } };
})();
