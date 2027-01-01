'use strict';
// De aici se poate doar înăspri filtrul. Orice relaxare se face din setări, cu codul părintelui.
const $ = s => document.querySelector(s);

async function add(key, values) {
  const { settings } = await chrome.storage.local.get('settings');
  const s = structuredClone(FD.withDefaults(settings));
  for (const v of values) if (v && !s[key].includes(v)) s[key].push(v);
  await chrome.storage.local.set({ settings: s });
}

(async () => {
  const { settings } = await chrome.storage.local.get('settings');
  const s = FD.withDefaults(settings);
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  const st = tab && await chrome.tabs.sendMessage(tab.id, 'status').catch(() => null);
  $('#state').textContent = !s.enabled ? 'Filtrul e oprit.'
    : st ? 'Pornit. Ascunse pe pagina asta: ' + st.hidden
      : 'Pornit. Deschide YouTube ca să vezi ce ascunde.';
  if (st && st.video && st.video.channel) {
    const b = $('#channel');
    b.hidden = false;
    b.textContent = 'Blochează canalul „' + st.video.channel + '”';
    b.addEventListener('click', async () => {
      await add('channels', [st.video.channel, st.video.handle]);
      $('#msg').textContent = 'Canal blocat.';
      b.hidden = true;
    });
  }
})();

$('#word').addEventListener('submit', async e => {
  e.preventDefault();
  const v = $('#word-in').value.split(',').map(x => x.trim()).filter(x => FD.normalize(x));
  if (!v.length) return;
  await add('words', v);
  $('#word-in').value = '';
  $('#msg').textContent = 'Adăugat: ' + v.join(', ');
});
$('#open').addEventListener('click', () => chrome.runtime.openOptionsPage());
