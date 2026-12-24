import { state } from './store.js';
// ---------- Vorlesen ----------
const synth = window.speechSynthesis;
let voices = [];
const FEMALE = /samantha|ava|allison|zoe|susan|joelle|nicky|noelle|aria|jenny|zira|michelle|ana|emma|female|google us english/i;
const MALE = /\balex\b|aaron|evan|nathan|tom\b|guy|david|mark|christopher|eric|roger|steffan|andrew|brian|\bmale/i;
const NOVELTY = /albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|fred|junior|kathy|ralph|eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley/i;
const quality = (v) => (/premium|enhanced|natural|neural/i.test(v.name) ? 4 : 0) + (/samantha|ava|aria|jenny|google/i.test(v.name) ? 2 : 0) + (v.localService ? 1 : 0);
function refresh() {
  if (!synth) return;
  const all = synth.getVoices().filter((v) => /^en/i.test(v.lang) && !NOVELTY.test(v.name));
  const us = all.filter((v) => /en[-_]us/i.test(v.lang));
  voices = (us.length ? us : all).sort((a, b) => quality(b) - quality(a));
}
refresh();
synth?.addEventListener?.('voiceschanged', refresh);
export const listVoices = () => { refresh(); return voices; };
export const canSpeak = () => !!synth;
const MEN = ['Jack', 'Leo', 'Mr. Bennett'];
const PITCH = { Leo: 1.35, 'Mr. Bennett': 0.8, 'Mrs. Finch': 0.85, Grace: 0.95, Olivia: 1.08, Sahar: 1.15, Jack: 0.95 };
let run = 0, keep; // keep: Safari und Chrome verlieren sonst das onend-Ereignis
export function stop() { run++; synth?.cancel(); }
/** Liest Text vor; loest immer auf, auch wenn das Geraet kein Ende meldet. */
export function speak(text, { slow = false, who = '' } = {}) {
  stop();
  const mine = run;
  if (!synth) return Promise.resolve(false);
  if (!voices.length) refresh();
  return new Promise((res) => {
    const u = keep = new SpeechSynthesisUtterance(text);
    const chosen = voices.find((v) => v.voiceURI === state.settings.voice) || voices[0];
    let v = chosen;
    if (who) v = voices.find((x) => (MEN.includes(who) ? MALE : FEMALE).test(x.name)) || chosen;
    if (v) u.voice = v;
    u.lang = v ? v.lang.replace('_', '-') : 'en-US';
    u.rate = (state.settings.rate || 0.9) * (slow ? 0.65 : 1);
    u.pitch = who ? PITCH[who] || 1 : 1;
    const end = (ok) => { clearTimeout(guard); res(ok && mine === run); };
    const guard = setTimeout(() => end(true), 3000 + (text.length * 130) / u.rate);
    u.onend = () => end(true);
    u.onerror = () => end(false);
    setTimeout(() => { if (mine === run) synth.speak(u); else end(false); }, 40); // cancel() braucht einen Moment
  });
}

// ---------- Zuhoeren ----------
const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
let recBroken = false;
export const canRecognize = () => !!Rec && !recBroken;
export const canRecord = () => !!(navigator.mediaDevices?.getUserMedia && window.MediaRecorder);
/** { heard: [...] } oder { error: 'silent' | 'denied' | 'unavailable' } */
export function listen(onPartial) {
  stop();
  let rec;
  const promise = new Promise((res) => {
    let heard = [], finished = false;
    const end = (r) => { if (finished) return; finished = true; clearTimeout(guard); try { rec.stop(); } catch { /* schon beendet */ } res(r); };
    const guard = setTimeout(() => end(heard.length ? { heard } : { error: 'silent' }), 12000);
    try {
      rec = new Rec();
      rec.lang = 'en-US'; rec.interimResults = true; rec.maxAlternatives = 4; rec.continuous = false;
      rec.onresult = (e) => {
        const first = Array.from(e.results).map((r) => r[0].transcript).join(' ');
        heard = [first, ...Array.from(e.results[e.results.length - 1]).map((a) => a.transcript)];
        onPartial?.(first);
        if (e.results[e.results.length - 1].isFinal) end({ heard });
      };
      rec.onerror = (e) => {
        if (e.error === 'no-speech' || e.error === 'aborted') return end({ error: 'silent' });
        recBroken = true; // z. B. installierte App ohne Erkennungsdienst: ab jetzt Aufnahme-Modus
        end({ error: e.error === 'not-allowed' ? 'denied' : 'unavailable' });
      };
      rec.onend = () => end(heard.length ? { heard } : { error: 'silent' });
      rec.start();
    } catch { recBroken = true; end({ error: 'unavailable' }); }
  });
  return { promise, stop: () => { try { rec?.stop(); } catch { /* schon beendet */ } } };
}
export async function record() {
  stop();
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  const mr = new MediaRecorder(stream), parts = [];
  mr.ondataavailable = (e) => parts.push(e.data);
  const done = new Promise((res) => { mr.onstop = () => { stream.getTracks().forEach((t) => t.stop()); res(URL.createObjectURL(new Blob(parts, { type: mr.mimeType }))); }; });
  mr.start();
  const limit = setTimeout(() => mr.state !== 'inactive' && mr.stop(), 15000);
  return { done, stop: () => { clearTimeout(limit); if (mr.state !== 'inactive') mr.stop(); } };
}
