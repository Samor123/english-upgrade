# English Upgrade

A static, installable English-learning app: Reading (B1 & B2), Writing
(a phased course, twelve lessons today), and Grammar (the topics listed
on the site, four today). Everything is plain HTML,
CSS and JavaScript — no framework, no build step, no dependencies, no
third-party runtime request (fonts are self-hosted).

The content is data, not code. The page shell loads first; lesson content is
fetched from JSON files only when a lesson is chosen. Writing and Grammar are
100% English; Reading includes Arabic support for vocabulary, phrases and
question prompts.

The site is a standards-based PWA: it has its own icon, opens in a standalone
window, and keeps the shell and every lesson already opened available offline.

Each tab is a list view plus a detail view. The list shows its cards in one
vertical column (Writing shows its phased roadmap) with a progress bar
(`X of N quizzes completed`, `Continue`/`Start`, `Reset progress`) and card
badges (`Quiz done`, `In progress`); choosing a card opens its lesson as an independent view with
a back bar (`← Lessons`) and a floating back control that return to the list,
plus previous/next lesson navigation. Deep links use hash routes:
`#/reading`, `#/writing`, `#/grammar` for lists and `#/reading/<id>`,
`#/writing/<number>`, `#/grammar/<number>` for lessons. An invalid link falls
back to its tab list.

## Structure

```
index.html              Shell: tabs, pickers, heroes, empty containers
manifest.webmanifest    Web app manifest: name, icons, colours, standalone display
sw.js                   Service worker: app-shell precache and offline caching
icons/                  App icons: 192, 512, maskable, Apple touch and favicons
icon.png                Master artwork (source for icons/)
fonts/                  Self-hosted fonts: 14 WOFF2 + 3 OFL licences (Lexend, Manrope, Noto Sans Arabic)
css/styles.css          All styling
js/core.js … js/init.js   Modular engine: rendering, quizzes, speech, progress
js/data/index.json      Index of lessons, roadmap and tab footers
js/data/reading/        lesson-01.json … lesson-11.json today + speaking.json
js/data/audio/          Recorded Reading audio: passage + dialogue MP3 per lesson
js/data/grammar/        topic-01.json … topic-04.json today
js/data/writing/        lesson-01.json … lesson-12.json today
scripts/validate.py     Schema, derived totals, hero guard and PWA check (Python 3, stdlib only)
scripts/bump_version.py  Single-source shell VERSION and ?v= bump (Python 3, stdlib only)
```

## Run locally

The page uses `fetch()` to load its JSON, so it must be served over HTTP —
opening `index.html` directly from the file system will not work.

```
python -m http.server 8000
```

Then open <http://localhost:8000/>.

## Install as an app

The live site is installable using the browser's own install flow — no store
and no packaging step:

- **Android, Chrome or Edge:** open the site and choose **Install app** from
  the browser menu (or the install icon in the address bar).
- **iPhone or iPad:** open the site in Safari, tap **Share**, then
  **Add to Home Screen**.
- **Desktop Chrome or Edge:** open the site and use the install icon in the
  address bar.

After installation the app opens in its own window with the English Upgrade
icon. The shell, the speaking data, the self-hosted fonts and the app icons are cached during
install, so the app starts offline; each Reading lesson is cached when first
opened, like each Writing lesson and Grammar topic. The recorded Reading audio (one passage
and one dialogue MP3 per lesson) is cached the first time it is played and
then works offline too; pressing a listen button again stops playback.

## Validate

```
python scripts/validate.py
```

The script must print `PASS`. It verifies the schema, the quiz answer keys,
today's content totals (Reading 11 lessons / 144 words / 66 phrases / 44 questions today;
Writing 12 lessons / 70 steps / 120 questions today; Grammar topics 1–4 today:
8 steps and 10 questions each with 153 example units in topic 1, 151 in topic 2, 115 in topic 3, 135 in topic 4), the nine hero `data-stat` values and labels plus the three static Grammar figures, the rule that
Writing and Grammar contain no Arabic characters, the wired Reading audio
files (each must exist and be a valid non-empty MP3), the self-hosted fonts (14 WOFF2 + 3 OFL licences for Lexend, Manrope and Noto Sans Arabic: every `@font-face` resolves under `fonts/` and back, every font is precached, valid WOFF2 and within the total-byte budget, with no remote URL), and the PWA files: the
manifest fields, every icon's existence and pixel size (icon URLs carry a
cache-busting `?v=` query that the check strips before reading the file, and every discovered `?v=` (manifest `src`, page `href`, `sw.js` precache) must string-equal `var VERSION` in `sw.js` with zero discovered a FAIL and no hardcoded count),
the service-worker precache list and the service-worker registration in `js/pwa.js`.

## Editing content

New lessons are appended at the end of their tab's order:

- one new JSON file (`lesson-*.json` for Reading/Writing, `topic-*.json` for Grammar);
- one new index entry in display order (and, for Writing, in the matching phase);
- one verified-count row (`READING_VOCAB`, `WRITING_LESSONS` or `GRAMMAR_TOPICS`);
- one size-budget row per new file (lesson JSON plus every new MP3);
- the affected hero `data-stat` number(s).

Never change lesson wording without an explicit instruction. The full data
schema is documented in `AGENTS.md`.

## Progress

Progress is local-only: key `english-upgrade:progress:v1`, JSON with
`version`, `last` (per-tab deep link) and per-lesson `opened` plus quiz
`answers`/`total`/`updated`. No network, no account. Completing all quiz
answers marks `Quiz done`; opening without completing marks `In progress`.
A per-tab `Reset progress` button (with confirm) clears only that tab.

## Publish

The site is published from the `main` branch of the public `english-upgrade`
repository on GitHub Pages:

<https://samor123.github.io/english-upgrade/>

Run `python scripts/validate.py`, check the page locally lesson by lesson,
commit and push. Then verify the live link with the same checks. A red CI run
forbids further publishing until green.

## Continuous integration

Every push to `main` and every pull request targeting `main` triggers the
`validate` workflow (`.github/workflows/validate.yml`): one job (`validate`,
`runs-on: ubuntu-24.04`) runs `python scripts/validate.py` (must print PASS),
`node --check` on all 9 engine files (`js/core.js` … `js/init.js`) and `node --check sw.js`. No build, no deploy, no
secret, no third-party action. `.github/` ships as inert static content with
the site and has no runtime effect.

Branch protection requires the green `validate` check for pull-request merges.
Direct pushes stay admin/agent-only: after every push watch the run green
(`gh run watch <run-id> --exit-status`).

To read a failed run, open its URL, expand the failed step, and fix the named
cause — `validate.py` prints `FAIL` with one line per error — then re-run
locally to PASS and push again.

When a shell file changes, bump through `python scripts/bump_version.py` (never hand-edit) so installed copies
replace their old cache. `var VERSION` in `sw.js` is the single source of truth and every `?v=` (manifest `src`, page `href`,
`sw.js` precache) must equal it. The script uses the UTC date (`YYYY-MM-DD`, with a `.N` suffix one past the highest
taken suffix when the current day lineage is taken); rerunning when the files already equal the computed VERSION writes
nothing, and `python scripts/bump_version.py --check` verifies without writing. Lesson data needs no bump: it is fetched
network-first and cached as it is opened. When an icon changes, the same script updates every `?v=` at once, so Android/Chrome
fetches the new bytes and rebuilds the installed launcher icon instead of reusing its cached copy. Each bump rotates the
version-named audio cache, so recorded audio (about 16.5 MB total) re-downloads on next play — accepted, not hidden.
