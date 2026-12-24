// node tools/check.mjs [Staffel]  - prueft alle Lektionen oder nur eine Staffel
import { loadAll } from './load.mjs';
const only = process.argv[2];
const { lessons, errors, wordCount } = loadAll();
const show = only ? errors.filter((e) => e.startsWith(only + '-')) : errors;
show.forEach((e) => console.log(e));
console.log(`${lessons.length} Lektionen, ${wordCount} verschiedene Woerter, ${show.length} Fehler`);
process.exit(show.length ? 1 : 0);
