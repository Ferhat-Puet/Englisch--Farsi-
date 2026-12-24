# شهر رویا · Englisch für Persischsprachige

Lern-App mit persischer Oberfläche: 120 Lektionen von A1 bis B2, dazu eine Hörserie in 120 Folgen. Jede Lektion ist ein Haus mit fünf Fenstern, die beim Lernen angehen. Die Wahrzeichen stammen aus Kermanshah: Basar, Tekyeh Moaven al-Molk, Taq-e Bostan, Bisotun, Anahita-Tempel.

Läuft ohne Server, Konto und laufende Kosten. Installierbar auf iPhone, Windows und Mac, nach dem ersten Laden auch offline.

## Veröffentlichen (GitHub Pages)

Settings → Pages → Source: „Deploy from a branch“ → `main`, Ordner `/ (root)` → Save.

## Inhalte ändern

1. Text in `content/lessons/S-NN.txt` bearbeiten (Regeln: `content/FORMAT.md`).
2. `npm run build` prüft alles und erzeugt `content/course.json`.
3. `npm test`

Korrekturlesen geht in der App: تنظیمات → بازبینی متن‌های فارسی. Unnatürliche Sätze ankreuzen und die Liste kopieren.

## Technik

| Datei | Aufgabe |
|---|---|
| `js/logic.js` | Übungen, Antwortprüfung, Wiederholungsabstände, Zusammenführen von Geräten |
| `js/exercises.js`, `js/session.js` | Darstellung und Ablauf der Übungen |
| `js/app.js` | Bildschirme |
| `js/speech.js` | Vorlesen, Spracherkennung, Aufnahme als Ersatz |
| `js/city.js` | Häuser und Wahrzeichen |
| `tests/` | `npm test`; Browser-Durchlauf: `npm start`, dann `node tests/e2e.cjs` |

Der Fortschritt liegt nur im Browser des jeweiligen Geräts. Sicherungsdateien führen mehrere Geräte zusammen. Für das Sprechtraining kann der Browser die Aufnahme an den Erkennungsdienst seines Herstellers senden.

Schriften: Vazirmatn und Atkinson Hyperlegible, beide unter offener Lizenz (`fonts/`).
