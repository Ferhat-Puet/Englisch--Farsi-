// Gezeichnete Portraets der Serienfiguren
const S = { light: ['#f3c9ab', '#e0a98c'], olive: ['#e8b792', '#cf9672'], pale: ['#f7d6bf', '#e6b59c'], brown: ['#8a5a44', '#6d4334'], old: ['#f0cfb9', '#d9ae97'] };
const P = {
  Mina: { bg: '#8fd0cf', skin: S.olive, hair: '#2b1d2a', top: '#0b7a7c', back: 'M20 38c0-20 9-29 20-29s20 9 20 29c0 12 5 18 4 30H16c-1-12 4-18 4-30z', front: 'M23 37c1-14 7-20 17-20 11 0 17 7 17 20-4-4-7-9-9-14-6 7-15 9-25 14z', extra: '<circle cx="25" cy="47" r="1.800" fill="#f7e3b0"/><circle cx="55" cy="47" r="1.800" fill="#f7e3b0"/>' },
  Sahar: { bg: '#f3b9c4', skin: S.olive, hair: '#3a2430', top: '#b92546', back: 'M19 36c0-18 9-27 21-27s21 9 21 27v18c-6 4-10 2-10-2H29c0 4-4 6-10 2z', front: 'M23 38c-1-14 6-22 17-22s18 8 17 22c-3-3-4-6-4-9-8 3-18 3-26 0 0 3-1 6-4 9z' },
  Jack: { bg: '#b7c9e8', skin: S.light, hair: '#6b4330', top: '#3f6b52', front: 'M23 36c-3-14 6-23 18-23 11 0 18 8 16 22-2-2-3-5-4-8-6 1-14 0-19-4-4 3-8 7-11 13z', extra: '<path d="M26 45c0 14 7 19 14 19s14-5 14-19c-2 6-5 8-8 8-3-2-9-2-12 0-3 0-6-2-8-8z" fill="#6b4330" opacity=".85"/><path d="M36 55.500q4 2.500 8 0" stroke="#fbeee6" stroke-width="1.600" fill="none" stroke-linecap="round"/>' },
  Olivia: { bg: '#f6d3a8', skin: S.pale, hair: '#b2562f', top: '#d77f8d', back: 'M32 10a8.500 8 0 1 1 16 0q12 5 12 24l-3 12H23l-3-12q0-19 12-24z', front: 'M23 38c0-14 7-21 17-21s17 7 17 21c-5-4-8-9-9-14-5 8-16 10-25 14z', extra: '<g fill="#c9835f"><circle cx="31" cy="47" r=".7"/><circle cx="33.500" cy="48.500" r=".7"/><circle cx="49" cy="47" r=".7"/><circle cx="46.500" cy="48.500" r=".7"/></g>' },
  Leo: { bg: '#cfe6b8', skin: S.pale, hair: '#c9803f', top: '#2f55a4', front: 'M22 38c-3-10 0-17 5-20-1-3 1-5 3-6 1 2 3 2 5 1 3-3 8-3 10-1 2-1 5 0 5 3 7 3 10 11 7 22-2-3-3-6-3-9-5 2-7 0-9-3-3 4-9 4-12 2-3 2-7 5-11 11z', extra: '<path d="M22 72h36M20 77h40" stroke="#fff" stroke-width="2.500"/>' },
  Grace: { bg: '#d9c3ea', skin: S.brown, hair: '#241a22', top: '#4a3f86', back: 'M40 5c14 0 23 10 22 22 2 8-1 15-6 18H24c-5-3-8-10-6-18C17 15 26 5 40 5z', front: 'M24 35c0-11 6-18 16-18s16 7 16 18c-3-7-8-11-16-11s-13 4-16 11z', glasses: '#f7e3b0' },
  'Mr. Bennett': { bg: '#c3cad6', skin: S.light, hair: '#8d929c', top: '#26324f', suit: 1, front: 'M23 40c-3-15 5-25 17-25s20 10 17 25c-2-4-3-8-3-12-8-5-20-5-28 0 0 4-1 8-3 12z', extra: '<path d="M32 52.500c3-3 6-2.500 8-1 2-1.500 5-2 8 1-3 1.500-5 1-8 0-3 1-5 1.500-8 0z" fill="#8d929c"/>' },
  'Mrs. Finch': { bg: '#e6d9ee', skin: S.old, hair: '#f1eef2', top: '#6b4a78', back: 'M31 12a9 8.500 0 1 1 18 0q12 6 11 24l-4 8H24l-4-8q-1-18 11-24z', front: 'M23 38c0-14 7-20 17-20s17 6 17 20c-3-6-9-10-17-12-8 2-14 6-17 12z', glasses: '#8a6a9a', extra: '<g fill="#fff">' + [28, 32, 36, 40, 44, 48, 52].map((x) => `<circle cx="${x}" cy="${69 - Math.abs(40 - x) * 0.3}" r="1.700"/>`).join('') + '</g>' },
  Tom: { bg: '#f2c6a0', skin: S.pale, hair: '#9b4a2c', top: '#5d7fa8', front: 'M23 37c-2-14 6-22 17-22s19 8 17 22c-2-3-4-7-4-10-9 2-19 1-26-1-1 4-2 8-4 11z' },
  Narrator: { bg: '#234666', book: 1 },
};
const HUES = ['#9fc3dd', '#e3b7a4', '#b9d3b0', '#d5bfe3', '#ead19a'];
export function avatar(name) {
  let p = P[name];
  if (p?.book) return `<svg viewBox="0 0 80 80"><path d="M0 0h80v80H0z" fill="${p.bg}"/><path d="M14 26q14-6 26 2 12-8 26-2v32q-14-6-26 2-12-8-26-2z" fill="#f7e3b0"/><path d="M40 28v32M20 34q8-2 14 1M20 42q8-2 14 1M60 34q-8-2-14 1M60 42q-8-2-14 1" stroke="#8a5a4c" stroke-width="1.800" fill="none"/></svg>`;
  if (!p) { let n = 0; for (const c of name) n += c.charCodeAt(0); p = { bg: HUES[n % 5], skin: [S.light, S.brown, S.olive, S.pale][n % 4], hair: ['#3a2a2a', '#7a5236', '#241a22'][n % 3], top: ['#546a8c', '#7a5a6c', '#4f7a70'][n % 3], front: P.Tom.front }; }
  const [sk, sh] = p.skin;
  return `<svg viewBox="0 0 80 80"><path d="M0 0h80v80H0z" fill="${p.bg}"/>${p.back ? `<path d="${p.back}" fill="${p.hair}"/>` : ''}
    <path d="M8 82c1-13 11-17 24-19h16c13 2 23 6 24 19z" fill="${p.top}"/>${p.suit ? '<path d="M30 63l10 14 10-14z" fill="#fff"/><path d="M38 67h4l2 13h-8z" fill="#b92546"/><path d="M29 62l11 18-12-6zM51 62L40 80l12-6z" fill="#1a2440"/>' : ''}
    <path d="M33 54h14v9q-7 7-14 0z" fill="${sh}"/><ellipse cx="24.500" cy="42" rx="3" ry="4.500" fill="${sh}"/><ellipse cx="55.500" cy="42" rx="3" ry="4.500" fill="${sh}"/>
    <path d="M25 36c0-12 6-17 15-17s15 5 15 17c0 14-6 24-15 24S25 50 25 36z" fill="${sk}"/>
    <g fill="#e2727a" opacity=".28"><circle cx="31" cy="48" r="3.200"/><circle cx="49" cy="48" r="3.200"/></g><g fill="#2a1f2d"><ellipse cx="33.500" cy="41.500" rx="1.700" ry="2.200"/><ellipse cx="46.500" cy="41.500" rx="1.700" ry="2.200"/></g><path d="M30 37q3.500-2.500 6.500-.6M43.500 36.400q3-1.900 6.500.6" stroke="${p.hair === '#f1eef2' ? '#b9b0bd' : p.hair}" stroke-width="1.600" fill="none" stroke-linecap="round"/><path d="M40 42q2 5-1 6" stroke="${sh}" stroke-width="1.500" fill="none" stroke-linecap="round"/><path d="M35.500 53q4.500 3.800 9 0" stroke="#9d3c4a" stroke-width="1.700" fill="none" stroke-linecap="round"/>
    ${p.extra || ''}<path d="${p.front}" fill="${p.hair}"/>${p.glasses ? `<g fill="#fff" fill-opacity=".18" stroke="${p.glasses}" stroke-width="1.600"><circle cx="33" cy="42" r="5.500"/><circle cx="47" cy="42" r="5.500"/><path d="M38.500 41q1.500-1 3 0" fill="none"/></g>` : ''}</svg>`;
}
