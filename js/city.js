// Alle Illustrationen der Stadt: Himmel, Zagros, Wahrzeichen aus Kermanshah, Haeuser.
// Bernsteinlicht bedeutet in der ganzen App: gelernt.
export const SEASONS = [
  { n: 1, name: 'بازار کرمانشاه', level: 'A1', about: 'سلام، خانواده، خانه و خرید', hue: '#a83a55' },
  { n: 2, name: 'تکیه‌ی معاون‌الملک', level: 'A2', about: 'زندگی روزمره و روزهای اول کار', hue: '#2f55a4' },
  { n: 3, name: 'طاق‌بستان', level: 'A2 – B1', about: 'تعریف‌کردن، نظر دادن، جلسه با مشتری', hue: '#0b7a7c' },
  { n: 4, name: 'بیستون', level: 'B1', about: 'مذاکره، معما و گفت‌وگوی طولانی', hue: '#7d5a4c' },
  { n: 5, name: 'معبد آناهیتا', level: 'B1 – B2', about: 'احساسات، اصطلاح‌ها و گفتار سریع', hue: '#5b4a94' },
  { n: 6, name: 'سینما آرورا', level: 'B2', about: 'زبان فیلم، سخنرانی و عامیانه', hue: '#8c2f5f' },
];
const seed = (s) => { let x = 2166136261; for (const c of s) x = Math.imul(x ^ c.charCodeAt(0), 16777619) >>> 0; return () => { x = (x + 0x6d2b79f5) >>> 0; let t = Math.imul(x ^ (x >>> 15), 1 | x); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 2 ** 32; }; };
const each = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const lin = (id, stops, dir = 'x1="0" y1="0" x2="0" y2="1"') => `<linearGradient id="${id}" ${dir}>${stops.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</linearGradient>`;
const SIDE = 'x1="0" y1="0" x2="1" y2="0"';
const WALLS = [['#b98f7c', '#7a5a5c'], ['#a9907f', '#6a5a68'], ['#c4a28a', '#85666a'], ['#9d8a8f', '#5f5a78'], ['#b78478', '#74505f']];

/** Einmal im Dokument: gemeinsame Verlaeufe und Muster */
export const DEFS = `<svg width="0" height="0" style="position:absolute"><defs>
${lin('g-sky', [[0, '#0b1734'], [0.45, '#223d6d'], [0.75, '#5b6795'], [1, '#c98f95']])}
${lin('g-far', [[0, '#54659a'], [1, '#8a7fa3']])}${lin('g-mid', [[0, '#31497a'], [1, '#5f6690']])}${lin('g-near', [[0, '#1d3158'], [1, '#33456f']])}
${lin('g-rock', [[0, '#a58f98'], [0.5, '#77708c'], [1, '#474f75']])}${lin('g-rock2', [[0, '#6a6785'], [1, '#3a4369']])}
${lin('g-brick', [[0, '#c79c86'], [1, '#83606a']])}${lin('g-stone', [[0, '#d3bfb4'], [1, '#8b8196']])}
${lin('g-dome', [[0, '#1f8f98'], [0.35, '#6fd3cf'], [0.6, '#249aa0'], [1, '#0d4f66']], SIDE)}
${lin('g-column', [[0, '#8d8398'], [0.35, '#e6d6ca'], [1, '#736d88']], SIDE)}
${lin('g-water', [[0, '#4f7093'], [1, '#17335c']])}${lin('g-ground', [[0, '#26375f'], [1, '#14234a']])}
${lin('g-dark', [[0, '#16244a'], [1, '#24345c']])}${lin('g-gold', [[0, '#fff0bf'], [0.5, '#ffc85a'], [1, '#f59a2c']])}
${lin('g-plum', [[0, '#7c4a86'], [1, '#40305f']])}${lin('g-red', [[0, '#e0567a'], [1, '#98224a']])}
${lin('g-curtain', [[0, '#6d1633'], [0.3, '#c03a5c'], [0.55, '#8a1f41'], [0.8, '#b93357'], [1, '#5b1029']], SIDE)}
${WALLS.map((w, i) => lin(`g-w${i}`, [[0, w[0]], [1, w[1]]], 'x1="0" y1="0" x2="1" y2="0.6"')).join('')}
<radialGradient id="g-glow"><stop offset="0" stop-color="#ffcf6b" stop-opacity=".75"/><stop offset=".5" stop-color="#ffb938" stop-opacity=".22"/><stop offset="1" stop-color="#ffb938" stop-opacity="0"/></radialGradient>
<radialGradient id="g-moon"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
<pattern id="p-brick" width="10" height="8" patternUnits="userSpaceOnUse"><path d="M0 .5h10M0 4.500h10M2.500 0v4M7.500 4v4" stroke="#40264a" stroke-opacity=".2" stroke-width=".7" fill="none"/></pattern>
<pattern id="p-tile" width="16" height="16" patternUnits="userSpaceOnUse"><path fill="#1c8f97" d="M0 0h16v16H0z"/><path fill="#2f55a4" d="M8 0l2.300 5.700L16 8l-5.700 2.300L8 16l-2.300-5.700L0 8l5.700-2.300z"/><circle cx="8" cy="8" r="2.100" fill="#f7e3b0"/><path fill="#f0a9b8" d="M0 0h2.600L0 2.600zM16 0v2.600L13.400 0zM0 16v-2.600L2.600 16zM16 16h-2.600l2.600-2.600z"/></pattern>
<pattern id="p-girih" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M20 2l5.300 12.700L38 20l-12.700 5.300L20 38l-5.300-12.700L2 20l12.700-5.300zM0 0l8 8M40 0l-8 8M0 40l8-8M40 40l-8-8" fill="none" stroke="currentColor" stroke-width="1"/></pattern>
</defs></svg>`;

