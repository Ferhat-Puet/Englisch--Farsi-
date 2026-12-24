import { readdirSync, readFileSync } from 'node:fs';
import { parseLesson, wordKey } from './parse.mjs';
const dir = new URL('../content/lessons/', import.meta.url);
export function loadAll() {
  const lessons = [], errors = [], seen = new Map();
  for (const f of readdirSync(dir).filter((f) => /^\d-\d\d\.txt$/.test(f)).sort()) {
    const r = parseLesson(readFileSync(new URL(f, dir), 'utf8'), f.slice(0, 4));
    lessons.push(r.lesson); errors.push(...r.errors);
    for (const w of r.lesson.words) {
      const k = wordKey(w.en);
      if (seen.has(k)) errors.push(`${r.lesson.id}: "${w.en}" gibt es schon in ${seen.get(k)}`);
      else seen.set(k, r.lesson.id);
    }
  }
  return { lessons, errors, wordCount: seen.size };
}
