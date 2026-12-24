// Prueft Offline-Betrieb und das Zusammenfuehren zweier Geraete. node tests/offline.cjs [url]
const { chromium } = require('playwright'); const assert = require('node:assert/strict'); const fs = require('node:fs');
const U = process.argv[2] || 'http://localhost:8080/';
(async () => {
  const b = await chromium.launch(), c = await b.newContext({ acceptDownloads: true }), p = await c.newPage();
  await p.goto(U); await p.waitForSelector('.street'); await p.evaluate(() => navigator.serviceWorker.ready); await p.waitForTimeout(800);
  await p.reload(); await p.waitForSelector('.street');
  await c.setOffline(true); await p.reload(); await p.waitForSelector('.street'); console.log('offline ok'); await c.setOffline(false);
  await p.evaluate(() => { const s = { v: 1, cards: { '1-01:hello': { s: 3, due: 1, ok: 3, bad: 0, t: 5 } }, stations: { '1-01': [1, 1, 1, 1, 1] }, days: {}, flags: {}, settings: {} }; localStorage.setItem('roya-english', JSON.stringify(s)); });
  await p.goto(U + '#/settings'); await p.reload();
  const [d] = await Promise.all([p.waitForEvent('download'), p.getByText('گرفتن فایل پشتیبان').click()]); const f = await d.path();
  const c2 = await b.newContext(), q = await c2.newPage(); await q.goto(U + '#/settings'); await q.waitForSelector('.settings');
  await q.setInputFiles('input[type=file]', { name: 'x.json', mimeType: 'application/json', buffer: Buffer.from('{"v":2}') }); await q.getByText('فایل پشتیبان این برنامه نیست').waitFor();
  await q.setInputFiles('input[type=file]', { name: 'b.json', mimeType: 'application/json', buffer: fs.readFileSync(f) }); await q.getByText('با هم یکی شد').waitFor();
  await q.goto(U + '#/lesson/1-02'); assert.ok(await q.locator('.stations button').first().isEnabled()); console.log('sicherung ok'); await b.close();
})().catch((e) => { console.error(e); process.exit(1); });
