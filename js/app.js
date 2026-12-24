import { h, en, icon, num, svg } from './dom.js';
import * as L from './logic.js';
import { state, saveFailed, setSetting, finishStation, meet, gradeWord, exportText, importText, reset, toggleFlag, minutesToday } from './store.js';
import { SEASONS, house, landmark, SKY, DEFS, TILES } from './city.js';
import { avatar } from './people.js';
import { SOUNDS } from './sounds.js';
import { speak, stop, listVoices, canSpeak } from './speech.js';
import { audio, example, rich } from './exercises.js';
import { runSession, goalReached, goalText, allowSpeaking } from './session.js';

const root = document.getElementById('app');
const NAMES = ['کلمه‌های تازه', 'کلمه‌های بیشتر', 'دستور و جمله‌سازی', 'سریال و گفت‌وگو', 'آزمون خانه'];
const KIND = { daily: 'زندگی', work: 'کار و مشتری', film: 'فیلم و سریال', review: 'مرور' };
let lessons = [], words = [], byId = new Map(), endSession = null, seasonView = 0;

const go = (hash) => { if (location.hash === hash) route(); else location.hash = hash; };
const current = () => { const i = lessons.findIndex((l) => !L.passed(state, l.id)); return i < 0 ? lessons.length - 1 : i; };
const dueWords = () => L.dueIds(state.cards).map((id) => byId.get(id)).filter(Boolean);
const known = () => Object.keys(state.cards).map((id) => byId.get(id)).filter(Boolean);
const shareOf = (n) => { const ls = lessons.filter((l) => +l.id[0] === n); return ls.length ? ls.reduce((s, l) => s + L.lit(state, l.id), 0) / (ls.length * L.STATIONS) : 0; };
const lessonNo = (id) => `فصل ${num(id[0])}، درس ${num(+id.slice(2))}`;

function page(tab, ...content) {
  const tabs = [['#/', 'home', 'خانه'], ['#/practice', 'practice', 'تمرین'], ['#/cinema', 'cinema', 'سینما'], ['#/words', 'words', 'واژه‌ها'], ['#/settings', 'settings', 'تنظیمات']];
  root.replaceChildren(h('div', { className: `page ${tab}` },
    saveFailed && h('p', { className: 'alert' }, 'پیشرفت ذخیره نمی‌شود. حالت مرور خصوصی را ببند یا کمی از حافظه‌ی دستگاه را خالی کن.'),
    content), h('nav', { 'aria-label': 'بخش‌های برنامه' }, tabs.map(([href, ic, t]) => h('a', { href, 'aria-current': tab === ic ? 'page' : null }, icon(ic), h('span', {}, t)))));
  scrollTo(0, 0);
}

