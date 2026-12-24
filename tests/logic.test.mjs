import test from 'node:test';
import assert from 'node:assert/strict';
import * as L from '../js/logic.js';

test('normalisiert Kurzformen, Apostrophe und Zahlen', () => {
  assert.equal(L.normalize('I’m  5, don’t!'), 'i am five do not');
  assert.equal(L.normalize('He is 32.'), 'he is thirty two');
  assert.equal(L.normalize("can't"), 'can not');
});
test('Tippen: exakt, Tippfehler, falsch', () => {
  assert.equal(L.checkTyped('The Apple', 'apple'), 'exact');
  assert.equal(L.checkTyped('restaurnt', 'restaurant'), 'close');
  assert.equal(L.checkTyped('he is here', 'she is here'), 'wrong');
  assert.equal(L.checkTyped('ship', 'sheep'), 'wrong');
  assert.equal(L.checkTyped('  ', 'a'), 'wrong');
  assert.equal(L.checkTyped('I am not tired', "I'm not tired."), 'exact');
});
test('Sprechen markiert fehlende Woerter und nimmt die beste Alternative', () => {
  const r = L.compareSpoken('She lives on this street.', ['she leaves the tree', 'she lives on street']);
  assert.deepEqual(r.words.filter((w) => !w.ok).map((w) => w.w), ['this']);
  assert.equal(r.score, 0.8);
  assert.equal(L.compareSpoken("I'm here", ['I am here']).score, 1);
  assert.equal(L.compareSpoken('Hello', []).score, 0);
});
test('Wiederholung: Abstand waechst nur bei Faelligkeit, Fehler wirft zurueck', () => {
  const now = 1e12;
  let c = L.grade(null, true, now);
  assert.equal(c.s, 1); assert.ok(c.due > now);
  const same = L.grade(c, true, now + 1000);
  assert.equal(same.s, 1); assert.equal(same.due, c.due);
  c = L.grade(c, true, c.due); assert.equal(c.s, 2);
  const bad = L.grade({ ...c, s: 6 }, false, now);
  assert.equal(bad.s, 2); assert.equal(bad.due, now);
});
test('Serie zaehlt, auch wenn heute noch nichts geuebt wurde', () => {
  const now = new Date(2026, 2, 30, 0, 30).getTime(); // rund um die Zeitumstellung
  const k = (n) => L.dayKey(new Date(2026, 2, 30 - n, 12));
  assert.equal(L.streak({ [k(1)]: 3, [k(2)]: 1, [k(4)]: 1 }, now), 2);
  assert.equal(L.streak({ [k(0)]: 3, [k(1)]: 3 }, now), 2);
  assert.equal(L.streak({}, now), 0);
});
test('Zusammenfuehren verliert keinen Fortschritt', () => {
  const a = { ...L.emptyState(), cards: { x: { s: 3, t: 5 } }, stations: { '1-01': [1, 0, 0, 0, 0] }, days: { d: 3 } };
  const b = { ...L.emptyState(), cards: { x: { s: 1, t: 9 }, y: { s: 1, t: 1 } }, stations: { '1-01': [0, 2, 0, 0, 0] }, days: { d: 9 } };
  const m = L.merge(a, b);
  assert.equal(m.cards.x.s, 1); assert.ok(m.cards.y);
  assert.deepEqual(m.stations['1-01'], [1, 2, 0, 0, 0]);
  assert.equal(m.days.d, 9);
  assert.equal(a.cards.y, undefined);
});
test('Sicherungsdatei wird geprueft', () => {
  assert.ok(L.validBackup(L.emptyState()));
  for (const x of [null, [], {}, { v: 1, cards: { a: { s: 99, due: 1, ok: 1, bad: 0 } }, stations: {}, days: {} }, { v: 1, cards: {}, stations: { a: 'x' }, days: {} }]) assert.ok(!L.validBackup(x));
});
test('Freischaltung folgt dem Haustest', () => {
  const ls = [{ id: 'a' }, { id: 'b' }, { id: 'c' }], s = L.emptyState();
  assert.deepEqual(ls.map((_, i) => L.isOpen(s, ls, i)), [true, false, false]);
  s.stations.a = [0, 0, 0, 0, 1];
  assert.deepEqual(ls.map((_, i) => L.isOpen(s, ls, i)), [true, true, false]);
});
test('Ablenker teilen keine Bedeutung mit der Antwort', () => {
  const w = (id, fa) => ({ id, en: id, fa, ex: `x *${id}* y`, exFa: 'ب' });
  const pool = [w('big', 'بزرگ'), w('large', 'بزرگ، وسیع'), w('red', 'قرمز'), w('dog', 'سگ'), w('cat', 'گربه')];
  const o = L.withDistractors(pool[0], pool);
  assert.equal(o.length, 4); assert.ok(!o.some((x) => x.id === 'large'));
});
test('Markierung findet mehrteilige Ausdruecke', () => {
  assert.deepEqual(L.markTokens('Please *wake up*, Leo!').filter((t) => t.hit).map((t) => t.w), ['wake', 'up']);
});
