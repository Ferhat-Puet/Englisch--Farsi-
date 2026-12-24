// Darstellung der Uebungen. Jede Funktion bekommt (item, api) und liefert ein Element.
// api.answer(ok, { solution, override }) wertet, api.next() geht ohne Wertung weiter, api.ready() schaltet "Weiter" frei.
import { h, en, icon, num, svg } from './dom.js';
import { TILES, IWAN } from './city.js';
import { avatar } from './people.js';
import { plain, marked, chips, markTokens, shuffle, checkTyped, compareSpoken, normalize } from './logic.js';
import { speak, listen, record, canRecognize, canRecord } from './speech.js';
import { meet } from './store.js';

export const audio = (text, opt = {}, big = false) => h('span', { className: big ? 'audio big' : 'audio', dir: 'ltr' },
  h('button', { type: 'button', className: 'round', 'aria-label': 'پخش', onclick: (e) => { e.stopPropagation(); speak(text, opt); } }, icon('play')),
  h('button', { type: 'button', className: 'round quiet', 'aria-label': 'پخش آهسته', onclick: (e) => { e.stopPropagation(); speak(text, { ...opt, slow: true }); } }, icon('slow')));
const ask = (t) => h('h2', { className: 'ask', tabIndex: -1 }, t);
export const example = (ex, blank = false) => {
  const [a, b, c] = ex.split('*');
  return h('p', { className: 'sentence en', lang: 'en', dir: 'ltr' }, a, blank ? h('span', { className: 'gap', 'aria-label': 'جای خالی' }) : h('mark', {}, b), c);
};
export function rich(text) { // `englisch` und **fett**
  return text.split(/\n\s*\n|\n/).filter(Boolean).map((p) => h('p', {}, p.split(/(`[^`]+`|\*\*[^*]+\*\*)/).map((s) =>
    s.startsWith('`') ? en(s.slice(1, -1), 'code') : s.startsWith('**') ? h('strong', {}, s.slice(2, -2)) : s)));
}

function options(list, api, render, isRight, solution, cls = '') {
  let done = false;
  const btns = list.map((o, i) => h('button', {
    type: 'button', className: 'option', 'data-key': i + 1,
    onclick: () => {
      if (done) return; done = true;
      const ok = isRight(o);
      btns.forEach((b, k) => { b.disabled = true; if (isRight(list[k])) b.classList.add('right'); });
      if (!ok) btns[i].classList.add('wrong');
      api.answer(ok, solution(o));
    },
  }, render(o)));
  return h('div', { className: `options ${cls}` }, btns);
}

const R = {
  teach({ w }, api) {
    meet(w.id); speak(w.en); api.ready();
    return h('div', { className: 'teach' },
      h('div', { className: 'iwan' }, svg(IWAN, 'frame'), h('div', {}, h('p', { className: `bigword en${w.en.length > 14 ? ' long' : ''}`, lang: 'en', dir: 'ltr' }, w.en), h('p', { className: 'meaning' }, w.fa), audio(w.en, {}, true))),
      h('div', { className: 'usage' }, example(w.ex), h('p', { className: 'fa' }, w.exFa), audio(plain(w.ex))));
  },
  choice({ dir, w, options: opts }, api) {
    const toEn = dir === 'fa';
    if (!toEn) speak(w.en);
    return h('div', {},
      ask(dir === 'listen' ? 'چه شنیدی؟ معنی‌اش را انتخاب کن' : toEn ? 'به انگلیسی کدام است؟' : 'معنی این کلمه چیست؟'),
      dir === 'listen' ? audio(w.en, {}, true) : toEn ? h('p', { className: 'prompt' }, w.fa) : h('div', { className: 'promptrow' }, h('p', { className: 'prompt en', lang: 'en', dir: 'ltr' }, w.en), audio(w.en)),
      options(opts, api, (o) => (toEn ? en(o.en) : o.fa), (o) => o.id === w.id, () => { if (toEn) speak(w.en); return { en: w.en, fa: w.fa }; }));
  },
  cloze({ w, options: opts }, api) {
    return h('div', {}, ask('کدام کلمه در جای خالی می‌نشیند؟'), example(w.ex, true), h('p', { className: 'fa' }, w.exFa),
      options(opts, api, (o) => en(marked(o.ex)), (o) => o.id === w.id, () => { speak(plain(w.ex)); return { en: plain(w.ex) }; }));
  },
  drill({ d }, api) {
    const [a, c] = d.q.split('___');
    return h('div', {}, ask('شکل درست را انتخاب کن'),
      h('p', { className: 'sentence en', lang: 'en', dir: 'ltr' }, a, h('span', { className: 'gap', 'aria-label': 'جای خالی' }), c),
      options(shuffle(d.options), api, (o) => en(o), (o) => o === d.options[0], () => { const s = d.q.replace('___', d.options[0]); speak(s); return { en: s, fa: d.why }; }));
  },
  question({ q, lesson }, api) {
    const fa = (s) => /[\u0600-\u06FF]/.test(s);
    return h('div', {}, h('p', { className: 'context' }, 'از قسمت ', en(`“${lesson.scene.title}”`)),
      h('h2', { className: fa(q.q) ? 'ask' : 'ask en', dir: fa(q.q) ? 'rtl' : 'ltr', tabIndex: -1 }, q.q),
      options(shuffle(q.options), api, (o) => (fa(o) ? o : en(o)), (o) => o === q.options[0], () => (fa(q.options[0]) ? { fa: q.options[0] } : { en: q.options[0] }), 'long'));
  },
  minimal({ pair, play }, api) {
    const t = pair[play]; speak(t);
    return h('div', {}, ask('کدام را شنیدی؟'), audio(t, {}, true),
      options(pair, api, (o) => en(o), (o) => o === t, () => ({ en: t }), 'two'));
  },
  pairs({ words }, api) {
    let pick = null, left = words.length, slips = new Set();
    const make = (w, side) => {
      const b = h('button', { type: 'button', className: 'option', 'data-side': side, 'aria-pressed': 'false' }, side === 'en' ? en(w.en) : w.fa);
      b.addEventListener('click', () => {
        if (side === 'en') speak(w.en);
        if (!pick || pick.side === side) {
          pick?.b.setAttribute('aria-pressed', 'false');
          if (pick?.b === b) { pick = null; return; }
          pick = { w, side, b }; b.setAttribute('aria-pressed', 'true'); return;
        }
        const other = pick; pick = null; other.b.setAttribute('aria-pressed', 'false');
        if (other.w.fa === w.fa || other.w.id === w.id) {
          [b, other.b].forEach((x) => { x.disabled = true; x.classList.add('right'); });
          if (!--left) { words.forEach((x) => api.word(x, !slips.has(x.id))); api.answer(true, {}); }
        } else {
          slips.add(w.id); slips.add(other.w.id);
          [b, other.b].forEach((x) => { x.classList.remove('wrong'); void x.offsetWidth; x.classList.add('wrong'); });
          setTimeout(() => [b, other.b].forEach((x) => x.classList.remove('wrong')), 700);
        }
      });
      return b;
    };
    return h('div', {}, ask('کلمه‌ها را به هم وصل کن'), h('div', { className: 'pairs', dir: 'ltr' },
      h('div', {}, shuffle(words).map((w) => make(w, 'en'))), h('div', { dir: 'rtl' }, shuffle(words).map((w) => make(w, 'fa')))));
  },
  mark({ w }, api) {
    let done = false; const toks = markTokens(w.ex);
    const btns = toks.map((t) => h('button', { type: 'button', className: 'token', onclick: (e) => {
      if (done) return; done = true;
      btns.forEach((b, i) => { b.disabled = true; if (toks[i].hit) b.classList.add('right'); });
      if (!t.hit) e.currentTarget.classList.add('wrong');
      speak(plain(w.ex)); api.answer(t.hit, { en: w.en, fa: w.fa });
    } }, t.w));
    return h('div', {}, ask('در جمله روی این کلمه بزن'), h('p', { className: 'prompt' }, w.fa), h('div', { className: 'tokens', lang: 'en', dir: 'ltr' }, btns), h('p', { className: 'fa' }, w.exFa));
  },
  order({ en: text, fa }, api) {
    const target = chips(text), built = [];
    const line = h('div', { className: 'build', lang: 'en', dir: 'ltr', 'aria-label': 'جمله‌ی تو' });
    const bank = h('div', { className: 'tokens', lang: 'en', dir: 'ltr' });
    let mixed = shuffle(target.map((t, i) => ({ t, i })));
    if (mixed.every((x, k) => x.t === target[k])) mixed.reverse();
    let done = false;
    const check = h('button', { type: 'button', className: 'primary', disabled: true, onclick: () => {
      done = true; check.remove(); line.querySelectorAll('button').forEach((b) => { b.disabled = true; });
      const ok = built.map((x) => x.t.toLowerCase()).join(' ') === target.join(' ').toLowerCase();
      line.classList.add(ok ? 'right' : 'wrong'); speak(text); api.answer(ok, { en: text, override: true });
    } }, 'بررسی کن');
    const draw = () => {
      line.replaceChildren(...built.map((x) => h('button', { type: 'button', className: 'token', onclick: () => { if (!done) { built.splice(built.indexOf(x), 1); draw(); } } }, x.t)));
      bank.replaceChildren(...mixed.map((x) => h('button', { type: 'button', className: 'token', disabled: built.includes(x), onclick: () => { if (!done) { built.push(x); draw(); } } }, x.t)));
      check.disabled = built.length !== target.length;
    };
    draw();
    return h('div', {}, ask('این جمله را به انگلیسی بساز'), h('p', { className: 'prompt small' }, fa), line, bank, check);
  },
  type({ w }, api) {
    const hint = w.en.split(' ').map((x) => x[0] + x.slice(1).replace(/[a-z]/gi, '\u2009_')).join('\u2003');
    return typed(api, w.en, 'به انگلیسی بنویس', [h('p', { className: 'prompt' }, w.fa), h('p', { className: 'hint en', dir: 'ltr' }, hint)], () => ({ en: w.en, fa: w.fa }));
  },
  dictation({ en: text, fa }, api) {
    speak(text);
    return typed(api, text, 'هر چه می‌شنوی بنویس', [audio(text, {}, true)], () => ({ en: text, fa }));
  },
  speak(item, api) { return speaking(item, api); },
  grammar({ lesson }, api) {
    api.ready();
    return h('article', { className: 'reading' }, ask(lesson.grammar.title), rich(lesson.grammar.text));
  },
  scene({ lesson }, api) { return scene(lesson, api); },
  culture({ lesson }, api) {
    api.ready();
    const c = lesson.culture, all = c.lines.map((l) => l.en).join(' ');
    return h('article', { className: 'reading culture' }, svg(TILES, 'tiles'), h('p', { className: 'context' }, 'از ایران بگو'),
      h('h2', { className: 'ask', tabIndex: -1 }, c.titleFa), h('p', { className: 'en subtitle', dir: 'ltr' }, c.title), audio(all, {}, true),
      c.lines.map((l) => h('div', { className: 'pairline' }, h('p', { className: 'sentence en', lang: 'en', dir: 'ltr' }, l.en), h('p', { className: 'fa' }, l.fa), audio(l.en))),
      h('p', { className: 'note' }, 'یک بار بلند بخوان، انگار داری برای یک دوست یا مشتری تعریف می‌کنی.'));
  },
};

function typed(api, target, title, top, solution) {
  const input = h('input', { type: 'text', className: 'en', dir: 'ltr', lang: 'en', autocomplete: 'off', autocapitalize: 'off', autocorrect: 'off', spellcheck: false, enterkeyhint: 'done', 'aria-label': 'پاسخ انگلیسی' });
  const form = h('form', { onsubmit: (e) => {
    e.preventDefault(); if (input.disabled || !normalize(input.value)) return;
    const r = checkTyped(input.value, target);
    input.disabled = true; btn.remove(); input.classList.add(r === 'wrong' ? 'wrong' : 'right');
    speak(target); api.answer(r !== 'wrong', { ...solution(), close: r === 'close', override: true });
  } }, input);
  const btn = h('button', { type: 'submit', className: 'primary' }, 'بررسی کن');
  form.append(btn); setTimeout(() => input.focus({ preventScroll: true }), 60);
  return h('div', {}, ask(title), top, form);
}

function speaking({ en: text, fa, who }, api) {
  speak(text, { who });
  const words = h('p', { className: 'sentence en', lang: 'en', dir: 'ltr' }, text);
  const status = h('p', { className: 'status', role: 'status' });
  const area = h('div', { className: 'mic' });
  let tries = 0, busy = null;
  const recognise = () => {
    const b = h('button', { type: 'button', className: 'micbtn', 'aria-label': 'حرف بزن', onclick: async () => {
      if (busy) { busy.stop(); return; }
      b.classList.add('live'); status.textContent = 'گوش می‌دهم…';
      busy = listen((t) => { status.replaceChildren(en(t)); });
      const r = await busy.promise; busy = null; b.classList.remove('live');
      if (!b.isConnected) return;
      if (r.error === 'silent') { status.textContent = 'چیزی نشنیدم. نزدیک‌تر و کمی بلندتر بگو.'; return; }
      if (r.error) {
        status.textContent = r.error === 'denied' ? 'اجازه‌ی میکروفون یا تشخیص گفتار داده نشده است. صدایت را ضبط کن و خودت مقایسه کن.' : 'تشخیص گفتار اینجا کار نمی‌کند. صدایت را ضبط کن و خودت مقایسه کن.';
        fallback(); return;
      }
      tries++;
      const c = compareSpoken(text, r.heard);
      words.replaceChildren(...c.words.flatMap((x) => [h('span', { className: x.ok ? 'ok' : 'miss' }, x.w), ' ']));
      if (c.score >= 0.7) { status.textContent = ''; b.disabled = true; api.answer(true, { note: c.score === 1 ? 'همه‌ی کلمه‌ها روشن بود.' : 'خوب فهمیده شد. کلمه‌های قرمز را یک بار دیگر تمرین کن.' }); }
      else { status.textContent = tries < 3 ? 'کلمه‌های قرمز را نفهمیدم. دوباره بگو.' : 'این جمله سخت است. بعداً دوباره می‌آید.'; api.ready(); }
    } }, icon('mic'));
    area.replaceChildren(b);
  };
  const fallback = () => {
    if (!canRecord()) { area.replaceChildren(h('p', {}, 'جمله را گوش کن و سه بار بلند تکرار کن.')); api.ready(); return; }
    let rec = null;
    const player = h('div', { className: 'compare' });
    const b = h('button', { type: 'button', className: 'micbtn', 'aria-label': 'ضبط صدا', onclick: async () => {
      if (rec) { rec.stop(); return; }
      try { rec = await record(); } catch { status.textContent = 'میکروفون در دسترس نیست. جمله را سه بار بلند تکرار کن.'; area.replaceChildren(); api.ready(); return; }
      b.classList.add('live'); status.textContent = 'در حال ضبط. برای پایان دوباره بزن.';
      const url = await rec.done; rec = null; b.classList.remove('live'); status.textContent = 'اول نمونه، بعد صدای خودت را گوش کن.';
      player.replaceChildren(h('button', { type: 'button', className: 'secondary', onclick: () => new Audio(url).play() }, 'صدای من'),
        h('button', { type: 'button', className: 'secondary', onclick: () => speak(text, { who }) }, 'نمونه'),
        h('button', { type: 'button', className: 'primary', onclick: () => api.answer(true, {}) }, 'شبیه بود'));
      api.ready();
    } }, icon('mic'));
    area.replaceChildren(b, player);
  };
  canRecognize() ? recognise() : fallback();
  return h('div', { className: 'say' }, ask('گوش کن و بلند بگو'), who && svg(avatar(who), 'face big'), words, h('p', { className: 'fa' }, fa), audio(text, { who }), area, status,
    h('button', { type: 'button', className: 'link', onclick: () => api.skipSpeaking() }, 'الان نمی‌توانم حرف بزنم'));
}

function scene(lesson, api) {
  const s = lesson.scene; let i = 0, showFa = true;
  const list = h('ol', { className: 'chat' });
  const people = [...new Set(s.lines.map((l) => l.who))];
  const more = h('button', { type: 'button', className: 'primary', onclick: () => add() }, 'خط بعد');
  const toggle = h('button', { type: 'button', className: 'secondary', 'aria-pressed': 'true', onclick: () => { showFa = !showFa; toggle.setAttribute('aria-pressed', showFa); list.classList.toggle('nofa', !showFa); } }, 'زیرنویس فارسی');
  const add = () => {
    const l = s.lines[i++];
    const li = h('li', { className: people.indexOf(l.who) % 2 ? 'b' : 'a' }, svg(avatar(l.who), 'face'), h('div', {}, h('b', { className: 'en' }, l.who), h('p', { className: 'en', lang: 'en', dir: 'ltr' }, l.en), h('p', { className: 'fa' }, l.fa), audio(l.en, { who: l.who })));
    list.append(li); speak(l.en, { who: l.who });
    li.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    if (i === s.lines.length) { more.remove(); api.ready(); }
  };
  add();
  return h('div', {}, h('p', { className: 'context' }, `فصل ${num(lesson.id[0])}، قسمت ${num(+lesson.id.slice(2))}`), ask(s.titleFa), h('p', { className: 'en subtitle', dir: 'ltr' }, s.title), toggle, list, more);
}
export const render = (item, api) => R[item.t](item, api);