// ---------- Startseite: die Stadt ----------
function home() {
  const cur = current(), l = lessons[cur], due = dueWords().length;
  const n = seasonView || +l.id[0], S = SEASONS[n - 1], st = L.streak(state.days);
  const next = (state.stations[l.id] || []).findIndex((x) => !x), step = L.passed(state, l.id) ? -1 : next < 0 ? 0 : next;
  const list = lessons.filter((x) => +x.id[0] === n);
  const swap = (d) => { seasonView = n + d; home(); };
  page('home',
    h('section', { className: 'sky' }, svg(SKY, 'zagros'), svg(landmark(n, shareOf(n)), 'landmark', S.name),
      h('div', { className: 'hello' }, h('div', {}, h('h1', {}, 'سلام رویا'), h('p', {}, S.name)),
        st > 0 && h('span', { className: 'streak', 'aria-label': `${num(st)} روز پشت سر هم` }, icon('flame'), num(st)))),
    h('section', { className: 'today' },
      step >= 0 ? [h('div', { className: 'upnext' }, svg(house(l.id, state.stations[l.id] || [], true), 'mini'), h('div', {}, h('p', { className: 'context' }, lessonNo(l.id)), h('h2', {}, l.titleFa), h('p', { className: 'context' }, NAMES[step]))),
        h('button', { type: 'button', className: 'primary wide', onclick: () => startStation(l, step) }, state.stations[l.id] || cur ? 'ادامه بده' : 'شروع کن')]
        : h('p', { className: 'alldone' }, 'همه‌ی شهر روشن است. با مرور و سینما روشن نگهش دار.'),
      due > 0 && h('button', { type: 'button', className: 'secondary wide', onclick: startReview }, `مرور ${num(Math.min(due, 20))} کلمه`),
      h('div', { className: 'goal' }, h('progress', { max: state.settings.goal, value: Math.min(minutesToday(), state.settings.goal), 'aria-label': 'هدف امروز' }),
        h('span', {}, goalReached() ? 'هدف امروز انجام شد' : `امروز ${goalText()}`))),
    installHint(),
    h('section', { className: 'town' },
      h('header', {},
        h('button', { type: 'button', className: 'round quiet', disabled: n === 1, 'aria-label': 'فصل قبل', onclick: () => swap(-1) }, icon('prev')),
        h('div', {}, h('h2', {}, `فصل ${num(n)}: ${S.name}`), h('p', {}, S.about, ' ', en(`(${S.level})`))),
        h('button', { type: 'button', className: 'round quiet', disabled: n === 6 || !lessons.some((x) => +x.id[0] === n + 1), 'aria-label': 'فصل بعد', onclick: () => swap(1) }, icon('next'))),
      h('ol', { className: 'street' }, list.map((x) => {
        const i = lessons.indexOf(x), open = L.isOpen(state, lessons, i), lit = L.lit(state, x.id);
        return h('li', { className: i === cur ? 'now' : '' }, h('a', { href: `#/lesson/${x.id}`, 'aria-label': `درس ${num(+x.id.slice(2))}: ${x.titleFa}، ${open ? `${num(lit)} از ۵ پنجره روشن` : 'هنوز بسته'}` },
          svg(house(x.id, state.stations[x.id] || [], open), open ? '' : 'shut'), h('span', {}, num(+x.id.slice(2)))));
      }))));
}
const isIOS = /iPhone|iPad/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const installed = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone;
function installHint(force) {
  if (installed() || (!force && (!isIOS || state.settings.hintSeen))) return null;
  return h('aside', { className: 'hint-box' }, h('p', {}, isIOS ? 'برنامه را روی آیفون نصب کن تا پیشرفتت پاک نشود: در سافاری دکمه‌ی «هم‌رسانی» را بزن و «افزودن به صفحه‌ی اصلی» (Add to Home Screen) را انتخاب کن.' : 'برای نصب روی کامپیوتر: در کروم یا اج روی نشان نصب در نوار آدرس بزن. در سافاری مک: منوی File و بعد Add to Dock.'),
    !force && h('button', { type: 'button', className: 'link', onclick: () => { setSetting('hintSeen', true); home(); } }, 'فهمیدم'));
}

function lessonPage(id) {
  const i = lessons.findIndex((l) => l.id === id), l = lessons[i];
  if (!l) return go('#/');
  const st = state.stations[id] || [], open = L.isOpen(state, lessons, i), next = [0, 1, 2, 3, 4].find((k) => !st[k]);
  page('home', h('a', { className: 'back', href: '#/' }, 'برگشت به شهر'),
    h('section', { className: 'lesson' }, svg(SKY, 'zagros'), svg(house(id, st, open), 'bighouse'),
      h('div', {}, h('p', { className: 'context' }, `${lessonNo(id)}، ${KIND[l.kind]}`), h('h1', {}, l.titleFa), h('p', { className: 'en subtitle', dir: 'ltr' }, l.title))),
    !open && h('p', { className: 'alert soft' }, 'این خانه هنوز بسته است. آزمون درس قبلی را بگذران تا باز شود.'),
    h('ol', { className: 'stations' }, NAMES.map((t, n) => h('li', {}, h('button', { type: 'button', disabled: !open, className: st[n] ? 'done' : n === next ? 'next' : '', onclick: () => startStation(l, n) },
      h('i', { className: 'pane' }), h('span', {}, t, h('small', {}, [`۱۰ کلمه با مثال و صدا`, `۱۰ کلمه‌ی دیگر`, l.grammar.title, l.scene.titleFa, 'با ۸۰٪ جواب درست، خانه‌ی بعدی باز می‌شود'][n])), st[n] ? icon('check') : open ? '' : icon('lock'))))),
    open && !st[4] && h('p', { className: 'note' }, 'این درس را بلدی؟ مستقیم سراغ آزمون برو.'),
    h('details', {}, h('summary', {}, 'کلمه‌های این درس'), l.words.map(wordRow)));
}

