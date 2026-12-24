// Liest eine Lektionsdatei (Format: content/FORMAT.md) und meldet Formatfehler.
const FA = /[\u0600-\u06FF]/;
const cells = (l) => l.split('|').map((s) => s.trim());
export const plain = (s) => s.replace(/\*/g, '');

export function parseLesson(text, id) {
  const errors = [];
  const err = (m) => errors.push(`${id}: ${m}`);
  const L = { id, words: [], grammar: { title: '', text: '' }, drill: [], scene: { title: '', titleFa: '', lines: [] }, questions: [], culture: { title: '', titleFa: '', lines: [] } };
  let section = '';
  const g = [];
  for (const raw of text.split('\n')) {
    const line = raw.trim();
    if (!line) { if (section === 'grammar') g.push(''); continue; }
    if (line.startsWith('# ')) {
      const c = cells(line.slice(2));
      if (c.length !== 4) err('Kopfzeile braucht 4 Felder');
      [L.title, L.titleFa, L.emoji, L.kind] = c;
      if (!['daily', 'work', 'film', 'review'].includes(L.kind)) err(`unbekannte Art ${L.kind}`);
      continue;
    }
    if (line.startsWith('@')) {
      const c = cells(line.slice(1));
      section = c[0];
      if (section === 'grammar') L.grammar.title = c[1] || '';
      else if (section === 'scene') { L.scene.title = c[1] || ''; L.scene.titleFa = c[2] || ''; }
      else if (section === 'culture') { L.culture.title = c[1] || ''; L.culture.titleFa = c[2] || ''; }
      else if (!['words', 'drill', 'questions'].includes(section)) err(`unbekannter Abschnitt ${section}`);
      continue;
    }
    if (section === 'grammar') { g.push(line); continue; }
    const c = cells(line);
    if (section === 'words') {
      if (c.length !== 4 || c.some((x) => !x)) { err(`Wortzeile: ${line}`); continue; }
      const [en, fa, ex, exFa] = c;
      if (!/^[^*]*\*[^*]+\*[^*]*$/.test(ex)) err(`Beispiel braucht genau eine *Markierung*: ${ex}`);
      const n = ex.split(/\s+/).length;
      if (n < 2 || n > 18) err(`Beispiel hat ${n} Woerter: ${ex}`);
      if (FA.test(en + ex)) err(`Persisch im englischen Feld: ${line}`);
      if (!FA.test(fa) || !FA.test(exFa)) err(`Persisch fehlt: ${line}`);
      L.words.push({ en, fa, ex, exFa });
    } else if (section === 'drill') {
      if (c.length !== 5 || c.some((x) => !x)) { err(`Drill: ${line}`); continue; }
      if (c[0].split('___').length !== 2) err(`Drill braucht genau ein ___: ${c[0]}`);
      if (new Set(c.slice(1, 4)).size !== 3) err(`Drill-Antworten doppelt: ${line}`);
      if (!FA.test(c[4])) err(`Drill-Erklaerung nicht persisch: ${line}`);
      L.drill.push({ q: c[0], options: c.slice(1, 4), why: c[4] });
    } else if (section === 'scene') {
      const m = line.match(/^([^:|]{1,24}):\s*([^|]+)\|\s*(.+)$/);
      if (!m || !FA.test(m[3]) || FA.test(m[2])) { err(`Szene: ${line}`); continue; }
      L.scene.lines.push({ who: m[1].trim(), en: m[2].trim(), fa: m[3].trim() });
    } else if (section === 'questions') {
      if (c.length !== 4 || new Set(c).size !== 4 || c.some((x) => !x)) { err(`Frage: ${line}`); continue; }
      L.questions.push({ q: c[0], options: c.slice(1) });
    } else if (section === 'culture') {
      if (c.length !== 2 || FA.test(c[0]) || !FA.test(c[1])) { err(`Kultur: ${line}`); continue; }
      L.culture.lines.push({ en: c[0], fa: c[1] });
    } else err(`Zeile ohne Abschnitt: ${line}`);
  }
  L.grammar.text = g.join('\n').trim();
  if (/[يك]/.test(text)) err('arabisches Ye/Kaf statt ی/ک');
  if (!L.title || !FA.test(L.titleFa || '')) err('Titel fehlt');
  if (L.words.length !== 20) err(`${L.words.length} statt 20 Woerter`);
  if (L.drill.length !== 8) err(`${L.drill.length} statt 8 Drills`);
  if (L.scene.lines.length < 8 || L.scene.lines.length > 20) err(`Szene hat ${L.scene.lines.length} Zeilen`);
  if (!L.scene.title || !FA.test(L.scene.titleFa)) err('Szenentitel fehlt');
  if (L.questions.length !== 3) err(`${L.questions.length} statt 3 Fragen`);
  if (!L.culture.title || !FA.test(L.culture.titleFa) || L.culture.lines.length < 3 || L.culture.lines.length > 5) err('Kulturteil fehlt oder falsche Laenge');
  if (!FA.test(L.grammar.title) || L.grammar.text.length < 150) err('Grammatik fehlt oder zu kurz');
  return { lesson: L, errors };
}

export const wordKey = (en) => en.toLowerCase().replace(/^(to|a|an|the) /, '').replace(/[^a-z' ]/g, '').trim();
