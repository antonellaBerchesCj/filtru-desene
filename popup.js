'use strict';
// The popup can only make the filter stricter. Loosening it is done in settings, behind the parent PIN.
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
  $('#state').textContent = !s.enabled ? 'The filter is off.'
    : st ? 'On. Hidden on this page: ' + st.hidden
      : 'On. Open YouTube to see what it hides.';
  if (st && st.video && st.video.channel) {
    const b = $('#channel');
    b.hidden = false;
    b.textContent = 'Block the channel "' + st.video.channel + '"';
    b.addEventListener('click', async () => {
      await add('channels', [st.video.channel, st.video.handle]);
      $('#msg').textContent = 'Channel blocked.';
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
  $('#msg').textContent = 'Added: ' + v.join(', ');
});
$('#open').addEventListener('click', () => chrome.runtime.openOptionsPage());
