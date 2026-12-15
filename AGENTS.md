# AGENTS.md — English Upgrade

Standing contract for the OpenCode agent working on this project. Read this file together with PLAN.md before starting any work.

## 1. Task authority
- PLAN.md is the task authority. Execute only the stage it points to, then update the plan and stop.
- Albert's trigger phrase is: "نفّذ الخطة PLAN.md وحدّثها بعد الانتهاء."
- If the next-stage pointer in PLAN.md is missing or unclear, STOP and report instead of guessing.
- Never start a stage Albert did not ask for. One stage per run.

## 2. Scope — local files only
- The repository root is the working folder. Work only here. Do not touch any other folder, repository, or project.
- There is no Google Drive on this machine. Albert transfers files manually. The remote for this project is GitHub (the `english-upgrade` repository); never push to any other repository.
- Do not modify the downloaded source files (index.html and any accompanying files in this folder). They are the reference. Build in this repository root.

## 3. Project rules
- Static project only: plain HTML/CSS/JS. No framework, no build step, no server, no database, no Workers/R2 — unless Albert explicitly orders it.
- Content is data, not code: lesson content lives in JSON data files; the engine (app.js) is generic and contains no lesson content.
- No content change without an explicit order from Albert: no rewording, no deletion, no addition. A one-character difference from the source is a failure.
- British English throughout. Writing and Grammar are 100% English with no Arabic at all. Reading keeps Arabic support.
- Load on demand: the shell, CSS and engine load first; a lesson's JSON loads only when chosen.
- The installable-app layer is part of the static project: `manifest.webmanifest`, `sw.js` and `icons/`. The service worker caches files only; it never adds a backend, a database or a network dependency.
- No dependencies of any kind. The validation script uses the Python 3 standard library only.

## 4. Quality rules
- Knowledge is a trust (amanah): leave nothing, however small. Fix every defect and every polish note before delivery.
- No invented numbers, dates, names, or quotes. Every count must be verified from the source file.
- Verification before handover: run scripts/validate.py (it must pass), check the page locally lesson by lesson, then verify the live site after pushing. Publish only after verification with zero errors and zero warnings in the project's own code. Third-party warnings, if any, must be recorded and reported, never suppressed.
- If a required tool, download, or check is unavailable, STOP and report rather than working around it with an unapproved substitute.

