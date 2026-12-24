# Lesson authoring guide

One file per lesson: `content/lessons/S-NN.txt` (S = season 1–6, NN = 01–20). Check with `node tools/check.mjs S`.

Learner: adult Persian speaker, 35, reads Persian fluently, knows Latin letters, very little English. Goal: talk to clients at work and watch films/series in English. American English.

## Format

```
# English title | عنوان فارسی | emoji | kind          (kind: daily, work, film, review)
@words
word or phrase | معنی | Example with the *word* marked. | ترجمه‌ی جمله     (exactly 20 lines)
@grammar | عنوان فارسی
Persian explanation, several short lines. English bits in `backticks`.
@drill
She ___ happy. | is | are | am | توضیح کوتاه فارسی       (exactly 8; sentence | CORRECT | wrong | wrong | why)
@scene | English title | عنوان فارسی
Mina: Hello! | سلام!                                    (8–20 lines: Speaker: English | فارسی)
@questions
Question | CORRECT | wrong | wrong                      (exactly 3, about the scene)
@culture | English title | عنوان فارسی
English sentence. | ترجمه‌ی فارسی                        (3–5 lines, one connected mini text)
```

## Rules

- `|` only as separator. In every example exactly ONE pair of `*…*` around the target word as it appears (inflected is fine; for split phrasal verbs choose an unsplit example). 2–18 words per example.
- **words**: dictionary form (`go`, not `to go`; `apple`, not `an apple`). High-frequency, useful in talk and film. Phrases are welcome where useful. No word that appears in another lesson (the checker reports duplicates); use the topics to stay in your lane. Persian meaning short: 1–3 equivalents separated by `،`.
- Examples must be natural, self-contained, and mostly use words the learner has met by then. They also serve as word-order, dictation, cloze and speaking exercises, so the blank should be guessable and the word order unambiguous where possible. Vary the subjects and situations; no filler like "This is a good X" twenty times.
- **Persian**: natural contemporary standard Persian, simple and warm, informal تو when addressing the learner; Persian ی ک and correct half-spaces (می‌روم, کتاب‌ها). Translate meaning, never word for word. Scene translations may be mildly colloquial but use standard spelling.
- **grammar**: explain the lesson's point via contrast with Persian, name the typical mistake Persian speakers make, 3+ mini examples with translation. 80–180 words.
- **drill**: exercises the grammar point. Exactly one option may be right; wrong options must be clearly wrong in standard English. The `why` cell must explain, in Persian.
- **scene**: next episode of the series below; reuses at least 8 of the lesson's words; uses the grammar point; ends with a small hook. Length: S1 8–10 lines, S2 10–12, S3 12–14, S4–S6 14–20. Speakers use first names (Mr. Bennett, Mrs. Finch as written). `Narrator` allowed sparingly. S5–S6 use film-like natural speech (contractions, interruptions, idioms).
- **questions**: S1 in Persian (questions and answers), S2 question in English with Persian answers, S3+ entirely English. The answer must be unambiguous from the scene.
- **culture**: the learner is from Kermanshah and learns best when English meets her own culture. Each lesson closes with a mini text she could say to an English-speaking friend or client about Iran or Kermanshah, at the lesson's level, loosely tied to the topic. State only well-established facts; leave out dates, numbers and superlatives unless you are certain. Warm, not touristy, no politics or religious judgement. Lanes, so seasons do not repeat each other:
  S1 everyday Kermanshah and home: the city and its mountains, tea, bread, family visits, taarof, sweets like nan-berenji and kak, khoresh-e khalal, dandeh kabab, Kurdish language, seasons in the Zagros.
  S2 Iranian year and hospitality: Nowruz, haft-sin, Yalda night, Chaharshanbe Suri, Sizdah Bedar, bazaar, picnics, guests, dishes, weddings.
  S3 places: Taq-e Bostan, Bisotun, Tekyeh Moaven al-Molk, the old bazaar of Kermanshah, Paraw cave, the Anahita temple in Kangavar, then other Iranian places.
  S4 stories and poets: Shirin and Farhad (Farhad carving Mount Bisotun), Shahnameh, Rostam, Simorgh, Hafez and fal, Saadi, Khayyam, Rumi, proverbs.
  S5 crafts, music, building, cinema: carpets, tilework, giveh/klash shoes, tanbur, daf, Persian gardens, wind towers, qanats, Iranian cinema, Persian proverbs next to English idioms.
  S6 bridges: Bisotun's three-language inscription and how it helped decipher cuneiform, Persian words in English (bazaar, pajamas, paradise, caravan, checkmate), Khwarizmi and 'algorithm', Avicenna, explaining your culture at work, living between two languages.
