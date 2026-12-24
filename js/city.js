// Die Stadt: Haeuser (5 Fenster = 5 Stationen) und Wahrzeichen aus Kermanshah.
// Bernstein bedeutet in der ganzen App immer: gelernt.
export const SEASONS = [
  { n: 1, name: 'بازار کرمانشاه', level: 'A1', about: 'قدم‌های اول: سلام، خانواده، خانه، خرید' },
  { n: 2, name: 'تکیه‌ی معاون‌الملک', level: 'A2', about: 'زندگی روزمره و روزهای اول کار' },
  { n: 3, name: 'طاق‌بستان', level: 'A2 – B1', about: 'تعریف‌کردن، نظر دادن، جلسه با مشتری' },
  { n: 4, name: 'بیستون', level: 'B1', about: 'مذاکره، معما، شوخی و گفت‌وگوی طولانی' },
  { n: 5, name: 'معبد آناهیتا', level: 'B1 – B2', about: 'احساسات، اصطلاح‌ها و گفتار سریع' },
  { n: 6, name: 'سینما آرورا', level: 'B2', about: 'زبان فیلم و سریال، سخنرانی، عامیانه' },
];
const seed = (s) => { let x = 7; for (const c of s) x = (x * 31 + c.charCodeAt(0)) >>> 0; return () => ((x = (x * 1103515245 + 12345) >>> 0) / 2 ** 32); };
const WALLS = ['#3a5a80', '#45658a', '#33567a', '#4b6385', '#3d6178'];

export function house(id, windows, open) {
  const r = seed(id), h = 62 + Math.floor(r() * 26), top = 118 - h, wall = WALLS[Math.floor(r() * WALLS.length)], roof = Math.floor(r() * 5);
  const roofs = [
    `<path d="M4 ${top}h56v-4h-56z" fill="#28415f"/>`,
    `<path d="M2 ${top}L32 ${top - 22}L62 ${top}z" fill="#28415f"/>`,
    `<path d="M12 ${top}a20 19 0 0 1 40 0z" fill="#2b7f8c"/><path d="M32 ${top - 19}v-7" stroke="#2b7f8c" stroke-width="2"/>`,
    `<path d="M4 ${top}h56v-4h-56z" fill="#28415f"/><path d="M36 ${top - 4}v-24h16v24z" fill="${wall}"/><path d="M39 ${top - 24}v12M44 ${top - 24}v12M49 ${top - 24}v12" stroke="#1b2f49" stroke-width="2"/>`,
    `<path d="M4 ${top}v-7h9v7h9v-7h9v7h9v-7h9v7h11v-5z" fill="${wall}"/>`,
  ][roof];
  const gap = (h - 34) / 2, y1 = top + 9, y2 = y1 + gap + 4;
  const spots = [[13, y1], [38, y1], [13, y2], [38, y2], [26, 98]];
  const win = spots.map(([x, y], i) => {
    const on = windows[i];
    const d = i === 4 ? `M${x} 118v-13a6 6 0 0 1 12 0v13z` : `M${x} ${y + 15}v-9a6.500 6.500 0 0 1 13 0v9z`;
    return `<path class="win${on ? ' on' : ''}" data-i="${i}" d="${d}"/>`;
  }).join('');
  return `<svg viewBox="0 0 64 124" class="${open ? '' : 'shut'}"><path d="M6 ${top}h52v${h}h-52z" fill="${wall}"/>${roofs}${win}</svg>`;
}