## 5. Git and publishing
- Work on the main branch. Commit with a clear message. Push to the `english-upgrade` repository only.
- CI signal: `.github/workflows/validate.yml` runs on every push to `main` and every pull request targeting `main` — nothing else triggers it. One job (`validate`, `runs-on: ubuntu-24.04`) runs `python scripts/validate.py` (must print PASS), `node --check` on all 9 engine files (`js/core.js` … `js/init.js`) and `node --check sw.js`. No build, no deploy, no secret, no third-party action. `.github/` ships as inert static content with the site and has no runtime effect.
- Branch protection: `main` requires the green `validate` context for pull-request merges (`strict: true`; `enforce_admins: false` so the agent's direct-push-to-`main` flow keeps working). Direct pushes stay admin/agent-only: after every push watch the run green with `gh run watch <run-id> --exit-status`, and on any red run stop, fix forward immediately, re-verify, and report. Publishing on red is forbidden.
- How to read a failed run: open the run URL from the push output or `gh run list`, expand the failed step (`validate data`, `check app.js`, or `check sw.js`); `validate.py` prints `FAIL — N error(s)` with one line per error naming the file and rule. Fix the named cause, run `python scripts/validate.py` locally to PASS, then push again.
- After pushing, verify the live GitHub Pages link with the same checks used locally.
- Never force-push. Never rewrite history.

## 6. Decisions that need Albert
- Repository name, hosting, design, new dependencies, any content change, and any change to the plan itself. Report and wait.

## 7. Handover
- End every run with an exact handover list naming every file and whether it is new or a replacement, plus the commit SHA and the live link.
- Report in Arabic.

## 8. Project structure

Note: the repository root is the working folder named in section 2, so
every path below is relative to the repository root. PLAN.md is the task
authority; the repository also holds a copy of the current plan at its root,
which is a record and is not used by the published site.

```
english-upgrade/
  index.html                 Shell only: tabs, pickers, heroes, empty containers
  manifest.webmanifest       Web app manifest (name, icons, colours, standalone)
  sw.js                      Service worker: app-shell precache and offline cache
  icons/                     Generated app icons (192, 512, maskable, Apple, favicons)
  icon.png                   Master app artwork (source for icons/)
  fonts/                     Self-hosted fonts: 14 WOFF2 + 3 OFL licences (Lexend, Manrope, Noto Sans Arabic)
  css/styles.css             All styling, moved verbatim from the original page
  js/core.js … js/init.js    Modular engine (9 files): rendering, quizzes, speech, progress
  js/data/index.json         Index of lessons/topics, roadmap, stats helpers
  js/data/reading/           One file per Reading lesson (today lesson-01 … lesson-10) plus speaking.json
  js/data/audio/             Recorded Reading audio: one passage + one dialogue MP3 per lesson
  js/data/grammar/           One file per Grammar topic (today topic-01 … topic-04)
  js/data/writing/           One file per Writing lesson (today lesson-01 … lesson-12)
  scripts/validate.py        Schema, counts, Arabic and PWA checks (stdlib only)
  scripts/bump_version.py    Single-source shell VERSION and ?v= bump (stdlib only)
  AGENTS.md                  This contract
  README.md                  Project description and local run instructions
  .gitignore                 OS/editor and Python cache noise
```

- `index.html` holds only static chrome: page title, tab labels, hero text and
  stats, section headings, empty pickers and empty lesson containers. It holds
  no lesson content.
- The engine (`js/core.js` … `js/init.js`) holds no lesson content and no per-lesson code. It renders every
  tab from the JSON files and wires the quiz and listen behaviour. A listen
  button plays the lesson's recorded MP3 when the data wires one
  (`audioPassage`/`audioDialogue`); otherwise it uses device speech synthesis
  with an en-GB preference. Pressing the playing button again stops playback,
  and starting any sound stops the previous one.
- The Reading tab loads each lesson's own file when selected, like Writing/Grammar;
  `speaking.json` loads with the tab.
  Writing loads `writing/lesson-XX.json` only when that lesson is selected.
  Grammar loads `grammar/topic-XX.json` only when that topic is selected.
- Navigation is list-to-detail with hash routes: `#/reading`, `#/writing`,
  `#/grammar` are the lists (single-column vertical lists at all widths;
  Writing shows its phased roadmap);
  `#/reading/<id>`, `#/writing/<number>`, `#/grammar/<number>` are the details.
  Only the detail route fetches its lesson file; lists never fetch lessons.
  The detail view shows a back bar (`← Lessons`, aria-label Back to lessons)
  inserted at the top of the lesson container; activating it returns to its tab
  list and scrolls the opened card into view. Browser back and forward move
  through hash history. An invalid hash falls back to its tab list (or the
  Reading list) and the fallback writes the resolved list hash. The Stage 8
  control is gone; the detail-only `#detailBackFloat` is current.
- Growth checklist (append-only, new lessons go at the end): one new JSON file
  in the tab's data folder (`lesson-*.json` for Reading/Writing,
  `topic-*.json` for Grammar); one new index entry in `js/data/index.json` in
  display order (and, for Writing, appended to the matching phase's `lessons`
  array); one verified-count row in `READING_VOCAB`, `WRITING_LESSONS` or
  `GRAMMAR_TOPICS`; one size-budget row in `SIZE_BUDGETS` for the new lesson
  JSON and one for every new MP3; the affected hero `data-stat` number(s).
  The engine, CSS, `index.html` structure, routes, service worker and docs need
  no per-lesson edit. A lesson with no verified-count or budget row still fails.
- `manifest.webmanifest`, `sw.js` and `icons/` make the app installable. The
  service worker precaches the shell (page, CSS, engine, index, speaking data,
  manifest, icons and the 14 self-hosted font files) and caches lesson files as they are opened; it never
  precaches every lesson. `icon.png` is the master artwork and `icons/` holds
  the generated sizes; never edit the generated icons by hand. `fonts/` holds
  the unedited WOFF2 downloads (Lexend, Manrope, Noto Sans Arabic) plus their
  three OFL licences; there is no third-party runtime request.

## 9. Data schema (version 1)

Every data file is UTF-8 JSON with `"schemaVersion": 1`. Field names are
case-sensitive.

### 9.1 Quiz question — shared by all three tabs

```json
{
  "q": "Sarah ___ in a hospital.",
  "qar": "اختر الإجابة الصحيحة",
  "opts": ["works", "is work", "working", "work yesterday"],
  "a": 0,
  "why": "A job is a fact → present simple: she works."
}
```

Required fields:
- `q` (string): the question text, without its number.
- `opts` (array of strings, at least two, no duplicates): the options.
- `a` (integer): the **zero-based index of the single correct option** in
  `opts`. Example: `"a": 0` marks the first option correct.
- `why` (string): the explanation shown after answering.

Optional field:
- `qar` (string): the Arabic instruction under the question. It is required for
  every Reading question and forbidden in Writing and Grammar (which are 100%
  English).