const arch = (x, y, w, h) => `M${x} ${y + h}V${y + w * 0.55}C${x} ${y + w * 0.22} ${x + w * 0.32} ${y + w * 0.14} ${x + w / 2} ${y}C${x + w * 0.68} ${y + w * 0.14} ${x + w} ${y + w * 0.22} ${x + w} ${y + w * 0.55}V${y + h}z`;
const glow = (x, y, r, ry = r) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${ry}" fill="url(#g-glow)"/>`;
const cypress = (x, y, h) => `<path d="M${x} ${y - h}c${h * 0.16} ${h * 0.3} ${h * 0.17} ${h * 0.7} ${h * 0.03} ${h * 0.94}v${h * 0.06}h${-h * 0.06}v${-h * 0.06}c${-h * 0.14} ${-h * 0.24} ${-h * 0.13} ${-h * 0.64} ${h * 0.03} ${-h * 0.94}z" fill="#142c4c"/><path d="M${x} ${y - h}c${h * 0.16} ${h * 0.3} ${h * 0.17} ${h * 0.7} ${h * 0.03} ${h * 0.94}c${h * 0.03} ${-h * 0.3} ${h * 0.02} ${-h * 0.65} ${-h * 0.03} ${-h * 0.94}z" fill="#31537a"/>`;
const person = (x, y, h, c = '#1b2b52') => `<g fill="${c}"><circle cx="${x}" cy="${y - h * 0.87}" r="${h * 0.13}"/><path d="M${x - h * 0.17} ${y}l${h * 0.04} ${-h * 0.62}q${h * 0.13} ${-h * 0.16} ${h * 0.26} 0l${h * 0.04} ${h * 0.62}z"/></g>`;

const rnd = seed('zagros');
export const SKY = `<svg viewBox="0 0 800 420" preserveAspectRatio="xMidYMax slice"><path d="M0 0h800v420H0z" fill="url(#g-sky)"/>
<g fill="#fff">${each(70, () => { const y = rnd() * 210; return `<circle cx="${(rnd() * 800).toFixed(0)}" cy="${y.toFixed(0)}" r="${(0.5 + rnd() * 1.1).toFixed(1)}" opacity="${(0.9 - y / 270).toFixed(2)}"/>`; })}</g>
<g transform="translate(0 40)"><circle cx="296" cy="92" r="64" fill="url(#g-moon)" opacity=".6"/><path d="M305 66a27 27 0 1 0 17 39a22 22 0 1 1-17-39z" fill="#fdf3dc"/></g>
<path d="M0 420V268l48-26 30 12 62-50 34 22 26-16 58 46 44-28 52 34 60-58 34 24 40-38 66 60 38-24 54 40 56-46 38 26 60-32v206z" fill="url(#g-far)"/>
<path d="M140 204l34 22-22 14 14 22-36-20zM414 208l34 24-20 14 8 20-34-18zM488 194l66 60-44-14-8 18-24-30z" fill="#b99bb0" opacity=".35"/>
<path d="M0 420V312l66-32 40 18 58-46 70 58 56-26 74 44 60-52 48 30 70-46 62 54 50-24 60 38 86-44v136z" fill="url(#g-mid)"/>
<path d="M164 252l70 58-40-8-16 20-22-30zM542 260l62 54-38-8-12 20-26-30z" fill="#8d86ad" opacity=".3"/>
<path d="M0 420v-62q90-34 190-14t200-6 210 8 200-14v88z" fill="url(#g-near)"/></svg>`;

const LM = {
  1: { // Basar von Kermanshah
    body: `<path d="M22 210V112q36-44 72 0q32-42 66-6q40-62 80 0q34-36 66 6q36-44 72 0v98z" fill="url(#g-brick)"/><path d="M22 210V112q36-44 72 0q32-42 66-6q40-62 80 0q34-36 66 6q36-44 72 0v98z" fill="url(#p-brick)"/>
      <path d="M22 112q36-44 72 0q32-42 66-6q40-62 80 0q34-36 66 6q36-44 72 0" fill="none" stroke="#f0cdb0" stroke-width="2.500" opacity=".7"/>
      ${[[58, 90], [127, 86], [200, 74], [273, 86], [342, 90]].map(([x, y]) => `<path d="M${x - 6} ${y}q6-10 12 0z" fill="#3b2f58"/>`).join('')}
      <path d="M22 110h356v9H22z" fill="url(#p-tile)"/>${[38, 107, 176, 245, 314].map((x) => `<path d="${arch(x - 5, 121, 58, 89)}" fill="#e2bfa4"/>`).join('')}`,
    light: [38, 107, 176, 245, 314].map((x) => `<path d="${arch(x, 127, 48, 83)}"/>`).join(''),
    glow: [62, 131, 200, 269, 338].map((x) => glow(x, 176, 48, 56)).join(''),
    detail: `${[62, 131, 200, 269, 338].map((x, i) => `<path d="M${x} 128v16" stroke="#40264a" stroke-width="1.200"/><path d="M${x - 5} 144h10l-2 9h-6z" fill="${['#c8324f', '#1c8f97', '#c8324f', '#2f55a4', '#c8324f'][i]}"/>`).join('')}
      ${[44, 251].map((x) => `<path d="M${x} 196h34v14h-34z" fill="#5c3a4e"/><path d="M${x + 1} 196q4-9 8 0zM${x + 12} 196q4-11 9 0zM${x + 24} 196q4-8 8 0z" fill="#c8324f"/>`).join('')}
      <path d="M113 170h9v32h-9zM126 166h9v36h-9zM140 171h8v31h-8z" fill="#a83a55"/><path d="M113 176h9M126 173h9M140 178h8M113 190h9M126 188h9M140 191h8" stroke="#f7e3b0" stroke-width="2"/>
      <path d="M322 200q-4-12 6-14v-4h8v4q10 2 6 14zM346 200q-2-8 4-10v-4h5v4q6 2 4 10z" fill="#8a5a3c"/>${person(196, 210, 32)}${person(212, 210, 28, '#4a2748')}`,
  },
  2: { // Tekyeh Moaven al-Molk
    body: `<path d="M34 210V110h84V76h164v34h84v100z" fill="url(#g-brick)"/><path d="M34 210V110h84V76h164v34h84v100z" fill="url(#p-brick)"/>
      <path d="M158 76v-12h84v12z" fill="#e2bfa4"/><path d="M160 64c0-34 26-40 40-54c14 14 40 20 40 54z" fill="url(#g-dome)"/><path d="M182 62c0-26 10-38 18-50M218 62c0-26-10-38-18-50M200 62V12" stroke="#0d4f66" stroke-opacity=".5" fill="none"/><path d="M200 12V1" stroke="#f7e3b0" stroke-width="2"/><circle cx="200" cy="4" r="2.400" fill="#f7e3b0"/>
      <path d="M118 76h164v14H118zM34 110h84v11H34zM282 110h84v11h-84z" fill="url(#p-tile)"/><path d="${arch(150, 94, 100, 116)}" fill="url(#p-tile)"/><path d="${arch(157, 101, 86, 109)}" fill="#f0d7bf"/>
      ${[44, 82, 288, 326].map((x) => `<path d="M${x} 130h30v80h-30z" fill="url(#p-tile)"/><path d="${arch(x + 3, 134, 24, 76)}" fill="#f0d7bf"/>`).join('')}
      <path d="M122 98h20v104h-20zM258 98h20v104h-20z" fill="url(#p-tile)"/><path d="M122 98h20v104h-20zM258 98h20v104h-20z" fill="none" stroke="#f7e3b0" stroke-width="1.500"/>`,
    light: `<path d="${arch(163, 108, 74, 102)}"/>${[44, 82, 288, 326].map((x) => `<path d="${arch(x + 6, 138, 18, 58)}"/>`).join('')}`,
    glow: glow(200, 164, 78, 70) + [59, 97, 303, 341].map((x) => glow(x, 170, 28, 42)).join(''),
    detail: `<path d="M163 150q37-26 74 0" stroke="#c98a4a" stroke-opacity=".6" fill="none" stroke-width="2"/><path d="M200 112v18" stroke="#40264a"/><path d="M190 130h20l-4 10h-12z" fill="#1c8f97"/>${person(186, 210, 34)}${person(214, 210, 30, '#4a2748')}`,
  },
  3: { // Taq-e Bostan
    body: `<path d="M0 186L22 120l26-14 22-46 36-12 30-34 34 8 26-14 38 22 28-6 32 36 30 8 24 44 28 16 24 58z" fill="url(#g-rock)"/>
      <path d="M70 60l12 40-20 30M136 14l-10 34 14 20M196 8l6 26M262 24l-8 34 18 30M324 68l-16 36 20 34M46 106l14 34" stroke="#3a4369" stroke-opacity=".55" stroke-width="3" fill="none" stroke-linejoin="round"/>
      <path d="M106 48l30-34 34 8-22 16-8 26-20-4zM234 30l28-6 32 36-26-8-12 12-16-20zM22 120l26-14 22-46 4 34-18 30z" fill="#d6b3b0" opacity=".38"/>
      <path d="M112 68h102v118H112z" fill="url(#g-stone)"/><path d="M112 68h102v6H112z" fill="#efdcd0"/><path d="M112 74h9v112h-9zM205 74h9v112h-9z" fill="#b5a3a8"/>
      ${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M116.500 ${84 + i * 16}q-5 5 0 10q5-5 0-10M209.500 ${84 + i * 16}q-5 5 0 10q5-5 0-10" fill="#857b94"/>`).join('')}
      <path d="M124 186v-60a39 39 0 0 1 78 0v60z" fill="#efdcd0"/><path d="M128 94q8-14 20-12q-4 10-20 12zM198 94q-8-14-20-12q4 10 20 12z" fill="#857b94"/>
      <path d="M240 108h58v78h-58z" fill="url(#g-stone)"/><path d="M246 186v-34a23 23 0 0 1 46 0v34z" fill="#efdcd0"/>
      <path d="M0 184h400v36H0z" fill="url(#g-water)"/>`,
    light: `<path d="M130 186v-60a33 33 0 0 1 66 0v60z"/><path d="M251 186v-34a18 18 0 0 1 36 0v34z"/>`,
    glow: glow(163, 146, 74, 74) + glow(269, 160, 44, 46) + glow(163, 204, 60, 12) + glow(269, 204, 32, 9),
    detail: `<path d="M130 138h66" stroke="#8a5a4c" stroke-width="2.500"/><g fill="#6a4a56"><path d="M150 136v-22q0-6 5-7a4.500 4.500 0 1 1 5 0q5 1 5 7v22z"/><path d="M138 136v-18q0-5 3.500-6a3.500 3.500 0 1 1 4 0q3 1 3 6v18zM168 136v-18q0-5 3.500-6a3.500 3.500 0 1 1 4 0q3 1 3 6v18z"/>
      <path d="M136 184v-14l-4-9 5-7 7 3 10-1q2-7 7-8a4 4 0 1 1 5 1q5 3 6 9l10 2q7 4 6 24h-5l-2-13-22-1-4 14h-4l-2-15-8-2v17z"/><path d="M160 151l30-9" stroke="#6a4a56" stroke-width="1.800"/></g>
      <g fill="#6a4a56"><path d="M257 186v-22q0-4 4-5a4 4 0 1 1 4 0q3 1 3 5v22zM271 186v-22q0-4 4-5a4 4 0 1 1 4 0q3 1 3 5v22z"/></g>
      <path d="M20 198h60M96 206h44M190 200h56M300 204h70M40 212h90M220 213h80" stroke="#b9cfe0" stroke-opacity=".4" stroke-width="1.500" stroke-linecap="round"/><path d="M0 182h400v4H0z" fill="#cdb9b4"/>`,
  },
  4: { // Bisotun
    body: `<path d="M0 210L24 172l28-16 24-52 26-12 20-54 30-26 30 2 18-14 34 8 20 32 30 26 14 36 34 20 28 44 40 24v20z" fill="url(#g-rock)"/>
      <path d="M152 12l30 2 18-14 34 8 20 32-34-14-16 12-24-12-28 14-22 30-8-32zM102 92l20-54 6 40-14 44-30 20-32 14 24-52z" fill="#dbb7b1" opacity=".42"/>
      <path d="M124 38l-6 56 16 32-12 40M234 8l8 50 26 30-6 48M284 66l-12 34M182 14l-4 28M298 102l-6 40 20 26" stroke="#3a4369" stroke-opacity=".55" stroke-width="3" fill="none" stroke-linejoin="round"/>
      <path d="M134 74h114v60H134z" fill="#8f8296"/><path d="M134 74h114v60H134z" fill="none" stroke="#efdcd0" stroke-width="2.500"/><path d="M134 140h114v14H134z" fill="#8f8296"/>
      <path d="M0 210v-10q60-14 120-4t120-2 160 4v12z" fill="#26375f"/>`,
    light: `<path d="M137 77h108v54H137z"/><path d="M137 143h108v8H137z" opacity=".7"/>`,
    glow: glow(191, 108, 96, 66),
    detail: `<g fill="#5b4358"><path d="M144 130v-28q0-6 5-7a4.500 4.500 0 1 1 5 0q4 1 4 6v29z"/><path d="M161 130v-34q0-7 6-8a5.500 5.500 0 1 1 6 0q5 1 6 8v6l9-5 1 3-10 7v23z"/><path d="M170 130h28v-5q-8-5-20-2z"/>${each(6, (i) => `<path d="M${200 + i * 7} 130v-17q0-3 2-3.500a2.800 2.800 0 1 1 2.500 0q2 .5 2 3.500v17z"/>`)}<path d="M198 115h42" stroke="#5b4358" stroke-width="1.200"/><path d="M184 88q8-5 13-1 5-4 13 1l-4 3q-9 2-18 0z"/><circle cx="197" cy="84" r="2.600"/></g>
      <path d="M140 145h102M140 149h98" stroke="#5b4358" stroke-width="1.600" stroke-dasharray="3 1.500 1.500 1.500"/><path d="M168 210q20-30 6-54" stroke="#e2c9b8" stroke-opacity=".5" stroke-width="2.500" stroke-dasharray="5 4" fill="none"/>${cypress(52, 208, 44)}${cypress(68, 210, 32)}${cypress(338, 208, 40)}${person(186, 208, 18)}${person(197, 209, 16, '#4a2748')}`,
  },
  5: { // Anahita-Tempel, Kangavar
    body: `<path d="M10 210v-18h24v-16h26v-16h280v16h26v16h24v18z" fill="url(#g-stone)"/><path d="M10 192h380M34 176h332M60 160h280" stroke="#efdcd0" stroke-width="2.500"/><path d="M50 184v8M90 184v8M130 178v14M170 178v14M230 178v14M270 178v14M310 178v14M350 184v8M30 200v10M80 194v16M150 194v16M210 194v16M280 194v16M340 194v16" stroke="#6d6785" stroke-opacity=".5" stroke-width="1.500"/>`,
    light: each(6, (i) => `<path d="M${88 + i * 42} 160V${66}h14V160z"/>`), dark: 0,
    glow: each(6, (i) => glow(95 + i * 42, 124, 30, 56)),
    detail: `${[62, 66, 66, 52, 66, 88, 66].map((t, i) => { const x = 68 + i * 42; return `<path d="M${x - 2} 160V${t + 8}h16V160z" fill="url(#g-column)"/><path d="M${x + 2.5} 158V${t + 12}M${x + 6} 158V${t + 12}M${x + 9.5} 158V${t + 12}" stroke="#6d6785" stroke-opacity=".45"/><path d="M${x - 6} ${t}h24v4l-5 5H${x - 1}l-5-5zM${x - 5} 154h22v6H${x - 5}z" fill="#efdcd0"/>${t === 88 ? `<path d="M${x - 3} 88l5-7 4 4 5-6 4 9z" fill="#cbb7b0"/>` : ''}`; }).join('')}
      <path d="M62 54h78v8H62zM104 58h36v8h-36z" fill="#d9c5ba" opacity="0"/><path d="M104 57h64v9h-64z" fill="url(#g-stone)"/><path d="M104 57h64v2.500h-64z" fill="#f5e6da"/><path d="M300 206l8-9 26 2 5 8zM344 208l5-7 14 1 4 6z" fill="#a898a3"/>${cypress(30, 190, 58)}${cypress(372, 190, 50)}${person(222, 160, 24)}${person(180, 160, 20, '#4a2748')}`,
  },
  6: { // Kino Aurora
    body: `<path d="M58 210V88h58V58h168v30h58v122z" fill="url(#g-plum)"/><path d="M58 210V88h58V58h168v30h58v122z" fill="url(#p-brick)"/><path d="M58 88h58M116 58h168M284 88h58" stroke="#c89bc4" stroke-width="3"/>
      ${[126, 138, 262, 274].map((x) => `<path d="M${x} 60v70" stroke="#c89bc4" stroke-opacity=".5" stroke-width="4"/>`).join('')}
      <path d="M178 62V6h44v56z" fill="url(#g-red)"/><path d="M178 6h44M182 10v50M218 10v50" stroke="#ffd9e2" stroke-width="1.600" opacity=".75"/><path d="M200 0l3 6h-6z" fill="#f7e3b0"/>
      <path d="M40 126h320l-10 26H50z" fill="url(#g-red)"/><path d="M40 126h320v5H40z" fill="#ffd9e2" opacity=".75"/>
      <path d="M68 160h34v44H68zM298 160h34v44h-34z" fill="#f7e3b0"/><path d="M71 163h28v38H71z" fill="#2f55a4"/><path d="M301 163h28v38h-28z" fill="#1c8f97"/><path d="M71 201l10-18 8 8 10-14v24zM301 201l14-24 14 24z" fill="#16244a"/><circle cx="90" cy="172" r="4" fill="#f7e3b0"/><circle cx="315" cy="171" r="4" fill="#f7e3b0"/>`,
    light: `<path d="M146 76h108v38H146z"/><path d="M130 210v-50h30v50zM166 210v-50h32v50zM202 210v-50h32v50zM240 210v-50h30v50z"/><path d="M72 100h28v18H72zM300 100h28v18h-28z"/>${each(17, (i) => `<circle cx="${52 + i * 18.5}" cy="145" r="3.200"/>`)}`,
    glow: glow(200, 100, 120, 60) + glow(200, 186, 110, 46) + glow(200, 146, 180, 22),
    detail: `<path d="M150 80h100v30H150z" fill="#fff6dd" opacity=".55"/><text x="200" y="103" text-anchor="middle" font-family="Atkinson, sans-serif" font-weight="700" font-size="21" letter-spacing="1" fill="#4a1636">AURORA</text>${['L', 'I', 'G', 'H', 'T'].map((c, i) => `<text x="200" y="${20 + i * 9.5}" text-anchor="middle" font-family="Atkinson, sans-serif" font-weight="700" font-size="9" fill="#fff0bf">${c}</text>`).join('')}<path d="M145 166v44M182 166v44M218 166v44M255 166v44" stroke="#4a2748" stroke-width="1.500"/>${person(114, 210, 32)}${person(286, 210, 30, '#4a2748')}`,
  },
};
/** share: 0..1, Anteil der erleuchteten Fenster dieser Staffel */
export function landmark(n, share) {
  const m = LM[n], a = share ? 0.35 + share * 0.65 : 0;
  return `<svg viewBox="0 0 400 220" preserveAspectRatio="xMidYMax meet">${m.body}<g fill="url(#g-dark)">${m.light}</g>${share ? `<g fill="url(#g-gold)">${m.light}</g><g fill="#6b2f3a" opacity="${((1 - share) * 0.5).toFixed(2)}">${m.light}</g>` : ''}${m.detail}<g opacity="${(a * 0.8).toFixed(2)}">${m.glow}</g></svg>`;
}

/** Haus mit fuenf Fenstern: 2 + 2 + Tuer */
export function house(id, windows, open) {
  const r = seed(id), k = Math.floor(r() * 5), roof = Math.floor(r() * 5), tall = Math.floor(r() * 22), top = 62 - tall, all = [0, 1, 2, 3, 4].every((i) => windows[i]);
  const gap = (96 + tall) / 2 - 10, y1 = top + 15, y2 = y1 + gap;
  const wall = `<path d="M14 160V${top}h72v${160 - top}z" fill="url(#g-w${k})"/><path d="M14 160V${top}h72v${160 - top}z" fill="url(#p-brick)"/><path d="M78 ${top}h8v${160 - top}h-8z" fill="#2a1c45" opacity=".25"/>`;
  const roofs = [
    `<path d="M9 ${top - 6}h82v7H9z" fill="#e5cdbb"/>${each(6, (i) => `<path d="M${13 + i * 14} ${top - 6}v-6h7v6z" fill="#cfae9c"/>`)}<path d="M22 ${top - 6}q3-12 7-2 4-14 8-1 3-8 7 3z" fill="#2f7a66"/>`,
    `<path d="M6 ${top + 2}L50 ${top - 32}L94 ${top + 2}z" fill="#8f3a52"/><path d="M50 ${top - 32}L94 ${top + 2}H78z" fill="#5c2443"/><path d="M17 ${top - 6}h66M30 ${top - 16}h40" stroke="#d98a94" stroke-opacity=".45" stroke-width="1.500"/><path d="M68 ${top - 12}v-18h9v24z" fill="#a87c74"/><circle cx="50" cy="${top - 11}" r="5" fill="#f0d7bf"/><circle cx="50" cy="${top - 11}" r="3" fill="#24345c"/>`,
    `<path d="M9 ${top - 5}h82v6H9z" fill="#e5cdbb"/><path d="M26 ${top - 5}v-6h48v6z" fill="url(#p-tile)"/><path d="M27 ${top - 11}c0-20 16-24 23-32c7 8 23 12 23 32z" fill="url(#g-dome)"/><path d="M50 ${top - 43}v-7" stroke="#f7e3b0" stroke-width="1.800"/>`,
    `<path d="M9 ${top - 5}h82v6H9z" fill="#e5cdbb"/><path d="M54 ${top - 5}v-36h26v36z" fill="url(#g-w${k})"/><path d="M52 ${top - 44}h30v5H52z" fill="#e5cdbb"/><path d="M58 ${top - 36}v20M64 ${top - 36}v20M70 ${top - 36}v20M76 ${top - 36}v20" stroke="#24345c" stroke-width="2.600"/><path d="M20 ${top - 5}v-14M44 ${top - 5}v-14M17 ${top - 19}h30" stroke="#8a5a4c" stroke-width="2"/><path d="M18 ${top - 19}q6 9 13 1 8 9 15-1z" fill="#a83a55"/>`,
    `<path d="M9 ${top - 5}h82v6H9z" fill="#e5cdbb"/><path d="M14 ${top - 5}v-14h20v14zM66 ${top - 5}v-14h20v14z" fill="url(#g-w${k})"/><path d="${arch(38, top - 30, 24, 25)}" fill="url(#p-tile)"/><path d="${arch(42, top - 24, 16, 19)}" fill="#24345c"/><path d="M34 ${top - 16}q16 9 32 0" stroke="#f7e3b0" fill="none"/>`,
  ][roof];
  const frame = (x, y, w, h) => `<path d="${arch(x - 3, y - 4, w + 6, h + 4)}" fill="#ecd3bf"/><path d="M${x - 4} ${y + h}h${w + 8}v3.500h${-w - 8}z" fill="#f5e6da"/>`;
  const spots = [[23, y1, 19, 26], [58, y1, 19, 26], [23, y2, 19, 26], [58, y2, 19, 26], [39, 126, 22, 34]];
  const door = `<path d="${arch(33, 118, 34, 42)}" fill="url(#p-tile)"/><path d="${arch(36.5, 122, 27, 38)}" fill="#f0d7bf"/>`;
  // Bei niedrigen Haeusern sitzen die unteren Fenster neben der Tuer
  spots[2][0] = 17.5; spots[3][0] = 69; spots[2][2] = spots[3][2] = 13.5; spots[2][1] = spots[3][1] = Math.max(y2, 112);
  const w = spots.map(([x, y, ww, h], i) => `${i < 4 ? frame(x, y, ww, h) : ''}<path class="win${windows[i] ? ' on' : ''}" data-i="${i}" d="${arch(x, y, ww, h)}"/>${i < 4 ? `<path d="M${x + ww / 2} ${y + 3}v${h - 3}M${x} ${y + h * 0.58}h${ww}" stroke="#6b4654" stroke-width="1.400"/>` : `<path d="M50 132v28" stroke="#6b4654" stroke-width="1.400"/><circle cx="47" cy="147" r="1.200" fill="#6b4654"/>`}<ellipse class="halo${windows[i] ? ' on' : ''}" data-h="${i}" cx="${x + ww / 2}" cy="${y + h / 2}" rx="${ww * 1.35}" ry="${h}" fill="url(#g-glow)"/>`);
  const side = r() < 0.5;
  return `<svg viewBox="0 -16 100 188" class="house${open ? '' : ' shut'}"><path d="M0 160h100v12H0z" fill="url(#g-ground)"/><path d="M0 160h100v2H0z" fill="#8a7a96"/>${side ? cypress(8, 161, 62) : cypress(93, 161, 54)}${wall}${roofs}${door}${w.join('')}
    ${[36, 64].map((x) => `<path d="M${x - 3} 160l-1-6h8l-1 6z" fill="#a83a55"/><circle cx="${x}" cy="151" r="4" fill="#2f7a66"/>`).join('')}
    <path d="M${side ? 93 : 7} 161v-42" stroke="#101c3c" stroke-width="2"/><path d="M${side ? 89.500 : 3.500} 119h7l-1.500-9h-4z" fill="${all ? '#fff0bf' : '#3b4a72'}"/>${all ? glow(side ? 93 : 7, 114, 17) + glow(50, 163, 46, 9) : ''}</svg>`;
}
/** Fliesenband nach Art der Qajar-Keramik */
export const TILES = `<svg viewBox="0 0 320 16" preserveAspectRatio="xMidYMid slice"><path d="M0 0h320v16H0z" fill="url(#p-tile)"/></svg>`;
/** Iwan-Rahmen fuer neue Woerter */
export const IWAN = `<svg viewBox="0 0 320 200" preserveAspectRatio="none"><path d="M0 0h320v200H0z" fill="url(#p-tile)"/><path d="M14 200V88C14 40 110 38 160 12C210 38 306 40 306 88V200z" fill="#f7e3b0"/><path d="M18 200V90C18 46 112 43 160 18C208 43 302 46 302 90V200z" fill="#fff"/></svg>`;