// ---------- Uebungsrunden ----------
function session(opts) {
  endSession?.(); history.pushState(null, '', '#/go');
  endSession = runSession(root, { onClose: () => leave(opts.back || '#/'), ...opts });
}
function leave(hash) { endSession?.(); endSession = null; history.replaceState(null, '', hash); route(); }
function startStation(l, n) {
  allowSpeaking();
  session({
    items: L.buildStation(l, n), test: n === 4, back: `#/lesson/${l.id}`,
    onFinish: (r) => {
      const before = L.passed(state, l.id), ok = n !== 4 || r.right / r.graded >= 0.8;
      const old = [...(state.stations[l.id] || [])];
      const fresh = ok && finishStation(l.id, n);
      if (ok && n === 4 && !before) l.words.forEach((w) => { if (!state.cards[w.id]) { meet(w.id); gradeWord(w.id, true); } });
      const i = lessons.indexOf(l), nextStep = [0, 1, 2, 3, 4].find((k) => !(state.stations[l.id] || [])[k]);
      const season = +l.id[0], whole = fresh && shareOf(season) === 1;
      result({
        title: whole ? `${SEASONS[season - 1].name} روشن شد!` : !ok ? r.right / r.graded >= 0.6 ? 'هنوز نه، ولی نزدیکی' : 'این درس کمی تمرین بیشتر می‌خواهد' : L.lit(state, l.id) === 5 && fresh ? 'همه‌ی خانه روشن شد!' : fresh ? 'یک پنجره روشن شد' : 'خوب مرور کردی',
        text: n === 4 ? `${num(r.right)} جواب درست از ${num(r.graded)}${ok ? '' : '. برای گذراندن آزمون ۸۰٪ لازم است.'}` : `امروز ${goalText()}`,
        art: whole ? h('div', { className: 'finale' }, svg(SKY, 'zagros'), svg(landmark(season, 1), 'landmark')) : lightUp(l.id, old, state.stations[l.id] || [], n), missed: r.missed,
        actions: !ok ? [['دوباره آزمون بده', () => startStation(l, 4)], ['برگشت به درس', () => leave(`#/lesson/${l.id}`)]]
          : nextStep !== undefined ? [[`بعدی: ${NAMES[nextStep]}`, () => startStation(l, nextStep)], ['برگشت به شهر', () => leave('#/')]]
            : i + 1 < lessons.length ? [['خانه‌ی بعدی', () => { seasonView = 0; leave(`#/lesson/${lessons[i + 1].id}`); }], ['برگشت به شهر', () => { seasonView = 0; leave('#/'); }]] : [['برگشت به شهر', () => leave('#/')]],
      });
    },
  });
}
function lightUp(id, old, now, n) {
  const el = svg(house(id, old, true), 'bighouse');
  if (now[n] && !old[n]) requestAnimationFrame(() => setTimeout(() => el.querySelector(`[data-i="${n}"]`)?.classList.add('on', 'fresh') || el.querySelector(`[data-h="${n}"]`)?.classList.add('on'), 350));
  return el;
}
function result({ title, text, art, missed = [], actions }) {
  endSession?.(); endSession = null; stop();
  root.replaceChildren(h('main', { className: 'result' }, art, h('h1', {}, title), h('p', {}, text),
    missed.length > 0 && h('details', { open: missed.length <= 5 }, h('summary', {}, 'این کلمه‌ها زودتر دوباره می‌آیند'), missed.map(wordRow)),
    actions.map(([t, fn], i) => h('button', { type: 'button', className: i ? 'secondary wide' : 'primary wide', onclick: fn }, t))));
  scrollTo(0, 0);
}
function simple(items, title, back = '#/practice') {
  if (!items.length) return;
  allowSpeaking();
  session({ items, back, onFinish: (r) => result({ title, text: r.graded ? `${num(r.right)} جواب درست از ${num(r.graded)}. امروز ${goalText()}.` : `امروز ${goalText()}`, missed: r.missed, actions: [['پایان', () => leave(back)]] }) });
}
function startReview() {
  const list = dueWords().slice(0, 20);
  simple(list.map((w) => L.reviewExercise(w, state.cards[w.id], byLesson(w))), 'مرور تمام شد', '#/');
}
const byLesson = (w) => lessons.find((l) => l.id === w.lesson).words;