A quiz object is:
```json
{
  "title": "Test yourself — Clear Sentences",
  "subtitle": "Ten questions, from Step 1 to Step 4. Answers and reasons appear immediately.",
  "note": "Choose the correct answer.",
  "questions": [ /* question objects */ ]
}
```
`note` is the small instruction used by Writing and Grammar questions that do
not carry their own `qar`.

### 9.2 Reading lesson (one file per lesson in `js/data/reading/`, today lesson-01 … lesson-10)

Each `lesson-*.json` file (today lesson-01 … lesson-10) holds one lesson object with
`schemaVersion` as its first key, followed by:

A Reading lesson object has:
- `id`, `level` (`B1`/`B2`), `tag`, `tagClass` (`t1`/`t2`/`t3`), `title`
- `arTitle` (Arabic), `meta`
- `passageTitle`, `passageSub`, `passage` (array of HTML paragraphs)
- `checkQ`, `checkA`
- `vocab` (array whose length the topic dictates, maximum 20, verified per lesson in `validate.py`): `{ "w", "pos", "def", "ar", "ex" }` — `ar` is Arabic,
  `ex` is the example with the target word in `<b>`
- `grammarTitle`, `grammarIntro`, `grammar` (array): `{ "h", "p", "ex" }`
- `compare`: `{ "head": [ ... ], "rows": [ [ ... ], ... ] }`
- `phrases` (array of 6): `{ "en", "ar" }`
- `dialogueTitle`, `dialogue` (array): `{ "who", "cls", "init", "text" }` —
  `cls` is `av-a` or `av-b`
- `quiz` (array of 4 question objects)
- `speakPrompt`
- `audioPassage`, `audioDialogue` (optional): relative paths to the lesson's
  recorded MP3s (for example `js/data/audio/meet-passage.mp3`). When present,
  the passage Listen button and the dialogue Play-all button play the recording;
  when absent, they fall back to speech synthesis. Every other listen button
  (words, phrases, dialogue lines, toolkit) always uses speech synthesis.

**B2 size standard (Albert, 2026-12-14):** every future B2 Reading lesson is built at full B2 size — a passage of 400–450 words whose ideas develop across paragraphs, and a longer dialogue containing negotiation or a complication, not only quick questions and answers. Vocabulary stays at a maximum of 20 words, chosen by the density of the topic, and the quiz stays at 4 questions. This standard applies to future lessons; it does not require rewriting Lesson 8.

`speaking.json` holds the speaking data with three keys: `schemaVersion`,
`speakingToolkit` (8 objects) and `challenges` (2 objects).

`speakingToolkit` items: `{ "title", "description", "prompt", "speech" }`.
`challenges` items: `{ "title", "intro", "days": [ { "label", "text" } ] }`.

### 9.3 Writing lesson (`writing/lesson-XX.json`)

```json
{
  "schemaVersion": 1,
  "id": "writing-01",
  "tab": "writing",
  "number": 1,
  "title": "Clear Sentences",
  "heading": "Lesson 1 — Clear Sentences",
  "subtitle": "The foundation of all good writing. …",
  "overview": "<div class=\"panel-head\">…</div>",
  "steps": [
    {
      "badge": "Step 1 · Easiest · Subject + Verb",
      "badgeClass": "",
      "title": "1. A sentence needs a subject and a verb",
      "html": "<span class=\"step-badge\">…</span>…"
    }
  ],
  "summary": "<b>✓ You now know every mark:…</b>",
  "task": { "title": "Your writing task — …", "html": "<h2>…</h2>…" },
  "quiz": { "title": "…", "subtitle": "…", "note": "Choose the correct answer.", "questions": [ … ] }
}
```

- `overview`, `steps[].html`, `summary` and `task.html` are the exact inner
  HTML of the original panels (the engine adds the `<section class="panel">`
  wrapper). `steps[].badge`, `badgeClass` and `title` mirror the badge and
  heading inside `html`; `html` is authoritative for rendering.
- `summary` is `null` only for Lesson 1, whose correct-box sits inside Step 4.
- Lesson 1 has 4 steps, every later lesson 6 steps today (today 70 steps across 12 lessons); the `WRITING_LESSONS` table is authoritative.
- Each step must contain a step badge, a grammar rule, a mistake alert, a
  “Don't confuse it” box and an example block.
- Each quiz has 10 questions today (today 120 questions across 12 lessons); the `WRITING_LESSONS` rows are authoritative.

### 9.4 Grammar topic (`grammar/topic-XX.json`, today topic-01 … topic-04)