const arch = (x, y, w, h) => `M${x} ${y + h}V${y + w * 0.55}Q${x} ${y + w * 0.12} ${x + w / 2} ${y}Q${x + w} ${y + w * 0.12} ${x + w} ${y + w * 0.55}V${y + h}z`;
const LM = {
  1: { // Basar: Gewoelbe mit Lampen
    body: `<path d="M40 160V84q30-30 60 0q30-34 60 0q20-40 40 0q30-34 60 0q30-30 60 0v76z" fill="#4a6284"/>`,
    light: [0, 1, 2, 3, 4].map((i) => `<path d="${arch(50 + i * 54, 96, 40, 64)}"/>`).join(''),
    detail: [0, 1, 2, 3, 4].map((i) => `<path d="M${70 + i * 54} 97v20" stroke="#17304d" stroke-width="1.500"/><circle cx="${70 + i * 54}" cy="121" r="5" fill="#c8324f"/>`).join(''),
  },
  2: { // Tekyeh: Fliesenfassade mit drei Boegen
    body: `<path d="M50 160V78h70V56h120v22h70v82z" fill="#2b7f8c"/><path d="M150 56a30 27 0 0 1 60 0z" fill="#3a5a80"/><path d="M180 29v-10" stroke="#3a5a80" stroke-width="3"/>`,
    light: `<path d="${arch(150, 78, 60, 82)}"/><path d="${arch(68, 98, 36, 62)}"/><path d="${arch(256, 98, 36, 62)}"/>`,
    detail: [...Array(13)].map((_, i) => `<path d="M${62 + i * 19.6} ${i > 2 && i < 10 ? 62 : 84}l6 6-6 6-6-6z" fill="${['#f0a9b8', '#e9eef5', '#2f55a4'][i % 3]}"/>`).join(''),
  },
  3: { // Taq-e Bostan: zwei Iwane im Fels, davor der Teich
    body: `<path d="M20 140L46 70l30-22 38-28 44 12 36-20 52 26 30 34 34 20 10 48z" fill="#4a5f7d"/><path d="M76 48l14 40M158 32l-6 24M246 38l12 44" stroke="#3a4d69" stroke-width="3" fill="none"/><path d="M0 140h360v30H0z" fill="#1c5a72"/>`,
    light: `<path d="${arch(128, 62, 74, 78)}"/><path d="${arch(222, 92, 40, 48)}"/><path d="M134 146h62M140 153h50M228 146h30M232 153h22" stroke="#ffb938" stroke-width="2.500" stroke-linecap="round"/>`,
    detail: `<path d="M150 140v-17q0-6 7-6l4-8q4-3 7 1l3 8 8 2v20z" fill="#33465f"/><circle cx="164" cy="104" r="4" fill="#33465f"/><path d="M233 140v-20h5v20M245 140v-20h5v20" stroke="#33465f" stroke-width="4"/>`,
  },
  4: { // Bisotun: Steilwand mit Relief
    body: `<path d="M10 160L60 92l34-16 30-52 30-14 26 6 22-10 40 60 34 24 26 34 34 36z" fill="#4a5f7d"/><path d="M124 24l-8 60 14 40M202 6l4 50 18 40M154 10l4 28" stroke="#3a4d69" stroke-width="3" fill="none"/>`,
    light: `<path d="M136 62h76v38h-76z"/>`,
    detail: `<g fill="#33465f"><path d="M144 97v-20h7v20z"/><circle cx="147.500" cy="73" r="3.500"/><path d="M155 97v-16h5v16z"/><circle cx="157.500" cy="77" r="3"/>${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M${167 + i * 7} 97v-12h4v12z"/><circle cx="${169 + i * 7}" cy="81.500" r="2.300"/>`).join('')}<path d="M168 73q10-9 20 0l8-3-8 7q-10 4-20 0l-8-3z"/></g>`,
  },
  5: { // Anahita-Tempel: Terrasse mit Saeulen
    body: `<path d="M30 160v-20h20v-14h260v14h20v20z" fill="#4a5f7d"/><path d="M50 132h260M30 148h300" stroke="#3a4d69" stroke-width="2"/>`,
    light: [0, 1, 2, 3, 4, 5, 6].map((i) => `<path d="M${64 + i * 36} 126V${[66, 52, 52, 80, 52, 52, 72][i]}h16V126z"/>`).join(''),
    detail: `<path d="M94 52h68M202 52h68" stroke="#6d87a8" stroke-width="7"/>`,
  },
  6: { // Kino Aurora
    body: `<path d="M70 160V60h50V34h120v26h50v100z" fill="#4b4a7a"/><path d="M60 100h240v20H60z" fill="#c8324f"/><path d="M164 34V8h32v26z" fill="#c8324f"/>`,
    light: `<path d="M128 44h104v48H128z"/><path d="M142 160v-34h34v34zM184 160v-34h34v34zM84 72h22v20H84zM254 72h22v20h-22z"/><g>${[...Array(13)].map((_, i) => `<circle cx="${69 + i * 18.5}" cy="110" r="3.200"/>`).join('')}</g>`,
    detail: `<text x="180" y="75" text-anchor="middle" font-family="Atkinson, sans-serif" font-weight="700" font-size="21" fill="#17304d">AURORA</text>`,
  },
};
/** share: 0..1, Anteil der erleuchteten Fenster dieser Staffel */
export function landmark(n, share) {
  const m = LM[n];
  return `<svg viewBox="0 0 360 170" preserveAspectRatio="xMidYMax meet">${m.body}<g fill="#17304d">${m.light}</g><g fill="#ffb938" opacity="${share ? 0.25 + share * 0.75 : 0}">${m.light}</g>${m.detail}</svg>`;
}
export const ZAGROS = `<svg viewBox="0 0 800 200" preserveAspectRatio="xMidYMax slice"><path d="M0 200V120l70-38 44 20 80-62 52 34 60-50 40 14 46 58 70-30 60-46 54 60 66-24 58 44 100-20V200z" fill="#1c3a59"/><path d="M0 200v-42l90-24 80 20 100-44 90 40 110-26 90 30 110-34 130 40v40z" fill="#234666"/></svg>`;
/** Fliesenband nach Art der Qajar-Keramik, nur beim Kulturteil */
export const TILES = `<svg viewBox="0 0 240 24" preserveAspectRatio="xMidYMid slice"><defs><pattern id="tl" width="48" height="24" patternUnits="userSpaceOnUse"><path fill="#1f9a9a" d="M0 0h48v24H0z"/><path fill="#2f55a4" d="M24 0l12 12-12 12L12 12z"/><path fill="#f3d36b" d="M24 6l6 6-6 6-6-6z"/><path fill="#f0a9b8" d="M0 6l6 6-6 6zM48 6l-6 6 6 6z"/><circle cx="24" cy="12" r="2" fill="#c8324f"/></pattern></defs><path d="M0 0h240v24H0z" fill="url(#tl)"/></svg>`;
