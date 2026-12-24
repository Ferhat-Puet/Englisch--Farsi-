// Kleine DOM-Helfer. Text geht immer durch textContent, nie durch innerHTML.
export function h(tag, props = {}, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (v == null || v === false) continue;
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k in el && !['list', 'form', 'dir', 'role'].includes(k)) el[k] = v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  el.append(...kids.flat(3).filter((c) => c != null && c !== false).map((c) => (c instanceof Node ? c : String(c))));
  return el;
}
export const en = (text, cls = '') => h('span', { lang: 'en', dir: 'ltr', className: `en ${cls}` }, text);
export const num = (n) => Number(n).toLocaleString('fa-IR', { useGrouping: false });
export function svg(markup, cls = '', label = '') {
  const t = document.createElement('template');
  t.innerHTML = markup.trim(); // nur fest eingebaute Grafiken
  const el = t.content.firstChild;
  if (cls) el.setAttribute('class', cls);
  if (label) { el.setAttribute('role', 'img'); el.setAttribute('aria-label', label); } else el.setAttribute('aria-hidden', 'true');
  return el;
}
const P = {
  play: '<path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  slow: '<path d="M4 15c0-5 3-8 7-8s7 3 7 7v1H4z"/><path d="M18 13c0-2 1-3 2.500-3S22 11 22 12s-1 2-3 3M6 15v3M15 15v3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.500 11a6.500 6.500 0 0 0 13 0M12 17.500V21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  close: '<path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/>',
  home: '<path d="M4 20V11l8-7 8 7v9h-6v-5h-4v5z"/>',
  practice: '<path d="M12 4a8 8 0 1 0 8 8" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/><path d="M12 0.500v7l4.500-3.500z"/>',
  cinema: '<path d="M3 6h18v12H3z M6 8.500v1.500h2V8.500z M6 14v1.500h2V14z M16 8.500v1.500h2V8.500z M16 14v1.500h2V14z" fill-rule="evenodd"/>',
  words: '<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z M8 8h8v1.800H8z M8 12h6v1.800H8z" fill-rule="evenodd"/>',
  settings: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/><circle cx="15" cy="7" r="2.600"/><circle cx="9" cy="17" r="2.600"/>',
  check: '<path d="M5 12.500l4.500 4.500L19 7.500" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/>',
  bolt: '<path d="M13.500 2L5 13.500h5.500L9.500 22 19 9.500h-6z"/>',
  ear: '<path d="M7 9.500a5.500 5.500 0 1 1 11 0c0 3.500-3.500 4.500-3.500 7.500a3.500 3.500 0 0 1-6.300 2M10 10a2.600 2.600 0 0 1 5.200 0c0 1.500-1.700 1.800-1.700 3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  link: '<circle cx="5.500" cy="7" r="3"/><circle cx="18.500" cy="7" r="3"/><circle cx="5.500" cy="17" r="3"/><circle cx="18.500" cy="17" r="3"/><path d="M8 8l8 8M8 16l8-8" stroke="currentColor" stroke-width="2"/>',
  blocks: '<rect x="3" y="5" width="8" height="6" rx="1.500"/><rect x="13" y="5" width="8" height="6" rx="1.500"/><rect x="7" y="13.500" width="10" height="6" rx="1.500"/>',
  pen: '<path d="M4 20l1-4.500L15.500 5l3.500 3.500L8.500 19z"/><path d="M12 20.500h8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  target: '<circle cx="12" cy="12" r="8.500" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="3.500"/>',
  case: '<path d="M3 8h18v11H3z"/><path d="M9 8V5.500h6V8" fill="none" stroke="currentColor" stroke-width="2"/><path d="M3 13h18" stroke="#fff" stroke-opacity=".6" stroke-width="1.500"/>',
  wave: '<path d="M3 12h1.500M7 8v8M10.500 5v14M14 8.500v7M17.500 6.500v11M21 11v2" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/>',
  flame: '<path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-4 2.500-6.500 1.500.5 2 1.500 2.500 3C12.500 8 12.500 5 12 2z"/>',
  next: '<path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"/>',
  prev: '<path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"/>',
  lock: '<path d="M6 11h12v9H6z"/><path d="M8.500 11V8a3.500 3.500 0 0 1 7 0v3" fill="none" stroke="currentColor" stroke-width="2"/>',
};
export const icon = (n) => svg(`<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">${P[n]}</svg>`, 'icon');