One file per topic (today topic-01 … topic-04). Same shape as a Writing lesson (`number`: the topic number,
`tab`: `"grammar"`), with:
- `heading`, `title`, `subtitle`, `meta`, `overview`
- `steps` (8 steps and 10 questions today): the same `badge` / `badgeClass` / `title` / `html`
  shape
- `summary` (the quick-summary panel)
- `quiz` (10 questions today)

The Grammar example-unit totals today are 153 for topic 1, 151 for topic 2, 115
for topic 3 and 135 for topic 4, counted as: every `.exline` sentence (sentences separated by `·`
count separately), plus every `.vs-item .sent`, the 10 summary sentences and
the overview table examples (5 for topic 1, 9 for topic 2, 8 for topic 3, 10 for topic 4).
The `GRAMMAR_TOPICS` rows are authoritative (today 8 steps and 10 questions per topic, with 153, 151, 115 and 135
example units); a future topic may differ and updates this text plus the three static Grammar hero figures.

### 9.5 Index (`index.json`)

- `tabs`: `{ "reading": { "footer" }, "writing": { "footer" }, "grammar": { "footer" } }`
- `reading`: `{ "speakingFile", "lessons": [ { "id", "order", "level", "tag", "tagClass", "title", "arTitle", "meta", "file" } ] }` — there is no tab-level lesson file; each entry carries its own `file` (for example `js/data/reading/lesson-01.json`), and `speakingFile` is `js/data/reading/speaking.json`
- `writing`: `{ "phases": [ { "label", "title", "lessons": [numbers] } ], "lessons": [ { "number", "id", "file", "roadmapTag", "roadmapTagClass", "ready", "roadmapTitle", "roadmapDescription", "roadmapMeta" } ] }` — display order is the index array order, which must equal the flattened phase order
- `grammar`: `{ "lessons": [ { "number", "id", "tag", "tagClass", "title", "description", "meta", "ready", "file" } ] }` — there is no tab-level `file`; each entry carries its own `file` (for example `js/data/grammar/topic-01.json`)

The pickers and the Writing roadmap read only from the index in index/phase order, so adding a lesson needs one
index entry and never an engine change.

### 9.6 Progress memory (local-only)

- Key: `english-upgrade:progress:v1`; JSON: `{ "version": 1, "last": { "reading", "writing", "grammar" }, "lessons": { "<lesson id>": { "opened", "quiz": { "answers", "total", "updated" } } } }`.
- `answers.length === total`; `completed` is not stored; `EU.quizDone` derives it (all entries non-null). The lesson id is the stable key; changing an id intentionally loses that lesson's progress.
- No network, no account, no third-party storage. Private mode or quota gives session-only in-memory progress; the app never shows an error and never blocks.
- Reset: per-tab `Reset progress` button with native confirm; `EU.progressClearTab` deletes only that tab's records and sets `last[tab] = null`.

## 10. Validation

Run before every publish:

```
python scripts/validate.py
```

It must print `PASS` and exit with code 0. It checks required fields, derived totals (Reading lessons/words/phrases/questions derived from the data with `READING_VOCAB` authoritative; Writing lessons/steps/questions derived with `WRITING_LESSONS` authoritative, today 12 lessons / 70 steps / 120 questions; Grammar per-topic steps/examples/questions from `GRAMMAR_TOPICS` authoritative, today topics 1–4: 8 steps and 10 questions each with 153, 151, 115 and 135 example units), the nine hero `data-stat` values and exact labels plus the three static Grammar figures (12 `<b>` in `.hero-stats`: 9 with `data-stat` and 3 static), every quiz's single correct
answer, and that Writing and Grammar contain no Arabic character. It also checks
that every wired Reading recording (`audioPassage`/`audioDialogue`) exists and
is a valid non-empty MP3. It also checks
the PWA files: the manifest fields, every icon's existence and pixel size, the
service worker's precache list and the service worker registration in
`js/pwa.js`. Icon URLs in the manifest, in `index.html` and in the service
worker precache carry a cache-busting `?v=` query; the validator strips the
query to check the file and requires the query on every icon URL. Single-source rule: `var VERSION` in `sw.js` is the source of truth; every discovered `?v=` value (PRECACHE list in `sw.js`, `src` values in the manifest, `href` values in `index.html`) must string-equal it, zero discovered is FAIL, and no count is hardcoded so a future icon is covered automatically. Growth hygiene: every `js/data/reading/lesson-*.json`, `js/data/grammar/topic-*.json` and `js/data/writing/lesson-*.json` file must have exactly one index entry carrying that exact `file` value and every index entry's `file` must resolve to an existing file (each direction fails with its own message); `speaking.json` must equal `speakingFile`; every `*.mp3` under `js/data/audio/` must be wired from some lesson's `audioPassage`/`audioDialogue` and every wired MP3 must exist (dotfiles and non-MP3 helpers such as `.DS_Store` are ignored by name and never fail the build); any other `*.json` directly under `js/data/reading/` fails while the old combined-file guard is kept as its own explicit check; sizes are bounded by the `SIZE_BUDGETS` table (`[floor(0.5 × measured), ceil(2 × measured)]` from the committed sizes, same verified-count discipline as `GRAMMAR_TOPICS`/`READING_VOCAB`, so a lawful larger lesson updates its own row with recount proof in its own content commit and budgets never block lawful growth); duration is deliberately not estimated because stdlib MPEG frame-walking is too brittle for this repo's ID3v2.4 + VBR headers, so the byte-size bounds are the check rather than a best-effort estimator. Font checks: every `@font-face` `src` in `css/styles.css` resolves to a file under `fonts/` and every `.woff2` is referenced (both directions); every referenced font is in the `sw.js` precache and every precached `fonts/` file exists; every font is a non-empty WOFF2 and the three OFL licences exist non-empty; the summed WOFF2 bytes stay within `FONTS_TOTAL_BUDGET`; no `?v=` in a font URL and no remote font URL, `@import`, `fonts.googleapis.com` or `fonts.gstatic.com` in `index.html`, `css/styles.css` or `sw.js`. Publishing is forbidden if it fails. CI runs the same checks on every push and pull request to `main`; merges require the `validate` check green, and any red run forbids further publishing until green.