- Also let Iranian life appear naturally in about a quarter of the examples and drills (names like Sara, Farhad, Shirin, Dara; Kermanshah, tea, Nowruz, a family lunch), next to normal American life.
- Use no real brand, person or lyric.

## The series: "The Lights of Rosewood Street" (چراغ‌های خیابان رزوود)

Mina (30s, she, newly arrived from Kermanshah, Iran) · Jack (neighbour, he, repairs old film projectors) · Olivia (she, owns the café) · Leo (Olivia's son, 10) · Grace (she, Mina's boss at Harbor Studio, a small interior-design office) · Mr. Bennett (important client, property developer) · Mrs. Finch (old lady upstairs, private, loves tea) · Sahar (Mina's sister, from S4).

Mina's home town is part of the plot: she carries Kermanshah with her (her grandmother's recipes, sayings, Bisotun). The lost film "The Last Light" retells the legend of Shirin and Farhad, so Mina recognises what the others cannot. From S3 on this is what solves the riddles.

- **S1** Mina moves into 12 Rosewood Street, the dark street where the lamps do not work. She meets the neighbours, gets by with little English, finds an old key in a kitchen drawer. End: she gets an interview at Harbor Studio, and one street lamp suddenly turns on.
- **S2** First weeks at Harbor Studio, first clients, Mr. Bennett. Mina and Leo try the key everywhere. End: it opens the Aurora, a cinema closed for thirty years.
- **S3** The friends secretly clean the Aurora. They find a film, "The Last Light", with its final reel missing. Mr. Bennett wants to buy the street, and he is Mina's client. End: a letter signed "E.V." hidden in the projector.
- **S4** E.V. is Eleanor Voss, an actress who vanished thirty years ago. Sahar visits. Mina is torn between job and cinema. End: a photo shows Jack's father next to Eleanor; Jack knew and said nothing.
- **S5** Mistrust between Mina and Jack, investigation, negotiations with Mr. Bennett. They learn Mrs. Finch upstairs IS Eleanor, and why she left. End: she has the last reel, but the demolition date is set.
- **S6** The fight for the cinema: city council, press, a plan that makes business sense, Mr. Bennett's change of heart. Reopening night, the last reel is shown, every lamp on Rosewood Street comes on. Mina decides about her future.

## Curriculum (NN title — kind — grammar point)

### Season 1 (A1, first steps)
01 Hello and goodbye — daily — I am / you are
02 Where are you from? — daily — he / she / it is (او = he or she)
03 Numbers 1–20 — daily — plural -s
04 My family — daily — my, your, his, her
05 Things around me — daily — a / an, this / that
06 Colors and descriptions — daily — adjective before noun
07 Food and drink — daily — I like / I don't like
08 Home and rooms — daily — there is / there are
09 Days and time — daily — at, on, in
10 One week on Rosewood Street — review — word order subject-verb-object (words: common verbs)
11 My daily routine — daily — simple present, he/she -s
12 Jobs — work — do / does questions
13 Body and feelings — daily — have / has
14 Clothes — daily — present continuous
15 Weather and seasons — daily — it is … (dummy it)
16 Town and transport — daily — imperatives, directions
17 Shopping and prices — daily — how much / how many
18 Welcoming a client — work — can I / could you
19 On the phone — work — I'd like …
20 Little words from films — film — what / where / who / why questions (words: Come on, Wait, Really, Of course …)

### Season 2 (A1–A2)
01 First day at work — work — the vs a/an
02 In the kitchen — daily — some / any
03 At the restaurant — daily — would like, polite requests
04 At the doctor — daily — should
05 Bigger numbers, dates, money — daily — ordinals and dates
06 Yesterday — daily — was / were
07 What did you do? — daily — past simple regular
08 Travel and hotel — daily — past simple irregular
09 Making appointments — work — present continuous for future
10 Free time and hobbies — review — -ing after like / love / enjoy
11 Comparing things — daily — comparatives
12 The best and the worst — daily — superlatives
13 Plans — daily — going to
14 Emails and messages — work — will for offers and promises
15 The apartment and repairs — daily — need to / have to
16 Personality — daily — adverbs -ly
17 Handling a customer's question — work — question word order
18 Animals and nature — daily — prepositions of place and movement
19 Everyday phrasal verbs I — film — phrasal verbs
20 How people really talk I — film — gonna, wanna, gotta, contractions