// ---------- Uebungsbereich ----------
function practicePage() {
  const k = known(), due = dueWords().length, weak = k.filter((w) => state.cards[w.id].bad > 0 && state.cards[w.id].s < 4);
  const work = k.filter((w) => w.kind === 'work'), enough = k.length >= 8;
  const card = (ic, hue, t, d, fn, on = enough) => h('button', { type: 'button', className: 'drillcard', disabled: !on, onclick: fn }, h('i', { className: 'chip', style: `--hue:${hue}` }, icon(ic)), h('strong', {}, t), h('span', {}, d));
  const mode = (m, pool = k) => () => simple(L.practice(m, pool, state.cards), 'تمرین تمام شد');
  page('practice', h('h1', {}, 'تمرین'),
    !enough && h('p', { className: 'alert soft' }, 'تمرین‌ها با کلمه‌هایی ساخته می‌شوند که یاد گرفته‌ای. اول درس یک را شروع کن. آزمایشگاه صدا از همین حالا باز است.'),
    h('div', { className: 'cards' },
      card('practice', '#0b7a7c', 'مرور امروز', due ? `${num(due)} کلمه منتظرند` : 'امروز چیزی برای مرور نمانده', startReview, due > 0),
      card('bolt', '#5b4a94', 'پنج دقیقه‌ی قاطی', 'از همه‌چیز کمی', mode('mix')),
      card('ear', '#2f55a4', 'گوش‌دادن', 'دیکته و تشخیص کلمه', mode('listen')),
      card('mic', '#a83a55', 'حرف‌زدن', 'بشنو، بگو، مقایسه کن', mode('speak')),
      card('link', '#0b7a7c', 'وصل‌کردن', 'جفت‌های کلمه و معنی', mode('pairs')),
      card('blocks', '#7d5a4c', 'جمله‌سازی', 'کلمه‌ها را بچین یا پیدا کن', mode('order')),
      card('pen', '#2f55a4', 'نوشتن', 'از فارسی به انگلیسی', mode('type')),
      card('target', '#a83a55', 'اشتباه‌های من', weak.length ? `${num(weak.length)} کلمه‌ی سخت` : 'هنوز کلمه‌ی سختی نداری', mode('mix', weak.length >= 4 ? weak : [...weak, ...k.slice(0, 8)]), weak.length > 0 && enough),
      card('case', '#26324f', 'انگلیسی برای مشتری', work.length >= 8 ? 'فقط کلمه‌ها و جمله‌های کاری' : 'بعد از اولین درس‌های کاری باز می‌شود', () => simple([...L.practice('speak', work, state.cards, Math.random, 5), ...L.practice('mix', work, state.cards, Math.random, 7)], 'تمرین کاری تمام شد'), work.length >= 8)),
    h('h2', {}, 'آزمایشگاه صدا'), h('p', { className: 'note' }, 'صداهایی که در فارسی نیستند یا فرق دارند.'),
    h('div', { className: 'cards' }, SOUNDS.map((s) => h('a', { className: 'drillcard', href: `#/sound/${s.id}` }, h('i', { className: 'chip', style: '--hue:#5b4a94' }, icon('wave')), h('strong', {}, s.title), h('span', { className: 'en', dir: 'ltr' }, s.pairs.slice(0, 2).map((p) => p.join(' / ')).join(', '))))));
}
function soundPage(id) {
  const s = SOUNDS.find((x) => x.id === id); if (!s) return go('#/practice');
  const say = (s.say || s.pairs.flat()).map((t) => ({ t: 'speak', en: t, fa: '' }));
  page('practice', h('a', { className: 'back', href: '#/practice' }, 'برگشت به تمرین'), h('h1', {}, s.title), h('p', { className: 'lead' }, s.tip),
    h('table', { className: 'soundtable', dir: 'ltr' }, s.pairs.map((p) => h('tr', {}, p.map((w) => h('td', {}, en(w), audio(w)))))),
    s.say && h('div', { className: 'soundtable', dir: 'ltr' }, s.say.map((w) => h('span', { className: 'saychip' }, en(w), audio(w)))),
    h('button', { type: 'button', className: 'primary wide', onclick: () => simple(L.shuffle([...s.pairs, ...s.pairs]).map((pair) => ({ t: 'minimal', pair, play: Math.random() < 0.5 ? 0 : 1 })), 'گوشت تیزتر شد', `#/sound/${id}`) }, 'گوش بده و تشخیص بده'),
    h('button', { type: 'button', className: 'secondary wide', onclick: () => simple(say.slice(0, 8), 'خوب تمرین کردی', `#/sound/${id}`) }, 'بگو و تمرین کن'));
}