## 11. Installable app (PWA)

- The site must remain installable by the browser's own flow on Android, iPhone
  and desktop Chrome/Edge: no store, no packaging, no extra dependency.
- `manifest.webmanifest` declares `name`, `short_name`, `start_url`, `scope`,
  `display: standalone`, `background_color`, `theme_color` and `lang: "en"`.
  It declares 192×192 and 512×512 `any` icons plus a 512×512 `maskable` icon.
  `index.html` links the manifest, the 180×180 Apple touch icon, the favicons,
  `theme-color` and the Apple standalone meta tags.
- `sw.js` precaches the app shell, the speaking data and the local fonts; lesson data is
  network-first with a cache fallback and is cached as it is opened. Navigation
  is network-first so a new deployment appears immediately. Local fonts are
  precached with the shell. The Stage 8 floating control is gone; the detail-only `#detailBackFloat` (with `#backToPicker` back bars) is current. `VERSION` in `sw.js` is the single source of truth and is bumped only through `python scripts/bump_version.py` whenever a shell file changes (never hand-edited): UTC date `YYYY-MM-DD` for the first bump of the day, `YYYY-MM-DD.N` one past the highest taken suffix when the current day lineage is taken; rerunning when the files already equal the computed VERSION writes nothing; `--check` verifies without writing. The bump rotates the version-named `AUDIO_CACHE`, so recorded audio (about 16.5 MB total) re-downloads on next play — accepted, not hidden.
- Icon URLs carry a cache-busting `?v=VERSION` query in `manifest.webmanifest`,
  in the `index.html` icon links and in the `sw.js` precache list, so a new icon
  forces Android/Chrome to fetch it and rebuild the installed app icon instead
  of reusing the launcher's cached copy. Every `?v=` must string-equal `VERSION` (validator-enforced, no hardcoded count). The query never changes the file bytes;
  the artwork stays an unedited proportional downscale of `icon.png`. It also checks
  the hash routes (every Reading id is lower-case letters, digits or dashes and
  every index entry resolves to its list/detail route), that the only HTML file
  in the repo is `index.html`, and that no legacy floating-button code remains.
- Offline: the app opens, the three tabs and their pickers work, the speaking
  cards and challenges work, and each Reading lesson works offline after its
  first online open, like Writing/Grammar. Recorded Reading audio is cached the first time it is played and
  then works offline. A lesson never opened offline shows the existing load error.
- The generated icons come from `icon.png`: `icon-192.png`,
  `icon-512.png`, `icon-maskable-192.png`, `icon-maskable-512.png`,
  `apple-touch-icon.png` (180×180), `favicon-32.png` and `favicon-16.png`.
  They are proportional downscales of the supplied artwork only — never
  cropped, recoloured, retouched or replaced. The maskable entries use the
  same artwork; the launcher mask crops the outer corners at install time.
- Verify installation with Chrome DevTools Protocol
  (`Page.getInstallabilityErrors` must be empty) and verify offline by stopping
  the local server, reloading, and checking that the page and its default
  lesson render from the service worker cache.
