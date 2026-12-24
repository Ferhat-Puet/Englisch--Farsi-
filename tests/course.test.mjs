import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { loadAll } from '../tools/load.mjs';
import { buildStation, practice, marked, chips, markTokens } from '../js/logic.js';
const { lessons, errors } = loadAll();
test('Lektionen sind formal fehlerfrei', () => assert.deepEqual(errors, []));
test('Der Kurs ist vollstaendig: 6 Staffeln mit je 20 Lektionen', () => {
  assert.equal(lessons.length, 120);
  assert.deepEqual([...new Set(lessons.map((l) => l.id[0]))].join(''), '123456');
});
test('course.json entspricht den Quelltexten', () => assert.deepEqual(JSON.parse(readFileSync(new URL('../content/course.json', import.meta.url))), lessons));
test('Jede Station jeder Lektion laesst sich bauen', () => {
  for (const l of lessons) {
    for (const w of l.words) { w.id = `${l.id}:${w.en}`; assert.ok(markTokens(w.ex).some((t) => t.hit), w.ex); }
    for (let n = 0; n < 5; n++) for (const x of buildStation(l, n)) {
      if (x.options) assert.ok(x.options.length === 4 && x.options.includes(x.w), `${l.id} ${x.w.en}: ${x.options.length} Optionen`);
      if (x.t === 'cloze') assert.equal(new Set(x.options.map((o) => marked(o.ex).toLowerCase())).size, 4);
      if (x.t === 'order') assert.ok(chips(x.en).length >= 3);
    }
  }
  const all = lessons.flatMap((l) => l.words);
  for (const m of ['mix', 'listen', 'speak', 'order', 'type', 'pairs']) assert.ok(practice(m, all, {}).length >= 5, m);
});
test('Der Service Worker kennt alle Skripte', () => {
  const sw = readFileSync(new URL('../sw.js', import.meta.url), 'utf8');
  for (const f of readdirSync(new URL('../js/', import.meta.url))) assert.ok(sw.includes(`'${f.replace('.js', '')}'`), f);
});