// ---------- Kino ----------
const GUIDE = [
  ['فصل ۱ و ۲', 'کارتون‌های کودکانه با گفتار آرام، مثل Peppa Pig. زیرنویس فارسی اشکالی ندارد؛ هدف عادت گوش است.'],
  ['فصل ۳', 'یک قسمت آشنا را که قبلاً دیده‌ای، با زیرنویس انگلیسی ببین. سریال‌های خانوادگی و کوتاه مثل Friends برای شروع خوب‌اند.'],
  ['فصل ۴ و ۵', 'زیرنویس انگلیسی را نگه دار. هر صحنه را یک بار بدون توقف و یک بار با توقف ببین و پنج عبارت بنویس.'],
  ['فصل ۶', 'ده دقیقه‌ی اول را بدون زیرنویس ببین، بعد زیرنویس انگلیسی را روشن کن. لازم نیست همه‌ی کلمه‌ها را بفهمی.'],
];
function cinema() {
  const seen = (l) => (state.stations[l.id] || [])[3];
  page('cinema', h('h1', {}, 'سینما'), h('section', { className: 'poster' }, svg(SKY, 'zagros'), svg(landmark(6, 1), 'landmark'), h('div', { className: 'blurb' }, h('h2', { className: 'en', dir: 'ltr' }, 'The Lights of Rosewood Street'), h('p', {}, 'مینا از کرمانشاه به شهری تازه می‌آید، به خیابانی که چراغ‌هایش سال‌هاست خاموش است.'))),
    h('ul', { className: 'cast' }, [['Mina', 'مینا'], ['Jack', 'جک'], ['Olivia', 'اولیویا'], ['Leo', 'لئو'], ['Grace', 'گریس'], ['Mr. Bennett', 'آقای بنت'], ['Mrs. Finch', 'خانم فینچ'], ['Sahar', 'سحر']].map(([k, f]) => h('li', {}, svg(avatar(k), 'face'), f))),
    SEASONS.map((S) => { const ls = lessons.filter((l) => +l.id[0] === S.n); return ls.length > 0 && h('details', { open: S.n === +lessons[current()].id[0] }, h('summary', {}, `فصل ${num(S.n)}`), h('ol', { className: 'episodes' }, ls.map((l) => {
      const open = L.isOpen(state, lessons, lessons.indexOf(l));
      return h('li', {}, open ? h('a', { href: `#/watch/${l.id}` }, h('b', {}, num(+l.id.slice(2))), h('span', {}, l.scene.titleFa, h('small', { className: 'en', dir: 'ltr' }, l.scene.title)), seen(l) ? icon('check') : '') : h('span', { className: 'closed' }, h('b', {}, num(+l.id.slice(2))), h('span', {}, 'با درس بعدی باز می‌شود'), icon('lock')));
    }))); }),
    svg(TILES, 'tiles'), h('h2', {}, 'فیلم و سریال واقعی'), h('p', { className: 'note' }, 'هر هفته یک بار، حتی فقط ده دقیقه. کار با سه مرحله است: اول با زیرنویس فارسی، بعد انگلیسی، بعد بدون زیرنویس.'),
    h('dl', { className: 'guide' }, GUIDE.map(([a, b]) => [h('dt', {}, a), h('dd', {}, b)])));
}
function watch(id) {
  const i = lessons.findIndex((l) => l.id === id), l = lessons[i];
  if (!l || !L.isOpen(state, lessons, i)) return go('#/cinema');
  const cast = [...new Set(l.scene.lines.map((x) => x.who))];
  let k = 0, playing = false, token = 0, sub = state.settings.sub || 'both';
  const who = h('b', { className: 'en' }), enL = h('p', { className: 'en line', dir: 'ltr', lang: 'en' }), faL = h('p', { className: 'fa line' });
  const actors = h('div', { className: 'actors' });
  const stage = h('div', { className: 'stage' }, svg(SKY, 'zagros'), svg(landmark(+id[0], 0.4), 'landmark'), actors, h('i', { className: 'curtain start' }), h('i', { className: 'curtain end' }), h('div', { className: 'subs', 'aria-live': 'off' }, who, enL, faL));
  const pos = h('progress', { max: l.scene.lines.length, value: 0, 'aria-label': 'پیشرفت قسمت' });
  const show = () => { const x = l.scene.lines[k]; const other = [...l.scene.lines.slice(0, k).reverse(), ...l.scene.lines.slice(k)].find((y) => y.who !== x.who)?.who; const pair = [x.who, other].filter(Boolean).sort((a, b) => cast.indexOf(a) - cast.indexOf(b)); actors.replaceChildren(...pair.map((nm) => svg(avatar(nm), nm === x.who ? 'face on' : 'face'))); who.textContent = x.who; enL.textContent = sub === 'none' ? '' : x.en; faL.textContent = sub === 'both' ? x.fa : ''; pos.value = k + 1; };
  const playFrom = async () => {
    const mine = ++token; playing = true; btn.textContent = 'مکث';
    while (mine === token && k < l.scene.lines.length) {
      show(); const x = l.scene.lines[k];
      await speak(x.en, { who: x.who }); if (mine !== token || !stage.isConnected) return;
      await new Promise((r) => setTimeout(r, canSpeak() ? 450 : 2500)); if (mine !== token) return;
      if (k === l.scene.lines.length - 1) break; k++;
    }
    if (mine === token) { playing = false; k = 0; btn.textContent = 'دوباره ببین'; }
  };
  const pause = () => { token++; playing = false; stop(); btn.textContent = 'پخش'; };
  const btn = h('button', { type: 'button', className: 'primary', onclick: () => (playing ? pause() : playFrom()) }, 'پخش');
  const step = (d) => { pause(); k = Math.max(0, Math.min(l.scene.lines.length - 1, k + d)); show(); speak(l.scene.lines[k].en, { who: l.scene.lines[k].who }); };
  const modes = h('div', { className: 'segments', role: 'group', 'aria-label': 'زیرنویس' }, [['both', 'هر دو زبان'], ['en', 'فقط انگلیسی'], ['none', 'بدون زیرنویس']].map(([v, t]) => h('button', { type: 'button', 'aria-pressed': String(v === sub), onclick: (e) => { sub = v; setSetting('sub', v); modes.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === e.currentTarget))); show(); } }, t)));
  endSession = () => { token++; stop(); };
  page('cinema', h('a', { className: 'back', href: '#/cinema' }, 'برگشت به سینما'), h('h1', {}, l.scene.titleFa), h('p', { className: 'en subtitle', dir: 'ltr' }, l.scene.title), stage, pos,
    h('div', { className: 'controls' }, h('button', { type: 'button', className: 'secondary', onclick: () => step(-1) }, 'خط قبل'), btn, h('button', { type: 'button', className: 'secondary', onclick: () => step(1) }, 'خط بعد')), modes);
  show();
}

