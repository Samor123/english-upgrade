# English Upgrade

A static English-learning site: Reading (B1 & B2), Writing (12 lessons in
three phases), and Grammar (`Have been / Has been`, `Modal Verbs`). Everything
is plain HTML, CSS and JavaScript — no framework, no build step, no
dependencies.

The content is data, not code. The page shell loads first; lesson content is
fetched from JSON files only when a lesson is chosen. Writing and Grammar are
100% English; Reading includes Arabic support for vocabulary, phrases and
question prompts.

## Structure

```
index.html              Shell: tabs, pickers, heroes, empty containers
css/styles.css          All styling
js/app.js               Generic engine: rendering, quizzes, speech
js/data/index.json      Index of lessons, roadmap and tab footers
js/data/reading.json    6 Reading lessons + speaking toolkit + challenges
js/data/grammar/        topic-01.json … one file per Grammar topic
js/data/writing/        lesson-01.json … lesson-12.json
scripts/validate.py     Schema and totals check (Python 3, stdlib only)
```

## Run locally

The page uses `fetch()` to load its JSON, so it must be served over HTTP —
opening `index.html` directly from the file system will not work.

```
python -m http.server 8000
```

Then open <http://localhost:8000/>.

## Validate

```
python scripts/validate.py
```

The script must print `PASS`. It verifies the schema, the quiz answer keys,
the content totals (Writing 70 steps / 120 questions; Reading 48 words /
36 phrases / 24 questions; Grammar 8 steps and 10 questions per topic —
153 example units in topic 1, 151 in topic 2) and the rule that Writing and
Grammar contain no Arabic characters.

## Editing content

- A Writing lesson is one file in `js/data/writing/` plus one entry in
  `js/data/index.json`.
- A Reading lesson is one object in `js/data/reading.json` plus one entry in
  the index.
- A Grammar topic is one file in `js/data/grammar/` plus one index entry.

Never change lesson wording without an explicit instruction. The full data
schema is documented in `AGENTS.md`.

## Publish

The site is published from the `main` branch of the public `english-upgrade`
repository on GitHub Pages:

<https://samor123.github.io/english-upgrade/>

Run `python scripts/validate.py`, check the page locally lesson by lesson,
commit and push. Then verify the live link with the same checks.
