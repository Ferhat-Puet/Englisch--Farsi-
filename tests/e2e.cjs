// Spielt eine ganze Lektion im Browser durch. Start: npm start (Port 8080), dann: node tests/e2e.cjs [url] [bildordner]
const { chromium, devices } = require('playwright');
const assert = require('node:assert/strict');
const U = process.argv[2] || 'http://localhost:8080/', SHOTS = process.argv[3];
(async () => {
  const b = await chromium.launch();
  const c = await b.newContext({ ...devices['iPhone 13'], serviceWorkers: 'block' });
  const p = await c.newPage(); const errors = [], seen = new Set();
  p.on('pageerror', (e) => errors.push(e.message)); p.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  await p.goto(U); await p.waitForSelector('.street');
  const course = await (await p.request.get(U + 'content/course.json')).json();
  const L = course[0], plain = (s) => s.replace(/\*/g, ''), strip = (s) => s.replace(/[.,!?;:"“”…]/g, '').replace(/\s+/g, ' ').trim();

  async function solve(correct) {
    const kind = await p.evaluate(() => {
      const q = (s) => document.querySelector('.exercise ' + s);
      return q('.teach') ? 'teach' : q('.pairs') ? 'pairs' : q('.build') ? 'order' : q('form') ? 'type' : q('.mic') ? 'speak' : q('.chat') ? 'scene' : q('.culture') ? 'culture' : q('.reading') ? 'grammar' : q('.tokens') ? 'mark' : 'options';
    });
    if (SHOTS && !seen.has(kind)) { await p.waitForTimeout(250); await p.screenshot({ path: `${SHOTS}/x-${kind}.png` }); }
    seen.add(kind);
    const over = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); assert.ok(over <= 0, `Ueberlauf bei ${kind}`);
    if (kind === 'pairs') {
      for (const enB of await p.locator('.pairs [data-side=en]').all()) {
        const w = L.words.find((x) => x.en === null) || L.words.find((x) => x.en === undefined);
        const t = await enB.textContent(); const m = L.words.find((x) => x.en === t);
        assert.ok(m && !w); await enB.click(); await p.locator('.pairs [data-side=fa]:not(:disabled)').getByText(m.fa, { exact: true }).click();
      }
    } else if (kind === 'scene') { const m = p.getByRole('button', { name: 'خط بعد' }); while (await m.count()) await m.click(); }
    else if (kind === 'speak') { await p.getByText('الان نمی‌توانم حرف بزنم').click(); return; }
    else if (kind === 'type') { await p.locator('.exercise input').fill('zzz'); await p.locator('.exercise form .primary').click(); if (correct) { await p.getByText('جواب من هم درست بود').click(); return; } }
    else if (kind === 'order') {
      const fa = await p.locator('.prompt').textContent(); const w = L.words.find((x) => x.exFa === fa);
      const T = strip(plain(w.ex)).split(' '); if (!correct) T.reverse();
      for (const t of T) await p.evaluate((x) => [...document.querySelectorAll('.exercise > div > .tokens .token:not(:disabled)')].find((e) => e.textContent === x).click(), t);
      await p.locator('.exercise .primary').click();
    } else if (kind === 'mark') { const fa = await p.locator('.prompt').textContent(); const w = L.words.find((x) => x.fa === fa); const t = strip(w.ex.match(/\*(.+?)\*/)[1]).split(' ')[0]; await p.evaluate((x) => [...document.querySelectorAll('.tokens .token')].find((e) => e.textContent.replace(/[.,!?;:"“”]/g, '') === x).click(), t); }
    else if (kind === 'options') {
      const opts = await p.locator('.options .option').allTextContents();
      const info = await p.evaluate(() => ({ prompt: document.querySelector('.prompt')?.textContent, fa: document.querySelector('.exercise .fa')?.textContent, ask: document.querySelector('.ask').textContent, sent: document.querySelector('.sentence')?.textContent }));
      let good;
      const d = L.drill.find((x) => x.q.replace('___', '') === info.sent), q = L.questions.find((x) => x.q === info.ask), cl = info.fa && L.words.find((x) => x.exFa === info.fa && opts.includes(x.ex.match(/\*(.+?)\*/)[1]));
      const w = info.prompt && L.words.find((x) => (x.en === info.prompt && opts.includes(x.fa)) || (x.fa === info.prompt && opts.includes(x.en)));
      if (d) good = d.options[0]; else if (q) good = q.options[0]; else if (cl) good = cl.ex.match(/\*(.+?)\*/)[1]; else if (w) good = opts.includes(w.fa) ? w.fa : w.en;
      else good = await p.evaluate(() => window.__said ? null : null);
      if (!good) { const said = await p.evaluate(() => window.__last); good = L.words.find((x) => x.en === said)?.fa; }
      assert.ok(good, 'keine Loesung: ' + JSON.stringify({ info, opts }));
      const k = correct ? opts.indexOf(good) : opts.findIndex((o) => o !== good);
      await p.locator('.options .option').nth(k).click();
      assert.equal(await p.locator('.feedback.good').count(), correct ? 1 : 0);
    }
    await p.locator('.feedback .go').click();
  }
  await p.evaluate(() => { const o = speechSynthesis.speak.bind(speechSynthesis); speechSynthesis.speak = (u) => { window.__last = u.text; o(u); }; });
  const play = async (n, correct) => {
    await p.evaluate((h) => { location.hash = h; }, `#/lesson/${L.id}`); await p.locator('.stations button').nth(n).click();
    for (let i = 0; i < 150 && !(await p.locator('.result').count()); i++) { await p.waitForTimeout(55); await solve(correct); }
    assert.equal(await p.locator('.result').count(), 1);
    const t = await p.locator('.result h1').textContent(); if (SHOTS) { await p.waitForTimeout(1500); await p.screenshot({ path: `${SHOTS}/y-result${n}${correct ? '' : '-bad'}.png` }); } return t;
  };
  const get = () => p.evaluate(() => JSON.parse(localStorage.getItem('roya-english')));
  await play(4, false); assert.ok(!(await get()).stations[L.id], 'falscher Test darf nichts freischalten');
  for (const n of [0, 1, 2, 3]) { await play(n, true); assert.ok((await get()).stations[L.id][n], `Station ${n}`); }
  assert.equal(await play(4, true), 'همه‌ی خانه روشن شد!');
  const s = await get(); assert.equal(Object.keys(s.cards).length, 20); assert.ok(Object.values(s.days)[0] > 0);
  await p.getByRole('button', { name: 'خانه‌ی بعدی' }).click(); assert.ok(await p.locator('.stations button').first().isEnabled());
  await p.goto(U + '#/practice');
  for (const t of ['پنج دقیقه‌ی قاطی', 'گوش‌دادن', 'حرف‌زدن', 'وصل‌کردن', 'جمله‌سازی', 'نوشتن']) { await p.getByText(t, { exact: true }).click(); await p.waitForSelector('.session'); await p.getByLabel('بستن').click(); await p.waitForSelector('.cards'); }
  await p.goBack(); assert.deepEqual(errors, []);
  console.log('OK', [...seen].join(', ')); await b.close();
})().catch((e) => { console.error(e); process.exit(1); });