// ---------- Woerter ----------
function wordRow(w) {
  const c = state.cards[w.id];
  return h('details', { className: 'word' }, h('summary', {}, en(w.en, 'w'), h('span', {}, w.fa), h('i', { className: 'level', 'aria-label': c ? `مرحله‌ی ${num(c.s)} از ۷` : 'هنوز یاد نگرفته', style: `--s:${c ? c.s / 7 : 0}` })),
    h('div', { className: 'usage' }, example(w.ex), h('p', { className: 'fa' }, w.exFa), audio(w.en), h('p', { className: 'note' }, lessonNo(w.lesson))));
}
function wordsPage() {
  let q = '', filter = known().length ? 'known' : 'all', limit = 50;
  const list = h('div', {}), info = h('p', { className: 'note', role: 'status' });
  const draw = () => {
    const s = q.trim().toLowerCase().replace(/ي/g, 'ی').replace(/ك/g, 'ک');
    const hit = words.filter((w) => (s || filter === 'all' || (state.cards[w.id] && (filter === 'known' || (state.cards[w.id].bad > 0 && state.cards[w.id].s < 4)))) && (!s || w.en.toLowerCase().includes(s) || w.fa.includes(s)));
    if (s) hit.sort((a, b) => Number(b.en.toLowerCase().startsWith(s)) - Number(a.en.toLowerCase().startsWith(s)));
    info.textContent = hit.length ? `${num(hit.length)} کلمه` : s ? 'چیزی پیدا نشد. املای دیگری را امتحان کن.' : 'اینجا هنوز خالی است. با درس اول پر می‌شود.';
    list.replaceChildren(...hit.slice(0, limit).map(wordRow), hit.length > limit ? h('button', { type: 'button', className: 'secondary wide', onclick: () => { limit += 100; draw(); } }, 'بیشتر') : '');
  };
  const seg = h('div', { className: 'segments' }, [['known', 'یادگرفته'], ['hard', 'سخت'], ['all', 'همه']].map(([v, t]) => h('button', { type: 'button', 'aria-pressed': String(v === filter), onclick: (e) => { filter = v; limit = 50; seg.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === e.currentTarget))); draw(); } }, t)));
  page('words', h('h1', {}, 'واژه‌ها'), h('p', { className: 'lead' }, `${num(known().length)} کلمه از ${num(words.length)} کلمه را شروع کرده‌ای و ${num(known().filter((w) => state.cards[w.id].s >= 4).length)} کلمه خوب جا افتاده است.`),
    h('input', { type: 'search', className: 'search', placeholder: 'جست‌وجو به فارسی یا انگلیسی', 'aria-label': 'جست‌وجوی کلمه', dir: 'auto', oninput: (e) => { q = e.target.value; limit = 50; draw(); } }), seg, info, list);
  draw();
}