### Season 3 (A2–B1)
01 Life changes — daily — used to
02 Experiences — daily — present perfect
03 Since and for — daily — present perfect vs past
04 Health and habits — daily — quantity: too much / enough
05 Meetings — work — agreeing and disagreeing
06 Telling a story — film — past continuous
07 News and media — daily — passive (present)
08 Technology and internet — daily — if + present (zero / first conditional)
09 Complaints and solutions — work — polite language: could, would, I'm afraid
10 Friendship — review — relative clauses who / which / that
11 City life — daily — must / might / may
12 Money and banking — daily — verb + to vs verb + -ing
13 Prices and offers — work — countable / uncountable business nouns
14 Love and relationships — film — so / such, because / although
15 Feelings in depth — film — -ed / -ing adjectives
16 Accidents and emergencies — daily — reflexives, passive (past)
17 Describing places — daily — prepositional phrases, stative verbs
18 Presenting your work — work — linking words: first, then, finally
19 Everyday phrasal verbs II — film — separable phrasal verbs
20 How people really talk II — film — fillers: well, you know, kind of, I mean

### Season 4 (B1)
01 Mysteries — film — must have / can't have (light)
02 Learning and education — daily — present perfect continuous
03 Work-life balance — work — second conditional
04 Negotiating — work — if we…, would you…
05 Family conflicts — film — wish + past
06 Culture and customs — daily — be used to / get used to
07 Law and rules — daily — be allowed to / be supposed to
08 Crime stories — film — past perfect
09 Food culture — daily — articles in depth
10 Memory lane — review — narrative tenses mixed
11 Environment — daily — future forms compared
12 Problem solving — work — modal verbs for advice and deduction
13 Reported conversations — film — reported speech
14 Travel troubles — daily — indirect questions
15 Marketing and social media — work — passive with modals
16 Character and reputation — film — as … as, like / as
17 Phone and video calls — work — clarifying: did you say…?
18 Body language — film — verbs of sound and movement
19 Phrasal verbs for work and life — film — three-part phrasal verbs
20 Humor and sarcasm — film — question tags

### Season 5 (B1–B2)
01 Trust and betrayal — film — third conditional
02 Persuading — work — emphasis: do / did, what I need is…
03 Emotions at full volume — film — adverbs of degree
04 Money and business growth — work — trends: rise / fall, by / to
05 Health and mind — daily — gerunds as subject
06 Investigations — film — deduction in the past
07 Difficult clients — work — softening bad news
08 Politics and society — daily — passive reporting: it is said that
09 Science and discovery — daily — cause and effect
10 Confessions — review — mixed conditionals
11 Home and architecture — work — have something done
12 Fame and cinema — film — participle clauses
13 Idioms I — film — idioms with body parts
14 Contracts and deadlines — work — unless, as long as, provided
15 Time — daily — by the time, until, future perfect
16 Arguing and making up — film — should have / shouldn't have
17 Courage and fear — film — verb patterns: make, let, help
18 Numbers and facts — work — quantifiers in depth
19 Phrasal verbs for emotion and conflict — film — phrasal verbs with several meanings
20 Fast speech — film — reductions: whaddya, coulda, lemme, dropped sounds

### Season 6 (B2, film level)
01 Taking a stand — film — inversion for emphasis (Never have I…)
02 Community and city hall — daily — formal vs informal register
03 Giving a speech — work — rhetorical structure
04 In the press — daily — headline language
05 Pitching an idea — work — hedging and confidence
06 Strategy — work — complex linking: whereas, despite, in spite of
07 In court — film — legal drama language, formal passives
08 In the hospital — film — medical drama language, urgent imperatives
09 Detectives — film — police drama language, ellipsis (Seen him?)
10 Workplace politics — review — reading between the lines
11 Idioms II — film — idioms from work and sport
12 Slang — film — informal intensifiers and reactions
13 Romance and comedy — film — irony, teasing, understatement
14 Fantasy and history — film — old-fashioned and epic language
15 Thriller — film — suspense, warnings, threats
16 British and American — film — differences in words and grammar
17 Success and failure — work — nominalisation
18 Collocations that sound natural — daily — make / do / take / have / get
19 Art and storytelling — film — discussing films and opinions
20 Lights on — review — everything together
