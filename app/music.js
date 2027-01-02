// The "Discover the orchestra" page: instruments, pieces and feelings. The texts are in music/xx.js, one file for each language.
// Loaded only when the page is opened. README.md explains how videos and photos were chosen. Raise v= in index.html after a change.
window.SHOO_MUSIC = {
// videos: meet (in English), kids, stage. photo: the name of the file on Wikimedia Commons, with its author and licence.
instruments: [
{ id: "violin", family: "strings",
  videos: { meet: "vOj5iZgaml8", kids: "J-JLpXZOIkk", stage: "W44PFMXuy_Q" },
  photo: { file: "Violin front.jpg", at: "3/3a", by: "A. Kniesel", licence: "CC BY-SA 3.0" } },
{ id: "viola", family: "strings",
  videos: { meet: "ZL3uQC1XIlQ", kids: "oYVDDP6V0jw", stage: "pxrGRnYqxQc" },
  photo: { file: "Bratsche.jpg", at: "c/cd", by: "Just plain Bill", licence: "public domain" } },
{ id: "cello", family: "strings",
  videos: { meet: "YWxbh86BlH8", kids: "kESaPK_5I2Q", stage: "3qrKjywjo7Q" },
  photo: { file: "Cello front side.jpg", at: "8/8c", by: "Georg Feitscher", licence: "CC BY-SA 3.0" } },
{ id: "bass", family: "strings",
  videos: { meet: "gYpByZuC9hk", kids: "QnaVnQb-PHA", stage: "SRIIO408ats" },
  photo: { file: "AGK bass1 full.jpg", at: "d/d3", by: "AndrewKepert", licence: "CC BY-SA 3.0" } },
{ id: "harp", family: "strings",
  videos: { meet: "VRAkaE6x1fk", kids: "trAD-g-gMcw", stage: "j_n-uvxuH90" },
  photo: { file: "Salvi harp Diana.jpg", at: "7/7d", by: "N.S.M. s.p.a.", licence: "CC BY-SA 4.0" } },
{ id: "flute", family: "woodwind",
  videos: { meet: "pTTWX2--ce4", kids: "CA5qVCYJMOo", stage: "Kl6R4Ui9blc" },
  photo: { file: "Flute with musicial notes.jpg", at: "d/d2", by: "Petar Milošević", licence: "CC BY-SA 4.0" } },
{ id: "piccolo", family: "woodwind",
  videos: { meet: "Dw-wheB4gcM", kids: "Xs99k_QrBmU", stage: "PneS1PwAvOg" },
  photo: { file: "Piccolo.jpg", at: "b/b6", by: "Caesura", licence: "public domain" } },
{ id: "oboe", family: "woodwind",
  videos: { meet: "eGUl-wYhPOg", kids: "Xs99k_QrBmU", stage: "UA069eY1DS4" },
  photo: { file: "Mönnig, Oboe Modell 155 Albrecht Mayer.jpg", at: "e/e2", by: "Gebrüder Mönnig", licence: "CC BY-SA 4.0" } },
{ id: "clarinet", family: "woodwind",
  videos: { meet: "8QllTg1ni9A", kids: "Xs99k_QrBmU", stage: "VpDq4Wu2f0A" },
  photo: { file: "Yamaha Clarinet YCL-457II-22 l.tif", at: "5/52", by: "Yamaha Corporation", licence: "CC BY-SA 4.0" } },
{ id: "bassoon", family: "woodwind",
  videos: { meet: "MWhulPeeop4", kids: "Xs99k_QrBmU", stage: "tquc132SX7c" },
  photo: { file: "Bassoon 001.jpg", at: "c/c0", by: "mark.drummer", licence: "CC BY 2.0" } },
{ id: "horn2", family: "woodwind",
  videos: { meet: "YL2Ed2TABVA", kids: "Xs99k_QrBmU", stage: "-ENf4VEhI40" },
  photo: { file: "English Horn picture.jpg", at: "8/80", by: "Hustvedt", licence: "CC BY-SA 3.0" } },
{ id: "trumpet", family: "brass",
  videos: { meet: "LBcmLzdMYD0", kids: "cpuvCa94Vds", stage: "J7t384ipf5c" },
  photo: { file: "Trumpet 1.png", at: "3/30", by: "PJ", licence: "CC BY-SA 3.0" } },
{ id: "horn", family: "brass",
  videos: { meet: "YXJOdn1p41I", kids: "yNzvlNkz2CM", stage: "jbuELxd54nY" },
  photo: { file: "Yamaha Horn YHR-667V.png", at: "6/6e", by: "Yamaha Corporation", licence: "CC BY-SA 4.0" } },
{ id: "trombone", family: "brass",
  videos: { meet: "08BQse1_75A", kids: "cpuvCa94Vds", stage: "0Tfu2XvzdkQ" },
  photo: { file: "Yamaha Tenor trombone YSL-891Z.tif", at: "6/62", by: "Yamaha Corporation", licence: "CC BY-SA 4.0" } },
{ id: "tuba", family: "brass",
  videos: { meet: "yTnhDFxEfwQ", kids: "N784V-uzkVA", stage: "0IZgQc_NMvI" },
  photo: { file: "Yamaha Bass tuba YFB-822.tif", at: "e/e5", by: "Yamaha Corporation", licence: "CC BY-SA 4.0" } },
{ id: "timpani", family: "percussion",
  videos: { meet: "8T69AVsyN8M", kids: "cEXpimd06AM", stage: "eUmqTyG5PFs" },
  photo: { file: "Munich - A standard set of timpani Percussion - 5647.jpg", at: "c/cb", by: "Jorge Royan", licence: "CC BY-SA 3.0" } },
{ id: "bassdrum", family: "percussion",
  videos: { meet: "6bk8zCO829M", kids: "cEXpimd06AM", stage: "2Kq2fV1kH-s" },
  photo: { file: "Mounted concert bass drum.jpg", at: "9/92", by: "Yooperz", licence: "CC BY-SA 4.0" } },
{ id: "snare", family: "percussion",
  videos: { meet: "IMftHfFgdGY", kids: "cEXpimd06AM", stage: "fqfZz65xrtI" },
  photo: { file: "Kleine Trommel mit Schlägeln-20160308-RM-161912.jpg", at: "6/67", by: "Reinhold Möller", licence: "CC BY-SA 4.0" } },
{ id: "cymbals", family: "percussion",
  videos: { meet: "X1rFyPGd95U", kids: "cEXpimd06AM", stage: "45d5TPjuEc4" },
  photo: { file: "Aaclashcymbals.jpg", at: "2/29", by: "っ", licence: "CC BY-SA 3.0" } },
{ id: "triangle", family: "percussion",
  videos: { meet: "mm2Kz4Ina4E", kids: "cEXpimd06AM", stage: "OrfXp3g38yo" },
  photo: { file: "Triangel1.jpg", at: "d/db", by: "Žiga", licence: "CC0" } },
{ id: "xylophone", family: "percussion",
  videos: { meet: "06KJiJUUxl4", kids: "N4S8EvfZGrU", stage: "klEY6YnYd2o" },
  photo: { file: "Xylophon Wien SAM.jpg", at: "b/b3", by: "Andreas Praefcke", licence: "public domain" } },
{ id: "glock", family: "percussion",
  videos: { meet: "7jQFucjzkq8", kids: "mj2ZzKLfSjc", stage: "DS3-3mO1pYg" },
  photo: { file: "Glockenspiel-malletech.jpg", at: "6/6e", by: "flamurai", licence: "public domain" } },
{ id: "gong", family: "percussion",
  videos: { meet: "LdzhLbDhrqk", stage: "GL7eF6G4BFU" },
  photo: { file: "Tam-tam P1490107 Expander (UA) (16358658285).jpg", at: "1/17", by: "Thorsten Krienke", licence: "CC BY-SA 2.0" } },
{ id: "piano", family: "keys",
  videos: { meet: "lpWJOb7K1jc", kids: "nuzojveywjM", stage: "c977QdbTImU" },
  photo: { file: "Steinway & Sons concert grand piano, model D-274, manufactured at Steinway's factory in Hamburg, Germany cropped.jpg", at: "9/97", by: "Steinway & Sons", licence: "CC BY-SA 3.0" } },
{ id: "celesta", family: "keys",
  videos: { meet: "Aw7HAyq54rw", stage: "gFjveJ5sgeQ" },
  photo: { file: "Célesta - Fénétrange - 20-09-2009.jpg", at: "d/d3", by: "Fredamas", licence: "CC BY-SA 4.0" } }
],
// dream: four pictures to choose from, for the pieces that the app can play by itself (see tunes below).
pieces: [
{ id: "spring", by: "Vivaldi", video: "e3nSvIiBNFo", dream: ["horse", "flowers", "balloon", "party"] },
{ id: "mountain", by: "Grieg", video: "OqvHWUZZdP0", dream: ["mice", "dragon", "race", "balloon"] },
{ id: "sugarplum", by: "Tchaikovsky", video: "gFjveJ5sgeQ", dream: ["fairy", "snow", "mice", "sleep"] },
{ id: "morning", by: "Grieg", video: "xs3WFkrblRM", dream: ["sun", "ship", "flowers", "sleep"] },
{ id: "cancan", by: "Offenbach", video: "45d5TPjuEc4", dream: ["race", "party", "horse", "balloon"] },
{ id: "lullaby", by: "Brahms", video: "mPOdAbWbRo0", dream: ["sleep", "snow", "ship", "sun"] },
{ id: "surprise", by: "Haydn", video: "ympNv3Wbv0M", dream: ["mice", "party", "dragon", "fairy"] },
{ id: "ode", by: "Beethoven", video: "GBaHPND2QJg", dream: ["party", "sun", "ship", "horse"] },
{ id: "clair", by: "Debussy", video: "c977QdbTImU" },
{ id: "hungarian", by: "Brahms", video: "QAMxkietiik" },
{ id: "waltz", by: "Tchaikovsky", video: "QwwyY8t_pnI" },
{ id: "tell", by: "Rossini", video: "YIbYCOiETx0" },
{ id: "radetzky", by: "Strauss", video: "2Kq2fV1kH-s" },
{ id: "lark", by: "Enescu", video: "bt6e4P4tUO4" },
{ id: "storm", by: "Vivaldi", video: "W44PFMXuy_Q" },
{ id: "toy", by: "", video: "1miohLVZobE" },
{ id: "typewriter", by: "Anderson", video: "ABQakA2BQrk" }
],
pictures: {"horse": "🐎", "ship": "⛵", "dragon": "🐉", "balloon": "🎈", "snow": "❄️", "mice": "🐭", "sun": "🌅", "fairy": "🧚", "race": "🏎️", "party": "🎉", "flowers": "🌷", "sleep": "😴"},
moods: [
{ id: "calm", face: "😌", pieces: ["clair", "lullaby", "morning"] },
{ id: "brave", face: "🦸", pieces: ["tell", "ode", "storm"] },
{ id: "dance", face: "💃", pieces: ["hungarian", "waltz", "lark"] },
{ id: "dream", face: "🌙", pieces: ["waltz", "sugarplum", "clair"] },
{ id: "energy", face: "⚡", pieces: ["tell", "cancan", "storm"] },
{ id: "laugh", face: "😄", pieces: ["toy", "typewriter", "surprise"] },
{ id: "secret", face: "🕯️", pieces: ["mountain", "sugarplum"] },
{ id: "clap", face: "👏", pieces: ["radetzky", "lark"] }
],
// Videos that a parent should watch first.
first: ["06KJiJUUxl4", "1miohLVZobE", "DS3-3mO1pYg", "LdzhLbDhrqk"],
// Melodies for "What do you imagine?", written out by hand from scores in the public domain.
// A note is pitch:length, and 1 is an eighth note. bar: eighth notes in a bar. bass: the chord of each bar. lead: the instrument.
tunes: {
  ode: { bpm: 110, bar: 8, lead: 'bow', notes: 'E4:2 E4:2 F4:2 G4:2 G4:2 F4:2 E4:2 D4:2 C4:2 C4:2 D4:2 E4:2 E4:3 D4:1 D4:4 E4:2 E4:2 F4:2 G4:2 G4:2 F4:2 E4:2 D4:2 C4:2 C4:2 D4:2 E4:2 D4:3 C4:1 C4:4 D4:2 D4:2 E4:2 C4:2 D4:2 E4:1 F4:1 E4:2 C4:2 D4:2 E4:1 F4:1 E4:2 D4:2 C4:2 D4:2 G3:4 E4:2 E4:2 F4:2 G4:2 G4:2 F4:2 E4:2 D4:2 C4:2 C4:2 D4:2 E4:2 D4:3 C4:1 C4:4',
    bass: 'C G C G C G C C G C G G C G C C' },
  mountain: { bpm: 120, bar: 8, lead: 'low', notes: 'B3:1 C#4:1 D4:1 E4:1 F#4:1 D4:1 F#4:2 F4:1 C#4:1 F4:2 E4:1 C4:1 E4:2 B3:1 C#4:1 D4:1 E4:1 F#4:1 D4:1 F#4:1 B4:1 A4:1 F#4:1 D4:1 F#4:1 A4:4 B4:1 C#5:1 D5:1 E5:1 F#5:1 D5:1 F#5:2 F5:1 C#5:1 F5:2 E5:1 C5:1 E5:2 B4:1 C#5:1 D5:1 E5:1 F#5:1 D5:1 F#5:1 B5:1 A5:1 F#5:1 D5:1 F#5:1 B5:4',
    bass: 'B5 B5 B5 D B5 B5 B5 B5' },
  surprise: { bpm: 80, bar: 4, lead: 'bow', notes: 'C4:1 C4:1 E4:1 E4:1 G4:1 G4:1 E4:2 F4:1 F4:1 D4:1 D4:1 B3:1 B3:1 G3:2 C4:1 C4:1 E4:1 E4:1 G4:1 G4:1 E4:2 C5:1 C5:1 F#4:1 F#4:1 G4:2 G4:2',
    bass: 'C C G G C C D G' },
  cancan: { bpm: 150, bar: 4, lead: 'flute', notes: 'C5:4 D5:1 F5:1 E5:1 D5:1 G5:2 G5:2 G5:1 A5:1 E5:1 F5:1 D5:2 D5:2 D5:1 F5:1 E5:1 D5:1 C5:1 C6:1 B5:1 A5:1 G5:1 F5:1 E5:1 D5:1 C5:4 D5:1 F5:1 E5:1 D5:1 G5:2 G5:2 G5:1 A5:1 E5:1 F5:1 D5:2 D5:2 D5:1 F5:1 E5:1 D5:1 C5:1 G5:1 D5:1 E5:1 C5:4',
    bass: 'C G C C G G C G C G C C G G G C' },
  lullaby: { bpm: 76, bar: 6, lead: 'bow', notes: '-:4 E4:1 E4:1 G4:4 E4:1 E4:1 G4:4 E4:1 G4:1 C5:2 B4:3 A4:1 A4:2 G4:2 D4:1 E4:1 F4:4 D4:1 E4:1 F4:4 D4:1 F4:1 B4:1 A4:1 G4:2 B4:2 C5:4 C4:1 C4:1 C5:4 A4:1 F4:1 G4:4 E4:1 C4:1 F4:2 G4:2 A4:2 G4:4 C4:1 C4:1 C5:4 A4:1 F4:1 G4:4 E4:1 C4:1 F4:2 E4:2 D4:2 C4:6',
    bass: 'C C C C C G G G C F C G C F C G C' },
  spring: { bpm: 104, bar: 8, lead: 'bow', notes: '-:7 C5:1 E5:1 E5:1 E5:1 D5:.5 C5:.5 G5:3 G5:.5 F5:.5 E5:1 E5:1 E5:1 D5:.5 C5:.5 G5:3 G5:.5 F5:.5 E5:1 F5:.5 G5:.5 F5:1 E5:1 D5:3 C5:1 E5:1 E5:1 E5:1 D5:.5 C5:.5 G5:3 G5:.5 F5:.5 E5:1 F5:.5 G5:.5 F5:1 E5:1 D5:2 B4:2 C5:8',
    bass: '- C C G C G C' },
  sugarplum: { bpm: 76, bar: 4, lead: 'bells', notes: 'G6:.5 E6:.5 G6:1 F#6:1 D#6:1 E6:1 D6:.5 D6:.5 D6:1 C#6:.5 C#6:.5 C#6:1 C6:.5 C6:.5 C6:1 B5:.5 E6:.5 C6:.5 E6:.5 B5:1 -:2 G6:.5 E6:.5 G6:1 F#6:1 D#6:1 E6:1 D6:.5 D6:.5 D6:1 C#6:.5 C#6:.5 C#6:1 C6:.5 C6:.5 C6:1 B5:.5 E6:.5 C6:.5 E6:.5 B5:1 E5:2',
    bass: 'E5 E5 E5 E5 E5 E5 E5 E5' },
  morning: { bpm: 96, bar: 6, lead: 'flute', notes: 'G5:1 E5:1 D5:1 C5:1 D5:1 E5:1 G5:1 E5:1 D5:1 C5:1 D5:.5 E5:.5 D5:.5 E5:.5 G5:1 E5:1 G5:1 A5:1 E5:1 A5:1 G5:1 E5:1 D5:1 C5:3 G4:1 E4:1 D4:1 C4:1 D4:1 E4:1 G4:1 E4:1 D4:1 C4:1 D4:.5 E4:.5 D4:.5 E4:.5 G4:1 E4:1 G4:1 A4:1 E4:1 A4:1 G4:1 E4:1 D4:1 C4:3',
    bass: 'C C A C C C A C' }
}
};

