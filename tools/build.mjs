// Baut aus content/lessons/*.txt die Datei content/course.json fuer die App.
import { writeFileSync } from 'node:fs';
import { loadAll } from './load.mjs';
const { lessons, errors, wordCount } = loadAll();
if (errors.length) { errors.forEach((e) => console.error(e)); process.exit(1); }
writeFileSync(new URL('../content/course.json', import.meta.url), JSON.stringify(lessons));
console.log(`course.json: ${lessons.length} Lektionen, ${wordCount} Woerter`);
