import { emptyState, merge, validBackup, grade, dayKey, STATIONS } from './logic.js';
const KEY = 'roya-english';
const DEFAULTS = { goal: 10, rate: 0.9, voice: '', unlockAll: false, fa: true };
export let state = load();
function load() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY));
    if (validBackup(s)) return { ...emptyState(), ...s, settings: { ...DEFAULTS, ...s.settings } };
    if (s) localStorage.setItem(KEY + '-defekt', JSON.stringify(s));
  } catch { /* leerer oder gesperrter Speicher: neu beginnen */ }
  return { ...emptyState(), settings: { ...DEFAULTS } };
}
export let saveFailed = false;
export function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); saveFailed = false; } catch { saveFailed = true; }
}
// Zwei offene Fenster sollen sich nicht gegenseitig ueberschreiben
addEventListener('storage', (e) => { if (e.key === KEY && e.newValue) state = merge(load(), state); });

export function gradeWord(id, good) { state.cards[id] = grade(state.cards[id], good); save(); }
export function meet(id) { if (!state.cards[id]) { state.cards[id] = { s: 0, due: Date.now(), ok: 0, bad: 0, t: Date.now() }; save(); } }
export function finishStation(id, n) {
  const st = Array.from({ length: STATIONS }, (_, i) => (state.stations[id] || [])[i] || 0);
  const fresh = !st[n];
  st[n] = st[n] || Date.now();
  state.stations[id] = st; save();
  return fresh;
}
let last = 0;
export function tick() { // zaehlt aktive Lernzeit, Pausen ueber 60 s nur als 60 s
  const now = Date.now(), k = dayKey(now);
  state.days[k] = (state.days[k] || 0) + (last ? Math.min(60, Math.round((now - last) / 1000)) : 5);
  last = now; save();
}
export const startClock = () => { last = Date.now(); };
export const minutesToday = () => Math.floor((state.days[dayKey()] || 0) / 60);
export function setSetting(k, v) { state.settings[k] = v; save(); }
export function toggleFlag(id) { if (state.flags[id]) delete state.flags[id]; else state.flags[id] = 1; save(); }
export const exportText = () => JSON.stringify({ ...state, exported: new Date().toISOString() });
export function importText(text) {
  const other = JSON.parse(text);
  if (!validBackup(other)) throw new Error('format');
  state = merge(state, other); save();
}
export function reset() { state = { ...emptyState(), settings: state.settings }; save(); }