// Melodies played by the browser itself: no recordings, no internet. It sounds like a toy, not like a real orchestra.
window.SHOO_BAND = (() => {
  let ctx = null, master = null, timer = 0, now = null;
  const STEP = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  const pitch = n => { const [, l, s, o] = /^([A-G])(#?)(\d)$/.exec(n); return 440 * 2 ** ((STEP[l] + (s ? 1 : 0) + 12 * (o - 4) - 9) / 12); };
  // Chords: three notes. "B5" and "E5" are only the first and the fifth.
  const CHORDS = { C: ['C3', 'E3', 'G3'], G: ['G2', 'D3', 'B3'], F: ['F2', 'C3', 'A3'], D: ['D3', 'F#3', 'A3'], A: ['A2', 'E3', 'C4'], B5: ['B2', 'F#3', 'B3'], E5: ['E3', 'B3', 'E4'] };
  function start() {
    if (!ctx) {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      const soft = ctx.createDynamicsCompressor();
      master = ctx.createGain();
      master.connect(soft).connect(ctx.destination);
    }
    if (ctx.state !== 'running') ctx.resume();
  }
  function tone(type, f, at, out, peak, attack, hold, fade) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type;
    o.frequency.value = f;
    g.gain.setValueAtTime(0.0001, at);
    g.gain.linearRampToValueAtTime(peak, at + attack);
    if (hold) g.gain.setValueAtTime(peak, at + Math.max(attack, hold));
    g.gain.exponentialRampToValueAtTime(0.0001, at + Math.max(attack, hold) + fade);
    o.connect(g).connect(out);
    o.start(at);
    o.stop(at + Math.max(attack, hold) + fade + 0.05);
    return o;
  }
  function filter(type, f, out) { const x = ctx.createBiquadFilter(); x.type = type; x.frequency.value = f; x.connect(out); return x; }
  const VOICES = {
    bow(f, at, len, out) { const x = filter('lowpass', Math.min(5200, 900 + f * 2.2), out); [0.997, 1.003].forEach(d => tone('sawtooth', f * d, at, x, 0.09, 0.05, len * 0.85, 0.12)); },
    low(f, at, len, out) { const x = filter('lowpass', 900, out); tone('sawtooth', f / 2, at, x, 0.2, 0.01, len * 0.3, 0.14); tone('triangle', f, at, x, 0.1, 0.01, len * 0.3, 0.12); },
    flute(f, at, len, out) { const o = tone('sine', f, at, out, 0.17, 0.04, len * 0.85, 0.08); tone('triangle', f * 2, at, out, 0.03, 0.05, len * 0.8, 0.08);
      const v = ctx.createOscillator(), d = ctx.createGain(); v.frequency.value = 5; d.gain.value = f * 0.006; v.connect(d).connect(o.frequency); v.start(at + 0.1); v.stop(at + len + 0.2); },
    pluck(f, at, len, out) { tone('triangle', f, at, out, 0.18, 0.004, 0, 0.6); tone('sine', f * 2, at, out, 0.05, 0.004, 0, 0.3); },
    bells(f, at, len, out) { tone('sine', f, at, out, 0.2, 0.003, 0, 1.1); tone('sine', f * 4, at, out, 0.04, 0.003, 0, 0.3); },
  };
  // The melody, and two notes of the chord in every bar.
  function parts(t) {
    const list = [];
    let at = 0;
    for (const x of t.notes.split(' ')) {
      const [n, l] = x.split(':');
      if (n !== '-') list.push({ voice: t.lead, f: pitch(n), at, len: +l });
      at += +l;
    }
    t.bass.split(' ').forEach((c, i) => {
      if (c !== '-') [0, 1].forEach(k => list.push({ voice: 'pluck', f: pitch(CHORDS[c][k]), at: i * t.bar + k * t.bar / 2, len: 1 }));
    });
    return { list: list.sort((a, b) => a.at - b.at), end: Math.ceil(at / t.bar) * t.bar };
  }
  function play(t, onEnd) {
    stop();
    start();
    const p = parts(t), me = now = {}, unit = 30 / t.bpm; // seconds of an eighth note
    const from = ctx.currentTime + 0.1;
    let i = 0;
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.setTargetAtTime(0.64, ctx.currentTime, 0.04);
    timer = setInterval(() => { // a little ahead of time, so the notes stay even
      if (now !== me) return;
      for (; i < p.list.length && from + p.list[i].at * unit < ctx.currentTime + 0.2; i++) VOICES[p.list[i].voice](p.list[i].f, from + p.list[i].at * unit, p.list[i].len * unit, master);
      if (ctx.currentTime > from + p.end * unit + 0.5) { stop(); onEnd(); }
    }, 50);
  }
  function stop() {
    clearInterval(timer);
    now = null;
    if (ctx && master) { master.gain.cancelScheduledValues(ctx.currentTime); master.gain.setTargetAtTime(0, ctx.currentTime, 0.03); }
  }
  return { play, stop, get playing() { return !!now; } };
})();
