// Ablauf einer Uebungsrunde: Reihenfolge, Rueckmeldung, Wiederholung falscher Aufgaben.
import { h, en, icon, num } from './dom.js';
import { render } from './exercises.js';
import { stop } from './speech.js';
import { gradeWord, tick, startClock, state } from './store.js';
import { dayKey } from './logic.js';

const PRAISE = ['آفرین!', 'درست است.', 'عالی!', 'دقیقاً!', 'همین است.'];
let skipSpeaking = false;

export function runSession(root, { items, test = false, onFinish, onClose }) {
  const queue = items.filter((x) => !(skipSpeaking && x.t === 'speak')).map((x) => ({ ...x, tries: 0 }));
  let pos = 0, right = 0, graded = 0, alive = true;
  const missed = new Map(), firstDone = new Set();
  startClock();
  const bar = h('progress', { max: Math.max(1, queue.length), value: 0, 'aria-label': 'پیشرفت' });
  const body = h('main', { className: 'exercise' });
  const foot = h('footer', { className: 'feedback' });
  root.replaceChildren(h('div', { className: 'session' }, h('header', {}, h('button', { type: 'button', className: 'round plain', 'aria-label': 'بستن', onclick: () => onClose() }, icon('close')), bar), body, foot));

  const word = (w, ok) => {
    if (!w) return;
    if (!ok) { missed.set(w.id, w); gradeWord(w.id, false); firstDone.add(w.id); }
    else if (!firstDone.has(w.id)) { firstDone.add(w.id); gradeWord(w.id, true); }
  };
  const go = () => {
    if (!alive) return;
    tick(); pos++; bar.max = queue.length; bar.value = pos; show();
  };
  const cont = (fn, label = 'ادامه') => h('button', { type: 'button', className: 'primary go', onclick: fn }, label);

  function show() {
    stop();
    foot.className = 'feedback'; foot.replaceChildren();
    if (pos >= queue.length) { alive = false; onFinish({ right, graded, missed: [...missed.values()] }); return; }
    const item = queue[pos]; let answered = false;
    const api = {
      word,
      ready() { if (!answered && !foot.childElementCount) foot.replaceChildren(cont(go)); },
      skipSpeaking() {
        skipSpeaking = true;
        for (let i = queue.length - 1; i > pos; i--) if (queue[i].t === 'speak') queue.splice(i, 1);
        go();
      },
      answer(ok, sol = {}) {
        if (answered) return; answered = true;
        let final = ok;
        const commit = () => {
          if (item.t !== 'pairs' && item.t !== 'speak') {
            if (!item.tries) { graded++; if (final) right++; }
            word(item.w, final);
          }
          if (!final && !test && item.tries < 2) queue.push({ ...item, tries: item.tries + 1 });
          go();
        };
        const text = [
          h('strong', {}, ok ? (sol.close ? 'تقریباً! فقط یک اشتباه تایپی.' : PRAISE[Math.floor(Math.random() * PRAISE.length)]) : 'این بار نه. جواب درست:'),
          (!ok || sol.close || item.t === 'dictation' || item.t === 'drill') && sol.en && h('p', { className: 'sol' }, en(sol.en)),
          sol.fa && (!ok || item.t === 'drill' || item.t === 'dictation') && h('p', { dir: 'auto' }, sol.fa), sol.note && h('p', {}, sol.note),
        ];
        const btn = cont(commit);
        foot.className = `feedback ${ok ? 'good' : 'bad'}`;
        foot.replaceChildren(h('div', { className: 'why', role: 'status' }, h('i', { className: 'badge' }, icon(ok ? 'check' : 'close')), h('div', {}, text)), !ok && sol.override ? h('button', { type: 'button', className: 'link', onclick: () => { final = true; commit(); } }, 'جواب من هم درست بود') : '', btn);
        btn.focus({ preventScroll: true });
      },
    };
    body.replaceChildren(render(item, api)); body.scrollTop = 0; scrollTo(0, 0);
    body.querySelector('.ask')?.focus({ preventScroll: true });
  }
  const key = (e) => {
    if (e.target.tagName === 'INPUT' || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === 'Enter' && e.target.tagName !== 'BUTTON') { foot.querySelector('.go')?.click(); }
    else if (/^[1-4]$/.test(e.key)) body.querySelector(`[data-key="${e.key}"]:not(:disabled)`)?.click();
  };
  document.addEventListener('keydown', key);
  show();
  return () => { alive = false; stop(); document.removeEventListener('keydown', key); };
}
export const allowSpeaking = () => { skipSpeaking = false; };
export const goalReached = () => (state.days[dayKey()] || 0) >= state.settings.goal * 60;
export const goalText = () => `${num(Math.floor((state.days[dayKey()] || 0) / 60))} از ${num(state.settings.goal)} دقیقه`;
