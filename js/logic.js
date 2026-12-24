// Reine Lernlogik ohne Browser-Abhaengigkeiten, getestet in tests/logic.test.mjs

export const DAY = 86400000;
export const INTERVALS = [0, 1, 3, 7, 16, 35, 80, 180]; // Tage bis zur naechsten Wiederholung
export const STATIONS = 5;

export const dayKey = (t = Date.now()) => {
  const d = new Date(t);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

// ---------- Text ----------
const ONES = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' ');
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
const spell = (n) => (n < 20 ? ONES[n] : TENS[Math.floor(n / 10)] + (n % 10 ? ' ' + ONES[n % 10] : ''));

export function normalize(s) {
  return s.toLowerCase()
    .replace(/[\u2018\u2019\u02BC`]/g, "'")
    .replace(/\bcan't\b|\bcannot\b/g, 'can not').replace(/\bwon't\b/g, 'will not').replace(/\bshan't\b/g, 'shall not')
    .replace(/n't\b/g, ' not').replace(/'m\b/g, ' am').replace(/'re\b/g, ' are').replace(/'ll\b/g, ' will').replace(/'ve\b/g, ' have')
    .replace(/\b\d{1,2}\b/g, (d) => spell(+d))
    .replace(/[-\u2013\u2014]/g, ' ')
    .replace(/[^a-z0-9' ]/g, ' ').replace(/(^|\s)'+|'+(?=\s|$)/g, '$1')
    .replace(/\s+/g, ' ').trim();
}

export function distance(a, b) {
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    prev = cur;
  }
  return prev[b.length];
}

const bare = (s) => normalize(s).replace(/^(to|a|an|the) (?=.)/, '');

/** 'exact' | 'close' (kleiner Tippfehler) | 'wrong' */
export function checkTyped(input, target) {
  if (!normalize(input)) return 'wrong';
  if (normalize(input) === normalize(target) || bare(input) === bare(target)) return 'exact';
  const a = bare(input).split(' '), b = bare(target).split(' ');
  if (a.length !== b.length) return 'wrong';
  // Ein Tippfehler nur in laengeren Woertern, sonst wuerde z. B. he/she durchgehen
  let slips = 0;
  for (let i = 0; i < a.length; i++) {
    if (a[i] === b[i]) continue;
    if (b[i].length < 5 || distance(a[i], b[i]) > 1) return 'wrong';
    slips++;
  }
  return slips <= Math.max(1, Math.floor(b.length / 5)) ? 'close' : 'wrong';
}

/** Vergleicht Gesprochenes mit dem Zielsatz (laengste gemeinsame Folge). */
export function compareSpoken(target, heardList) {
  const shown = target.split(/\s+/).filter((w) => /[a-z0-9]/i.test(w));
  const T = shown.flatMap((w, i) => normalize(w).split(' ').filter(Boolean).map((t) => ({ t, i })));
  let best = { score: 0, words: shown.map((w) => ({ w, ok: false })) };
  for (const heard of heardList) {
    const H = normalize(heard).split(' ').filter(Boolean);
    const same = (a, b) => a === b || (a.length > 4 && distance(a, b) <= 1);
    const m = Array.from({ length: T.length + 1 }, () => new Array(H.length + 1).fill(0));
    for (let i = T.length - 1; i >= 0; i--) for (let j = H.length - 1; j >= 0; j--) {
      m[i][j] = same(T[i].t, H[j]) ? 1 + m[i + 1][j + 1] : Math.max(m[i + 1][j], m[i][j + 1]);
    }
    const hit = new Set();
    for (let i = 0, j = 0; i < T.length && j < H.length;) {
      if (same(T[i].t, H[j])) { hit.add(i); i++; j++; }
      else if (m[i + 1][j] >= m[i][j + 1]) i++; else j++;
    }
    const score = T.length ? hit.size / T.length : 0;
    if (score > best.score) {
      best = { score, words: shown.map((w, i) => ({ w, ok: T.every((x, k) => x.i !== i || hit.has(k)) })) };
    }
  }
  return best;
}

export const plain = (s) => s.replace(/\*/g, '');
export const marked = (s) => (s.match(/\*([^*]+)\*/) || [, ''])[1];
export const chips = (s) => plain(s).replace(/[.,!?;:"\u201c\u201d\u2026]/g, '').split(/\s+/).filter((w) => /[a-z0-9]/i.test(w));

/** Woerter eines Satzes mit Kennzeichen, ob sie zur *Markierung* gehoeren. */
export function markTokens(ex) {
  const out = [];
  ex.split('*').forEach((part, i) => part.split(/\s+/).filter((w) => /[a-z0-9]/i.test(w)).forEach((w) => out.push({ w, hit: i === 1 })));
  return out;
}

// ---------- Wiederholung in wachsenden Abstaenden ----------
export function grade(card, good, now = Date.now()) {
  const c = card ? { ...card } : { s: 0, due: 0, ok: 0, bad: 0 };
  c.t = now;
  if (good) {
    c.ok++;
    if (c.s === 0 || c.due <= now) {
      c.s = Math.min(c.s + 1, INTERVALS.length - 1);
      c.due = now + INTERVALS[c.s] * DAY - DAY / 4; // etwas frueher, damit die Uhrzeit nicht wandert
    }
  } else {
    c.bad++;
    c.s = Math.max(0, Math.min(c.s - 2, 2));
    c.due = now;
  }
  return c;
}

export const dueIds = (cards, now = Date.now()) =>
  Object.keys(cards).filter((id) => cards[id].due <= now).sort((a, b) => cards[a].due - cards[b].due);

// ---------- Fortschritt ----------
export const emptyState = () => ({ v: 1, cards: {}, stations: {}, days: {}, flags: {}, settings: {} });

/** Fuehrt zwei Geraete zusammen: es geht nie Fortschritt verloren. */
export function merge(a, b) {
  const out = { ...emptyState(), ...a, cards: { ...a.cards }, stations: { ...a.stations }, days: { ...a.days }, flags: { ...b.flags, ...a.flags } };
  for (const [id, c] of Object.entries(b.cards || {})) if (!out.cards[id] || (c.t || 0) > (out.cards[id].t || 0)) out.cards[id] = c;
  for (const [id, st] of Object.entries(b.stations || {})) {
    const mine = out.stations[id] || [];
    out.stations[id] = Array.from({ length: STATIONS }, (_, i) => mine[i] || st[i] || 0);
  }
  for (const [d, n] of Object.entries(b.days || {})) out.days[d] = Math.max(out.days[d] || 0, n);
  return out;
}

export function validBackup(x) {
  const obj = (o) => o && typeof o === 'object' && !Array.isArray(o);
  return obj(x) && x.v === 1 && obj(x.cards) && obj(x.stations) && obj(x.days)
    && Object.values(x.cards).every((c) => obj(c) && ['s', 'due', 'ok', 'bad'].every((k) => Number.isFinite(c[k])) && Number.isInteger(c.s) && c.s >= 0 && c.s < INTERVALS.length)
    && Object.values(x.stations).every((s) => Array.isArray(s) && s.length <= STATIONS && s.every(Number.isFinite))
    && Object.values(x.days).every(Number.isFinite);
}

export function streak(days, now = Date.now()) {
  let n = 0;
  const d = new Date(now); d.setHours(12, 0, 0, 0);
  if (!days[dayKey(d)]) d.setDate(d.getDate() - 1); // heute darf noch offen sein
  while (days[dayKey(d)]) { n++; d.setDate(d.getDate() - 1); }
  return n;
}

export const lit = (state, id) => (state.stations[id] || []).filter(Boolean).length;
export const passed = (state, id) => !!(state.stations[id] || [])[STATIONS - 1];
export function isOpen(state, lessons, i) {
  return !!state.settings.unlockAll || i === 0 || passed(state, lessons[i].id) || passed(state, lessons[i - 1].id);
}

// ---------- Uebungen ----------
export function shuffle(list, rng = Math.random) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
const meanings = (fa) => fa.replace(/\([^)]*\)/g, '').split('،').map((s) => s.trim()).filter(Boolean);
const clash = (a, b) => a.id === b.id || meanings(a.fa).some((m) => meanings(b.fa).includes(m)) || normalize(marked(a.ex)) === normalize(marked(b.ex));

/** w plus drei Ablenker, die nicht dasselbe bedeuten. */
export function withDistractors(w, pool, rng = Math.random, n = 3) {
  const picked = [];
  for (const c of shuffle(pool, rng)) {
    if (picked.length === n) break;
    if (![w, ...picked].some((p) => clash(p, c))) picked.push(c);
  }
  return shuffle([w, ...picked], rng);
}

const short = (w, max = 9) => { const n = chips(w.ex).length; return n >= 3 && n <= max; };
const choice = (w, dir, pool, rng) => ({ t: 'choice', dir, w, options: withDistractors(w, pool, rng) });
const cloze = (w, pool, rng) => ({ t: 'cloze', w, options: withDistractors(w, pool, rng) });

function wordStation(words, pool, rng) {
  const out = [];
  for (const five of [words.slice(0, 5), words.slice(5, 10)]) {
    five.forEach((w) => out.push({ t: 'teach', w }));
    out.push({ t: 'pairs', words: five });
    shuffle(five, rng).forEach((w, i) => out.push(choice(w, ['listen', 'fa', 'en'][i % 3], pool, rng)));
  }
  shuffle(words, rng).slice(0, 7).forEach((w, i) => out.push(i < 3 ? cloze(w, pool, rng) : i < 5 ? { t: 'type', w } : { t: 'speak', en: w.en, fa: w.fa, w }));
  return out;
}

export function buildStation(lesson, n, rng = Math.random) {
  const W = lesson.words;
  if (n === 0) return wordStation(W.slice(0, 10), W, rng);
  if (n === 1) return wordStation(W.slice(10), W, rng);
  if (n === 2) {
    const mix = shuffle(W, rng), fit = mix.filter((w) => short(w));
    const rest = mix.filter((w) => !fit.slice(0, 4).includes(w));
    return [
      { t: 'grammar', lesson },
      ...shuffle(lesson.drill, rng).map((d) => ({ t: 'drill', d })),
      ...fit.slice(0, 4).map((w) => ({ t: 'order', en: plain(w.ex), fa: w.exFa, w })),
      ...rest.slice(0, 2).map((w) => ({ t: 'mark', w })),
      ...rest.filter((w) => short(w, 8)).slice(-2).map((w) => ({ t: 'speak', en: plain(w.ex), fa: w.exFa, w })),
    ];
  }
  if (n === 3) {
    const lines = shuffle(lesson.scene.lines.filter((l) => { const k = chips(l.en).length; return k >= 3 && k <= 10; }), rng);
    return [
      { t: 'scene', lesson },
      ...lesson.questions.map((q) => ({ t: 'question', q, lesson })),
      ...lines.slice(0, 2).map((l) => ({ t: 'dictation', en: l.en, fa: l.fa })),
      ...lines.slice(2, 5).map((l) => ({ t: 'speak', en: l.en, fa: l.fa, who: l.who })),
      { t: 'culture', lesson },
    ];
  }
  const mix = shuffle(W, rng), long = shuffle(W.filter((w) => short(w)), rng);
  return [
    ...mix.slice(0, 4).map((w) => choice(w, 'listen', W, rng)),
    ...mix.slice(4, 8).map((w) => cloze(w, W, rng)),
    ...mix.slice(8, 12).map((w) => ({ t: 'type', w })),
    ...shuffle(lesson.drill, rng).slice(0, 4).map((d) => ({ t: 'drill', d })),
    ...long.slice(0, 2).map((w) => ({ t: 'order', en: plain(w.ex), fa: w.exFa, w })),
  ];
}

export function reviewExercise(w, card, pool, rng = Math.random) {
  const s = card ? card.s : 0, r = rng();
  if (s <= 1) return choice(w, r < 0.5 ? 'listen' : 'en', pool, rng);
  if (s === 2) return r < 0.5 ? cloze(w, pool, rng) : choice(w, 'fa', pool, rng);
  if (s === 3) return r < 0.4 && short(w) ? { t: 'order', en: plain(w.ex), fa: w.exFa, w } : r < 0.7 ? { t: 'mark', w } : cloze(w, pool, rng);
  return r < 0.65 || !short(w, 8) ? { t: 'type', w } : { t: 'dictation', en: plain(w.ex), fa: w.exFa, w };
}

export function practice(mode, words, cards, rng = Math.random, n = 12) {
  const pick = shuffle(words, rng);
  const fit = pick.filter((w) => short(w));
  if (mode === 'listen') return fit.slice(0, n).map((w, i) => (i % 2 ? choice(w, 'listen', words, rng) : { t: 'dictation', en: plain(w.ex), fa: w.exFa, w }));
  if (mode === 'speak') return fit.slice(0, n).map((w) => ({ t: 'speak', en: plain(w.ex), fa: w.exFa, w }));
  if (mode === 'order') return fit.slice(0, n).map((w, i) => (i % 3 === 2 ? { t: 'mark', w } : { t: 'order', en: plain(w.ex), fa: w.exFa, w }));
  if (mode === 'type') return pick.slice(0, n).map((w) => ({ t: 'type', w }));
  if (mode === 'pairs') {
    const groups = [];
    for (let i = 0; i + 5 <= pick.length && groups.length < 5; i += 5) groups.push({ t: 'pairs', words: withDistractors(pick[i], words, rng, 4) });
    return groups;
  }
  return pick.slice(0, n).map((w) => reviewExercise(w, cards[w.id], words, rng));
}