// ---------- Einstellungen ----------
function settingsPage() {
  const S = state.settings, msg = h('p', { className: 'status', role: 'status' });
  const seg = (key, opts) => { const g = h('div', { className: 'segments' }, opts.map(([v, t]) => h('button', { type: 'button', 'aria-pressed': String(S[key] === v), onclick: (e) => { setSetting(key, v); g.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === e.currentTarget))); if (key === 'rate') speak('This is how fast I speak.'); } }, t))); return g; };
  const voices = listVoices();
  const save = async () => {
    const file = new File([exportText()], `roya-english-${L.dayKey()}.json`, { type: 'application/json' });
    if (isIOS && navigator.canShare?.({ files: [file] })) { try { await navigator.share({ files: [file] }); } catch { /* abgebrochen */ } return; }
    const a = h('a', { href: URL.createObjectURL(file), download: file.name }); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    msg.textContent = 'فایل ذخیره شد.';
  };
  const load = h('input', { type: 'file', accept: '.json,application/json', hidden: true, onchange: async () => {
    const f = load.files[0]; if (!f) return;
    try { importText(await f.text()); msg.textContent = 'پیشرفت دو دستگاه با هم یکی شد.'; } catch { msg.textContent = 'این فایل، فایل پشتیبان این برنامه نیست. فایلی را انتخاب کن که نامش با roya-english شروع می‌شود.'; }
    load.value = '';
  } });
  let armed = false;
  const wipe = h('button', { type: 'button', className: 'link danger', onclick: () => { if (!armed) { armed = true; wipe.textContent = 'مطمئنی؟ همه‌ی پیشرفت پاک می‌شود. برای پاک‌کردن دوباره بزن.'; } else { reset(); go('#/'); } } }, 'پاک‌کردن پیشرفت و شروع از اول');
  page('settings', h('h1', {}, 'تنظیمات'),
    h('section', {}, h('h2', {}, 'هدف هر روز'), seg('goal', [[5, '۵ دقیقه'], [10, '۱۰ دقیقه'], [20, '۲۰ دقیقه'], [30, '۳۰ دقیقه']])),
    h('section', {}, h('h2', {}, 'سرعت صدا'), seg('rate', [[0.75, 'آرام'], [0.9, 'متوسط'], [1, 'طبیعی']]),
      voices.length ? h('label', {}, 'صدای گوینده', h('select', { dir: 'ltr', onchange: (e) => { setSetting('voice', e.target.value); speak('Hello! Nice to meet you.'); } }, voices.map((v) => h('option', { value: v.voiceURI, selected: v.voiceURI === S.voice }, v.name)))) : h('p', { className: 'alert soft' }, 'روی این دستگاه صدای انگلیسی پیدا نشد. در تنظیمات دستگاه، بخش گفتار، یک صدای English (US) اضافه کن.')),
    h('section', {}, h('h2', {}, 'چند دستگاه'), h('p', {}, 'پیشرفت روی هر دستگاه جدا ذخیره می‌شود. از یکی فایل پشتیبان بگیر و در دیگری باز کن؛ هر دو با هم یکی می‌شوند و چیزی از بین نمی‌رود.'),
      h('div', { className: 'controls' }, h('button', { type: 'button', className: 'primary', onclick: save }, 'گرفتن فایل پشتیبان'), h('button', { type: 'button', className: 'secondary', onclick: () => load.click() }, 'بازکردن فایل'), load), msg),
    h('section', {}, h('h2', {}, 'درس‌ها'), h('label', { className: 'check' }, h('input', { type: 'checkbox', checked: S.unlockAll, onchange: (e) => setSetting('unlockAll', e.target.checked) }), 'همه‌ی درس‌ها باز باشند'),
      h('a', { href: '#/proof/1-01' }, 'بازبینی متن‌های فارسی')),
    h('section', {}, h('h2', {}, 'نصب و حریم خصوصی'), installHint(true) || h('p', {}, 'برنامه نصب است.'), h('p', {}, 'پیشرفتت فقط روی همین دستگاه می‌ماند. برای تمرین حرف‌زدن، ممکن است مرورگر صدایت را برای تبدیل به متن به سرویس سازنده‌اش (اپل، گوگل یا مایکروسافت) بفرستد.')),
    wipe);
}

// ---------- Korrekturansicht fuer Muttersprachler ----------
function proof(id) {
  const i = Math.max(0, lessons.findIndex((l) => l.id === id)), l = lessons[i];
  const row = (key, a, b) => h('label', { className: 'proof' }, h('input', { type: 'checkbox', checked: !!state.flags[key], onchange: () => { toggleFlag(key); count(); } }), h('span', { className: 'en', dir: 'ltr' }, a), h('span', {}, b));
  const out = h('p', { className: 'status', role: 'status' }), copy = h('button', { type: 'button', className: 'secondary', onclick: async () => { try { await navigator.clipboard.writeText(Object.keys(state.flags).join('\n')); out.textContent = 'کپی شد.'; } catch { out.textContent = Object.keys(state.flags).join(' | '); } } });
  const count = () => { copy.textContent = `کپی فهرست علامت‌ها (${num(Object.keys(state.flags).length)})`; };
  count();
  page('settings', h('a', { className: 'back', href: '#/settings' }, 'برگشت به تنظیمات'), h('h1', {}, 'بازبینی متن‌ها'), h('p', { className: 'lead' }, 'کنار هر جمله‌ای که طبیعی نیست علامت بزن و در پایان فهرست را بفرست.'),
    h('div', { className: 'controls' }, h('select', { 'aria-label': 'درس', onchange: (e) => go(`#/proof/${e.target.value}`) }, lessons.map((x) => h('option', { value: x.id, selected: x === l }, `${x.id} ${x.titleFa}`))), copy), out,
    h('h2', {}, l.titleFa), l.words.flatMap((w) => [row(`${w.id}`, w.en, w.fa), row(`${w.id}:مثال`, L.plain(w.ex), w.exFa)]),
    h('h2', {}, l.grammar.title), h('div', { className: 'reading' }, rich(l.grammar.text)), l.drill.map((d, k) => row(`${l.id}:تمرین ${k + 1}`, d.q.replace('___', `[${d.options[0]}]`), d.why)),
    h('h2', {}, l.scene.titleFa), l.scene.lines.map((x, k) => row(`${l.id}:سریال ${k + 1}`, `${x.who}: ${x.en}`, x.fa)),
    h('h2', {}, l.culture.titleFa), l.culture.lines.map((x, k) => row(`${l.id}:فرهنگ ${k + 1}`, x.en, x.fa)));
}

function route() {
  endSession?.(); endSession = null; stop();
  const [, name, arg] = location.hash.split('/');
  ({ lesson: () => lessonPage(arg), practice: practicePage, sound: () => soundPage(arg), cinema, watch: () => watch(arg), words: wordsPage, settings: settingsPage, proof: () => proof(arg) }[name] || home)();
}

async function start() {
  document.body.prepend(svg(DEFS));
  try {
    const r = await fetch('content/course.json');
    if (!r.ok) throw new Error(r.status);
    lessons = await r.json();
  } catch {
    root.replaceChildren(h('main', { className: 'result' }, h('h1', {}, 'درس‌ها باز نشدند'), h('p', {}, 'اینترنت را وصل کن و دوباره امتحان کن. بعد از بار اول، برنامه بدون اینترنت هم کار می‌کند.'), h('button', { type: 'button', className: 'primary wide', onclick: () => location.reload() }, 'دوباره امتحان کن')));
    return;
  }
  for (const l of lessons) for (const w of l.words) {
    w.id = `${l.id}:${w.en.toLowerCase()}`; w.lesson = l.id; w.kind = l.kind; words.push(w); byId.set(w.id, w);
  }
  addEventListener('hashchange', route); addEventListener('popstate', () => { if (endSession && location.hash !== '#/go') route(); });
  route();
  navigator.storage?.persist?.();
  if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(() => {});
}
start();
