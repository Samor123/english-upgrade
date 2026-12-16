# English Upgrade — Project Plan (PLAN.md)

## How to work
- This plan is the task authority. Read it in full before starting, together with AGENTS.md in this folder.
- Albert's only step is pasting: "نفّذ الخطة PLAN.md وحدّثها بعد الانتهاء."
- Execute ONLY the next stage listed in "Current status", then update this plan (mark the stage done, record the date, commit SHA and live link), then STOP. Do not start the next stage.
- The plan itself is pushed to the repository: after updating this plan at the end of a stage, copy the updated PLAN.md into the repo root (`english-upgrade/PLAN.md`), commit it on its own (message like "Update PLAN.md: mark Stage N done"), and push it to `main` on GitHub — so the repository always holds the current plan. The folder-root PLAN.md is the working copy you read and edit; the repo-root copy is a record — never edit the repo-root copy directly, always edit the folder-root copy and copy it over. The plan records the stage's code commit SHA and the live link; the report lists both SHAs (code commit and plan commit). Verify the push by checking that PLAN.md is listed in the repo (https://github.com/Samor123/english-upgrade/blob/main/PLAN.md). PLAN.md contains no secrets and must never contain any; it is public-readable in the public repo.
- Work only on local files in this folder and its `english-upgrade` subfolder. Do not touch any other folder, repository, or project.
- Code, UI and technical documentation in English. Communication with Albert and the final report in Arabic.

## Current status
- Status: Stage 1 done (2026-12-10). Public repo `Samor123/english-upgrade`, live at https://samor123.github.io/english-upgrade/, commit `ccbd2fe8` ("Stage 1: migrate single-file page to a static data-driven project"). Structure and live Reading tab verified.
- Stage 2 done (2026-12-10): Grammar is now one file per topic (`js/data/grammar/topic-01.json`), the engine fetches each index entry's own file, and the validator checks every topic against per-topic verified counts. Code commit `c54f1e5`; live at https://samor123.github.io/english-upgrade/.
- Plan amended 2026-12-10: PLAN.md is now pushed to the repo with every stage (see "How to work") — the repo always holds the current plan.
- Topic 2 (Modal Verbs) APPROVED 2026-12-10: built by the main agent as a certified, trusted English-language curriculum engineer under the amanah principle (leave nothing, however small), hostile-reviewed by two independent agents (both returned FAIL on the first draft; every defect and polish note was fixed directly), final-reviewed by the main agent and approved. 8 steps, 151 example units, 10 questions, 0 Arabic, British English. Approved file `grammar-topic-02.json` (49,219 bytes, SHA-256 `1470db464d472064d1a11daeeb929bc50a3ec80452c8aa3cb5aef270c0956d23`), supplied with this plan.
- Stage 3 done (2026-12-11): Grammar Topic 2 (Modal Verbs) is in the repo as `js/data/grammar/topic-02.json` (SHA-256 verified), with its index entry and validator counts (8 steps, 151 example units, 10 questions). Code commit `0eea4e3`; live at https://samor123.github.io/english-upgrade/.
- Topic 3 (Present Perfect vs Past Simple) APPROVED 2026-12-11: built by the main agent as a certified, trusted English-language curriculum engineer under the amanah principle (leave nothing, however small), hostile-reviewed by two independent agents (both returned FAIL on the first draft; every defect and polish note was fixed directly), final-reviewed by the main agent and approved. 8 steps, 115 example units, 10 questions, 0 Arabic, British English. Approved file `grammar-topic-03.json` (41,286 bytes, SHA-256 `417f0d73014b8c73318b91fa4c50fd3760afc2da09d042824dc997c0c3941ff4`), supplied with this plan.
- Stage 4 done (2026-12-11): Grammar Topic 3 (Present Perfect vs Past Simple) is in the repo as `js/data/grammar/topic-03.json` (SHA-256 verified), with its index entry and validator counts (8 steps, 115 example units, 10 questions). Code commit `84f6ebc`; live at https://samor123.github.io/english-upgrade/.
- Stage 5 done (2026-12-11): the app is now an installable PWA using Albert's `icon.png` — manifest, generated icons, service worker with an offline app shell and cached lessons, Apple/iOS metadata and a PWA check in the validator. Chrome reports zero installability errors on the live site; an offline reload shows the Reading tab and its 4-question quiz. Code commit `e7dfea8`; live at https://samor123.github.io/english-upgrade/.
- Icon replaced (2026-12-11): Albert supplied a new `icon.png` (1254×1254, SHA-256 `deda7413fddd2a5ec1b137b146a31d11b90322274e66c212f396e6d1863acdea`); all seven icons were regenerated as unedited proportional downscales, the service-worker cache version is `2026-12-11.3`, and the live site was verified with zero installability errors. Code commit `c44b4a7`.
- Icon replaced again (2026-12-11): Albert supplied a new `icon.png` (1024×1024, SHA-256 `aaa274c4d0a9e1eae54366c69d1823a154cb46da528c8eeb44e9a4f201b02b84`) with margins on all sides; all seven icons were regenerated as exact LANCZOS proportional downscales, the service-worker cache version is `2026-12-11.4`, and the live site was verified with all seven icons byte-identical. Code commit `c7339cf`.
- Launcher-icon refresh fix (2026-12-11): the new bytes were live but Android/Chrome kept the old home-screen icon because the icon URLs were unchanged; all seven icon URLs now carry `?v=2026-12-11.5`, the service-worker cache version is `2026-12-11.5`, and the live site serves all seven versioned icons byte-identical. Code commit `abb30cc`.
- Wider-margin icon (2026-12-11): Albert supplied a new `icon.png` (1050×1050, SHA-256 `240345ea57a4a182d8c819194cf814e4008be1c26d97402cf98fc9269583d9e6`) with wider transparent margins (229,659 non-opaque pixels, 20.83%); all seven icons were regenerated as exact LANCZOS downscales, the service-worker cache and every icon URL carry `2026-12-11.6`, and the live site serves all seven versioned icons byte-identical. Code commit `cc5f394`.
- Icon margins increased (2026-12-11): Albert supplied a new `icon.png` (1070×1070 RGBA, SHA-256 `45dcdf59dbe5d7b527de08cef59c2d7d1db35f326faba445dfeb85d33e87f63d`) with wider margins (opaque content 58–1010 px, 89.0% of the canvas; 272,059 non-opaque pixels, 23.76%); all seven icons were regenerated as exact single-pass LANCZOS proportional downscales, the service-worker cache and every icon URL carry `2026-12-11.7`, and the live site serves all seven versioned icons byte-identical. Code commit `c7b9d6a`.
- Icon margins increased again (2026-12-11): Albert supplied a new `icon.png` (1120×1120, SHA-256 `d909adb4a6aaafc3f30d956b236ff3e33e6c231c2a49e16a90db9934b7651494`) with even wider margins (opaque content 952×952 = 85.0% of the canvas; 381,559 non-opaque pixels, 30.42%); the artwork itself is pixel-identical to the previous master. All seven icons were regenerated as exact LANCZOS downscales, the service-worker cache and every icon URL carry `2026-12-11.8`, and the live site serves all seven versioned icons byte-identical. Code commit `e867239`.
- Icon reached the maskable safe zone (2026-12-11): Albert supplied a new `icon.png` (1024×1024, SHA-256 `2203e94583e2016d3e91cc86e013146ecdaa0bc1cf5de9a72c3283ff18113713`) whose visible content is 813×813 = 79.4% of the canvas, inside Android's 80% maskable safe zone; all seven icons were regenerated as exact LANCZOS downscales, the service-worker cache and every icon URL carry `2026-12-11.9`, and the live site serves all seven versioned icons byte-identical. Code commit `2ea5b10`.
- Icon widened to the Android visible window (2026-12-11): Albert supplied a new `icon.png` (1200×1200, SHA-256 `e62e3eb20c181959d1b9756ab58a39480a032357490308eaedaacabaf9928bf5`) whose visible content is 813×813 = 67.8% of the canvas and whose farthest corner is 85.0% of the half-width, just inside the ~86.7% visible window of Android's adaptive icon; all seven icons were regenerated as exact LANCZOS downscales, the service-worker cache and every icon URL carry `2026-12-11.10`, and the live site serves all seven versioned icons byte-identical. Code commit `f6c4849`.
- Icon replaced with a new 1254px master (2026-12-12): Albert supplied a new `icon.png` (1254×1254 RGBA, 1,762,896 bytes, SHA-256 `876571732e11e99f81fbffa232c1c7e0593a6683e1024de703860e11171ad480`); all seven icons were regenerated as exact LANCZOS downscales, the service-worker cache and every icon URL carry `2026-12-12`, and the live site serves all seven versioned icons byte-identical. Code commit `9c7873f`.
- Stage 6 done (2026-12-12): sticky section bar and compact Reading/Grammar heroes, shell-only, no lesson JSON changed. Code commit `ee5c101`; live at https://samor123.github.io/english-upgrade/.
- Stage 7 done (2026-12-12): full-width rectangular section bar (Albert's direct order — he reported scrolled text showing from behind the floating pill bar and chose the full-width rectangle over the background-curtain and frosted-glass options). Shell-only, no lesson JSON changed. Code commit `2db3cc9`; live at https://samor123.github.io/english-upgrade/.
- Stage 8 done (2026-12-12): floating back-to-lessons button (Albert's direct order — he chose the floating button over prev/next navigation, a close button, and re-clicking the card). Shell-only, no lesson JSON changed. Code commits `b6f932b` + label fix `92bc5b4`; live at https://samor123.github.io/english-upgrade/.
- Reading Lesson 7 (The Big Bounce: A Universe Without a Singularity) APPROVED 2026-12-12: Albert's deliberate exception to his no-physics-topics rule for this page and his no-new-lesson decision, because the lesson is built from the Ashtekar loop-quantum-cosmology review he is reading. Word-count rule set by Albert the same day: the topic dictates the number of key words, maximum 20 (this lesson honestly needs 16). Built by the main agent as a certified, trusted English-language curriculum engineer under the amanah principle, hostile-reviewed by two independent agents (language/curriculum and science accuracy/honesty; both PASS, seven should-fixes applied directly), final-reviewed by the main agent and approved. B2, 16 words, 6 phrases, 4 questions, comparatives & superlatives, British English, unproven status labelled throughout. Approved file `reading-lesson-07-bounce.json` (13,379 bytes, SHA-256 `e708e12b896771215831c20f99158436cdc512485d88469fdc7db1dbfeefa967`), supplied in the repository root with this plan; Stage 9 merges it verbatim and deletes the root copy.
- Topic 4 (Once — Every Use) APPROVED 2026-12-13: Albert asked for every use of "once" and ordered it made a Grammar lesson in the page, on his condition that it be professional and cover all used meanings. Built by the main agent as a certified, trusted English-language curriculum engineer under the amanah principle, hostile-reviewed by two independent agents (language/curriculum and format/consistency; both returned FAIL on the first draft — twelve blockers, nineteen should-fixes and polish notes, every one fixed directly), final-reviewed by the main agent and approved. 8 steps, 135 example units, 10 questions, 0 Arabic, British English. Approved file `grammar-topic-04.json` (45,569 bytes, SHA-256 `72b2236109a1a08267c99e6eb607431b8bc99e72e9e84c3c0c872a8e3dff4498`), supplied in the repository root with this plan; Stage 10 copies it verbatim into `js/data/grammar/topic-04.json` and deletes the root copy.
- Stage 9 done (2026-12-13): Reading Lesson 7 (The Big Bounce) merged verbatim as the seventh lesson in `js/data/reading.json` (16 words, 6 phrases, 4 questions; SHA-256 verified), index entry added, hero/stats/docs updated, shell VERSION `2026-12-13.1`. Code commit `426ac9c`; live at https://samor123.github.io/english-upgrade/.
- Stage 10 done (2026-12-13): Grammar Topic 4 (Once) is in the repo as `js/data/grammar/topic-04.json` (SHA-256 verified), with its index entry and validator counts (8 steps, 135 example units, 10 questions). Code commit `882f35d`; live at https://samor123.github.io/english-upgrade/.
- Stage 11 done (2026-12-13): Reading audio — Albert's 14 recorded MP3s (one passage + one dialogue per lesson) adopted as the Reading listen source with a play/stop toggle: audio-first with speech-synthesis fallback, on-demand offline caching, and a validator audio check. Code commit `4bbd82f`; live at https://samor123.github.io/english-upgrade/.
- Stage 12 done (2026-12-13): Reading split into one file per lesson (`js/data/reading/lesson-01.json` … `lesson-07.json` plus `speaking.json`); `js/data/reading.json` deleted; engine, validator, docs and VERSION updated. Code commit `d697faa`; live at https://samor123.github.io/english-upgrade/.
- Professionalization track added (2026-12-13) at Albert's order, hostile-reviewed by two independent agents (both returned FAIL on the first draft — 8 blockers + 13 should-fixes on Stages 13–14; 15 blockers + 12 should-fixes on Stages 15–16 — every one fixed directly, plus one reviewer factual correction from my own final verification: git blobs store LF, CRLF lives only in the working tree via autocrlf) and final-reviewed before approval: Stages 13–16 below — CI signal, VERSION single-source, modular engine, data + audio integrity, list-to-detail navigation
(Stage 17, queued below — APPROVED 2026-12-13 after hostile review (FAIL on the draft: 15 + 12 blockers, every one fixed directly) plus final review with character-level checks, per Albert's condition). Each stage executes alone in its own run on Albert's trigger phrase; no stage starts until ordered.
- Branch protection ordered (2026-12-13): Albert requires CI green — no red main, permission granted (resolves the AGENTS.md §6 reservation for this purpose). Stage 13 spec now includes the branch-protection step; AGENTS.md documents the rule.
- Stage 13 done (2026-12-13): CI signal and branch protection — new `validate` workflow runs on push/PR to `main` (Python 3.15 + Node 26, PASS + two `node --check`), first green run watched, branch protection requiring `validate` applied and verified. Code commit `3447152`; live at https://samor123.github.io/english-upgrade/.
- Stage 14 done (2026-12-13): VERSION single-source — new `scripts/bump_version.py` computes the shell VERSION from the UTC date and rewrites every `?v=` in lockstep; the validator enforces every discovered `?v=` equals `var VERSION` with no hardcoded count; one shell bump `2026-12-13.4` → `2026-12-13.5` performed through the script. Code commit `8793cbe`; live at https://samor123.github.io/english-upgrade/.
- Stage 15 done (2026-12-13): modular engine — `js/app.js` split into 9 files (`js/core.js` … `js/init.js`, same behaviour); validator + workflow enforce the split; shell VERSION `2026-12-13.6`. Code commit `b3ac772`; live at https://samor123.github.io/english-upgrade/.
- Stage 16 done (2026-12-13): data + audio integrity checks — orphan/missing guards both directions, stray-file guard, per-file size budgets from committed sizes, MP3 signature kept with no duration estimation; validator + AGENTS.md only, no content or shell change. Code commit `9d638d5`; live at https://samor123.github.io/english-upgrade/.
- Stage 17 done (2026-12-13): list-to-detail navigation — single-column pickers, hash routes (`#/reading`, `#/writing`, `#/grammar` + details), back bar with card scroll-back, invalid-hash fallback to lists; shell VERSION `2026-12-13.7`. Code commit `c30083d`; live at https://samor123.github.io/english-upgrade/.
- Stage 18 done (2026-12-13): writing single list — removed the duplicated flat picker, kept the phased roadmap (12 cards); shell VERSION `2026-12-13.8`. Code commit `5b10166`; live at https://samor123.github.io/english-upgrade/.
- Stage 19 done (2026-12-13): learning flow and growth readiness — detail polish, persistent back, browser progress memory, previous/next navigation, validator growth refactor, hero growth guard, generic Writing CSS and docs. Code commit `c1be52c`; live at https://samor123.github.io/english-upgrade/.
- Stage 20 done (2026-12-13): self-hosted fonts — 14 unique WOFF2 files (413,776 bytes), 62 `@font-face` blocks and three OFL licences, no Google Fonts runtime; shell VERSION `2026-12-13.10`. Code commit `214d424`; live at https://samor123.github.io/english-upgrade/.
- Reading Lesson 8 (Renting a Home) APPROVED 2026-12-14: Albert asked for a new Reading lesson and chose the title. Built by the main agent as a certified, trusted English-language curriculum engineer under the amanah principle, hostile-reviewed by two independent agents specialised in educational systems (both returned FAIL on the first draft; every defect and polish note was fixed directly), final-reviewed by the main agent and approved. B2, 17 words, 6 phrases, 4 questions, will & going to, British English. Approved file `reading-lesson-08.json` (13,030 bytes, SHA-256 `98843373da29ba306e8232d1fa631f3171ca49eb7484a71565b7d21f281c867d`), supplied in the repository root with this plan; Stage 21 copies it verbatim into `js/data/reading/lesson-08.json` and deletes the root copy. Passage and dialogue MP3s were generated in the one approved warm British female voice (speed 92, de-click only, 160 kbps — the same voice and method as Lessons 1–7); Albert places `renting-passage.mp3` and `renting-dialogue.mp3` in the repository root before running the stage, because binary files cannot be pushed by the main agent's connector.
- Stage 21 done (2026-12-14): Reading Lesson 8 (Renting a Home) is in the repo with 17 vocabulary items, 6 phrases, 4 questions and two approved MP3 recordings; the index, validator, hero counts, documentation and shell VERSION were updated. Code commit `73d25b9`; live at https://samor123.github.io/english-upgrade/.
- Reading Lesson 8 (Renting a Home) REBUILT at full B2 size and APPROVED 2026-12-15: Albert judged the Stage 21 lesson relatively small for B2, approved the B2 size standard (recorded in `AGENTS.md` §9.2), and ordered Lesson 8 itself rebuilt to it. Rebuilt by the main agent as a certified, trusted English-language curriculum engineer under the amanah principle, hostile-reviewed by two independent agents specialised in educational systems (both returned FAIL on the first draft; every defect and polish note was fixed directly), final-reviewed by the main agent and approved. Passage 448 words, dialogue 10 lines with negotiation, 20 vocabulary words, 6 phrases, 4 questions, will & going to, British English. Approved file `reading-lesson-08.json` (16,093 bytes, SHA-256 `b4bc088c3cb18ae9008903281bf91b2fc27ebd763263f26bb24506fd93941929`), supplied in the repository root with this plan; Stage 22 copies it verbatim over `js/data/reading/lesson-08.json` and deletes the root copy. Passage and dialogue MP3s were regenerated in the one approved warm British female voice (speed 92, de-click only, 160 kbps); Albert places `renting-passage.mp3` and `renting-dialogue.mp3` in the repository root before running the stage, because binary files cannot be pushed by the main agent's connector.
- Reading Lesson 9 (Money and Saving) APPROVED 2026-12-15: Albert chose the title the same day. Built by the main agent as a certified, trusted English-language curriculum engineer under the amanah principle, hostile-reviewed by two independent agents specialised in educational systems (both returned FAIL on the first draft; every defect and polish note was fixed directly), final-reviewed by the main agent and approved. B2 full size: passage 445 words, dialogue 10 lines with negotiation, 20 vocabulary words, 6 phrases, 4 questions, first conditional, British English; Sara and Adam continue from Lesson 8. Approved file `reading-lesson-09.json` (15,051 bytes, SHA-256 `17e4a7bcdf0bdbd355e7dbab781da57504eed32e1dc43a3e9fa52ad7a4dc325c`), supplied in the repository root with this plan; Stage 22 copies it verbatim into `js/data/reading/lesson-09.json` and deletes the root copy. Passage and dialogue MP3s were generated in the one approved warm British female voice (speed 92, de-click only, 160 kbps); Albert places `money-passage.mp3` and `money-dialogue.mp3` in the repository root before running the stage.
- Reading Lesson 10 (Complaining and Solving Problems) APPROVED 2026-12-15: Albert chose the title the same day and ordered Lessons 8 (rebuilt), 9 and 10 added together in one stage. Built by the main agent as a certified, trusted English-language curriculum engineer under the amanah principle, hostile-reviewed by two independent agents specialised in educational systems (both returned FAIL on the first draft; every defect and polish note was fixed directly), final-reviewed by the main agent and approved. B2 full size: passage 446 words, dialogue 10 lines with escalation, 20 vocabulary words, 6 phrases, 4 questions, present perfect continuous, British English; Sara and Adam continue from Lessons 8 and 9. Approved file `reading-lesson-10.json` (15,047 bytes, SHA-256 `20b74fbe5114221aebd31cd20d91508f8f9f1aa0e444d65b81f6d839d75cc648`), supplied in the repository root with this plan; Stage 22 copies it verbatim into `js/data/reading/lesson-10.json` and deletes the root copy. Passage and dialogue MP3s were generated in the one approved warm British female voice (speed 92, de-click only, 160 kbps); Albert places `problems-passage.mp3` and `problems-dialogue.mp3` in the repository root before running the stage.
- Stage 22 done (2026-12-15): Lesson 8 was rebuilt at full B2 size and Lessons 9 and 10 were added, with the index, validator, hero counts, documentation, audio budgets and shell VERSION updated. Code commit `282f6af32b9aa876205db1131df97121527ad1a8`; live at https://samor123.github.io/english-upgrade/.
- Reading Lesson 11 (My Vision for PNN's Future) APPROVED 2026-12-16: Albert supplied his vision-statement text, revised it, and ordered the lesson built on the revised text in full, verbatim — a deliberate exception to the B2 passage-size standard (919 words), made after the length and public-page points were raised with him. Built by the main agent as a certified, trusted English-language curriculum engineer under the amanah principle, hostile-reviewed by two independent agents specialised in educational systems (both returned FAIL on the first draft; every defect and polish note was fixed directly), final-reviewed by the main agent and approved. 20 vocabulary words, 6 phrases, 4 questions, grammar Rather than, British English. Approved file `reading-lesson-11.json` (20,369 bytes, SHA-256 `05ea4ae493f40afe40789f1ee24554762b8c789cb6e6f095b0a93f459f0e65b8`), supplied in the repository root with this plan; Stage 23 copies it verbatim into `js/data/reading/lesson-11.json` and deletes the root copy. Passage and dialogue MP3s were generated in the one approved warm British female voice (speed 92, de-click only, 160 kbps); Albert places `vision-passage.mp3` and `vision-dialogue.mp3` in the repository root before running the stage.
- Stage 23 done (2026-12-16): Reading Lesson 11 (My Vision for PNN's Future) is in the repo with 20 vocabulary items, 6 phrases, 4 questions and two approved MP3 recordings; the index, validator, hero counts, documentation and shell VERSION were updated. Code commit `e2b1a09`; live at https://samor123.github.io/english-upgrade/.
- Reading Lesson 11 rebuilt on Albert's committee-final vision text and APPROVED 2026-12-16: after Stage 23 he finalised the statement for the PNN committee (Drive folder "PNN Vision 2029 — رؤية PNN 2029") and ordered the lesson rebuilt on the final English text verbatim (848 words, deliberate exception to the B2 passage-size standard) and the live lesson replaced. Built by the main agent as a certified, trusted English-language curriculum engineer under the amanah principle, hostile-reviewed by two independent agents specialised in educational systems (both returned FAIL on the first draft; every defect and polish note was fixed directly), final-reviewed by the main agent — including a word-for-word check against the final text — and approved. 20 vocabulary words, 6 phrases, 4 questions, grammar Rather than, British English. Approved file `reading-lesson-11.json` (19,952 bytes, SHA-256 `3f82605be1b9708acc77bce174f4aec792417c0d04ef27b74fd4eaa92543edf1`), supplied in the repository root with this plan; Stage 24 copies it verbatim over `js/data/reading/lesson-11.json` and deletes the root copy. Passage and dialogue MP3s were regenerated in the one approved warm British female voice (speed 92, de-click only, 160 kbps); Albert places `vision-passage.mp3` and `vision-dialogue.mp3` in the repository root before running the stage.
- Next: Stage 24 — Replace Reading Lesson 11 with the committee-final text. Execute only this stage, then update this plan and STOP.

## Goal
Turn the English Upgrade page (currently a single index.html file) into a professional static web project of separate files, without changing the content by a single character. Hosting: GitHub Pages. Source of truth: a public GitHub repository named `english-upgrade`.

## Source
- This folder contains the downloaded page files (index.html and any accompanying files). If the download is a zip file, extract it first. Read index.html in full before any splitting. If index.html is missing from this folder, STOP and report that plainly instead of guessing.
- Do NOT modify the downloaded files in any way; they are the only source of truth for the content. Ignore space.json and any other metadata files in the download; only index.html is the content source.
- Build the project in a subfolder named `english-upgrade` inside this folder.

## Stage 1 — Migration
Split the page into a static project (migration only — no rewriting, no redesign).

### 1.1 Project structure
```
english-upgrade/
  index.html
  css/styles.css
  js/app.js
  js/data/index.json
  js/data/reading.json
  js/data/grammar.json
  js/data/writing/lesson-01.json
  ... lesson-02.json through lesson-12.json
  scripts/validate.py
  AGENTS.md
  README.md
  .gitignore
```
- index.html: shell only — the tabs (Reading, then Writing, then Grammar), the pickers, empty containers, and links to css/styles.css and js/app.js. Static chrome text (page title, tab labels, hero intro and stats) stays in index.html. No lesson content inside index.html.
- css/styles.css: all styling, moved verbatim from the original page.
- js/app.js: one generic engine — tab switching, the "Choose your lesson" picker (one lesson at a time), rendering from the data files, the quiz engine (instant correction with explanation), and the listen buttons (device speech synthesis, preferring an en-GB voice). No code specific to a single lesson. Roadmap cards select and display their lesson; choosing a lesson scrolls precisely to its start.
- js/data/index.json: index of all lessons and topics (for the pickers, the roadmap, and the stats).
- Data files: each lesson's content as JSON. One file per lesson.

### 1.2 Content — move verbatim from index.html, without changing a single character
- Reading tab: 6 lessons (B1 first: meeting people and small talk; travel, trains and hotels; shopping, routines and a busy day at work; then B2: work and job interviews; health, habits and giving advice; technology, social media and expressing opinions). Each lesson: a reading passage, 8 words with Arabic meanings, examples and pronunciation, one grammar point, 6 conversation phrases, a dialogue + speaking task, a 4-question quiz. Plus the speaking tools (8 cards) and the two 7-day speaking challenges (B1 and B2).
- Grammar tab: one topic, "Have been / Has been" — 8 steps, 153 example units, mistake alerts, "Don't confuse it" boxes, a speaking task, a 10-question quiz. 100% English, no Arabic at all.
- Writing tab: 12 lessons. Lesson 1: 4 steps. Lessons 2–12: 6 steps each. Total 70 steps. Each step: a rule, an example, a mistake alert, and a "Don't confuse it" box. Each lesson: a writing task + self-check + a 10-question quiz. Total 120 questions. 100% English, no Arabic at all.
- British English throughout. Tab order: Reading, then Writing, then Grammar. Ready lessons carry the quill badge. Stats: Writing — 12 lessons, 12 built, 70 steps, 120 questions. Reading — 6 lessons, 48 words, 36 phrases, 24 questions.
- Before encoding the totals in validate.py, count them from the original index.html yourself and confirm they match: Writing 70 steps and 120 questions; Reading 48 words, 36 phrases, 24 questions; Grammar 153 example units (count every example sentence/block in the steps, the contrast boxes, the summary sentences, and the overview examples). If your count differs from any of these numbers, STOP and report the discrepancy. Do not force the content to fit the numbers, and do not force the numbers to fit a wrong count.

### 1.3 Strict rules
- Do not change a single word of the content: no rewording, no deletion, no addition. Any difference of one character from the original is a failure.
- No framework, no build step, no server, no database, no Workers/R2.
- The engine is generic: adding a lesson in the future = one JSON file + one line in the index, without touching the engine or other lessons.
- Load on demand: on first open, the browser loads only the shell, the CSS, and the engine; a lesson's JSON file is fetched only when that lesson is chosen.

### 1.4 Data schema and validation script (scripts/validate.py — Python 3, standard library only, no dependencies)
- Design one JSON schema for all lesson data and document it in AGENTS.md (field names, required fields, and how a quiz question marks its single correct answer).
- validate.py checks every data file against that schema: required fields present; every Writing quiz has exactly 10 questions and every Reading quiz exactly 4; every question has exactly one correct answer; no Arabic character anywhere in the Writing and Grammar data; and the totals match: Writing 70 steps and 120 questions, Reading 48 words, 36 phrases and 24 questions, Grammar 153 example units.
- Run the script before every publish; publishing is forbidden if validation fails.

### 1.5 AGENTS.md — the modification contract
- AGENTS.md is provided in this folder. Copy it into the project root and follow it. It summarises: the project structure; the data schema (or where it is documented); the rule "content is data, not code"; the rule "no content change without an explicit order"; the verification steps (run validate.py + open the page locally and check the lessons); the rule "publish only after verification with zero errors and zero warnings"; and the publish method (git push to main, then verify the live link). If the migration reveals a gap in it, complete it and note the change in the report.

### 1.6 README.md
- In English: a short description of the project, its structure, and how to run it locally.

### 1.7 GitHub
- Create a public repository named `english-upgrade` (for example: `gh repo create english-upgrade --public`) and push the project to it. If `gh` is not authenticated, STOP and report it plainly instead of asking for credentials. Run git init and gh commands from inside the `english-upgrade` folder.
- Enable GitHub Pages from the main branch (root), for example with the GitHub API (POST /repos/{owner}/{repo}/pages, source branch main, path /), and verify the live link (https://<username>.github.io/english-upgrade/). If enabling Pages fails, report it plainly and do NOT claim the site is live; it can be enabled from the browser in under a minute.

### 1.8 Verification before delivery — mandatory
- Run scripts/validate.py (for example: `python scripts/validate.py`) and confirm it passes.
- Serve the project locally with a simple local server (for example: `python -m http.server`) and check, with real HTTP requests (curl or equivalent), that: index.html returns 200 and contains the three tab labels and the CSS/JS links; every data file listed in index.json returns 200 and parses as valid JSON.
- Verify lesson by lesson that every lesson renders in full, every quiz works with its correct answers, the listen buttons are wired (each listen button renders with its text and app.js calls speechSynthesis with an en-GB preference — the sound itself cannot be heard in this environment, so verify the wiring in code, not the sound), and the badges and stats match the original.
- Verify verbatim text: use grep/PowerShell to confirm that at least 20 distinctive sentences from the original index.html — covering all three tabs — appear verbatim in the data files, and list those sentences in the report.
- Push to GitHub and repeat the same checks against the live Pages URL. The live URL may take a few minutes to appear; retry for up to about 10 minutes and report the actual HTTP status you observed.
- If you find a single error, do not deliver; fix it first, then repeat the full verification.

### 1.9 Report
- Report in Arabic: what was done, the commit SHA, the live link, an exact handover list naming every file and whether it is new or a replacement, and any notes.
- Then update this plan: mark Stage 1 done with the date, commit SHA and live link, and STOP.

## Stage 2 — Grammar per-topic files (done 2026-12-10)

### Why
The Grammar tab currently holds exactly one topic, and both the engine and the validator assume that. `js/data/grammar.json` IS the single topic (Have been / Has been, number 1), `app.js` `selectGrammarLesson` fetches the tab-level `index.grammar.file` and renders it as the lesson, `scripts/validate.py` fails unless there is exactly one grammar entry and its number is 1, and the repo's AGENTS.md §8 claims "A new Grammar topic = one topic in grammar.json plus one index entry. The engine never changes" — which is not true for the current engine: a second topic added to `grammar.json` would appear in the picker but render the first topic's content. This stage makes Grammar work exactly like Writing: one file per topic, the engine fetching the entry's file, the validator checking every topic.

### 2.1 What changes (and what does not)
- Move `js/data/grammar.json` VERBATIM to `js/data/grammar/topic-01.json`. Same JSON content, byte for byte — only the path changes. Then delete `js/data/grammar.json` (no stale duplicate).
- `js/data/index.json`: set `grammar.lessons[0].file` to `js/data/grammar/topic-01.json`. Remove the tab-level `grammar.file` field (nothing reads it after this stage: the engine will use the entry's file, and the validator already uses the entry's file).
- `js/app.js`: change `selectGrammarLesson` to mirror `selectWritingLesson` exactly — look the entry up by number (add a `grammarEntry(n)` helper like `writingEntry`), keep a per-number cache (change `state.grammar` from a single object to a per-number cache like `state.writing`), keep the token guard, fetch with `getJSON(entry.file)`, keep the same error path and scroll behaviour. Do not change `renderGrammarLesson`, `renderGrammarPicker`, or `markGrammarSelection`. Do not touch the Reading or Writing code.
- `scripts/validate.py`: generalise the grammar checks from one topic to every topic in the index:
  - Require at least one grammar entry (remove the "expected exactly one grammar topic" check).
  - Loop over ALL grammar entries. For each: load `entry.file`; check `schemaVersion` is 1, `tab` is `"grammar"`, `number` equals the entry's number, `heading` starts with `"Lesson {number} — "`, `title`/`subtitle`/`meta`/`overview`/`summary` are non-empty, the steps carry the required markers and at least one mistake alert (as now), the quiz has exactly 10 questions with one correct answer each and no Arabic `qar`, and the topic data contains no Arabic character.
  - Replace the single fixed grammar counts with a per-topic expected-counts table (for example `GRAMMAR_TOPICS = {1: {"steps": 8, "examples": 153, "questions": 10}}`). Topic 1's values are the verified counts from the original — count them again from the moved file and confirm they match; if they differ, STOP and report. When a new topic is added later, its counts are added to this table, counted from that topic's source, never invented.
  - Check every index entry against its loaded topic file (`id`, `number`, `file`), not only the first.
  - Update the report line to list every topic with its steps, example units and questions.
- Repo `AGENTS.md`: correct §8 (structure: `js/data/grammar/` holds one file per topic, `topic-01.json`; a new Grammar topic = one JSON file plus one index entry), §9.4 (Grammar topic schema: per-topic file; the 153 example units are topic 1's count), and §9.5 (index grammar has no tab-level `file`; each entry carries its own `file`). Note in the report that the old "engine never changes" claim for Grammar was wrong and is now corrected. Also correct §8's note that PLAN.md is not part of the published site — PLAN.md is now also pushed to the repo root with every stage (see PLAN.md "How to work"), so update that note to say the repo holds a copy of the current plan.
- Copy the updated `AGENTS.md` from the repo root to the folder root, replacing the provided copy, so the folder and the repo stay in sync. List it in the handover as a replacement.

### 2.2 Strict rules
- Content verbatim: the Have been / Has been topic must not change by a single character — no rewording, no deletion, no addition. The move is a file-path change only.
- British English throughout. Grammar stays 100% English with no Arabic at all.
- No framework, no build step, no server, no database. Python 3 standard library only for the validator.
- The Reading and Writing tabs must not change: no file touched, no count changed.

### 2.3 Verification before delivery — mandatory
- Run `python scripts/validate.py` and confirm it prints PASS with exit code 0.
- Serve the project locally and check with real HTTP requests that: `js/data/grammar/topic-01.json` returns 200 and parses as valid JSON; the old path `js/data/grammar.json` returns 404; every data file listed in `index.json` returns 200 and parses.
- Open the Grammar tab locally and verify topic 1 renders identically to before: heading "Lesson 1 — Have been / Has been", 8 steps, the same 10 quiz questions with the same correct answers — spot-check at least Q6 ("The bridge ___ repaired and is open now." → "has been") and the contrast question ("I ___ happy yesterday, but today I am tired." → "was"). Confirm the picker shows Topic 1 and selecting it loads the topic from `topic-01.json`.
- Regression check: the Reading tab still renders its 6 lessons and the Writing tab still renders Lesson 1; `validate.py` passing covers the counts.
- Push to main (never force-push, never rewrite history) and repeat the same checks against the live Pages URL (https://samor123.github.io/english-upgrade/). Retry for up to about 10 minutes if the live URL is slow to update, and report the actual HTTP status observed.
- If you find a single error, do not deliver; fix it first, then repeat the full verification.

### 2.4 Report
- Report in Arabic: what was done, the commit SHA, the live link, an exact handover list naming every file and whether it is new or a replacement, and any notes (including the corrected AGENTS.md claim).
- Then update this plan: mark Stage 2 done with the date, code commit SHA and live link; copy the updated plan into the repo root, commit it on its own ("Update PLAN.md: mark Stage 2 done"), push it to `main`, and verify PLAN.md is listed in the repo (see "How to work"). Report both SHAs (code commit and plan commit). Then STOP.

### 2.5 Outcome (2026-12-10)
- Code commit `c54f1e5` ("Stage 2: split Grammar into per-topic files"), pushed to `main`; live site verified at https://samor123.github.io/english-upgrade/ — the Grammar tab loads `js/data/grammar/topic-01.json` with HTTP 200 and the old `js/data/grammar.json` returns 404.
- `topic-01.json` is byte-for-byte identical to the old `grammar.json` (SHA-256 `C685BC1D67AABE0CF295A951F22A24E2238F1E19C3903364470287F06DF0A6E0` before and after the move).
- Note: at the start of this stage, Stage 1's intended PLAN.md commit was absent from the repository (the file was untracked locally). This stage's plan commit adds the current plan to the repo root and restores the "How to work" guarantee.
- Correction (2026-12-10): the SHA-256 above was first recorded as `4A6007202C5FB5D0983248E6CCB70F30B17BC5C30F058C2AB7DA12BC54DB7392`, which is wrong; the file's actual SHA-256, verified live from the repository, is `C685BC1D67AABE0CF295A951F22A24E2238F1E19C3903364470287F06DF0A6E0`. The content was always byte-identical — only the recorded number was wrong.

## Stage 3 — Add Grammar Topic 2: Modal Verbs (done 2026-12-11)

The lesson content is already built and APPROVED (see "Current status"). Do not write, reword, reformat, or regenerate it. Your job is only to put the approved file into the repo, wire it into the index and the validator, verify, publish, and report.

### 3.1 The approved file
- The approved file `grammar-topic-02.json` is in this folder, supplied with this plan (49,219 bytes, SHA-256 `1470db464d472064d1a11daeeb929bc50a3ec80452c8aa3cb5aef270c0956d23`).
- Copy it VERBATIM to `english-upgrade/js/data/grammar/topic-02.json`. Do not change a single character.
- Verify the copy: its SHA-256 must equal `1470db464d472064d1a11daeeb929bc50a3ec80452c8aa3cb5aef270c0956d23`. If it differs, STOP and report — do not proceed.
- The file is the same shape as `topic-01.json` (`schemaVersion` 1, `id` "grammar-02", `tab` "grammar", `number` 2, `title` "Modal Verbs", `heading` "Lesson 2 — Modal Verbs", 8 steps, summary, 10-question quiz, no `qar`, no Arabic character).

### 3.2 Index entry
- In `english-upgrade/js/data/index.json`, append this entry to `grammar.lessons` (after Topic 1, in number order):
```json
{
  "number": 2,
  "id": "grammar-02",
  "tag": "Topic 2 · Modal Verbs",
  "tagClass": "t2",
  "title": "Modal Verbs — Every Use",
  "description": "From “I can swim” to “It must have rained” — every modal, every pattern, in order.",
  "meta": "8 steps · Easy → Advanced · Listen to every example",
  "ready": true,
  "file": "js/data/grammar/topic-02.json"
}
```
- `tagClass` "t2" already exists in `css/styles.css` (amber). Do not change the CSS or the engine. Do not touch Topic 1's entry or any other tab.

### 3.3 Validator
- In `english-upgrade/scripts/validate.py`, add Topic 2 to the `GRAMMAR_TOPICS` per-topic counts table: `2: {"steps": 8, "examples": 151, "questions": 10}`.
- Recount the example units from the copied `topic-02.json` yourself with the recipe in AGENTS.md §9.4 (every `.exline` part split by `·`, plus every `.vs-item .sent`, the 10 summary sentences and the 9 overview table rows). If your count differs from 151, STOP and report the discrepancy. Do not force the content to fit the numbers, and do not force the numbers to fit a wrong count.
- Run `python scripts/validate.py`. It must print `PASS` and exit with code 0. Publishing is forbidden if it fails.

### 3.4 Verify, publish, verify live
- Serve the project locally and check with real HTTP requests that: `js/data/grammar/topic-02.json` returns 200 and parses as valid JSON; every data file listed in `index.json` returns 200 and parses.
- Open the Grammar tab locally and verify: the picker shows Topic 1 and Topic 2; selecting Topic 2 loads `topic-02.json` and renders heading "Lesson 2 — Modal Verbs", 8 steps, the same 10 quiz questions with the same correct answers — spot-check Q2 ("When I was young, I ___ run very fast." → "could"), Q5 ("You ___ tell anyone — it is forbidden." → "mustn't"), Q7 ("My advice is: you ___ see a doctor." → "should"). Confirm Topic 1 still renders unchanged (regression check).
- Commit the code on `main` (message like "Stage 3: add Grammar Topic 2 — Modal Verbs") and push to GitHub. Verify the live site at https://samor123.github.io/english-upgrade/ — the Grammar tab must show Topic 2 and load `js/data/grammar/topic-02.json` with HTTP 200.
- Then update this plan: mark Stage 3 done with the date, code commit SHA and live link; copy the updated plan into the repo root, commit it on its own ("Update PLAN.md: mark Stage 3 done"), push it to `main`, and verify PLAN.md is listed in the repo (see "How to work"). Report both SHAs (code commit and plan commit). Then STOP.

### 3.5 Report
- Report in Arabic: what was done, the code commit SHA, the plan commit SHA, the live link, and an exact handover list naming every file and whether it is new or a replacement.

### 3.6 Outcome (2026-12-11)
- Code commit `0eea4e3` ("Stage 3: add Grammar Topic 2 - Modal Verbs") pushed to `main`; live site verified at https://samor123.github.io/english-upgrade/ — the Grammar picker lists topics 1 and 2, `js/data/grammar/topic-02.json` returns HTTP 200 with the approved SHA-256, and the topic renders "Lesson 2 — Modal Verbs", 8 steps and 10 questions; the rendered quiz scored 10/10 against the data's answer keys. Topic 1 regression: heading, 8 steps and 10 questions unchanged, spot-checks Q6 ("The bridge ___ repaired and is open now.") and the contrast Q9 ("I ___ happy yesterday, but today I am tired.") passed, quiz 10/10.
- `topic-02.json` is byte-for-byte identical to the approved file (49,219 bytes; SHA-256 `1470db464d472064d1a11daeeb929bc50a3ec80452c8aa3cb5aef270c0956d23`). The supplied source file was deleted from the project root after the copy was verified, at Albert's explicit instruction.
- Factual count updates that came with the new topic (no lesson content touched): the Grammar hero now says "2 topics so far"; README and AGENTS.md record both topics' verified counts.
- Validator prints PASS: Reading 6 lessons / 48 words / 36 phrases / 24 questions; Writing 12 lessons / 70 steps / 120 questions; Grammar topic 1: 8 steps / 153 example units / 10 questions; topic 2: 8 steps / 151 example units / 10 questions.

## Stage 4 — Add Grammar Topic 3: Present Perfect vs Past Simple (done 2026-12-11)

The lesson content is already built and APPROVED (see "Current status"). Do not write, reword, reformat, or regenerate it. Your job is only to put the approved file into the repo, wire it into the index and the validator, verify, publish, and report.

### 4.1 The approved file
- The approved file `grammar-topic-03.json` is in this folder, supplied with this plan (41,286 bytes, SHA-256 `417f0d73014b8c73318b91fa4c50fd3760afc2da09d042824dc997c0c3941ff4`).
- Copy it VERBATIM to `english-upgrade/js/data/grammar/topic-03.json`. Do not change a single character.
- Verify the copy: its SHA-256 must equal `417f0d73014b8c73318b91fa4c50fd3760afc2da09d042824dc997c0c3941ff4`. If it differs, STOP and report — do not proceed.
- The file is the same shape as `topic-01.json` (`schemaVersion` 1, `id` "grammar-03", `tab` "grammar", `number` 3, `title` "Present Perfect vs Past Simple", `heading` "Lesson 3 — Present Perfect vs Past Simple", 8 steps, summary, 10-question quiz, no `qar`, no Arabic character).

### 4.2 Index entry
- In `english-upgrade/js/data/index.json`, append this entry to `grammar.lessons` (after Topic 2, in number order):
```json
{
  "number": 3,
  "id": "grammar-03",
  "tag": "Topic 3 · Present Perfect vs Past Simple",
  "tagClass": "t3",
  "title": "Present Perfect vs Past Simple — Every Use",
  "description": "Two tenses, one past — “I went” or “I have been”? The time words decide.",
  "meta": "8 steps · Easy → Advanced · Listen to every example",
  "ready": true,
  "file": "js/data/grammar/topic-03.json"
}
```
- `tagClass` "t3" already exists in `css/styles.css` (rose). Do not change the CSS or the engine. Do not touch Topic 1's or Topic 2's entry or any other tab.

### 4.3 Validator
- In `english-upgrade/scripts/validate.py`, add Topic 3 to the `GRAMMAR_TOPICS` per-topic counts table: `3: {"steps": 8, "examples": 115, "questions": 10}`.
- Recount the example units from the copied `topic-03.json` yourself with the recipe in AGENTS.md §9.4 (every `.exline` part split by `·`, plus every `.vs-item .sent`, the 10 summary sentences and the 8 overview table rows). If your count differs from 115, STOP and report the discrepancy. Do not force content or numbers to fit.
- Run `python scripts/validate.py`. It must print `PASS` and exit with code 0. Publishing is forbidden if it fails.

### 4.4 Verify, publish, verify live
- Serve the project locally and check with real HTTP requests that: `js/data/grammar/topic-03.json` returns 200 and parses as valid JSON; every data file listed in `index.json` returns 200 and parses.
- Open the Grammar tab locally and verify: the picker shows Topics 1, 2 and 3; selecting Topic 3 loads `topic-03.json` and renders heading "Lesson 3 — Present Perfect vs Past Simple", 8 steps, the same 10 quiz questions with the same correct answers — spot-check Q1 ("I ___ my keys yesterday." → "lost"), Q5 ("I haven't finished ___." → "yet"), Q9 ("When ___ you see that film?" → "did"). Confirm Topics 1 and 2 still render unchanged (regression check).
- Commit the code on `main` (message like "Stage 4: add Grammar Topic 3 — Present Perfect vs Past Simple") and push to GitHub. Verify the live site at https://samor123.github.io/english-upgrade/ — the Grammar tab must show Topic 3 and load `js/data/grammar/topic-03.json` with HTTP 200.
- Then update this plan: mark Stage 4 done with the date, code commit SHA and live link; copy the updated plan into the repo root, commit it on its own ("Update PLAN.md: mark Stage 4 done"), push it to `main`, and verify PLAN.md is listed in the repo (see "How to work"). Report both SHAs (code commit and plan commit). Then STOP.

### 4.5 Report
- Report in Arabic: what was done, the code commit SHA, the plan commit SHA, the live link, and an exact handover list naming every file and whether it is new or a replacement.

### 4.6 Outcome (2026-12-11)
- Code commit `84f6ebc` ("Stage 4: add Grammar Topic 3 - Present Perfect vs Past Simple") pushed to `main`; live site verified at https://samor123.github.io/english-upgrade/ — the Grammar picker lists topics 1, 2 and 3, `js/data/grammar/topic-03.json` returns HTTP 200 with the approved SHA-256, and the topic renders "Lesson 3 — Present Perfect vs Past Simple", 8 steps and 10 questions; the rendered quiz scored 10/10 against the data's answer keys, with spot-checks Q1 ("I ___ my keys yesterday." → "lost"), Q5 ("I haven't finished ___." → "yet") and Q9 ("When ___ you see that film?" → "did") passed. Topics 1 and 2 regression: headings, 10 questions and 10/10 quizzes unchanged. Reading (6 cards) and Writing (12 cards) unchanged.
- `topic-03.json` is byte-for-byte identical to the approved file (41,286 bytes; SHA-256 `417f0d73014b8c73318b91fa4c50fd3760afc2da09d042824dc997c0c3941ff4`).
- Independent recount of the example units from the copied file: 65 `.exline` sentences + 32 `.vs-item .sent` + 10 summary sentences + 8 overview table rows = 115, matching the approved count. Arabic characters: 0.
- Validator prints PASS: Reading 6 lessons / 48 words / 36 phrases / 24 questions; Writing 12 lessons / 70 steps / 120 questions; Grammar topics 1–3: 8 steps and 10 questions each, with 153, 151 and 115 example units.
- Factual count updates (no lesson content touched): the Grammar hero now says "3 topics so far"; AGENTS.md §9.4 and §10 record the three topics' verified counts.

## Stage 5 — Installable PWA (Albert's direct order, 2026-12-11) (done 2026-12-11)

### Why
Albert asked to make sure the app is ready to install as a PWA, and supplied
`icon.png` at the project root as the app icon when installed. The app was a
plain static site with no manifest, no service worker and no app icons, so it
could not be installed. This stage adds the installable-app layer without
changing any lesson content or any count.

### 5.1 What was built
- `manifest.webmanifest` (new): `id`, `start_url` and `scope` are `./` so the
  app works from the GitHub Pages sub-path; `name`, `short_name`, English
  `lang`, `dir: ltr`, `display: standalone`, `background_color: #f4f5fb`,
  `theme_color: #4f46e5`, education/productivity categories, 192 and 512
  `any` icons and 192 and 512 `maskable` icons.
- `icons/` (new, generated from `icon.png`): `icon-192.png`, `icon-512.png`,
  `icon-maskable-192.png`, `icon-maskable-512.png`, `apple-touch-icon.png`
  (180), `favicon-32.png` and `favicon-16.png`. They are proportional
  downscales of the supplied artwork only; nothing is cropped, recoloured or
  retouched. The maskable entries use the same artwork, so the launcher mask
  crops the outer corners at install time. `icon.png` itself is the untouched
  master supplied by Albert.
- `index.html` (replacement): manifest link, theme-color, description,
  application-name, `mobile-web-app-capable`, the Apple standalone/title/status
  bar tags, the 180 Apple touch icon and the two favicons.
- `js/app.js` (replacement): registers `./sw.js` after `load` with
  `updateViaCache: "none"`; registration failure is only a console warning and
  never blocks the app.
- `sw.js` (new): precaches 14 shell assets (page, CSS, engine, index,
  `reading.json`, manifest and every icon); navigation and lesson data are
  network-first with a cache fallback, so deployments appear immediately and
  visited lessons work offline; CSS/JS/icons and Google Fonts use
  stale-while-revalidate; old `english-upgrade-*` caches are deleted on
  activate; `skipWaiting` + `clients.claim` take control without a reload.
- `css/styles.css` (replacement): the page gutter now respects the left/right
  safe areas on notched phones; the desktop gutter is unchanged at 18px.
- `scripts/validate.py` (replacement): new PWA checks (manifest fields, icon
  files and exact pixel sizes, service-worker precache list and registration,
  theme-colour consistency). It still prints PASS and exits 0.
- `AGENTS.md` (replacement): structure, static-project rule, validation and a
  new §11 for the installable app. `README.md` (replacement): structure,
  install instructions, offline behaviour and the PWA validation.
- No lesson JSON, no text and no count changed.

### 5.2 Verification (mandatory)
- `python scripts/validate.py` prints PASS with the same Reading, Writing and
  Grammar totals as Stage 4 and the new PWA line.
- Chrome DevTools Protocol against the live site:
  `Page.getInstallabilityErrors` returned `[]`, `Page.getAppManifest` returned
  no errors, the manifest parsed, the service worker was `activated` and
  controlling, and the shell cache held all 14 precached entries.
- Local installability check (before pushing) also returned zero errors.
- Offline test on the live site: network emulation set to offline, then reload;
  the page still loaded, showed all 6 Reading cards and "The New Neighbour"
  with its 4-question quiz, from the service-worker cache. The same test was
  repeated locally with the HTTP server stopped.
- A defect was found and fixed during offline verification: the first service
  worker looked for `index.json` and `reading.json` only in the lesson-data
  cache, although they are precached in the shell; `networkFirst` now searches
  the data cache and then the shell, and the cache version was bumped to
  `2026-12-11.2` and retested.
- Lighthouse (local, Chromium): Accessibility 1.0, Best Practices 1.0, SEO 1.0,
  zero failures. No third-party warnings were reported.
- Live HTTP checks: `/`, `/manifest.webmanifest` (served as
  `application/manifest+json`), `/sw.js`, and all seven icon files returned
  HTTP 200.

### 5.3 Outcome (2026-12-11)
- Code commit `e7dfea8` ("Make the app installable: PWA manifest, service
  worker, icons and offline cache") pushed to `main`; live at
  https://samor123.github.io/english-upgrade/.
- The app is installable on Android/Chrome/Edge and on iPhone/iPad via Safari's
  Add to Home Screen, opens in a standalone window with Albert's icon, and
  starts offline with the Reading tab available. Writing/Grammar lessons are
  cached on first open, as designed.

### 5.4 Icon replacement (2026-12-11, after Stage 5)
- Albert replaced `icon.png` at the project root with a new 1254×1254 image
  (SHA-256 `deda7413fddd2a5ec1b137b146a31d11b90322274e66c212f396e6d1863acdea`).
  Per his explicit instruction the artwork was not edited or cropped: all seven
  icons were regenerated as exact proportional downscales, verified
  pixel-for-pixel against a fresh LANCZOS resize.
- `sw.js` cache version bumped to `2026-12-11.3`, so installed copies fetch the
  new icons. Manifest paths and sizes are unchanged; Chrome still reports zero
  installability errors.
- Code commit `c44b4a7` pushed to `main`; all seven live icon files are
  byte-identical to the local files, `/sw.js` serves `2026-12-11.3`, and the
  manifest, service worker and icons all load with HTTP 200.
- Apps already installed may keep the old launcher icon until the launcher
  refreshes it; removing and re-adding the app shows the new icon immediately.

### 5.5 Second icon replacement (2026-12-11)
- Albert replaced `icon.png` at the project root with a new 1024×1024 RGBA image
  (SHA-256 `aaa274c4d0a9e1eae54366c69d1823a154cb46da528c8eeb44e9a4f201b02b84`)
  with margins on all sides (transparent corners, 175,735 non-opaque pixels).
  Per his explicit instruction the artwork was not edited, cropped, recoloured
  or retouched: all seven icons were regenerated as exact proportional LANCZOS
  downscales preserving the margins, verified pixel-for-pixel against a fresh
  LANCZOS resize (all seven MATCH).
- `sw.js` cache version bumped to `2026-12-11.4`, so installed copies fetch the
  new icons. Manifest paths and sizes are unchanged; `validate.py` still prints
  PASS. The seven outputs are now RGBA (the previous source was RGB), which is
  the unedited result of downscaling the supplied RGBA master.
- Code commit `c7339cf` pushed to `main`; after the Pages deployment delay all
  seven live icon files are byte-identical to the local files, `/sw.js` serves
  `2026-12-11.4`, and the manifest, service worker, page, index and all 16 data
  files load with HTTP 200 and valid JSON.
- Apps already installed may keep the old launcher icon until the launcher
  refreshes it; removing and re-adding the app shows the new icon immediately.

### 5.6 Launcher-icon refresh fix (2026-12-11)
- Cause: after §5.5 the seven new icon bytes were live and byte-identical, but
  the four manifest `src` values were byte-for-byte unchanged, so Android/Chrome
  saw no manifest change and kept building the home-screen icon from its cached
  copy; the service worker also serves icons stale-while-revalidate. Albert
  confirmed Android/Chrome with an installed app and approved the permanent
  cache-busting fix.
- Fix: same file bytes, new URLs. The four manifest icon `src` values, the three
  `index.html` icon links (Apple touch, favicons 32/16) and the seven `sw.js`
  precache entries now carry `?v=2026-12-11.5`. `VERSION` bumped to
  `2026-12-11.5`. `scripts/validate.py` strips the query to check the file and
  requires `?v=` on every manifest, page and precache icon URL. `AGENTS.md`
  (§10–§11) and `README.md` document the query. No artwork, lesson or count
  changed.
- Code commit `abb30cc` pushed to `main`; `validate.py` prints PASS. Local HTTP:
  all seven versioned icon URLs return 200 with the new byte sizes, the manifest
  lists the four versioned `src` values, `sw.js` serves `2026-12-11.5`, and all
  16 data files parse as JSON. Live (after the Pages delay): `/sw.js` serves
  `2026-12-11.5`, the live manifest lists the versioned sources, and all seven
  live versioned icons are byte-identical to the local files.
- On the phone: uninstall the old installed app, clear Chrome site data for the
  site, reopen https://samor123.github.io/english-upgrade/ in Chrome, then
  Install app again. The new URL forces the launcher to fetch the new bytes, so
  the home-screen icon appears with the margins immediately.

### 5.7 Wider-margin icon (2026-12-11)
- Albert supplied a new `icon.png` (1050×1050 RGBA, 1,073,873 bytes, SHA-256
  `240345ea57a4a182d8c819194cf814e4008be1c26d97402cf98fc9269583d9e6`) with
  wider margins on all sides (transparent corners, 229,659 non-opaque pixels =
  20.83%, up from 175,735 = 16.75%). The artwork was not edited, cropped,
  recoloured or retouched: all seven icons were regenerated as exact
  proportional LANCZOS downscales (RGBA), verified pixel-for-pixel against a
  fresh LANCZOS resize (all seven MATCH).
- `VERSION` bumped to `2026-12-11.6` and every icon URL in `manifest.webmanifest`,
  `index.html` and the `sw.js` precache now carries `?v=2026-12-11.6`, so the
  launcher fetches the new bytes at once. `validate.py` prints PASS with no
  rule change (it already strips and requires `?v=`).
- Code commit `cc5f394` pushed to `main`. Local HTTP: all seven versioned icon
  URLs return 200 with the new byte sizes. Live (after the Pages delay):
  `/sw.js` serves `2026-12-11.6`, the live manifest lists the four `.6`
  sources, and all seven live versioned icons are byte-identical to the local
  files.

### 5.8 Wider-margin 1070px icon (2026-12-11)
- Albert supplied a new `icon.png` at the project root: 1070×1070 RGBA, 1,075,105
  bytes, SHA-256 `45dcdf59dbe5d7b527de08cef59c2d7d1db35f326faba445dfeb85d33e87f63d`.
  The artwork is unchanged; only the transparent margin grew. The visible
  content is still 952×952 px, now 89.0% of the 1070 px canvas instead of 90.7%
  of the 1050 px canvas: the alpha bounding box is (58, 58, 1010, 1010), so the
  rounded edges sit further from the launcher mask on phones. Non-opaque pixels:
  272,059 = 23.76% (up from 229,659 = 20.83%).
- Per Albert's explicit instruction the artwork was not edited, cropped,
  recoloured or retouched: all seven icons were regenerated as exact single-pass
  LANCZOS proportional downscales (`Image.Resampling.LANCZOS`, RGBA) from the new
  master, and each output was verified pixel-for-pixel against a fresh resize
  (all seven MATCH). Output sizes unchanged: `icon-192.png` and
  `icon-maskable-192.png` 192×192 (56,444 bytes each), `icon-512.png` and
  `icon-maskable-512.png` 512×512 (293,682 bytes each), `apple-touch-icon.png`
  180×180 (50,840 bytes), `favicon-32.png` 32×32 (2,904 bytes), `favicon-16.png`
  16×16 (963 bytes).
- `VERSION` bumped to `2026-12-11.7`; all fourteen icon URLs (7 in the `sw.js`
  precache, 4 in `manifest.webmanifest`, 3 links in `index.html`) carry
  `?v=2026-12-11.7`, so Android/Chrome fetch the new bytes for the launcher
  instead of reusing its cached copy. `validate.py` prints PASS, still with zero
  warnings in the project's own code.
- Local verification: all seven versioned icon URLs returned HTTP 200 and were
  byte-identical to the local files; the manifest and the page carried `.7`;
  `sw.js` served `2026-12-11.7`; all 16 data files parsed; Chrome reported zero
  installability errors, zero manifest errors, an activated service worker and
  a 14-entry shell cache with the seven `.7` icons; an offline reload after
  stopping the server still served `icon-512.png` (HTTP 200, 293,682 bytes,
  512×512) from the service-worker cache.
- Code commit `c7b9d6a` pushed to `main`. Live (after the Pages delay):
  `sw.js` serves `2026-12-11.7`, the manifest lists the four `.7` sources,
  `index.html` carries the three `.7` links, all seven live versioned icons are
  byte-identical to the local files, all 16 live data files are valid JSON, and
  Chrome reports zero installability errors, zero manifest errors and an
  activated `english-upgrade-shell-2026-12-11.7` cache with all seven icons.
- On a phone that already has the app installed: uninstall it, clear Chrome
  site data for the site, reopen
  https://samor123.github.io/english-upgrade/ and install again. The `.7` URLs
  force the launcher to fetch the new bytes, so the home-screen icon shows the
  wider margins immediately.

### 5.9 Even wider-margin 1120px icon (2026-12-11)
- Albert supplied another new `icon.png`: 1120×1120 RGBA, 1,082,130 bytes,
  SHA-256 `d909adb4a6aaafc3f30d956b236ff3e33e6c231c2a49e16a90db9934b7651494`.
  Only the transparent canvas changed: the artwork crop is pixel-identical to
  the previous master's artwork (verified). The alpha bounding box is
  (83, 83, 1035, 1035), so the visible 952×952 px content is now 85.0% of the
  canvas (about 7.4% transparent margin per side) instead of 89.0%.
  Non-opaque pixels: 381,559 = 30.42% (up from 272,059 = 23.76%).
- All seven icons were regenerated as exact single-pass LANCZOS proportional
  downscales (`Image.Resampling.LANCZOS`, RGBA) and each output was verified
  pixel-for-pixel against a fresh resize (all seven MATCH). No crop, recolour,
  retouch or re-centring: the master's 2 px left/right offset is preserved
  exactly. Outputs: `icon-192.png` and `icon-maskable-192.png` 192×192 (52,721
  bytes each), `icon-512.png` and `icon-maskable-512.png` 512×512 (272,285 bytes
  each), `apple-touch-icon.png` 180×180 (47,382 bytes), `favicon-32.png` 32×32
  (2,732 bytes), `favicon-16.png` 16×16 (889 bytes).
- `VERSION` bumped to `2026-12-11.8`; all fourteen icon URLs (7 `sw.js`
  precache, 4 manifest `src`, 3 page links) carry `?v=2026-12-11.8`, so the
  launcher fetches the new bytes instead of its cached copy. `validate.py`
  prints PASS with zero warnings in the project's own code.
- Local verification: all seven versioned icon URLs returned HTTP 200 and were
  byte-identical; the manifest, page and `sw.js` all served `.8`; all 16 data
  files parsed; Chrome reported zero installability errors, zero manifest
  errors, an activated worker and a 14-entry shell cache with the seven `.8`
  icons; after stopping the server, an offline reload served `icon-512.png`
  (HTTP 200, 272,285 bytes, 512×512) from the cache.
- Code commit `e867239` pushed to `main`. Live (after the Pages delay):
  `sw.js` serves `2026-12-11.8`, the manifest lists the four `.8` sources and
  the page the three `.8` links, all seven live versioned icons are
  byte-identical to the local files, all 16 live data files are valid JSON, and
  Chrome reports zero installability errors, zero manifest errors and an
  activated `english-upgrade-shell-2026-12-11.8` cache holding all seven icons.
- On an installed phone: uninstall the app, clear Chrome site data for the
  site, reopen https://samor123.github.io/english-upgrade/ and install again to
  see the wider margins immediately.

### 5.10 Maskable-safe 1024px icon (2026-12-11)
- Albert supplied another new `icon.png`: 1024×1024 RGBA, 798,263 bytes,
  SHA-256 `2203e94583e2016d3e91cc86e013146ecdaa0bc1cf5de9a72c3283ff18113713`.
  The visible artwork keeps the same design but is proportionally smaller in
  the canvas: 813×813 px, alpha bounding box (105, 105, 918, 918), i.e. 79.4%
  of the width. That is inside Android's 80% maskable safe zone, so the side
  edges can no longer meet the launcher mask. Non-opaque pixels: 414,095 =
  39.49% (up from 381,559 = 30.42%).
- All seven icons were generated from this master as exact single-pass LANCZOS
  proportional downscales (`Image.Resampling.LANCZOS`, RGBA) and each output
  was verified pixel-for-pixel against a fresh resize (all seven MATCH). No
  crop, recolour, retouch or re-centring. Outputs: `icon-192.png` and
  `icon-maskable-192.png` 192×192 (47,290 bytes each), `icon-512.png` and
  `icon-maskable-512.png` 512×512 (242,703 bytes each), `apple-touch-icon.png`
  180×180 (42,483 bytes), `favicon-32.png` 32×32 (2,500 bytes),
  `favicon-16.png` 16×16 (859 bytes).
- `VERSION` bumped to `2026-12-11.9`; all fourteen icon URLs (7 `sw.js`
  precache, 4 manifest `src`, 3 page links) carry `?v=2026-12-11.9`, so the
  launcher fetches the new bytes instead of its cached copy. `validate.py`
  prints PASS with zero warnings in the project's own code.
- Local verification: all seven versioned icon URLs returned HTTP 200 and were
  byte-identical; the manifest, page and `sw.js` all served `.9`; all 16 data
  files parsed; Chrome reported zero installability errors, zero manifest
  errors, an activated worker and a 14-entry shell cache with the seven `.9`
  icons; after stopping the server, an offline reload served `icon-512.png`
  (HTTP 200, 242,703 bytes, 512×512) from the cache.
- Code commit `2ea5b10` pushed to `main`. Live (after the Pages delay):
  `sw.js` serves `2026-12-11.9`, the manifest lists the four `.9` sources and
  the page the three `.9` links, all seven live versioned icons are
  byte-identical to the local files, all 16 live data files are valid JSON, and
  Chrome reports zero installability errors, zero manifest errors and an
  activated `english-upgrade-shell-2026-12-11.9` cache holding all seven icons.
- On an installed phone: uninstall the app, clear Chrome site data for the
  site, reopen https://samor123.github.io/english-upgrade/ and install again to
  see the new margins immediately.

### 5.11 1200px icon inside the Android visible window (2026-12-11)
- Albert supplied another new `icon.png`: 1200×1200 RGBA, 807,041 bytes,
  SHA-256 `e62e3eb20c181959d1b9756ab58a39480a032357490308eaedaacabaf9928bf5`.
  The artwork crop is pixel-identical to the previous master (verified); only
  the transparent canvas grew. Alpha bounding box (193, 193, 1006, 1006):
  content 813×813 px = 67.8% of the width. The alpha shape's farthest point is
  now 85.0% of the icon half-width, down from 99.6%. That is inside Android's
  ~86.7% visible adaptive-icon window, though still slightly outside the strict
  80% guaranteed safe circle. Non-opaque pixels: 805,519 = 55.94% (up from
  414,095 = 39.49%).
- All seven icons were regenerated as exact single-pass LANCZOS proportional
  downscales (`Image.Resampling.LANCZOS`, RGBA) and each output was verified
  pixel-for-pixel against a fresh resize (all seven MATCH). No crop, recolour,
  retouch or re-centring. Outputs: `icon-192.png` and `icon-maskable-192.png`
  192×192 (36,840 bytes each), `icon-512.png` and `icon-maskable-512.png`
  512×512 (186,386 bytes each), `apple-touch-icon.png` 180×180 (32,951 bytes),
  `favicon-32.png` 32×32 (1,940 bytes), `favicon-16.png` 16×16 (766 bytes).
- `VERSION` bumped to `2026-12-11.10`; all fourteen icon URLs (7 `sw.js`
  precache, 4 manifest `src`, 3 page links) carry `?v=2026-12-11.10`, so the
  launcher fetches the new bytes instead of its cached copy. `validate.py`
  prints PASS with zero warnings in the project's own code.
- Local verification: all seven versioned icon URLs returned HTTP 200 and were
  byte-identical; the manifest, page and `sw.js` all served `.10`; all 16 data
  files parsed; Chrome reported zero installability errors, zero manifest
  errors, an activated worker and a 14-entry shell cache with the seven `.10`
  icons; after stopping the server, an offline reload served `icon-512.png`
  (HTTP 200, 186,386 bytes, 512×512) from the cache.
- Code commit `f6c4849` pushed to `main`. Live (after the Pages delay):
  `sw.js` serves `2026-12-11.10`, the manifest lists the four `.10` sources and
  the page the three `.10` links, all seven live versioned icons are
  byte-identical to the local files, all 16 live data files are valid JSON, and
  Chrome reports zero installability errors, zero manifest errors and an
  activated `english-upgrade-shell-2026-12-11.10` cache holding all seven icons.
- Note: the maskable entries are still transparent, pre-rounded images. If a
  launcher applies a mask smaller than the visible window, or on iOS (where
  `apple-touch-icon` is masked and transparency is filled), the durable fix is
  a separate full-bleed maskable icon with the background reaching all four
  edges, not more transparent padding. That needs Albert's approval.

### 5.12 New 1254px icon master (2026-12-12)
- Albert supplied another new `icon.png`: 1254×1254 RGBA, 1,762,896 bytes,
  SHA-256 `876571732e11e99f81fbffa232c1c7e0593a6683e1024de703860e11171ad480`.
  The previous master was 1200x1200 RGBA, 807,041 bytes, SHA-256
  `e62e3eb20c181959d1b9756ab58a39480a032357490308eaedaacabaf9928bf5`.
  The new master keeps transparent corners but its alpha bounding box is the
  full canvas (0, 0, 1254, 1254): at least one edge pixel on every side is
  non-zero, so there is no full transparent margin. Fully transparent pixels:
  193,618 = 12.31%; fully opaque pixels: 346; semi-transparent (1-254):
  1,378,552. Non-opaque pixels (alpha below 255): 1,572,170 = 99.98%
  (up from 805,519 = 55.94%), because even the solid centre is alpha 253,
  not 255.
- All seven icons were regenerated as exact single-pass LANCZOS proportional
  downscales and each output was verified pixel-for-pixel against a fresh
  resize (all seven MATCH). No crop, recolour, retouch or re-centring.
  Outputs: `icon-192.png` and `icon-maskable-192.png` 192×192 (62,257 bytes
  each), `icon-512.png` and `icon-maskable-512.png` 512×512 (331,091 bytes
  each), `apple-touch-icon.png` 180×180 (56,109 bytes), `favicon-32.png`
  32×32 (2,946 bytes), `favicon-16.png` 16×16 (930 bytes).
- `VERSION` bumped to `2026-12-12`; all fourteen icon URLs (7 `sw.js`
  precache, 4 manifest sources, 3 page links) carry `?v=2026-12-12`, so the
  launcher fetches the new bytes instead of its cached copy. `validate.py`
  prints PASS with zero warnings in the own code.
- Local verification: all seven versioned icon URLs returned HTTP 200 and were
  byte-identical; the manifest, page and `sw.js` all served the new version;
  all 16 data files parsed as JSON.
- Code commit `9c7873f` pushed to `main`. Live (after the Pages delay):
  `sw.js` serves `2026-12-12`, the manifest lists the four new sources and
  the page the three new links, all seven live versioned icons are
  byte-identical to the local files, and all 16 live data files are valid JSON.
- On an installed phone: uninstall the app, clear Chrome site data for the
  site, reopen https://samor123.github.io/english-upgrade/ and install again to
  see the new icon immediately.

## Stage 6 — Sticky section bar and compact heroes (done 2026-12-12)

Albert approved two shell-only UI tweaks. Do NOT start them until Albert gives the execution order. When executed, do both in one stage with a single shell `VERSION` bump.

### 6.1 Sticky section bar
- Make the top section bar (`Reading / Writing / Grammar`, `.level-switch`) stay visible during scroll in all three tabs: `position: sticky` pinned to the top with the safe-area inset, above the content, keeping the current pill shape and shadow.
- Adjust `scroll-margin-top` on lesson anchors so the sticky bar never covers a lesson heading when jumping to it.
- No text change, no count change, no lesson JSON change. Expected shell files: `css/styles.css` and possibly `index.html` (no lesson content). Bump the `sw.js` shell `VERSION` once for the whole stage.

### 6.2 Compact heroes like Writing
- Give the Reading and Grammar top cards the exact same compact form and size as the Writing card (`hero-compact`): small padding and radius, 1.32rem heading, one short English lead line, inline stats. No Arabic line in either card.
- Approved hero texts, verbatim (British English, no Arabic):
  - Reading keeps `Reading · Levels B1 & B2` and `English you can actually speak.` with the new lead:
    `Six lessons across B1 and B2 — real texts with vocabulary, grammar, phrases, dialogues and checked practice.`
  - Grammar keeps `Grammar · Your Topics Only` and `Grammar, explained properly.` with the new lead:
    `Three topics so far — every use from easiest to hardest, with examples to copy and say aloud.`
- Stats keep their verified numbers unchanged (Reading 6 / 48 / 36 / 24; Grammar 3 / 8 / 70+ / 10); only the compact inline styling applies. The Reading `How` strip stays as is outside the hero. No lesson JSON change.
- Expected shell files: `index.html` (compact class plus the two approved lead lines, Arabic lines removed) and possibly `css/styles.css` to generalise the compact rule. Bump the `sw.js` shell `VERSION` once for the whole stage (shared with 6.1).

### 6.3 Verification (when executed)
- `python scripts/validate.py` prints PASS with unchanged Reading/Writing/Grammar counts.
- Local HTTP: page, CSS, engine, manifest, `sw.js` and all versioned icons return 200; all 16 data files parse as JSON.
- Sticky: the bar stays visible while scrolling on desktop and mobile widths, in light and dark mode, and lesson jumps land below it.
- Heroes: Reading and Grammar cards match the Writing card size and form, carry the two approved lead lines verbatim, and contain no Arabic; stats numbers unchanged.
- Push to `main`, verify the live Pages URL the same way, then update this plan (mark Stage 6 done with date, code SHA and live link) and STOP.

### 6.4 Outcome (2026-12-12)
- Code commit `ee5c101` ("Stage 6: sticky section bar and compact heroes") pushed to `main`; live at https://samor123.github.io/english-upgrade/.
- Shell-only change, no lesson JSON touched: `index.html` (Reading and Grammar heroes are now `hero hero-compact` with the two approved lead lines verbatim, Arabic lines removed; stats unchanged; icon `?v=` bumped), `css/styles.css` (`.level-switch` is now `position: sticky` with safe-area top offset and `z-index: 50`, pill shape and shadow kept; lesson anchors `#lessonRoot,#grammarRoot,#writingRoot,.lesson-start` carry `scroll-margin-top: 96px`; compact-hero comment generalised), `sw.js` (`VERSION` bumped to `2026-12-12.1`, all seven precache icon URLs carry `?v=2026-12-12.1`), `manifest.webmanifest` (four icon `src` values carry `?v=2026-12-12.1`).
- `python scripts/validate.py` prints PASS with unchanged counts: Reading 6 lessons / 48 words / 36 phrases / 24 questions; Writing 12 lessons / 70 steps / 120 questions; Grammar topics 1–3: 8 steps and 10 questions each, with 153, 151 and 115 example units.
- Local HTTP: page, CSS, engine, manifest, `sw.js` and all seven versioned icons return 200; `index.json`, `reading.json`, all 12 Writing lessons and all 3 Grammar topics parse as valid JSON; both approved lead lines found verbatim; old long leads gone; `position:sticky` and `scroll-margin-top:96px` found; all three heroes contain no Arabic.
- Live (after the Pages delay): `/index.html` serves the compact heroes and `.1` icon links, `/css/styles.css` serves the sticky bar, `/sw.js` serves `2026-12-12.1`, and the spot-checked live data files parse as JSON.

## Stage 7 — Full-width rectangular section bar (done 2026-12-12)

Albert reported that scrolled page content shows from behind the top section bar, which looks bad, and asked for the best way to make everything disappear underneath it while scrolling. Three options were offered: (a) a page-background curtain behind the pill, (b) a full-width rectangular bar, (c) frosted-glass blur. Albert chose (b) the full-width rectangular bar.

### 7.1 Sticky pill → full-width bar (Stage 7)
- The Stage 6 bar was a floating pill (`border-radius:999px`) with a 10px top gap (`top:calc(10px + …)`), so scrolled text stayed visible in the top gap and around the rounded corners.

### 7.2 What changed (shell-only, no lesson JSON touched)
- `css/styles.css` (replacement): `.level-switch` is now a full-bleed rectangular bar — `position:sticky;top:0`, `border-radius:0`, opaque `var(--surface)` background, bottom border only, full gutter width via negative margins matching the `.wrap` padding (safe-area aware), so scrolled content slides fully underneath and disappears in both light and dark mode. The three inner buttons keep their pill shape.
- `sw.js` (replacement): shell `VERSION` bumped `2026-12-12.1` → `2026-12-12.2`; all seven precache icon URLs carry `?v=2026-12-12.2`.
- `manifest.webmanifest` (replacement): all four icon `src` values carry `?v=2026-12-12.2`.
- `index.html` (replacement): all three icon links carry `?v=2026-12-12.2`.
- No text change, no count change, no lesson JSON change. `scroll-margin-top:96px` still clears the bar on lesson jumps.

### 7.3 Verification (mandatory)
- `python scripts/validate.py` prints PASS with unchanged Reading/Writing/Grammar counts.
- Local HTTP: page, CSS, manifest, `sw.js` and all versioned icons return 200; all 16 data files parse as JSON; the served CSS contains the rectangular-bar rule and no longer the pill rule on the bar.
- Push to `main`, verify the live Pages URL serves the new CSS and `sw.js` the same way, then update this plan (mark Stage 7 done with date, code SHA and live link) and STOP.

### 7.4 Outcome (2026-12-12)
- Code commit `2db3cc9` ("Stage 7: full-width rectangular section bar so scrolled content disappears underneath") pushed to `main`; live at https://samor123.github.io/english-upgrade/.
- `python scripts/validate.py` prints PASS with unchanged counts: Reading 6 lessons / 48 words / 36 phrases / 24 questions; Writing 12 lessons / 70 steps / 120 questions; Grammar topics 1–3: 8 steps and 10 questions each, with 153, 151 and 115 example units.
- Local HTTP: page, CSS, manifest and `sw.js` return 200; `sw.js` serves `2026-12-12.2`; the served CSS carries the rectangular-bar rule (`top:0`, `border-radius:0`, bottom border, full-bleed negative margins); the remaining `border-radius:999px` is only the inner buttons, as designed; all 16 data files parse as valid JSON.
- Live (after the Pages delay): `/css/styles.css` serves the rectangular-bar rule and `/sw.js` serves `2026-12-12.2`.

## Stage 8 — Floating back-to-lessons button (done 2026-12-12)

Albert noted that lessons open from their title cards and asked how returning to the titles could be easier (discussion only). Four options were offered: (a) a floating "back to lessons" button, (b) prev/next navigation at the end of each lesson, (c) a close/collapse button on the open lesson, (d) re-clicking the open card. Albert chose (a) the floating button.

### 8.1 What changed (shell-only, no lesson JSON touched)
- `index.html` (replacement): one floating button after `</main>` — `id="toPicker"`, visible label `↑ الدروس`, `aria-label="Back to lessons"`.
- `css/styles.css` (replacement): `.to-picker` is a fixed circular button bottom-right (safe-area aware, `z-index:60`), hidden by default and revealed with the `.show` class (opacity/translate transition, disabled under `prefers-reduced-motion`); the three pickers carry `scroll-margin-top:96px` so the jump lands below the sticky section bar.
- `js/app.js` (replacement): a `PICKER_FOR_TAB` map (reading → `lessonPicker`, writing → `writingPicker`, grammar → `grammarPicker`); the button reuses `scrollToId`, so it scrolls to the current tab's picker with the same reduced-motion behaviour; a passive scroll listener with an rAF guard toggles `.show` once `scrollY` passes 500px. Wired in `init()`. No per-lesson code, no lesson content.
- `sw.js` (replacement): shell `VERSION` bumped `2026-12-12.2` → `2026-12-12.3`; all seven precache icon URLs carry `?v=2026-12-12.3`.
- `manifest.webmanifest` (replacement): all four icon `src` values carry `?v=2026-12-12.3`.
- `index.html` icon links carry `?v=2026-12-12.3`.
- No text change in any lesson, no count change. `validate.py` and `README.md`/`AGENTS.md` need no change (no new lesson, no new count, no new install rule).

### 8.2 Verification (mandatory)
- `node --check js/app.js` passes; `python scripts/validate.py` prints PASS with unchanged Reading/Writing/Grammar counts.
- Local HTTP: page (contains the button and its aria-label), CSS (fixed rule, `.show` rule, picker scroll-margin), engine (picker map, binding, scroll listener), manifest, `sw.js` (new VERSION) and all versioned icons return 200; all 16 data files parse as JSON.
- Push to `main`, verify the live Pages URL serves the button, the engine map and the new `sw.js`, then update this plan (mark Stage 8 done with date, code SHA and live link) and STOP.

### 8.3 Outcome (2026-12-12)
- Code commit `b6f932b` ("Stage 8: floating back-to-lessons button") pushed to `main`; live at https://samor123.github.io/english-upgrade/.
- `node --check js/app.js` passes; `python scripts/validate.py` prints PASS with unchanged counts: Reading 6 lessons / 48 words / 36 phrases / 24 questions; Writing 12 lessons / 70 steps / 120 questions; Grammar topics 1–3: 8 steps and 10 questions each, with 153, 151 and 115 example units.
- Local HTTP: page, CSS, engine, manifest and `sw.js` return 200; the served page contains `id="toPicker"` with its aria-label; the served CSS carries the fixed-button, `.show` and picker scroll-margin rules; the served engine carries the picker map, the binding and the scroll listener; `sw.js` serves `2026-12-12.3`.
- Live (after the Pages delay): `/` serves the button, `/js/app.js` serves the picker map and `/sw.js` serves `2026-12-12.3`.

### 8.4 Label fix (2026-12-12, same stage)
- Albert objected to the Arabic button label (`↑ الدروس`) and chose the same label in English.
- `index.html` (replacement): the button now reads `↑ Lessons` (`aria-label="Back to lessons"` unchanged). Shell `VERSION` bumped `2026-12-12.3` → `2026-12-12.4` in `sw.js`, `manifest.webmanifest` and the `index.html` icon links, as with every shell change.
- `python scripts/validate.py` prints PASS; code commit `92bc5b4` ("Stage 8 fix: floating button label in English (Lessons)") pushed to `main`; live verified serving `Lessons</button>`.

## Stage 9 — Add Reading Lesson 7: The Big Bounce (done 2026-12-13)

Albert asked for a Reading lesson built from the Ashtekar loop-quantum-cosmology review he is reading — a deliberate exception to his no-physics-topics rule for this page and his no-new-lesson decision. He also set the word-count rule: the topic dictates the number of key words, maximum 20, replacing the fixed 8. The lesson was built and approved before this stage (see Current status); this stage only places it. No lesson wording may change: a one-character difference from the approved file is a failure.

### 9.1 What changes
- `reading-lesson-07-bounce.json` (repository root, supplied with this plan): verify its SHA-256 is `e708e12b896771215831c20f99158436cdc512485d88469fdc7db1dbfeefa967` before touching anything. If it does not match, STOP and report.
- `js/data/reading.json` (replacement): append the supplied lesson object verbatim as the seventh lesson, after `tech`, by byte-level splice — insert only the new object's text, preserving every existing byte (UTF-8, indent 2, Arabic unescaped). Do not load and re-serialise the file: re-serialising rewrites Arabic as `\uXXXX` escapes and reformats untouched lessons. No change to the existing six lessons, `speakingToolkit` or `challenges` — not one character. The merged object must deep-equal the supplied file's object.
- Delete `reading-lesson-07-bounce.json` from the repository root in the same commit, after the verbatim merge is verified.
- `js/data/index.json` (replacement, same byte-level splice rule): add the seventh `reading.lessons` entry exactly — `id` `bounce`, `order` 7, `level` `B2`, `tag` `Science & the universe`, `tagClass` `t1`, `title` `The Big Bounce: A Universe Without a Singularity`, `arTitle` `الارتداد الكبير: كون بلا مفردة`, `meta` `Reading · Comparatives & superlatives · 16 words`, `file` `js/data/reading.json` — and set `tabs.reading.footer` to exactly: `English Reading · B1 & B2 lessons: meeting people, travel, daily life & work, job interviews, health & habits, technology & opinions, and the Big Bounce. British English spelling throughout.`
- `index.html` (replacement, shell): hero lead `Six lessons` → `Seven lessons` (rest of the sentence unchanged); hero stats `6` → `7` full lessons, `48` → `64` words in context, `36` → `42` speaking phrases, `24` → `28` checked questions. Nothing else in `index.html` except the icon-link `?v=` bump below.
- `scripts/validate.py` (replacement): `EXPECTED` — `reading_lessons` 6 → 7, `reading_words` 48 → 64, `reading_phrases` 36 → 42, `reading_questions` 24 → 28. Replace the "exactly 8 vocabulary items" rule with per-lesson verified counts mirroring `GRAMMAR_TOPICS`: place `READING_VOCAB = {"meet": 8, "travel": 8, "daily": 8, "interview": 8, "health": 8, "tech": 8, "bounce": 16}` beside `GRAMMAR_TOPICS`, with the same comment discipline (each count verified from its source; a count is never invented). Fail when a Reading lesson id has no entry, when its vocab count differs from the entry, when any count exceeds 20 (Albert's cap), and when a `READING_VOCAB` entry has no lesson (the uncovered-entry check `GRAMMAR_TOPICS` already has). The per-item vocab checks and the `reading_words` accumulation must run for every lesson with a list `vocab`, whether or not its count is correct — a wrong count adds a failure, it does not skip the other checks. Update the summary print to `Reading: 7 lessons · 64 words · 42 phrases · 28 questions`. No other validator change.
- `sw.js`, `manifest.webmanifest`, `index.html` icon links: the shell changed, so bump `VERSION` from `2026-12-12.4` — if the execution date is later than 2026-12-12, the new version is the execution date plus `.1` (for example `2026-12-13.1`); if executed on 2026-12-12, increment the sequence to `2026-12-12.5`. Update every `?v=` to the new version: 14 in total (7 icon URLs in the `sw.js` precache, 4 in `manifest.webmanifest`, 3 in the `index.html` icon links) — count them, because the validator checks only that `?v=` is present, not that it matches `VERSION`. Icons themselves unchanged; the precache list is unchanged (`reading.json` is already precached, and the seventh lesson rides inside it).
- `AGENTS.md`: structure line `6 Reading lessons` → `7 Reading lessons`; schema intro `lessons` (6 objects) → (7 objects); schema line `vocab` (array of 8) → array whose length the topic dictates, maximum 20, verified per lesson in `validate.py`; offline line `all six Reading lessons work` → `all seven Reading lessons work`. `README.md`: structure line `6 Reading lessons` → `7 Reading lessons`; `all six Reading lessons` → `all seven Reading lessons`; content totals — the three numbers wrap across two lines (`Reading 48 words /` then `36 phrases / 24 questions`) — update them in place to 64, 42 and 28.
- No engine change (`js/app.js` renders vocab by iteration, so 16 words need no code), no CSS change, no other lesson touched.
- Code commit message: `Stage 9: add Reading Lesson 7 — The Big Bounce`. Expected handover entries: `js/data/reading.json`, `js/data/index.json`, `index.html`, `scripts/validate.py`, `sw.js`, `manifest.webmanifest`, `AGENTS.md`, `README.md` (all replacements), `reading-lesson-07-bounce.json` (deleted), then the plan commit on its own.

### 9.2 Verification (mandatory)
- SHA-256 of the supplied file matches this plan before merging; merged lesson object deep-equals the supplied object; the diff of `reading.json` shows insertions only (the new object, plus the comma after the previous lesson) and the diff of `index.json` shows insertions only plus the footer line — no modified or deleted lines anywhere else.
- `python scripts/validate.py` prints PASS with Reading 7 lessons / 64 words / 42 phrases / 28 questions; Writing and Grammar counts unchanged.
- Local HTTP, lesson by lesson as the contract requires: the page serves `Seven lessons` and the new hero stats; the Reading picker shows 7 lessons; lesson 7 opens and renders passage, 16 words, grammar, phrases, dialogue and quiz; an existing lesson (for example `tech`) still opens and renders unchanged; the Writing and Grammar tabs still open. `reading.json` parses with 7 lessons (seventh `id` `bounce`, 16 vocab items); `index.json` has 7 reading entries and the new footer; `sw.js` serves the new `VERSION` and all 14 `?v=` values match it.
- Push to `main`, then verify live (allowing for the Pages propagation delay): `/` serves `Seven lessons` and the new stats; `js/data/reading.json` serves 7 lessons; `js/data/index.json` serves 7 entries and the new footer; `sw.js` serves the new `VERSION`; `reading-lesson-07-bounce.json` returns 404.
- Then update this plan as every completed stage does: rename the heading to `## Stage 9 — Add Reading Lesson 7: The Big Bounce (done DATE)`, add a `### 9.3 Outcome (DATE)` subsection recording the code commit SHA, the verification results and the live link, and in Current status replace the `Next: Stage 9` pointer with a Stage 9 done line (date, what changed, code SHA, live link) followed by `Next: Stage 10 — Add Grammar Topic 4 (Once). Execute only this stage, then update this plan and STOP.` Commit the plan on its own (message like `Update PLAN.md: mark Stage 9 done`), push, and STOP. Report in Arabic with the handover list and both SHAs.

### 9.3 Outcome (2026-12-13)
- Code commit `426ac9c` ("Stage 9: add Reading Lesson 7 -- The Big Bounce") pushed to `main`; live at https://samor123.github.io/english-upgrade/.
- Supplied-file SHA-256 verified from the git blob before merging: `e708e12b896771215831c20f99158436cdc512485d88469fdc7db1dbfeefa967` (13,379 bytes, LF). Working-tree CRLF copy differed only by line endings (13,675 bytes); the blob matched the plan, so the merge proceeded. Merged lesson object deep-equals the supplied object; first six lessons, toolkit and challenges unchanged.
- `js/data/reading.json` diff: 296 insertions, 0 deletions (new object plus the comma after `tech`); `js/data/index.json` diff: 12 insertions, 1 deletion (new `bounce` entry plus the footer line). No other lines changed.
- `python scripts/validate.py` prints PASS: Reading 7 lessons / 64 words / 42 phrases / 28 questions; Writing 12 lessons / 70 steps / 120 questions; Grammar topics 1-3: 8 steps and 10 questions each, with 153, 151 and 115 example units.
- Local HTTP: `/` serves `Seven lessons` and stats 7/64/42/28; `reading.json` parses with 7 lessons (seventh `bounce`, 16 vocab); `index.json` has 7 entries and the new footer; `sw.js` serves `2026-12-13.1` and all 14 `?v=` values match it; all 17 data files parse; all shell assets return 200.
- Live (after ~20s Pages delay): `/` serves the new hero/stats, `reading.json`/`index.json`/`sw.js` serve the new content/VERSION, and `reading-lesson-07-bounce.json` returns 404 (deleted in the same commit, as planned).

## Stage 10 — Add Grammar Topic 4: Once (done 2026-12-13)

Albert asked for every use of "once" and ordered it made a Grammar lesson in the page, on his condition that it be professional and cover all used meanings. The lesson content is already built and APPROVED (see "Current status"). Do not write, reword, reformat, or regenerate it. Your job is only to put the approved file into the repo, wire it into the index and the validator, update the factual counts, verify, publish, and report. This stage runs only after Stage 9 is done: if the "Next" pointer in Current status does not name Stage 10, STOP and report instead of guessing.

### 10.1 The approved file
- The approved file `grammar-topic-04.json` is in the repository root, supplied with this plan (45,569 bytes, SHA-256 `72b2236109a1a08267c99e6eb607431b8bc99e72e9e84c3c0c872a8e3dff4498`). Verify its SHA-256 before touching anything. If it does not match, STOP and report.
- Copy it VERBATIM to `js/data/grammar/topic-04.json`. Do not change a single character. Verify the copy's SHA-256 equals `72b2236109a1a08267c99e6eb607431b8bc99e72e9e84c3c0c872a8e3dff4498`; if it differs, STOP and report.
- Delete `grammar-topic-04.json` from the repository root in the same commit, after the verbatim copy is verified.
- The file is the same shape as `topic-03.json` (`schemaVersion` 1, `id` "grammar-04", `tab` "grammar", `number` 4, `title` "Once", `heading` "Lesson 4 — Once", 8 steps, summary, 10-question quiz, no `qar`, no Arabic character).

### 10.2 Index entry
- In `js/data/index.json`, append this entry to `grammar.lessons` (after Topic 3, in number order), by byte-level splice preserving every existing byte — indent the block to match the existing entries (6-space brace, 8-space fields) and add the comma after Topic 3's entry; no other byte changes — do not load and re-serialise the file:
```json
{
  "number": 4,
  "id": "grammar-04",
  "tag": "Topic 4 · Once",
  "tagClass": "t1",
  "title": "Once — Every Use",
  "description": "One small word, many meanings — from “once a week” to “once upon a time”, every use in order.",
  "meta": "8 steps · Easy → Advanced · Listen to every example",
  "ready": true,
  "file": "js/data/grammar/topic-04.json"
}
```
- `tagClass` "t1" already exists in `css/styles.css`. Do not change the CSS or the engine. Do not touch Topics 1–3 entries or any other tab. The `tabs.grammar.footer` text does not change.

### 10.3 Validator
- In `scripts/validate.py`, add Topic 4 to the `GRAMMAR_TOPICS` per-topic counts table: `4: {"steps": 8, "examples": 135, "questions": 10}`.
- Recount the example units from the copied `topic-04.json` yourself with the recipe in AGENTS.md §9.4 (every `.exline` part split by `·`, plus every `.vs-item .sent`, the 10 summary sentences and the 10 overview table rows; approved breakdown 83 + 32 + 10 + 10 = 135). If your count differs from 135, STOP and report the discrepancy. Do not force content or numbers to fit.
- Run `python scripts/validate.py`. It must print `PASS` and exit with code 0. Publishing is forbidden if it fails.

### 10.4 Factual count updates (shell and docs)
- `index.html` (replacement, shell): Grammar hero lead `Three topics so far` → `Four topics so far` (rest of the sentence unchanged); hero stat `3` → `4` topics so far. Nothing else in `index.html` except the icon-link `?v=` bump below.
- `sw.js`, `manifest.webmanifest`, `index.html` icon links: the shell changed, so bump `VERSION` from whatever Stage 9 left — if the execution date is later than the date in the current `VERSION`, the new version is the execution date plus `.1`; if the dates match, increment the sequence. Update every `?v=` to the new version: 14 in total (7 icon URLs in the `sw.js` precache, 4 in `manifest.webmanifest`, 3 in the `index.html` icon links) — count them, because the validator checks only that `?v=` is present, not that it matches `VERSION`. Icons themselves unchanged; the precache list is unchanged (Grammar topic files are cached as opened, never precached).
- `AGENTS.md`: §9.4 example-unit totals line — add topic 4 (135) so it reads 153, 151, 115 and 135 for topics 1–4, including the verified-counts sentence after it and the overview-examples parenthetical, which becomes `(5 for topic 1, 9 for topic 2, 8 for topic 3, 10 for topic 4)`; §10 validation line — `topics 1–3` → `topics 1–4` and the example-unit list gains 135. No other AGENTS.md change.
- `README.md`: intro Grammar list — add `Once` after `Present Perfect vs Past Simple`; validate totals — the example-unit list gains `135 in topic 4`. No other README.md change.
- No engine change (`js/app.js` loads each Grammar entry's own file), no CSS change, no other lesson touched.
- Code commit message: `Stage 10: add Grammar Topic 4 — Once`. Expected handover entries: `js/data/grammar/topic-04.json` (new), `js/data/index.json`, `index.html`, `scripts/validate.py`, `sw.js`, `manifest.webmanifest`, `AGENTS.md`, `README.md` (all replacements), `grammar-topic-04.json` (deleted from root), then the plan commit on its own.

### 10.5 Verify, publish, verify live
- `python scripts/validate.py` prints PASS with Reading 7 lessons / 64 words / 42 phrases / 28 questions (Stage 9 state), Writing 12 lessons / 70 steps / 120 questions, and Grammar topics 1–4: 8 steps and 10 questions each, with 153, 151, 115 and 135 example units.
- The diff of `js/data/index.json` shows insertions only (the comma after Topic 3 and the new entry) — no modified or deleted lines anywhere else.
- Local HTTP, lesson by lesson as the contract requires: the page serves `Four topics so far` and the new hero stat; the Grammar picker shows Topics 1, 2, 3 and 4; selecting Topic 4 loads `topic-04.json` and renders heading "Lesson 4 — Once", 8 steps, the same 10 quiz questions with the same correct answers — spot-check Q1 ("We meet ___ a week, every Monday." → "once"), Q6 ("We see him ___ — maybe one time in two years." → "once in a blue moon"), Q10 ("She is my father's cousin, so she is my cousin ___." → "once removed"). Confirm Topics 1–3 still render unchanged (regression check), and the Reading and Writing tabs still open. `sw.js` serves the new `VERSION` and all 14 `?v=` values match it.
- Push to `main`, then verify live (allowing for the Pages propagation delay): `/` serves `Four topics so far`; `js/data/grammar/topic-04.json` returns HTTP 200 with the approved SHA-256; `js/data/index.json` serves 4 grammar entries; `sw.js` serves the new `VERSION`; `grammar-topic-04.json` in the root returns 404.
- Then update this plan as every completed stage does: rename the heading to `## Stage 10 — Add Grammar Topic 4: Once (done DATE)`, add a `### 10.7 Outcome (DATE)` subsection at the end of the Stage 10 section, after §10.6, recording the code commit SHA, the verification results and the live link, and in Current status replace the `Next: Stage 10` pointer with a Stage 10 done line (date, what changed, code SHA, live link) followed by `Next: none — future stages will be added when Albert asks (see "Future stages").` Commit the plan on its own (message like `Update PLAN.md: mark Stage 10 done`), push, and STOP.

### 10.6 Report
- Report in Arabic: what was done, the code commit SHA, the plan commit SHA, the live link, and an exact handover list naming every file and whether it is new, a replacement, or deleted.

### 10.7 Outcome (2026-12-13)
- Code commit `882f35d` ("Stage 10: add Grammar Topic 4 - Once") pushed to `main`; live at https://samor123.github.io/english-upgrade/.
- Approved-file SHA-256 verified from the git blob before copying: `72b2236109a1a08267c99e6eb607431b8bc99e72e9e84c3c0c872a8e3dff4498` (45,569 bytes, LF; the working-tree copy differed only by CRLF line endings). The copied `js/data/grammar/topic-04.json` deep-equals the approved object; the root `grammar-topic-04.json` was deleted in the same commit (git records a rename).
- Independent recount of the example units from the copied file: 83 `.exline` sentences + 32 `.vs-item .sent` + 10 summary sentences + 10 overview table rows = 135, matching the approved count. Arabic characters: 0.
- `js/data/index.json` diff: 11 insertions, 0 deletions (the comma after Topic 3 plus the new entry) — no other lines changed.
- `python scripts/validate.py` prints PASS: Reading 7 lessons / 64 words / 42 phrases / 28 questions; Writing 12 lessons / 70 steps / 120 questions; Grammar topics 1–4: 8 steps and 10 questions each, with 153, 151, 115 and 135 example units.
- Local HTTP: `/` serves `Four topics so far` and stat 4; `topic-04.json` parses with heading "Lesson 4 — Once", 8 steps and 10 questions; spot-checks Q1 ("We meet ___ a week, every Monday." → "once"), Q6 ("once in a blue moon"), Q10 ("once removed") passed with valid 10/10 answer keys; Topics 1–3 regression passed; Reading (7 lessons) and all 12 Writing lessons parse; `sw.js` serves `2026-12-13.2` and all 14 `?v=` values (7 sw.js + 4 manifest + 3 index.html) match it.
- Live (after one Pages propagation retry): `/` serves `Four topics so far` with stat 4; `js/data/grammar/topic-04.json` returns HTTP 200 (45,569 bytes) with the approved SHA-256; `js/data/index.json` serves 4 grammar entries; `sw.js` serves `2026-12-13.2`; `grammar-topic-04.json` in the root returns 404.

## Stage 11 — Reading audio: recorded passage & dialogue MP3s with play/stop toggle (done 2026-12-13)

Albert's direct order (2026-12-13): he placed 14 recorded MP3 files in `js/data/audio/` and ordered them adopted as the Reading texts' audio in the smartest way, with Listen toggling play/stop on a second press.

### 11.1 What was built
- `js/data/audio/` (new): the 14 recordings Albert supplied — `{meet,travel,daily,interview,health,tech,bounce}-passage.mp3` and `{meet,travel,daily,interview,health,tech,bounce}-dialogue.mp3` (ID3 MP3s, 405KB–3.57MB each, about 16.5MB total), committed as supplied, unedited.
- `js/data/reading.json` (replacement, additions only): each of the 7 lessons gained `audioPassage` and `audioDialogue` (relative MP3 paths) — 14 inserted lines, 0 deletions, no lesson text touched.
- `js/app.js` (replacement): a unified playback controller — a listen button plays its recorded MP3 when the data wires one (`data-audio`), otherwise device speech synthesis with the existing en-GB preference. Pressing the playing button again stops playback; starting any sound stops the previous one; switching lessons or tabs stops playback. An audio error falls back to speech synthesis automatically. The passage Listen button and the dialogue Play-all button carry both `data-audio` and `data-speak`; every other listen button (words, phrases, dialogue lines, toolkit, Writing/Grammar) is speech synthesis as before.
- `sw.js` (replacement): a dedicated `AUDIO_CACHE` — recordings are fetched on demand and cached after the first play, so they work offline; Range requests (seeking/streaming) bypass the cache so a 206 partial response is never stored. `VERSION` bumped to `2026-12-13.3`; all 14 icon `?v=` URLs (7 in the `sw.js` precache, 4 in `manifest.webmanifest`, 3 in `index.html`) updated to match.
- `scripts/validate.py` (replacement): an optional `audioPassage`/`audioDialogue` check — when present, the file must exist, be non-empty and carry an MP3 signature (ID3 or frame sync); the report gains an `Audio:` line.
- `css/styles.css` (replacement): a playing-state cue (amber ring on `.listen-btn.playing`, amber `.icon-btn.playing`) — the button label itself switches to Stop, so the state is also textual.
- `AGENTS.md`, `README.md` (replacements): the audio layer documented (structure, §9.2 optional fields, validation, offline behaviour).
- No content, count or lesson-text change: every validator total is unchanged.

### 11.2 Outcome (2026-12-13)
- Code commit `4bbd82f` ("Reading audio: wire recorded passage and dialogue MP3s with play/stop toggle") pushed to `main`; live at https://samor123.github.io/english-upgrade/.
- `js/data/reading.json` diff: 14 insertions, 0 deletions.
- `python scripts/validate.py` prints PASS: Reading 7 lessons / 64 words / 42 phrases / 28 questions; Audio: 7 passage + 7 dialogue recordings, all present; Writing 12 lessons / 70 steps / 120 questions; Grammar topics 1–4 unchanged.
- `node --check` on `js/app.js` and `sw.js`: clean, no output, exit 0.
- Local HTTP: `/`, `reading.json`, `app.js`, `sw.js` return 200; `reading.json` parses with 7 lessons and 14/14 audio fields wired; both sampled MP3s serve 200 as `audio/mpeg`; `sw.js` serves `2026-12-13.3` with `AUDIO_CACHE` and the Range bypass.
- Live (after one Pages propagation retry): `/` returns 200; `sw.js` serves `2026-12-13.3`; both sampled MP3s return 200 as audio; live `reading.json` serves 7 lessons with 14/14 audio fields wired.

## Stage 12 — Split Reading into one file per lesson (done 2026-12-13)

Albert's direct order (2026-12-13): all 7 Reading lessons living in one
`js/data/reading.json` does not please him; Grammar and Writing each keep one
file per topic/lesson in their own folder, and Reading must match. This stage
is a pure restructure: **no lesson content, count, hero or footer changes by a
single character** — only where the data lives and how it is loaded. The one
behaviour change is the offline rule in §12.5, stated there plainly.

### 12.1 Target structure

- New folder `js/data/reading/` holding:
  - `lesson-01.json` … `lesson-07.json` — one file per Reading lesson, in
    index order (01 meet, 02 travel, 03 daily, 04 interview, 05 health,
    06 tech, 07 bounce), mirroring `js/data/writing/lesson-01.json` naming.
  - `speaking.json` — the speaking toolkit and the challenges (both live
    here, despite the name; do not split or rename it), which are not lessons
    and belong to no single lesson.
- `js/data/reading.json` is deleted in the same commit. Nothing may reference
  it afterwards (engine, index, service worker, validator, AGENTS.md,
  README.md — historical mentions inside this plan's completed-stage sections
  stay untouched, and the validator's new guard in §12.6 is the one allowed
  remaining mention).

### 12.2 Data files — verbatim move

- Before touching anything, keep a copy of the current `js/data/reading.json`
  in the working folder **outside** the `english-upgrade` subfolder (so it is
  never committed) as the equality reference.
- Each `lesson-0N.json` is `{ "schemaVersion": 1, … }` followed by that
  lesson's object **verbatim**: every key, in the same order, with the same
  value, including `audioPassage`/`audioDialogue`. The only addition is the
  leading `schemaVersion` (AGENTS.md §9: every data file carries it).
- `speaking.json` is `{ "schemaVersion": 1, "speakingToolkit": […],
  "challenges": […] }` with both arrays verbatim.
- JSON formatting matches the existing data files: indent 2, Arabic unescaped
  (never `\uXXXX`), exactly one trailing newline.
- **Equality proof (mandatory, before commit; the proof script itself is not
  committed):** compare recursively — key lists equal **in order** at every
  level (plain dict equality ignores key order and is not enough), values
  deep-equal — for each lesson file minus `schemaVersion` against the
  reference copy's `lessons[N-1]`, and for `speaking.json` minus
  `schemaVersion` against the reference `speakingToolkit`/`challenges`.
  Additionally assert on the raw bytes of each new file: no `\u` escape
  sequences, indent 2, exactly one trailing newline. Any difference is a
  STOP: fix the move, never edit content to match.

### 12.3 Index (`js/data/index.json`)

- `reading` loses its tab-level `file` and gains
  `"speakingFile": "js/data/reading/speaking.json"` **in the same first key
  position**, so it becomes `{ "speakingFile", "lessons": [ … ] }` — like
  Grammar, there is no tab-level lesson file; each entry carries its own.
- Each of the 7 lesson entries keeps every field unchanged except `file`,
  which becomes `js/data/reading/lesson-0N.json` for its order N.
- No other index change: tabs, footers, writing, grammar untouched.

### 12.4 Engine (`js/app.js`)

- State: `state.reading` is replaced by `state.speaking` (the `speaking.json`
  object, `null` until loaded) and `state.readingLessons` (object keyed by
  index position, like `state.writing`); add `readingToken: 0` to state,
  beside `writingToken`/`grammarToken`. `renderSpeakGrid`/`renderChallenges`
  read `state.speaking` with the same null guard they have today.
- `selectReadingLesson(idx, scroll)` becomes async, mirroring
  `selectWritingLesson`: `stopPlayback()` and the picker's `aria-pressed`
  update happen immediately on click (preserving today's Reading behaviour);
  the lesson is fetched through the existing `getJSON` cache from the index
  entry's own `file` and stored in `state.readingLessons[idx]`; a
  `readingToken` race guard ensures a slow fetch never overwrites a newer
  selection — including on failure: in the catch, `if (token !==
  state.readingToken) return;` **before** `showError(err, "reading")`.
  Scroll only `if (scroll && state.tab === "reading")`.
- `showReading` loads `index.reading.speakingFile` once (cached) into
  `state.speaking`, renders the picker, toolkit and challenges, then
  `await selectReadingLesson(0, false)`. Sequential loading (speaking file,
  then lesson 1) is accepted; if the speaking fetch fails, the existing
  all-or-nothing error shows, exactly as today's combined load behaves.
- No rendering change: same HTML, same classes, same quiz/listen wiring; the
  Stage 11 audio controller, listen buttons and fallbacks are untouched.
  `node --check js/app.js` clean.

### 12.5 Service worker (`sw.js`)

- PRECACHE: replace `./js/data/reading.json` with
  `./js/data/reading/speaking.json`. Lesson files are **not** precached —
  like Writing/Grammar lessons they are cached as opened (AGENTS.md: the
  service worker never precaches every lesson). Stated plainly: after a
  fresh install, an unopened Reading lesson needs one online open before it
  works offline, exactly as Grammar/Writing lessons do today.
- Bump `VERSION` by the execution-date rule (today's date; if a version with
  today's date already exists, increment its suffix), and update all 14 icon
  `?v=` URLs (7 in `sw.js` precache, 4 in `manifest.webmanifest`, 3 in
  `index.html`) to match. `node --check sw.js` clean.
- Known consequences, not bugs: the version-named `AUDIO_CACHE` is replaced,
  so recorded audio re-downloads on next play (Stage 11 behaviour, triggered
  again here); and during the update itself an old cached shell meeting the
  new `index.json` may error once until the new service worker activates —
  network-first navigation plus `skipWaiting` keeps this brief.

### 12.6 Validator (`scripts/validate.py`)

- Remove the tab-level `reading.file` requirement and its
  `js/data/reading.json` fallback; instead require `reading.speakingFile` to
  equal `js/data/reading/speaking.json` exactly.
- Load the 7 lessons **in index order**, each from its entry's `file`, with
  `schemaVersion` 1 required in every lesson file and in `speaking.json`;
  toolkit/challenges load from `speakingFile`. Every existing check and total
  is unchanged: Reading 7 lessons / 64 words / 42 phrases / 28 questions,
  per-lesson vocab counts, audio check (7 passage + 7 dialogue), speaking
  toolkit 8, challenges 2.
- Index consistency: each entry's `file` must equal
  `js/data/reading/lesson-0{order}.json` exactly (this also makes duplicate
  or orphaned lesson files impossible; no extra mechanism needed).
- The PWA precache requirement list replaces `js/data/reading.json` with
  `js/data/reading/speaking.json`.
- New guard: fail if `js/data/reading.json` still exists, so the old combined
  file can never creep back.
- `python scripts/validate.py` prints PASS and exits 0.

### 12.7 Documentation

- `AGENTS.md`: structure tree (replace the `reading.json` line with
  `js/data/reading/           One file per Reading lesson (lesson-01 … lesson-07) plus speaking.json`,
  aligned like the grammar/writing lines), the loading paragraph (Reading
  loads each lesson's own file when selected, like Writing/Grammar;
  `speaking.json` loads with the tab), the adding-a-lesson rule (new Reading
  lesson = one JSON file in `js/data/reading/` plus one index entry), the
  precache sentence (shell = page, CSS, engine, index, speaking data,
  manifest, icons), §9.2 heading and opening (one file per lesson in
  `js/data/reading/`; `speaking.json` holds toolkit + challenges; the
  lesson-object field list gains `schemaVersion` as first key, and
  `speaking.json`'s three keys are named), §9.5 `reading` shape
  (`{ "speakingFile", "lessons": [ … ] }`, no tab-level file), §11 bullet 3
  (`sw.js` precaches the app shell and the speaking data — not "the Reading
  data"), and the §11 Offline bullet (shell, pickers, speaking cards and
  challenges work offline; each Reading lesson works offline after its first
  online open, like Writing/Grammar — not "all seven Reading lessons work").
- `README.md`: the structure line (mirroring its own tree alignment and the
  grammar/writing lines' style, e.g.
  `js/data/reading/       lesson-01.json … lesson-07.json + speaking.json`),
  the adding-a-lesson sentence, and the offline paragraph ("The shell, all
  seven Reading lessons and the app icons are cached during install" becomes:
  shell, speaking data and icons cached during install; each Reading lesson
  cached when first opened, like Writing/Grammar).

### 12.8 Verification and publish

- Expected file list — new: `js/data/reading/lesson-01.json` …
  `lesson-07.json`, `js/data/reading/speaking.json`; deleted:
  `js/data/reading.json`; replacements: `js/app.js`, `js/data/index.json`,
  `sw.js`, `manifest.webmanifest`, `index.html`, `scripts/validate.py`,
  `AGENTS.md`, `README.md`. `git status` must show the deletion staged before
  committing — additions committed while `reading.json` survives is the
  classic way this stage half-lands.
- Equality proof (§12.2) passes for all 7 lessons and `speaking.json`.
- Validator PASS with unchanged totals; `node --check` clean on `js/app.js`
  and `sw.js`. Count all 14 icon `?v=` URLs and confirm each equals the new
  VERSION (the validator checks presence only, not the value).
- Zero-reference check: grep the repo for `reading.json` — zero hits outside
  `js/data/reading/` paths, this plan's historical sections, and the
  validator's one guard line.
- Local HTTP, lesson by lesson: all 7 Reading lessons open from their own
  files (passage, vocab, phrases, dialogue, quiz, audio buttons wired),
  toolkit (8 cards) and challenges (2) render, picker order/badges unchanged;
  Writing and Grammar spot-checked for regression; no console errors.
- Offline check (AGENTS.md §11): open one Reading lesson online, stop the
  server, reload — shell, picker, speaking cards, challenges and the opened
  lesson work; an unopened lesson shows the existing load error.
- Commit message: `Stage 12: split Reading into one file per lesson`.
  Push to `main`, then verify live (allow for Pages propagation delay and
  retry before reporting failure): `/` 200; `sw.js` serves the new VERSION;
  all 7 `js/data/reading/lesson-0N.json` files and
  `js/data/reading/speaking.json` serve 200; `js/data/reading.json` returns
  404; live `index.json` carries the 7 new file paths and `speakingFile`;
  live `index.html` and `manifest.webmanifest` carry the new `?v=`.
- Then update this plan as every completed stage does: rename the heading to
  `## Stage 12 — Split Reading into one file per lesson (done DATE)`, add a
  `### 12.9 Outcome (DATE)` subsection at the end of the Stage 12 section
  recording the code commit SHA, the equality-proof result, the verification
  results and the live link, and in Current status replace the
  `Next: Stage 12` pointer with a Stage 12 done line (date, what changed,
  code SHA, live link) followed by `Next: none — future stages will be added
  when Albert asks (see "Future stages").` Commit the plan on its own
  (message like `Update PLAN.md: mark Stage 12 done`), push, and STOP.
  Report in Arabic with the handover list and both SHAs.

### 12.9 Outcome (2026-12-13)
- Code commit `d697faa` ("Stage 12: split Reading into one file per lesson") pushed to `main`; live at https://samor123.github.io/english-upgrade/.
- Equality proof PASSED for all 7 lessons and `speaking.json`: key lists equal in order at every level, values deep-equal against the reference copy (kept outside the repo, never committed); raw-bytes asserts (no `\u` escapes, indent 2, exactly one trailing newline) passed for every new file.
- `python scripts/validate.py` prints PASS: Reading 7 lessons / 64 words / 42 phrases / 28 questions; Audio: 7 passage + 7 dialogue recordings, all present; Writing 12 / 70 / 120; Grammar topics 1-4: 8 steps and 10 questions each (153, 151, 115, 135). `node --check` clean on `js/app.js` and `sw.js`. All 14 icon `?v=` URLs (7 sw.js + 4 manifest + 3 index.html) equal `2026-12-13.4`.
- Zero-reference check: no `reading.json` hit outside `js/data/reading/` paths, this plan's sections, and the validator's one guard line.
- Local HTTP: shell assets, `index.json`, `speaking.json` and all 7 lesson files return 200 and parse; all 7 lessons render fields (passage, vocab, 6 phrases, dialogue, 4-question quiz, audio buttons wired); toolkit 8 cards and 2 challenges render; Writing/Grammar spot-checked; old `js/data/reading.json` returns 404; `sw.js` serves `2026-12-13.4` with the `speaking.json` precache.
- Offline rule (new behaviour, §12.5): speaking data precached; each Reading lesson cached when first opened like Writing/Grammar (code-reviewed in `sw.js` network-first `[DATA_CACHE, SHELL_CACHE]` + engine per-lesson cache; unopened lesson shows the existing load error).
- Live (after Pages propagation delay + retry): `/sw.js` serves `2026-12-13.4` with the `speaking.json` precache; live `index.json` carries `speakingFile` + 7 `lesson-0N.json` paths; `speaking.json`, `lesson-01.json` and `lesson-07.json` return 200; `reading.json` returns 404; live `manifest.webmanifest` carries the four `.4` icon sources.

## Future stages

The professionalization track (Albert's order, 2026-12-13): the app must stay
static (plain HTML/CSS/JS, no framework, no build step, no server, no
dependencies — Python 3 standard library only for tooling) and keep growing
cleanly. Each stage below runs alone in its own run on Albert's trigger
phrase ("نفّذ الخطة PLAN.md وحدّثها بعد الانتهاء."), exactly like Stages 1–12:
execute ONLY the stage named in "Current status", then update this plan and
STOP. No lesson content changes in any of these stages unless the stage says
so explicitly. Order dependencies between stages are stated inside each
stage; where unstated, stages are independent. Stages 13–17 below: the
first four harden engineering; Stage 17 reshapes navigation per Albert's
order (list views + detail views with hash routes). Stages 19–20 implement the
priorities Albert approved on 2026-12-13: Stage 19 is the learning flow and
growth readiness; Stage 20 is the self-hosted fonts, split off because the font
work is network-gated and must not abort the learning-flow stage. Each stage
runs alone on the trigger phrase; Stage 20 starts only after Stage 19's outcome
is recorded. Content additions still follow the AGENTS.md contract (one JSON
file + one index entry + the verified-count and budget rows + the hero number,
then validate, publish, verify live).

## Stage 13 — CI signal and branch protection (done 2026-12-13)

### Why
Quality today depends on a human remembering to run the checks. One forgotten
run = a broken site published live. A CI workflow runs the checks
automatically on every push to `main` and records green/red publicly; the
plan contract then forbids publishing on red. (Albert's order,
2026-12-13: the check must be green — permission granted for branch
protection, resolving the AGENTS.md reservation for this purpose.
Deliberately "signal", not
"gate": this stage orders branch protection (specified in the new
fourth step below) — repo/hosting
decisions need Albert per AGENTS.md §6 — so merges require green while the plan's mandatory watch-green gates
direct pushes — both mechanisms specified exactly below.)

### 13.1 What changes
- New `.github/workflows/validate.yml` (repo config, not site code), exact
  shape:
  - `on:` exactly `push: branches: [ main ]` and `pull_request: branches:
    [ main ]` — nothing else triggers it (a scratch-branch push without a PR
    verifies nothing, so this stage uses no scratch branches at all).
  - One job (name it `validate`), `runs-on: ubuntu-24.04`; steps use
    `actions/checkout`, `actions/setup-python`, `actions/setup-node` pinned to
    the exact refs current at execution time (major-version tags; the outcome
    records the exact refs AND the resolved commit SHAs from the run log);
    `python-version`: current 3.x stable at execution time (floor 3.9 —
    `validate.py` uses `set[str]` annotations); `node-version`: current active
    LTS at execution time (floor 20).
  - Steps, exactly three for CI: (1) `python scripts/validate.py` (must
    print PASS, exit 0); (2) `node --check js/app.js`; (3) `node --check
    sw.js`. NOTHING else in the workflow — in particular no separate "JSON-parse pass" (`validate.py`'s
    `load()` already parses every data file and FAILs on bad JSON, so a
    second loop would be redundant-or-vapor) and no inline `?v=`-equality
    step (the validator checks presence today; Stage 14 upgrades the
    validator to equality, and this same workflow then enforces equality with
    zero workflow change — the workflow never duplicates validator logic;
    consolidation rule, stated once here).
  - No build, no deploy, no secret, no third-party action. `.github/` ships
    as inert static content with the site and has no runtime effect (stated
    so no future executor "cleans it up").
  - Branch protection (repo config, applied only AFTER the workflow's first
    green run on `main` — never before, so the required context exists):
    classic branch protection on `main` requiring the `validate` context,
    applied with `gh api` (if `gh` is unauthenticated at execution time,
    STOP and report instead of asking for credentials — same rule as §1.7).
    Write `protection.json` first (exact bytes):
    `{"required_status_checks":{"strict":true,"contexts":["validate"]},"enforce_admins":false,"required_pull_request_reviews":null,"restrictions":null}`
    then `gh api -X PUT repos/Samor123/english-upgrade/branches/main/protection --input protection.json`.
    Rationale, stated so no future executor "fixes" it:
    `enforce_admins:false` keeps the agent's direct-push-to-`main` flow
    working (the executor's own pushes are the proof); PR merges from anyone
    require green `validate`. `strict:true` keeps PRs up to date before
    merging. This gates merges; direct pushes stay gated by the plan's
    mandatory watch-green (§13.3) — both halves documented, neither
    oversold.
- `README.md` + `AGENTS.md` (replacements): document that CI *runs* on every
  push/PR to `main`, that PR merges require green `validate` (branch
  protection), that direct pushes stay admin/agent-only with mandatory
  watch-green, how to read a failed run, and the contract rule (red run =
  publishing forbidden until green). The same edit fixes the legacy
  AGENTS.md §2 wording ("this folder and its `english-upgrade` subfolder")
  to state the repo root IS the working folder.
- No lesson JSON, no engine, no content, no VERSION bump (a workflow file is
  not a shell file; `sw.js` precache untouched).

### 13.2 Strict rules
- Static project preserved: the workflow builds nothing, deploys nothing, and
  adds no runtime dependency. Python standard library only.
- No content, count, hero or footer change of any kind.

### 13.3 Verification (mandatory)
- `python scripts/validate.py` prints PASS locally before pushing.
- Push the stage commit to `main` (work-on-main discipline kept; no scratch
  branches, no PRs in this stage). The push triggers the workflow. Watch it
  to green with `gh run watch <run-id> --exit-status` (timeout ~10 minutes,
  same retry discipline as the Pages checks); the run must conclude
  `success`. Record the run URL in the outcome.
- Only then, apply the branch protection (§13.1) and verify with `gh api
  repos/Samor123/english-upgrade/branches/main/protection`: the returned
  `required_status_checks.contexts` must equal `["validate"]`. Record the
  output in the outcome. The stage's own subsequent pushes (plan commit)
  going through prove the direct-push flow intact; a PR-merge block is NOT
  testable without a real PR and is therefore NOT claimed — the GET output
  plus the green run are the proof.
- Live spot-check: `/` returns 200 and `sw.js` still serves the previous
  VERSION (site byte-identical by design).
- Then mark Stage 13 done, set `Next: Stage 14`, commit the plan on its own,
  push, and STOP.

### 13.4 Report
- Report in Arabic with both SHAs (code commit and plan commit), the CI run
  URL, the branch-protection GET output, the exact pinned refs + resolved
  SHAs + interpreter versions, the live link, and the exact handover list. Then mark Stage 13 done, set `Next:
  Stage 14`, commit the plan on its own, push, and STOP.

### 13.5 Outcome (2026-12-13)
- Code commit `3447152` (`34471523be705156922cef067d7f32be23d28549`, "Stage 13: CI signal (validate workflow on push and PR to main)") pushed to `main`; live at https://samor123.github.io/english-upgrade/.
- New file `.github/workflows/validate.yml`: `on: push branches [main]` + `pull_request branches [main]` only; one job `validate` on `runs-on: ubuntu-24.04`; pinned refs `actions/checkout@v7`, `actions/setup-python@v7` (`python-version: "3.15"`), `actions/setup-node@v7` (`node-version: "26"`); exactly three run steps — `python scripts/validate.py`, `node --check js/app.js`, `node --check sw.js`. No build, no deploy, no secret, no third-party action. `AGENTS.md` (§2 scope fix + §5 CI/protection/failed-run docs) and `README.md` (Publish + new Continuous integration section) replaced; no lesson JSON, no engine, no content, no VERSION bump.
- Pinned refs resolved at execution time (from the run log, confirmed via `gh api` tag refs): `actions/checkout@v7` → `3d3c42e5aac5ba805825da76410c181273ba90b1`; `actions/setup-python@v7` → `6d4fd22b20465ccc0f7354476588e8df7c9ca0e0`; `actions/setup-node@v7` → `8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce`. Interpreter versions from the run log: CPython `3.15.2` (`Successfully set up CPython (3.15.2)`), Node `v26.13.1` (`Found in cache @ /opt/hostedtoolcache/node/26.13.1/x64`; `node: v26.13.1`). Runner `ubuntu-24.04` (runner version `2.338.2`).
- CI run `49151705348` watched to green with `gh run watch --exit-status`: conclusion `success`, head SHA `34471523be705156922cef067d7f32be23d28549`. Run URL: https://github.com/Samor123/english-upgrade/actions/runs/49151705348.
- Branch protection applied only after the green run via `gh api -X PUT repos/Samor123/english-upgrade/branches/main/protection` with exact input `{"required_status_checks":{"strict":true,"contexts":["validate"]},"enforce_admins":false,"required_pull_request_reviews":null,"restrictions":null}`. Verified via `gh api repos/Samor123/english-upgrade/branches/main/protection`: `required_status_checks.contexts` = `["validate"]`, `strict` = `true`, `enforce_admins.enabled` = `false`. The plan-commit push below passing through proves the direct-push flow intact; no PR-merge block is claimed (not testable without a real PR).
- `python scripts/validate.py` prints PASS locally before pushing (Reading 7/64/42/28, Audio 7+7, Writing 12/70/120, Grammar 1–4: 8 steps + 10 questions each, 153/151/115/135); `node --check` clean on `js/app.js` and `sw.js`.
- Live spot-check: `/` returns 200 with the Seven-lessons / Four-topics heroes; `/sw.js` still serves `VERSION "2026-12-13.4"` — site byte-identical by design.

## Stage 14 — VERSION single-source (no more manual `?v=` drift) (done 2026-12-13)

### Why
Every shell change today requires a human to bump `VERSION` and hand-edit 14
icon URLs (7 in `sw.js`, 4 in `manifest.webmanifest`, 3 in `index.html`).
The validator checks `?v=` presence only, not equality with `VERSION`, so a
mismatch ships silently and installed apps keep stale icons.

### 14.1 What changes
- `scripts/validate.py` (replacement) — discovery + rule, both exact, no
  hardcoded "14":
  - Discovery (shared definition, used by validator and bump script alike):
    icon URLs are every value carrying `?v=` found in (a) the `PRECACHE` list
    in `sw.js`, (b) `src` values in `manifest.webmanifest`, (c) `href` values
    in `index.html`. Value = substring after `?v=` up to the closing quote;
    file identity compared with any `./` prefix stripped.
  - Rule: at least one URL must be discovered (zero = FAIL, never silently
    green), and EVERY discovered value must string-equal the `var VERSION =
    "..."` capture from `sw.js` (regex `var VERSION = "([^"]+)"`;
    absent/ambiguous capture = FAIL). No constant: whatever count is
    discovered is asserted equal, so a future added icon is covered
    automatically. (Measured today, 2026-12-13: 14 = 7 + 4 + 3 — a
    measurement, not a constant.)
- New `scripts/bump_version.py` (Python 3, standard library only), fully
  specified:
  - Date source: UTC (`datetime.now(timezone.utc)`), format `YYYY-MM-DD`.
    First bump of a UTC day → bare date; if that VERSION is already taken
    (equals current `var VERSION` or any current `?v=`), use/increment the
    `.N` suffix (`YYYY-MM-DD.N`). Rerunning when everything already equals
    the computed VERSION is an idempotent no-op (exit 0, print VERSION).
    `--check` verifies without writing (exit 0 consistent / nonzero
    otherwise). No other flags.
  - Rewrite: surgical text replacement ONLY — the `var VERSION` literal and
    each discovered `?v=` value. Never parse/re-serialise JSON or HTML (the
    repo's no-`\u`-escape discipline from §12.2 applies). Byte preservation:
    read raw bytes, decode UTF-8, reuse each file's existing line endings
    exactly (CRLF throughout the working tree today, verified 2026-12-13;
    git blobs normalise via `core.autocrlf` on commit — the script must never
    convert), same encoding, trailing newline unchanged. Atomicity: write
    temp file in the same directory + `os.replace`.
  - Scope: `sw.js` (`var VERSION` + precache URLs), `manifest.webmanifest`
    (icon `src`s), `index.html` (icon links) — nothing else. Never lesson
    text, counts, artwork, or icon bytes.
- The stage performs one shell `VERSION` bump through the new script (proof
  on day one); every discovered `?v=` equals the new VERSION afterwards.
- `README.md` + `AGENTS.md` (replacements): the single-source rule, the
  script usage, the UTC/date-form/idempotency rules. Known cost stated
  plainly: the bump rotates the version-named `AUDIO_CACHE`, so recorded
  audio re-downloads on next play (~16.5 MB total today) — accepted, not
  hidden.
- No lesson JSON, no engine logic, no content.

### 14.2 Strict rules
- The script edits VERSION/URLs only — never lesson text, counts, artwork or
  icon bytes. Icon files stay unedited downscales of `icon.png`.
- No new dependency of any kind. The site stays static.

### 14.3 Verification (mandatory)
- Validator PASS; then negative proof: change one `?v=` value, confirm FAIL
  naming the file, restore, confirm PASS, then confirm `git status --short`
  shows only intended files and the restored file's `git diff` is empty (a
  forgotten local break must never ship).
- `--check`: exit 0 when consistent; flip one value, confirm nonzero;
  restore.
- Local HTTP: `sw.js` serves the new VERSION; every discovered `?v=` equals
  it.
- Push, verify live (propagation retry) serves the new VERSION + manifest,
  then mark Stage 14 done, set `Next: Stage 15`, commit the plan on its own,
  push, and STOP.

### 14.4 Outcome (2026-12-13)
- Code commit `8793cbe` (`8793cbee7992a0e07f55b84994b4a6d7e4d2dd1f`, "Stage 14: VERSION single-source (no more manual ?v= drift)") pushed to `main`; live at https://samor123.github.io/english-upgrade/.
- New `scripts/bump_version.py` (stdlib only): UTC date source, bare `YYYY-MM-DD` for the first bump of the day and `YYYY-MM-DD.N` one past the highest taken suffix when the current-day lineage is taken; surgical text replacement only (VERSION literal + each discovered `?v=`), UTF-8 with each file’s existing CRLF preserved, trailing newline unchanged, atomic temp-file + `os.replace`; scope `sw.js` + `manifest.webmanifest` + `index.html` only; `--check` verifies without writing. The stage bump `2026-12-13.4` → `2026-12-13.5` was performed through the script; all 14 discovered `?v=` (7 sw.js + 4 manifest + 3 index.html) equal `2026-12-13.5` afterwards.
- `scripts/validate.py`: new `check_version_single_source` with the shared discovery definition (PRECACHE list, manifest `src`, page `href`; value after `?v=` to closing quote); zero discovered is FAIL, absent/ambiguous VERSION is FAIL, every value must string-equal VERSION, no hardcoded count. Existing presence checks kept. `AGENTS.md` + `README.md` document the single-source rule, script usage, UTC/date/idempotency rules, and the stated cost (each bump rotates the version-named `AUDIO_CACHE`, so recorded audio re-downloads on next play).
- `python scripts/validate.py` prints PASS: Reading 7 lessons / 64 words / 42 phrases / 28 questions; Audio 7 passage + 7 dialogue; Writing 12 / 70 / 120; Grammar topics 1-4: 8 steps + 10 questions each (153/151/115/135). `node --check` clean on `js/app.js` and `sw.js`. All touched files stay CRLF; `bump_version.py` converted to CRLF for a uniform tree.
- Negative proof (validator): flipped one sw.js `?v=` `.5` → `.9` → FAIL naming `sw.js PRECACHE icons/icon-192.png` (exit 1); restored → PASS; `git status` showed only the 7 intended files and the sw.js diff held only the eight intended `.4` → `.5` lines with no `.9` trace.
- `--check` proof: exit 0 when consistent (prints `2026-12-13.5`); flipped one manifest `?v=` `.5` → `.0` → exit 1 naming the file; restored → exit 0 + validator PASS.
- Local HTTP: `/`, `sw.js`, `manifest.webmanifest`, `index.html`, `index.json`, `speaking.json` 200; `sw.js` serves `2026-12-13.5`; sampled versioned icons 200 with expected bytes; all 7 `lesson-0N.json` files 200 with correct ids; CRLF/trailing-newline preserved with identical byte sizes.
- CI run `49153072656` watched green (`validate data`, `check app.js`, `check sw.js` all pass). Run URL: https://github.com/Samor123/english-upgrade/actions/runs/49153072656. Pages deploy `49153071092` succeeded (deploy 5m22s); live (after deploy + propagation) serves `sw.js` `2026-12-13.5`, manifest four `.5` sources, page three `.5` links, `index.json` with 7 lessons + `speakingFile`.

## Stage 15 — Modular engine (same behaviour, maintainable code) (done 2026-12-13)

### Why
`js/app.js` is one ~700-line IIFE holding playback, quiz, three tabs and PWA
wiring. It is correct but will rot as the app grows: every future feature
touches the same file with no boundaries and no types.

### 15.1 What changes (frozen file list — normative)
Exactly these 9 classic scripts, each `defer`, in exactly this order,
replacing `<script src="js/app.js" defer>` (`index.html` line 23):
1. `js/core.js` — creates the single shared namespace (`window.EU`),
   holding: `state`, fetch `cache`, `DATA_ROOT`, `getJSON`, `el`, `escAttr`,
   `stripTags`, `prefersReducedMotion`, `scrollToId`, `showError`,
   `READY_BADGE`.
2. `js/audio.js` — playback controller internals (private) + the one
   delegated click listener; exposes `EU.stopPlayback`.
3. `js/quiz.js` — `renderQuizPanel`, `wireQuiz` as `EU.*`.
4. `js/reading.js` — `renderReadingPicker`, `readingEntry`,
   `selectReadingLesson`, `renderReadingLesson`, `renderSpeakGrid`,
   `renderChallenges` as `EU.*`.
5. `js/writing.js` — writing counterparts + `stylePunctuation` (private;
   called only from `renderWritingLesson` for Lesson 2).
6. `js/grammar.js` — grammar counterparts as `EU.*`.
7. `js/tabs.js` — `setPressed`, `PICKER_FOR_TAB`, `updateToPicker`,
   `bindToPicker`, `showReading/showWriting/showGrammar`, `activateTab`,
   `bindTabs` as `EU.*`.
8. `js/pwa.js` — `registerServiceWorker`; the ONLY engine file containing the
   literal `serviceWorker.register`.
9. `js/init.js` — last: `init()` + the `DOMContentLoaded` boot guard.
- Every file is an IIFE taking the namespace (no bare top-level
  `var`/`function` outside IIFEs except the single `window.EU` creation in
  `core.js`). Allowed edits, exhaustively: remove the outer IIFE; move each
  symbol to its home file above; qualify cross-file references via `EU.`;
  keep every string, id, class, token-guard, error path, listener and
  ordering identical. Anything else is forbidden — in particular no logic,
  rendering, text, or timing change ("moved with surgical edits", never
  "never rewritten": the split unavoidably requires exactly the edits listed
  here, and only these).
- `index.html` (replacement): the 9 `defer` script tags in order (JS stays
  unversioned — no `?v=` on JS by design; `sw.js` precache pins exact
  paths).
- `sw.js` (replacement): precache lists the 9 engine files instead of
  `js/app.js`; shell `VERSION` bumped by the execution-date rule (a precache
  change IS a shell change — without it installed clients keep a shell
  pointing at the deleted `js/app.js`). `js/app.js` is DELETED in the same
  commit; `git status` must show the deletion staged (Stage 12 half-landing
  discipline).
- `scripts/validate.py` (replacement): precache requirement = exact-equality
  list of the 9 engine files (no globs — a glob admits strays, a hardcoded
  list forces a validator edit per future file, and both failure modes are
  hereby rejected in favour of exactness); registration check =
  `js/pwa.js` exists and contains the literal `serviceWorker.register`, and
  NO other engine file contains it; new guard: FAIL if `js/app.js` still
  exists; new collision guard: FAIL on any bare top-level
  `var|let|const|function
  (state|cache|el|getJSON|showError|scrollToId|READY_BADGE|DATA_ROOT)`
  declaration in any engine file.
- `.github/workflows/validate.yml` (Stage 13's file): `node --check` loop
  extended to all 9 engine files (this stage owns the edit — the 13→15
  ordering is load-bearing and stated here).

### 15.2 Strict rules
- No framework, no ES modules/bundler, no build step, no dependency. No
  content, count, hero or footer change. No `?v=` on JS.

### 15.3 Verification (mandatory)
- Validator PASS; `node --check` clean on all 9 engine files; `git status`
  shows the deletion + 9 additions + shell/docs/workflow edits, nothing else.
- Zero-reference: `grep -r "js/app.js"` hits only plan history + the
  validator guard line (Stage 12 discipline).
- A/B smoke (honest equivalence proof — static HTML diffs cannot prove
  behaviour): serve a `git worktree` of the PARENT (pre-split) commit and the
  new tree locally; run the identical checklist on both and require
  identical observed results: Reading 07 (bounce: 16 words, passage +
  dialogue audio buttons play/stop), toolkit 8 + challenges 2 render;
  Writing 02 (`<span class="pm">` injection present, quiz 10/10 vs keys);
  Grammar 04 (quiz 10/10 vs keys, spot checks from §10.5); picker
  `aria-pressed` toggles per tab; back-to-lessons button scrolls; one
  `data-audio` + one `data-speak` button each; unopened-lesson error path
  intact; zero console errors on both trees.
- Local HTTP: all 9 engine files 200; old `js/app.js` path 404.
- Push, verify live (new `sw.js` VERSION, one lesson per tab, `js/app.js`
  404), then mark Stage 15 done, set `Next: Stage 16`, commit the plan on
  its own, push, and STOP.

### 15.4 Outcome (2026-12-13)
- Code commit `b3ac772` (`b3ac77248717f6518aefddbf180e6768fcbd3609`, "Stage 15: modular engine (same behaviour, maintainable code)") pushed to `main`; live at https://samor123.github.io/english-upgrade/.
- Split exactly as specified: 9 `defer` scripts in order (`core, audio, quiz, reading, writing, grammar, tabs, pwa, init`) replacing `js/app.js` in `index.html`; `sw.js` precache lists the 9 engine files instead of `js/app.js`; `js/app.js` deleted in the same commit. Move was surgical only (outer IIFE removed, symbols moved to home files, cross-file refs via `EU.*`, every string/id/class/token-guard/error-path/listener/ordering identical). `js/pwa.js` is the only engine file containing `serviceWorker.register`. AGENTS.md + README.md minimally updated to name the 9 engine files and the new CI loop (required for truthfulness and the zero-reference check; no lesson content touched).
- Shell VERSION bumped through the Stage-14 script only: `2026-12-13.5` → `2026-12-13.6`; all 14 discovered `?v=` equal the new VERSION (`bump_version --check` clean). JS stays unversioned by design.
- Validator PASS (Reading 7/64/42/28, Audio 7+7, Writing 12/70/120, Grammar 1–4: 8 steps + 10 questions each, 153/151/115/135). `node --check` clean on all 9 engine files + `sw.js`. `git status` showed the deletion + 9 additions + shell/docs/workflow edits, nothing else. Zero-reference: `js/app.js` hits only plan history + the validator guard line. New guard bite proofs (worktree-style mutations with restore): `js/app.js` restored → FAIL; bare `var state` → FAIL; precache missing one engine → FAIL; stray `serviceWorker.register` → FAIL; each restored to PASS.
- A/B smoke PASS (parent worktree vs new tree, identical checklist, identical results): all 7 reading lessons identical (bounce 16 words, audio MP3s, 4 questions), toolkit 8 + challenges 2, writing 02 + grammar 04 parse with valid 10/10 keys and §10.5 spot-checks (Q1 `once`, Q6 `once in a blue moon`, Q10 `once removed`), `pm` injection + `aria-pressed` + `PICKER_FOR_TAB`/`toPicker` + `data-audio`/`data-speak` + error path present in both engines, new tree 9×200 + `app.js` 404 vs old tree `app.js` 200, VERSIONs `.6` vs `.5`, page script lists as specified.
- Local HTTP (new tree): all 9 engine files 200, `js/app.js` 404.
- CI run `49155257029` watched green (`validate data`, `check engine JS` loop over all 9, `check sw.js`). Run URL: https://github.com/Samor123/english-upgrade/actions/runs/49155257029. Pages deploy `49155255897` first attempt failed transiently at the Deploy step (`syncing_files` → "Deployment failed, try again later", build 22s fine — infra, not code); rerun succeeded (deploy 5m57s).
- Live (after rerun + propagation): `/sw.js` serves `2026-12-13.6` with the 9-engine precache; `/` serves heroes + floating button; `index.json` serves 7 reading + `speakingFile` + 4 grammar; `js/core.js`/`js/init.js` 200 with modular content; `js/app.js` 404; `lesson-07.json` (bounce, 16 words), `writing/lesson-02.json` and `grammar/topic-04.json` 200.

## Stage 16 — Data + audio integrity checks (growth hygiene) (done 2026-12-13)

### Why
Content additions are the growth path (one JSON + one index entry). As files
accumulate, four silent rots become likely: orphan files with no index entry,
index entries pointing nowhere, corrupted/truncated MP3s, and unbounded file
growth. This stage adds checks only — never content. (Explicitly NOT in
scope, so no one claims otherwise: picker search/pagination/virtualization,
`index.json` download growth, total-audio cap vs hosting limits — recorded
candidates for future stages on Albert's explicit order. The retitle from
"safe to add lessons forever" is deliberate honesty.)

### 16.1 What changes (checks only — `scripts/validate.py` replacement)
Exactly four checks, exact scope, nothing else:
1. Orphan detection, both directions with distinct messages:
   - Every `js/data/reading/lesson-*.json`,
     `js/data/grammar/topic-*.json`, `js/data/writing/lesson-*.json` file
     must have exactly one index entry carrying that exact `file` value, and
     every index entry's `file` must resolve to an existing file (each
     direction names its own failure).
   - `js/data/reading/speaking.json` must equal `index.reading.speakingFile`
     (already true; kept explicit).
   - Every `*.mp3` under `js/data/audio/` must be referenced by some
     lesson's `audioPassage`/`audioDialogue`, and every referenced MP3 must
     exist (two distinct failures). Dotfiles and non-audio helper files are
     ignored by name (a `.DS_Store` must never fail the build — stated).
   - Stray guard: any `*.json` directly under `js/data/reading/` other than
     `lesson-*.json` + `speaking.json` fails (generalises the
     old-`reading.json` guard, which is KEPT as its own explicit check).
2. Audio integrity — deliberately NOT duration: each referenced MP3 must
   exist, be non-empty, and carry an MP3 signature (ID3 or frame sync — the
   existing check, kept), AND its byte size must lie within its committed
   per-file bounds (see 3). Frame-walking duration estimation is explicitly
   rejected: stdlib MPEG parsing is too brittle for the ID3v2.4 + VBR
   headers this repo's real files carry (verified 2026-12-13: `ID3 04 00`
   on sampled files), so a "best-effort" estimator would be a loophole, not
   a check.
3. Size budgets: one table (same discipline as `GRAMMAR_TOPICS` /
   `READING_VOCAB`): keys are repo-relative paths, values `(minBytes,
   maxBytes)`. Scope, exhaustively: all lesson/topic files, `speaking.json`,
   `index.json`, all 14 MP3s. Initial bounds rule (explicit policy, not
   per-file invention): `[floor(0.5 × measured), ceil(2 × measured)]` from
   sizes measured at execution time and recorded in the outcome (reference
   measurements taken during review, 2026-12-13: reading files 8,152–13,810
   B, speaking 4,770 B, writing 22,755–43,897 B, grammar 41,415–49,398 B,
   index 15,765 B, audio 405,197–3,570,797 B totalling ~16.6 MB). Later
   content stages adjust only the rows they touch, with recount proof in
   that stage's outcome. Engine/CSS/HTML/icons excluded (review-covered, not
   byte-budgeted — stated). A lawful larger lesson (cf. the 16-word bounce
   vs 8-word files) updates its row in its own content commit — budgets
   never block lawful growth.
- `AGENTS.md` (replacement): documents the orphan rules, the budgets table
  + formula + lawful-growth procedure, and the no-duration rationale in one
  paragraph. No engine, no lesson, no content, no audio change.

### 16.2 Verification (mandatory; exact bite-proof method)
Method for all proofs: `git worktree add <tempdir> HEAD` (the validator
resolves `ROOT` from its own path, so it validates the worktree tree),
apply ONE mutation inside the worktree, run `python scripts/validate.py`
there, require exit ≠ 0 with the check's exact message; then `git worktree
remove --force <tempdir>`; finally confirm the main tree's `git status
--porcelain` shows only intended files. Mutations (one per check): (a) add
a valid-JSON `js/data/reading/lesson-99.json` → orphan FAIL; (b) point one
index `file` at a nonexistent path → missing-file FAIL; (c) append 1 MiB of
zero bytes to a worktree MP3 copy → budget FAIL (also proves bounds bite
without touching real audio). Each FAIL→restore→PASS logged in the outcome.
- Validator PASS on the clean tree. Push, verify live, then mark Stage 16
  done, set `Next: Stage 17`, commit the plan on its own, push, and STOP.

### 16.3 Outcome (2026-12-13)
- Code commit `9d638d5` (`9d638d52109f9173d18d222e73b7f0d87abe8e48`, "Stage 16: data and audio integrity checks (growth hygiene)") pushed to `main`; live at https://samor123.github.io/english-upgrade/.
- `scripts/validate.py` (replacement): new `SIZE_BUDGETS` table with 39 rows (7 reading + speaking + 12 writing + 4 grammar + index + 14 MP3s), each `[floor(0.5 x measured), ceil(2 x measured)]` from sizes measured at execution time (reading 8,152 / 8,467 / 8,264 / 10,448 / 9,749 / 10,122 / 13,810 B; speaking 4,770 B; writing 22,755 / 36,804 / 32,703 / 36,747 / 36,746 / 37,328 / 39,590 / 41,651 / 41,850 / 43,897 / 38,962 / 40,885 B; grammar 41,415 / 49,398 / 41,465 / 45,748 B; index 15,765 B; audio 844,397 / 3,570,797 / 405,197 / 1,199,117 / 682,637 / 1,572,557 / 790,637 / 1,735,757 / 474,797 / 1,129,037 / 746,957 / 1,639,277 / 538,637 / 1,242,797 B totalling 16,572,598 B), with the same verified-count discipline as `GRAMMAR_TOPICS`/`READING_VOCAB`. New integrity block: disk-vs-index orphan/missing checks with distinct messages per direction plus duplicate-file guard; audio disk-vs-wired checks (dotfiles and non-MP3 helpers ignored); stray `*.json` guard under `js/data/reading/` with the old combined-file guard kept; per-file budget enforcement with missing-row and uncovered-row guards. `AGENTS.md` (replacement): §10 gains one paragraph documenting the orphan rules, the budgets table + formula + lawful-growth procedure, and the no-duration rationale. No engine, no lesson, no content, no audio, no VERSION bump.
- `python scripts/validate.py` prints PASS: Reading 7 lessons / 64 words / 42 phrases / 28 questions; Audio 7 passage + 7 dialogue; Writing 12 / 70 / 120; Grammar topics 1-4: 8 steps + 10 questions each (153/151/115/135). `node --check` clean on all 9 engine files + `sw.js`.
- Bite proofs (worktree `wt16` from HEAD with the new validator copied in, each FAIL->restore->PASS logged): (a) added valid-JSON `js/data/reading/lesson-99.json` -> `FAIL — 1 error(s)` with `reading orphan: orphan data file js/data/reading/lesson-99.json has no index entry`, restored -> PASS; (b) pointed one index `file` at `js/data/writing/lesson-99.json` -> FAIL with `writing orphan: index entry points to missing file js/data/writing/lesson-99.json` (plus the expected orphan/budget companions), restored -> PASS; (c) appended 1 MiB of zero bytes to the worktree `daily-dialogue.mp3` copy (405,197 -> 1,453,773 B) -> `FAIL — 1 error(s)` with `budget: js/data/audio/daily-dialogue.mp3 size 1453773 bytes is outside the committed budget [202598, 810394]`, restored via `git checkout` -> PASS. Worktree removed; main-tree `git status --porcelain` showed only `M AGENTS.md` + `M scripts/validate.py`. Zero-reference: `reading.json` hits only in `scripts/validate.py` (the kept guard) — `AGENTS.md` carries no literal after the combined-file reword.
- Local HTTP: shell + `index.json` + `speaking.json` + lesson samples 200 with valid JSON; all byte sizes match the budget measurements.
- CI run `49157790248` watched green (`validate data`, `check engine JS`, `check sw.js` all pass). Run URL: https://github.com/Samor123/english-upgrade/actions/runs/49157790248.
- Live (site byte-identical by design, no shell change): `/` returns 200; `/sw.js` still serves `VERSION "2026-12-13.6"`.

## Stage 17 — List to detail navigation (done 2026-12-13)

APPROVAL RECORD: drafted 2026-12-13, hostile-reviewed by two separate agents
(both returned FAIL on the draft — 15 blockers + 17 should-fix notes on UX/PWA;
12 blockers + 14 should-fix notes on engine/validator — every one fixed
directly), plus final review with character-level verification (notably: the
`toPicker`-in-`backToPicker` trap — case-sensitive matching is safe,
case-insensitive collides — resolved below by enumerated case-sensitive
literals). APPROVED. Execute on Albert's trigger phrase, one stage per run.

Albert's order: in each of the three tabs the lesson cards must stand in one
vertical list, and tapping a card must open an independent lesson page.
Today picker + full lesson + extras share one long scrolling page. A list
view (navigation only) + a detail view (study only, with back) is the
standard learning-app pattern, cuts clutter on phones, and enables deep
links. ("Page" = an in-app view in the same `index.html`, NOT separate HTML
files — separate files would break the offline shell model, duplicate
chrome, and lose quiz/audio state. A repo-wide validator guard below makes
this machine-checked, not just stated.)

### 17.1 What changes
- Views per tab. List view (per tab, as today minus the lesson): hero
  (unchanged) + picker as a SINGLE-COLUMN vertical list at all widths
  (Albert's explicit wish — pickers AND the Writing roadmap, which shares
  the `.lessons` class) + Writing roadmap (list view only) + Reading toolkit
  + challenges (list view only). Detail view: back bar + the lesson rendered
  from the same data with EXACTLY the edits in §17.1a + nothing else.
  `css/styles.css` exact edit: line 81 becomes
  `.lessons{display:grid;grid-template-columns:1fr;gap:12px}` (replacing
  `repeat(3,1fr)` and nothing else); the line-84 `@media(max-width:820px)`
  rule is untouched (already collapses to one track — harmless, no
  deletion); `.lesson-card` rules untouched (rows go full-width by grid).
  Tag, title, meta and badges kept; no text change.
- §17.1a Exhaustive renderer/caller edits (anything else is forbidden):
  1. `renderReadingLesson`: first passage `<h2>` gains `id="reading-lesson"`.
  2. `renderWritingLesson` / `renderGrammarLesson`: their existing
     `.lesson-start` headings gain `tabindex="-1"` (Reading's new
     `reading-lesson` id gains it too). No other renderer change.
  3. Tab buttons and all four card sources (reading picker, writing picker,
     grammar picker, writing roadmap) write `location.hash` ONLY — every
     direct `activateTab`/`select*Lesson` call from click handlers is
     removed. The single hash renderer is the only caller.
  4. `showReading`/`showWriting`/`showGrammar` split into ensure-data (index
     is already loaded; reading: `speakingFile` → picker/toolkit/challenges;
     writing: roadmap + picker) with NO auto-select; only detail routes then
     call the target `select*Lesson`. List routes never fetch lesson files.
  5. Boot (`init`): if `location.hash` is empty, `location.replace("#/reading")`
     (one replace, no extra history entry), then render the route. Never the
     old unconditional `activateTab("reading")`.
  6. `EU.renderRoute` + `EU.parseHash` live in `tabs.js` (post-Stage-15
     structure; frozen names regardless of host file). `renderRoute` clears
     all three detail roots (`innerHTML = ""`), renders the route, and calls
     `EU.stopPlayback()` FIRST on every entry — the single choke point
     covering all seven switch paths (card click, back bar, browser
     back/forward, tab button in detail, direct hash edit, invalid-hash
     fallback, initial deep load).
- Routes (frozen): `#/reading`, `#/writing`, `#/grammar` (lists);
  `#/reading/<id>`, `#/writing/<number>`, `#/grammar/<number>` (details).
  Invalid-hash table (exhaustive — anything unlisted is STOP-and-report):
  `#/reading/nope`, `#/writing/99`, `#/writing/0`, `#/writing/abc`,
  `#/grammar/4extra`, `#/reading/` (trailing slash), `#/foo`, bare `#`,
  empty hash, wrong case (`#/Reading/meet`) → the tab's list view when the
  tab segment is valid, else the READING list; the fallback WRITES the
  resolved list hash (one added entry, stated). Strict full-match parsing —
  no prefix matching.
- Detail entry: scroll to top, focus the heading target from §17.1a(2),
  `document.title` = reading: the index entry's `title`;
  writing/grammar: the lesson's `heading`; each followed by `" — English
  Upgrade"`. List views and the invalid fallback restore `English Upgrade`.
  Back bar: inserted by `renderRoute` via `insertAdjacentHTML('afterbegin')`
  into the active detail root (NOT inside the lesson renderers), containing
  one button `id="backToPicker"`, literal text `<U+2190> Lessons` (the single
  character ←, font-inherit) + `aria-label="Back to lessons"`. Clicking it
  sets the tab's list hash. No `history.back()` calls anywhere; browser-back
  pops hash history normally — including detail→list→detail round-trips,
  which is accepted standard hash-router behaviour, not a bug.
- Back-to-list: scroll the opened card into view. Cards are located BY INDEX
  (Nth `.lesson-card` in its picker — cards carry no ids and none are
  added); the smoke asserts via bounding rect (§17.3).
- Deletion (same commit, exact scope): the `#toPicker` button
  (`index.html` line 124); the `.to-picker` block (`css/styles.css`
  lines 57–59: base rule + `.to-picker.show` + the
  `prefers-reduced-motion` line — and ONLY those three lines);
  `PICKER_FOR_TAB` / `updateToPicker` / `bindToPicker` + scroll listener +
  rAF guard + initial call + the `bindToPicker()` call in `init` (engine).
  KEEP the picker `scroll-margin-top` rules (lines 52, 54 — still used by
  list anchors and roadmap cards) and `.explain.show` (line 163, the quiz
  reveal — different rule, explicitly spared). `git status`
  must show the removals; the validator FAILs on any remaining legacy
  literal from the enumerated case-sensitive set {`toPicker`,
  `PICKER_FOR_TAB`, `updateToPicker`, `bindToPicker`, `.to-picker`} —
  `backToPicker` is explicitly exempt by construction (verified
  character-level: no `toPicker` substring under case-sensitive matching).
- All nav WRITES the hash (push entry); only boot-empty-hash uses `replace`.
- Shell: `index.html` + engine + `css` = shell change, so `VERSION` is
  bumped by the execution-date rule via the Stage-14 script (14→17 ordering
  is load-bearing and stated; a skip is STOP-and-report, never hand-edit).
  Precache list UNCHANGED. NO new engine or HTML files, period — the router
  lives in `tabs.js`; if the executor finds this impossible, STOP and report
  instead of adding files. Validator + CI loop need no structural change
  (same files).
- `scripts/validate.py` (replacement): route templates hardcoded
  (validator-is-source precedent): reading `#/reading/<id>` with `id`
  matching `^[a-z0-9-]+$` (FAIL otherwise — no grandfathering),
  writing `#/writing/<number>`, grammar `#/grammar/<number>`; every index
  entry must resolve to its route; exact failure message: `route mismatch
  for <tab> entry <key>: expected <route>`. HTML guard: the repo-wide
  `*.html` file list must equal exactly [`index.html`]. Legacy-literal guard
  per the enumerated set above. Back-button presence is proven by runtime
  smoke (§17.3), not by the validator — stated so no executor invents a
  markup check.
- `README.md` + `AGENTS.md` (replacements): document list/detail navigation,
  hash routes, the back bar, and the `toPicker` removal. No lesson content,
  counts, heroes, footers, quiz keys, or audio wiring change.

### 17.2 Strict rules
- No MPA, no new HTML files, no framework, no build step, no dependency.
  No `?v=` on JS (unchanged rule).
- Single column at ALL widths (Albert's explicit wish — no responsive
  variant). The exact CSS change is specified in §17.1 (one-track grid on
  line 81; line-84 query untouched).
- JS-disabled rendering is unchanged (empty containers) — stated so silence
  is not misread as a regression.

### 17.3 Verification (mandatory)
- Validator PASS; `node --check` clean on every engine file listed in the
  precache; `git status --porcelain` shows modifications only (no new files,
  no deletions) and the outcome lists every modified file with a one-line
  justification.
- Zero-reference: repo-wide `*.html` == [`index.html`]; legacy-literal grep
  clean except plan history + validator guard lines.
- Local HTTP, route by route: list routes render all cards vertically
  (7/12/4 — assert every card's `offsetTop` strictly increases down the
  list), lesson roots EMPTY (`innerHTML === ""`), no quiz/audio nodes; card
  click changes ONLY the hash (assert pathname unchanged and a single
  `navigation` entry at session end — no reload); detail probes read from
  each sample lesson's JSON at test time (heading/title verbatim in DOM) +
  quiz counts 4 (reading) / 10 (writing/grammar); `document.activeElement`
  is the heading target; title updated; browser-back returns to the list
  with the opened card in viewport (bounding rect); direct loads
  `#/grammar/4`, `#/reading/bounce`, `#/writing/2`; every invalid-hash
  table row → correct list, correct title, no errors; audio play/stop on
  detail + stop-on-switch (start audio, navigate, assert stopped); console
  zero errors throughout.
- Old floating button: `#toPicker` absent from the DOM on all views.
- Push, verify live the same routes plus the new `sw.js` VERSION and the
  invalid-hash fallback, then mark Stage 17 done, set `Next: none — future
  stages will be added when Albert asks`, commit the plan on its own, push,
  and STOP.

### 17.4 Outcome (2026-12-13)
- Code commit `c30083d` (`c30083d63371b00770f51b18317b6e7e6073d3bd`, "Stage 17: list-to-detail navigation (hash routes, back bar)") pushed to `main`; live at https://samor123.github.io/english-upgrade/.
- Shell `VERSION` bumped through the Stage-14 script only: `2026-12-13.6` → `2026-12-13.7`; all 14 discovered `?v=` equal the new `VERSION` (`bump_version --check` clean). Precache list unchanged; no new engine or HTML files (router lives in `js/tabs.js`).
- Modified files only (no new files, no deletions — `git status --porcelain` shows 12 `M` entries): `css/styles.css` (single-column `.lessons` grid; the three floating-button rules removed), `index.html` (floating button line removed), `js/reading.js` (picker writes `#/reading/<id>`; passage heading gains `id="reading-lesson" tabindex="-1"`), `js/writing.js` (roadmap and picker write `#/writing/<number>`; heading gains `tabindex="-1"`), `js/grammar.js` (picker writes `#/grammar/<number>`; heading gains `tabindex="-1"`), `js/tabs.js` (hash router: `parseHash` + `renderRoute`, ensure-only tab loaders, tab buttons write hashes, list-chrome hide/show, back bar via `insertAdjacentHTML('afterbegin')`, card scroll-back, invalid fallback writes the list hash), `js/init.js` (boot replaces empty hash with `#/reading`, renders the route, listens for `hashchange`; no floating-button binding), `scripts/validate.py` (route templates with `route mismatch for <tab> entry <key>: expected <route>`, repo HTML list must equal `[index.html]`, legacy-literal guard over the enumerated set), `sw.js` + `manifest.webmanifest` (VERSION/`?v=` bump only), `AGENTS.md` + `README.md` (list/detail navigation, hash routes, back bar, floating-button removal documented without legacy literals).
- `python scripts/validate.py` prints PASS (Reading 7/64/42/28, Audio 7+7, Writing 12/70/120, Grammar 1–4: 8 steps + 10 questions each, 153/151/115/135). `node --check` clean on all 9 engine files + `sw.js`. Zero-reference: repo-wide `*.html` == [`index.html`]; legacy-literal grep clean except plan history + validator guard lines.
- Local smoke (in-app Chromium over the local server, zero console errors throughout): list routes render 7/12/4 cards vertically (every card `offsetTop` strictly increasing), lesson roots empty with no quiz/audio nodes; card click changes only the hash (pathname `/` unchanged, single navigation entry); detail probes read JSON at test time (reading bounce heading verbatim + quiz 4, writing 02 heading verbatim + quiz 10 with `<span class="pm">` injection intact, grammar 04 heading verbatim + quiz 10 with Q1 `once` / Q6 `once in a blue moon` / Q10 `once removed` answer keys); `document.activeElement` is the heading target with `tabindex="-1"`; titles update (`<entry title/heading> — English Upgrade`, lists restore `English Upgrade`); browser-back returns to the list with the opened card at viewport top (bounding rect top 0 bottom 160); direct loads `#/grammar/4`, `#/reading/bounce`, `#/writing/2`; every invalid-hash table row falls back to the correct list with the resolved hash written (`#/reading/nope`→`#/reading`, `#/writing/99`→`#/writing`, `#/writing/0`→`#/writing`, `#/writing/abc`→`#/writing`, `#/grammar/4extra`→`#/grammar`, `#/reading/`→`#/reading`, `#/foo`→`#/reading`, bare `#`→`#/reading`, empty→`#/reading`, `#/Reading/meet`→`#/reading`); audio play/stop toggles the label to `⏹ Stop` and back, and starting audio then navigating leaves no `.playing` node; `#toPicker` absent from the DOM on all views.
- CI run `49159605049` watched green (`validate data`, `check engine JS`, `check sw.js`). Run URL: https://github.com/Samor123/english-upgrade/actions/runs/49159605049. Pages deploy `49159603940` first attempt failed transiently at the Deploy step (`Deployment failed, try again later`, build fine — infra, not code, same signature as Stage 15); rerun succeeded (deploy 6m29s).
- Live (after rerun + propagation): `/sw.js` serves `2026-12-13.7`; `/` serves the lists; `#/reading` shows 7 cards with an empty lesson root; `#/reading/bounce` renders quiz 4 with the back bar; `#/grammar/4` and `#/writing/2` render quiz 10 each with correct titles; `#/reading/nope` falls back to `#/reading`.

## Stage 18 — Writing single list (done 2026-12-13)

Albert reported duplicated cards in the Writing section. Investigation (live DOM over the local server): the Writing list renders 12 roadmap cards plus 12 flat-picker cards with identical titles — 24 cards, each lesson twice. This duplication predates Stage 17 (the source page always carried both a phased roadmap and a flat picker; the source's own picker sub admits "the roadmap cards above do the same thing"); Stage 17's single-column layout only made it more visible. Counts were correct (12 + 12, no double-render bug), so this is a design wart, not a data bug. Albert delegated the professional choice ("choose what should be chosen — a professional app, not patchwork").

Professional choice: keep the phased roadmap, remove the flat picker. The roadmap carries the same 12 lessons with fuller descriptions plus the pedagogical order (foundations first, professional last); the picker adds no information. One list of 12 grouped in three phases replaces two identical lists of 12.

### 18.1 What changes (shell + engine only, no lesson content, no index, no validator change)
- `index.html` (replacement): removed the picker heading, its sub and the `#writingPicker` container; the roadmap heading, sub and `#writingRoadmap` stay.
- `js/writing.js` (replacement): removed `renderWritingPicker` and its export; `markWritingSelection` marks roadmap cards only.
- `js/tabs.js` (replacement): `showWriting` renders the roadmap only; list hide/show covers `writingRoadmap` only; back-scroll targets the Nth roadmap card (DOM order across phases is lessons 1–12, so the existing index still applies).
- `css/styles.css` (replacement): removed the dead `#writingPicker` from the scroll-margin rule.
- `sw.js`, `manifest.webmanifest` (replacements): shell `VERSION` bumped `2026-12-13.7` → `2026-12-13.8` through the Stage-14 script; all 14 `?v=` equal the new `VERSION`. Precache list unchanged.
- `AGENTS.md`, `README.md` (replacements): writing list documented as the phased roadmap; no route, count or audio change.
- No data file, index entry, quiz key or audio wiring touched. No new files, no deleted files.

### 18.2 Verification (mandatory)
- `python scripts/validate.py` prints PASS with unchanged totals; `bump_version --check` clean; `node --check` clean on all 9 engine files + `sw.js`; `git status --porcelain` shows modifications only (8 `M` entries, no new files, no deletions).
- Local smoke (in-app Chromium, zero console errors): writing list shows 12 roadmap cards vertically (strictly increasing `offsetTop`), `#writingPicker` is `null`, lesson root empty with no quiz nodes; roadmap card click opens `#/writing/2` with heading verbatim from JSON, quiz 10, back bar and hidden roadmap; browser-back returns to the list with the opened roadmap card at viewport top (rect 0–186); Reading (7 cards) and Grammar (`#/grammar/4`, quiz 10) regression clean.
- Push, verify live the same (new `sw.js` VERSION, 12 roadmap cards, no picker container, one detail), then mark Stage 18 done, set `Next: none`, commit the plan on its own, push, and STOP.

### 18.3 Outcome (2026-12-13)
- Code commit `5b10166` ("Stage 18: writing single list (remove duplicated picker, keep phased roadmap)") pushed to `main`; live at https://samor123.github.io/english-upgrade/.
- `python scripts/validate.py` prints PASS: Reading 7/64/42/28, Audio 7+7, Writing 12/70/120, Grammar 1–4: 8 steps + 10 questions each (153/151/115/135). `node --check` clean on all 9 engine files + `sw.js`. `git status --porcelain` showed 8 `M` entries only.
- Local smoke passed as specified in §18.2 (12 roadmap cards single-column, picker container absent, detail heading/quiz/back correct, back-scroll rect 0–186, Reading/Grammar regression clean, zero console errors).
- CI run `49161701205` watched green. Run URL: https://github.com/Samor123/english-upgrade/actions/runs/49161701205. Pages deploy `49161700440` succeeded first attempt (deploy 3m37s).
- Live: `/sw.js` serves `2026-12-13.8`; `#/writing` shows 12 roadmap cards with no picker container and an empty lesson root; `#/writing/5` renders quiz 10 with the back bar and the correct title.

## Stage 19 — Learning flow and growth readiness (done 2026-12-13)

APPROVAL RECORD: drafted 2026-12-13 from Albert's approved priorities
(detail polish, progress memory, previous/next navigation, self-hosted fonts;
quiz accessibility explicitly excluded). Hostile-reviewed by two independent
agents. Reviewer A (UX/product) returned FAIL with 14 blockers + 16
should-fixes; Reviewer B (engineering) returned FAIL with 9 blockers + 14
should-fixes. Every distinct issue was fixed in this specification or
explicitly resolved: the network-gated font work was split into Stage 20 so a
font-download failure cannot abort the learning-flow stage (Reviewer B
blocker); the temporary draft file was deleted before validation (both
reviewers); the Writing display order now comes from the phases (both
reviewers); the progress model was made per-tab and read-modify-write; the
route now has a token and only mutates chrome after a successful render; the
"finished" wording became "quizzes completed"; the growth simulations now
include a browser smoke and bite proofs; the hero check covers nine derived
values plus the three static Grammar figures. Final-reviewed and approved by
the main agent. Execute on Albert's trigger phrase, one stage per run. No code
has started.

Albert's order (2026-12-13): make the priorities from the app review a plan
item, excluding quiz accessibility. The number of lessons will grow gradually,
so the item must not assume fixed totals. Stage 20 (self-hosted fonts) is the
same order, split for atomicity as the hostile review required.

### Why

The app is now a list/detail learning app, but it still behaves like a static
brochure: a lesson opens with the tab hero above it, the first Reading/Grammar
card looks selected, the back control is an unstyled browser button, answers
vanish on reload, there is no previous/next flow, and adding a lesson still
means editing CSS, hero counts, the validator's fixed totals and the router's
`1..12` fallback. This stage makes the learning flow real and the growth path
honest. It does not touch fonts (Stage 20) and does not touch quiz
accessibility (Albert's exclusion).

### 19.1 Growth contract (normative, append-only)

New lessons are appended at the end of their tab's order. Inserting a lesson
mid-course is a curriculum change that renumbers `order`/numbers and is outside
this contract. Adding one appended lesson requires exactly:

- one new JSON file in the tab's data folder, named `lesson-*.json` (Reading,
  Writing) or `topic-*.json` (Grammar);
- one new index entry in `js/data/index.json`, placed in display order (and,
  for Writing, appended to the matching phase's `lessons` array);
- one verified-count row in `READING_VOCAB`, `WRITING_LESSONS` or
  `GRAMMAR_TOPICS`;
- one size-budget row in `SIZE_BUDGETS` for the new lesson JSON and one for
  every new MP3 (a Reading lesson that reuses existing recordings adds no MP3
  row; a real lesson with its own recordings adds one per file);
- the affected hero `data-stat` number(s) (Reading 4, Writing 4, Grammar
  `topics` only); the validator names the key if forgotten.

The engine, `css/styles.css`, `index.html` structure, the routes, the service
worker and the docs need no per-lesson edit. The `READING_VOCAB`,
`WRITING_LESSONS`, `GRAMMAR_TOPICS` and `SIZE_BUDGETS` tables remain the
amanah: a lesson with no row still fails. The `index.json` budget row is
re-measured only when a content addition pushes the file outside its committed
bounds; the projected size after removing the dead picker fields is 11,551
bytes, inside today's [7,882, 31,530].

### 19.2 What changes

#### A. Validator growth refactor (`scripts/validate.py`, replacement)

1. Remove `EXPECTED["reading_lessons"]`, `reading_words`, `reading_phrases`,
   `reading_questions`, `writing_lessons`, `writing_steps` and
   `writing_questions`; keep `speaking_cards: 8` and `challenges: 2`. Remove
   every use of the removed keys, including the early reading count check, the
   reading totals block, the writing count check, the writing totals block and
   the later index/route reading count re-check. After the edit,
   `grep "EXPECTED\[" scripts/validate.py` may show only `speaking_cards` and
   `challenges`; any other occurrence is a bug.
2. Reading:
   - Keep the `lesson-*.json` filename convention (the disk/orphan and stray
     guards already use it); remove BOTH position-equality checks that require
     `lesson-{pos:02d}.json` (the early load loop and the later index
     consistency loop). A file is identified by its index entry, not by its
     position.
   - Keep `order == 1-based index position` (append-only display order).
   - Require at least one Reading entry; derive the lesson count. Keep every
     existing field, audio, vocab (`READING_VOCAB[id]` required), phrase (6)
     and quiz (4) check.
3. Writing:
   - Require at least one Writing entry; remove the fixed count.
   - Add `WRITING_LESSONS` verified table:
     `{1: {steps: 4, questions: 10}, 2: {steps: 6, questions: 10}, ...,
     12: {steps: 6, questions: 10}}`. A lesson whose number has no row FAILs
     with a message naming `WRITING_LESSONS`. A lesson's steps and quiz count
     are checked against its row; the totals are derived.
   - Numbers: positive integers (remove the `1..12` bound), unique, strictly
     increasing in the index array. The flattened phase order (phases in
     order, each phase's `lessons` in order) must equal the index number order
     exactly; this makes the roadmap order and the detail nav order the same.
     Every phase lesson must resolve to an index entry.
   - Keep the `lesson-*.json` filename convention; remove any position-based
     filename rule; require every file unique and mapped to exactly one entry.
4. Grammar: keep `GRAMMAR_TOPICS` per topic; require at least one topic,
   positive unique numbers, strictly increasing in the index array. The totals
   are derived.
5. Add one global lesson-id check across all tabs: every lesson `id` is
   unique repo-wide and matches `^[a-z0-9-]+$` (progress storage keys on it).
6. Remove the dead Writing `picker*` fields from all 12 index entries
   (`pickerTag`, `pickerTagClass`, `pickerTitle`, `pickerDescription`,
   `pickerMeta`) and from the validator's required/non-empty/tagClass checks.
   Keep `roadmapTag`, `roadmapTagClass`, `ready`, `roadmapTitle`,
   `roadmapDescription`, `roadmapMeta`. Re-measure `index.json`; update its
   `SIZE_BUDGETS` row only if the size is outside the committed bounds.
7. `report()` must stop printing hardcoded totals. Keep module-level summary
   values set by `main()` for Reading (lessons/words/phrases/questions) and
   Writing (lessons/steps/questions), and print those; Grammar already prints
   its derived per-topic stats. The "Reading 7 / Writing 12 / 70 / 120" strings
   are removed.
8. Hero check (see B) runs after the data checks; it compares the nine derived
   `data-stat` values and their exact labels, plus the three exact static
   Grammar fragments. A missing, extra, duplicated, mislabelled or wrong value
   FAILs with the key name.
9. Router growth fix: in `js/tabs.js` `parseHash`, the pre-index Writing
   fallback `n >= 1 && n <= 12` becomes `n >= 1` (the index is loaded before
   parsing in `renderRoute`; the branch is defensive only). `parseHash` also
   gains an optional hash-string argument for stored-progress validation (see
   F.6).

#### B. Hero growth guard (`index.html` + validator)

Add exact `data-stat` attributes (the numbers stay static; the validator is
the guard; no JS writes them):

- Reading: `reading.lessons`, `reading.words`, `reading.phrases`,
  `reading.questions`.
- Writing: `writing.lessons`, `writing.ready`, `writing.steps`,
  `writing.questions`.
- Grammar: `grammar.topics`.

Labels (exact `<span>` text): `full lessons`, `words in context`,
`speaking phrases`, `checked questions`; `lessons`, `ready now`,
`steps across the course`, `questions`; `topics so far`.

The Grammar `8` (steps per topic), `70+` (examples lower bound) and `10`
(practice questions per topic) remain static schema figures and are checked as
three exact fragments (`<b>8</b><span>steps, easy → hard</span>`,
`<b>70+</b><span>examples</span>`,
`<b>10</b><span>practice questions</span>`). They are not derived counts; a
future schema change updates them and AGENTS §9.4 in the same content stage.
The total number of `<b>` elements inside `.hero-stats` must be 12: 9 with
`data-stat` and 3 static. This prevents a stray number or a mislabelled stat.

#### C. Shell copy growth-proof (exact replacements)

- Reading lead: `Seven lessons across B1 and B2 — real texts with vocabulary,
  grammar, phrases, dialogues and checked practice.` becomes `B1 and B2
  lessons — real texts with vocabulary, grammar, phrases, dialogues and
  checked practice.`
- Writing lead: `Twelve lessons in three phases — from one clear sentence to
  professional writing.` becomes `A phased course — from one clear sentence to
  professional writing.`
- Writing section-sub: `Twelve lessons, in order, in three phases — each one
  builds on the lesson before it. Work through them in this order: foundations
  first, professional writing last.` becomes `Lessons in order, in phases —
  each one builds on the lesson before it. Work through them in this order:
  foundations first, professional writing last.`
- Grammar lead: `Four topics so far — every use from easiest to hardest, with
  examples to copy and say aloud.` becomes `Your topics — every use from
  easiest to hardest, with examples to copy and say aloud.`
- Writing stat labels: `steps in Lessons 1–12` becomes `steps across the
  course`; `built so far` becomes `ready now`.
- Writing footer in `index.json`: `English Upgrade · Writing — twelve lessons
  in three phases, from clear sentences to professional writing. British
  English spelling throughout.` becomes `English Upgrade · Writing — lessons
  in phases, from clear sentences to professional writing. British English
  spelling throughout.`
- Reading footer in `index.json`: the string ending `... technology &
  opinions, and the Big Bounce. British English spelling throughout.` becomes
  `English Reading · B1 & B2 lessons with vocabulary, grammar, phrases and
  checked practice. British English spelling throughout.`
- Reading static footer in `index.html` (the same text WITHOUT "and the Big
  Bounce"): replace with the same new generic Reading footer. The two old
  strings differ; both must be changed.
- The Grammar footer is unchanged. No other visible count/text changes.

#### D. Writing CSS generic (`css/styles.css` + `js/writing.js`)

Add `class="writing-detail"` to the wrapper in `renderWritingLesson`.
Replace the eleven `#writing-block-2` … `#writing-block-12` page-bounds blocks
with one `.writing-detail` block carrying the same seven rules (max-width;
panel/grammar-rule/contrast/vs/timeline/check min-width; wrapping on
h2/h3/h4/p/td/th/sent/why/rule/mistake/correct-box; formula; exline; compare
table; panel-head listen button). Keep the Lesson 2 `.pm` rules scoped to
`#writing-block-2`. Lesson 1 now gets the guard too; verify it at 360px.

#### E. Detail polish and persistent back (`js/tabs.js`, `js/reading.js`,
`js/writing.js`, `js/grammar.js`, `css/styles.css`, `index.html`)

1. Add `class="back-to-lessons"` to all THREE injected `#backToPicker` strings
   (Reading, Writing, Grammar). CSS: inline-flex, gap, surface, 1px line,
   999px radius, 8px 14px, bold ink, shadow; hover/focus border primary. Keep
   the literal `← Lessons` and `aria-label="Back to lessons"`.
2. `setListVisible` selector becomes
   `.section-title, .section-sub, .how, .hero, .resume-host`; this hides the
   tab hero and the progress bars in detail. The detail's first visible
   element is the back bar, then the lesson heading.
3. Remove `aria-pressed` from every Reading, Writing and Grammar card. They
   are navigation, not toggles. Keep the Writing card's existing
   `<div role="button" tabindex="0">` and keydown (do NOT convert it to a
   `<button>`: its block content would be invalid); remove the unused
   `lesson-nav` class. Add `data-lesson-id="<entry id>"` to every card.
   Remove `markWritingSelection`/`markGrammarSelection` (functions, exports,
   calls) and the Reading picker's `aria-pressed` update block in
   `selectReadingLesson`. Remove `.lesson-card[aria-pressed="true"]` and the
   Writing-only hover rule; add
   `.lesson-card:hover, .lesson-card:focus-visible { border-color: var(--primary) }`.
4. Add one detail-only floating control after `</main>`:
   `<button type="button" id="detailBackFloat" class="detail-back-float hidden"
   aria-label="Back to lesson list">← Lessons</button>`. `renderRoute` removes
   `.hidden` on detail routes and adds it on lists. Bind its click listener
   ONCE in `init`/`bindTabs` (not per render): it reads `EU.state.tab` and sets
   `#/<current tab>`. CSS: fixed bottom-right, safe-area right/bottom
   `max(16px, env(safe-area-inset-…))`, z-index 60, 44px minimum, pill,
   surface/line/shadow. Apply bottom padding only to non-empty detail roots:
   `#lessonRoot:not(:empty), #writingRoot:not(:empty), #grammarRoot:not(:empty)
   { padding-bottom: 96px }` so the list views get no blank space and the
   fixed control never covers the last quiz option or the detail nav. The top
   and floating controls have different accessible names.
5. Use instant scrolling on route entry: `window.scrollTo({ top: 0, left: 0,
   behavior: "instant" })` (the CSS `scroll-behavior:smooth` would animate a
   plain `scrollTo(0,0)`, so the smoke cannot assert `scrollY === 0`
   immediately).
6. `prevDetail` stores the entry **id**, not the array index. In the
   Writing/Grammar detail branches, resolve the index entry by number and
   store `entry.id` (not `r.key`, which is a number). `scrollCardIntoView`
   queries `[data-lesson-id="<id>"]` in the picker/roadmap; if absent, scroll
   the picker top. Update all three list branches.
7. Add `EU.state.routeToken = 0`. `renderRoute` increments it at entry,
   captures the token and the expected hash, and after every `await` checks
   `token === EU.state.routeToken` and `location.hash === expected`; if not,
   return before any DOM/chrome mutation. `selectReadingLesson`,
   `selectWritingLesson` and `selectGrammarLesson` return `true` after a
   successful render and `false` after a load error. Only on `true` may
   `renderRoute` insert the back bar, set the title, scroll/focus, set
   `prevDetail`, or append the detail nav. The floating back control may be
   shown as soon as the detail route is parsed, so a failed load still has a
   way out. This closes the stale-await/back-bar/title race and the
   error-then-nav bug.

#### F. Progress memory (`js/core.js`, `js/quiz.js`, `js/tabs.js`,
`js/init.js`, `index.html`, `css/styles.css`)

1. Storage contract: one key `english-upgrade:progress:v1`; JSON:
   ```
   {
     "version": 1,
     "last": { "reading": "#/reading/meet", "writing": "#/writing/2", "grammar": null },
     "lessons": {
       "<lesson id>": {
         "opened": <epoch ms>,
         "quiz": { "answers": [<option index or null>, …],
                   "total": <integer>, "updated": <epoch ms> }
       }
     }
   }
   ```
   `answers.length === total`; `completed` is NOT stored; `EU.quizDone(quiz)`
   derives it (all entries non-null). The lesson id is the stable key; changing
   an id intentionally loses that lesson's progress. No network, no account,
   no third-party storage. The key/version, schema, privacy and reset are
   documented in AGENTS §9.6 and README.
2. API in `js/core.js` (no new engine file): `EU.PROGRESS_KEY`,
   `EU.progressState`, `EU.progressLoad()` (initialises the in-memory state
   once; called in `init` before the first `renderRoute`), `EU.progressGet(id)`,
   `EU.progressOpen(tab, id, hash)`, `EU.progressQuiz(id)`,
   `EU.progressSaveQuiz(id, quiz)`, `EU.progressClearQuiz(id)`,
   `EU.progressClearTab(tab, ids)`, `EU.quizDone(quiz)`. Mutations use
   read-modify-write: read the current stored object, merge only the changed
   record, update `progressState`, write best-effort. This preserves another
   tab's records; cross-tab live refresh is not required, but a reload shows
   both. `progressOpen` sets `opened` once and `last[tab]` on every open; it
   never overwrites an existing `opened` timestamp.
3. Per-record validation: `opened` finite number; `quiz` optional object;
   `answers` array; `total` integer; `answers.length === total`; every answer
   `null` or an integer `0 <= a` (range against the question's options is
   repaired in the quiz renderer); `updated` optional number. Any invalid
   record/quiz is dropped and the app continues; malformed JSON, wrong
   version, a non-object `lessons`, or a bad `last` resets to empty. Storage
   unavailable (private mode/quota) gives session-only in-memory progress; the
   app never shows an error and never blocks.
4. Quiz (`wireQuiz`): load `EU.progressQuiz(lessonId)`; if absent start fresh;
   if `total !== questions.length` or `answers.length !== total`, clear that
   quiz (keep `opened`) and start fresh. `build()` restores every valid stored
   answer: disable options, mark `.correct`/`.wrong`, show `.explain`, set the
   score text. An out-of-range answer is treated as unanswered and the record
   is repaired on the next answer. On a live answer: update `answers[qi]`,
   `updated`, save, then apply the existing disable/mark/show/score
   behaviour. Reset clears the quiz record, rebuilds fresh, keeps `opened` and
   `last`. Score text stays `correct / total` plus the current
   `— perfect! 🎉` / `— finished` completion message; a correct first answer
   shows `1 / N`, a wrong first answer shows `0 / N` with the explanation.
   No quiz accessibility work (Albert's exclusion).
5. Mark opened only after a successful render: add one call after the root
   exists, the lesson HTML is written and the quiz is wired, in
   `renderReadingLesson` (`EU.progressOpen("reading", L.id, "#/reading/" +
   L.id)`), `renderWritingLesson` (`"writing"`, `lesson.id`,
   `"#/writing/" + lesson.number`) and `renderGrammarLesson` (`"grammar"`,
   `lesson.id`, `"#/grammar/" + lesson.number`). A failed fetch never marks.
6. List UI: add three hosts with `class="resume-host"`:
   `#readingResume` after the Reading section-sub, `#writingResume` after the
   Writing roadmap section-sub, `#grammarResume` after the Grammar
   section-sub, all before their lists. `setListVisible` hides `.resume-host`
   in detail. `EU.renderProgress(tab)` builds the bar and then calls
   `EU.decorateCards(tab)`:
   - summary: `X of N quizzes completed` (honest: quiz done, not the whole
     lesson); N from the current display entries;
   - primary link: `Continue: <title>` if `last[tab]` parses through
     `EU.parseHash(h)` as a detail route for this tab and its key still
     exists; otherwise `Start: <title>` for the first entry. Extend
     `parseHash` to accept an optional hash string (default
     `window.location.hash`), so a stored value can be validated without
     touching the address bar. Never use the stored string as an href or
     innerHTML: rebuild the href from the validated tab/key and take the
     title from the index entry, escaped;
   - `Reset progress` button only when this tab has any opened/quiz record;
     native confirm; `EU.progressClearTab(tab, ids)` deletes only this tab's
     records, sets `last[tab] = null`, saves, and re-renders the bar and badges;
     cancel changes nothing;
   - empty entries: hide the bar, do no work (the validator also requires at
     least one entry per tab).
   `decorateCards(tab)` queries the active view's `[data-lesson-id]` cards and
   appends one badge after `.meta`: `Quiz done` when `EU.quizDone`, `In
   progress` when opened without a done quiz, nothing when untouched; never
   duplicate a badge, never change the card's text.
7. Call `EU.renderProgress(tab)` after the list renderer in all three list
   branches, so tab switches, returns, back/forward and reloads refresh the
   bar and badges. CSS: `.resume-host`, `.resume-bar`, `.resume-summary`,
   `.resume-action`, `.reset-progress`, `.progress-badge`,
   `.progress-badge.done`, `.progress-badge.started`; responsive stack under
   560px.

#### G. Previous/next (`js/tabs.js`, `css/styles.css`)

1. `EU.renderDetailNav(tab, key, root)` is called by `renderRoute` only after
   a successful detail render. It uses the same display order as the list:
   Reading `index.reading.lessons` (order 1..N), Writing the flattened
   `index.writing.phases` (the validator requires it equal to the index
   number order), Grammar `index.grammar.lessons`. All entries are `ready`
   (the validator still requires `ready: true`), so there is no skip logic.
2. Find the current entry by key (Reading id, Writing/Grammar number). If not
   found, append nothing. Build prev/next from the nearest neighbours.
3. Append `<nav class="detail-nav" aria-label="Lesson navigation">` to the
   detail root **after** the lesson wrapper (for Writing, outside
   `#writing-block-N`, so the page-bounds wrapper does not swallow it). Two
   slots: a valid slot is `<a class="detail-nav-link" data-nav="prev|next"
   href="#/...">` with a small direction label (`← Previous` / `Next →`) and
   the title (Reading `title`, Writing `roadmapTitle`, Grammar `title`,
   escaped); an end slot is a plain
   `<span class="detail-nav-link is-disabled" aria-hidden="true">` with the
   direction label (no `aria-disabled` on a non-control). The link is a real
   hash link; no click handler, no `history.back()`. The router stops
   playback, scrolls, focuses and marks the new lesson opened.
4. CSS: two-column grid, 10px gap, margin-top 18px; card-like links with
   border/radius/padding; small uppercase direction, bold title; disabled slot
   at 45% opacity; stack to one column under 560px with the next slot
   right-aligned. The class is `.detail-nav`, never `.lesson-nav`. The 96px
   detail bottom padding keeps the fixed back control clear of the nav; verify
   at 360px.

#### H. Documentation, version and publish

- `AGENTS.md`: §8 structure says "one file per lesson (today lesson-01 …
  lesson-07/12)" and the growth checklist replaces "one JSON + one entry";
  §8's "the old floating control is gone" becomes "the Stage 8 control is gone;
  the detail-only `#detailBackFloat` is current". §9.2 says "one file per
  lesson (today …)"; §9.3 says Lesson 1 has 4 steps, every later lesson 6, and
  today's totals 70/120 with `WRITING_LESSONS` authoritative; §9.4 says today's
  topics/counts are the `GRAMMAR_TOPICS` rows (the enumerated totals remain
  today's record), and its "8 steps for every topic / 10 questions for every
  topic" becomes "8 steps and 10 questions today; the `GRAMMAR_TOPICS` rows
  are authoritative; a future topic may differ and updates this text plus the
  three static Grammar hero figures"; §9.5 removes `picker*` and says the display order is the
  index/phase order; new §9.6 documents the progress key/schema/privacy/reset;
  §10 replaces the fixed counts with the derived tables, the hero `data-stat`
  check and the new growth rules; §11 distinguishes the legacy control and
  keeps the Google Fonts sentence until Stage 20.
- `README.md`: "12 lessons" / lesson ranges / fixed totals become "today's"
  wording; replace the Grammar topic enumeration (`Have been / Has been`,
  `Modal Verbs`, …) with "the topics listed on the site (four today)" so a new
  topic needs no README edit; add a Progress section (key, schema, local-only,
  reset); document the persistent back and previous/next; add the new-lesson
  checklist.
- `sw.js`: `VERSION` bump through `python scripts/bump_version.py`; fix the
  stale header "default Reading data" to "speaking data" (no behaviour
  change). No precache shape change. `manifest.webmanifest`: only the `?v=`
  bump; no icon changes.
- Delete any temporary draft file before validation. The repository must
  contain no working draft; the legacy-literal guard stays untouched.
- `PLAN.md`: at execution, fill the outcome with the code commit SHA, derived
  totals, review evidence, smoke results, CI run and live link; set
  `Next: Stage 20 — Self-hosted fonts`; commit the plan on its own and push.

### 19.3 Strict rules

- No lesson content change: no word, punctuation, quiz key, audio wiring or
  lesson JSON field change. `git diff --name-only` must not list
  `js/data/reading/lesson-*.json`, `js/data/writing/lesson-*.json`,
  `js/data/grammar/topic-*.json`, `js/data/reading/speaking.json` or
  `js/data/audio/*.mp3`. `index.json` metadata may change only as named here.
- No framework, no build step, no server, no database, no new engine file
  (the 9-file split stays), no new HTML file (one `index.html`), no
  dependency. Python 3 standard library only. Fonts are untouched until
  Stage 20; the Google Fonts link remains for now.
- British English in UI/code/docs. Writing and Grammar stay 100% English;
  Reading keeps its Arabic support. No Arabic in Writing/Grammar data.
- The app stays installable and offline: shell precache unchanged, lesson and
  audio caching unchanged, navigation network-first.
- Quiz accessibility is explicitly excluded: no aria-live, no disabled-focus
  change, no correct/wrong text.
- No invented counts: every number in the hero is either derived and checked
  (nine keys) or an exact static schema/lower-bound fragment (8, 70+, 10);
  the report prints derived totals and measures every claim.
- No force-push, no history rewrite; main only; green CI before publish.

### 19.4 Verification (mandatory)

1. `python scripts/validate.py` prints PASS; `node --check` clean on all 9
   engine files + `sw.js`; `python scripts/bump_version.py --check` clean;
   `grep "EXPECTED\[" scripts/validate.py` shows only `speaking_cards` and
   `challenges`, and the `EXPECTED` dict itself contains only those two keys;
   no `range(1, 13)`, no `lesson-{pos:02d}` rule, and `js/tabs.js` has no
   `n <= 12` Writing bound.
2. Growth simulation in a `git worktree` (no temporary draft in the tree):
   - Append a Reading lesson 8 (copy a lesson; change `id`, `order`, title
     only as needed; `lesson-08.json`; index entry; `READING_VOCAB` row;
     `SIZE_BUDGETS` row; the four reading hero numbers). `validate.py` PASS.
     In the browser: 8 cards, lesson 8 opens, previous points to 7, next
     disabled, resume N=8, quiz 4. Remove the worktree.
   - Append a Writing lesson 13 (copy a lesson; `number` 13, id, heading
     `Lesson 13 — …`, matching title, `lesson-13.json`, index entry appended
     to Phase 3, `WRITING_LESSONS[13]`, budget row, four writing hero
     numbers). `validate.py` PASS. In the browser: 13 cards, lesson 13 opens,
     previous points to 12, next disabled, resume N=13, quiz 10. Remove the
     worktree.
   - State that the simulations reuse existing audio; a real Reading lesson
     with new recordings also adds one `SIZE_BUDGETS` row per MP3.
3. Negative bite proofs (worktree, one mutation each, require exit ≠ 0 with
   the named message, restore to PASS): missing `WRITING_LESSONS` row;
   out-of-order phase lesson; missing `data-stat`; duplicate `data-stat`;
   wrong hero number; wrong hero label; duplicate global lesson id; a Reading
   file outside `lesson-*.json`; grammar numbers out of order; missing
   `READING_VOCAB` row; missing budget row. Record each.
4. Local smoke in the in-app browser over `python -m http.server`, zero
   console errors:
   - Lists: no card carries `aria-pressed`; no first-card highlight; resume
     bars show `0 of N quizzes completed`; no badges before any lesson.
   - Detail: hero and resume bar absent; `.back-to-lessons` styled; floating
     back visible; heading at top; title correct; quiz intact.
   - Back scroll: from `#/reading/meet`, `#/writing/5` and `#/grammar/4`, the
     top/floating back returns to the list with the exact card in view (assert
     the card's bounding rect, not just the top).
   - Progress: answer one correctly → `1 / N`; a wrong first answer → `0 / N`
     with explanation; back → `In progress`; resume `Continue`; reopen →
     restored answers, disabled options, explanations and score; complete →
     `Quiz done`, summary increments; reload → same; reset → bar and badges
     clear, cancel changes nothing; malformed top-level JSON and malformed
     inner record → app still loads; a malicious `last` (`javascript:…`,
     `#/reading`, `#/reading/nope`) falls back safely; two tabs answer
     different lessons → both records survive a reload.
   - Prev/next: first previous disabled, last next disabled; next/prev work;
     browser back goes detail→detail→list as hash history dictates; Reading
     audio stops on navigation; Writing 2 `.pm` intact; Grammar 4 quiz 10;
     invalid hash fallback unchanged; rapid hash changes leave no stale
     title/back bar/nav.
   - Layout: 360px, no horizontal overflow; Lesson 1 and Lesson 2 writing
     panels stay inside the page; resume bar, detail nav and floating back do
     not overlap; dark and light both readable.
5. Lighthouse: record the current baseline for `#/reading` and one detail
   before the changes; after the changes require no new failures (the current
   list baseline is 1.0). Do not gate on a 1.0 detail score if the excluded
   quiz is the cause; record any such finding as accepted/excluded, never
   suppressed.
6. Live: push the code commit; watch CI green; wait for Pages; verify
   `sw.js` VERSION, the nine hero values and labels, all three lists, detail
   back/prev/next, progress across a reload, reset, invalid hash and the
   no-console-error rule at https://samor123.github.io/english-upgrade/.
   Record the actual status.
7. Report in Arabic with the code commit SHA, the plan commit SHA, the live
   link, the derived totals, the review record and the exact handover list.
   Then mark Stage 19 done, fill the outcome, set
   `Next: Stage 20 — Self-hosted fonts`, commit the plan on its own, push, and
   STOP.

### 19.5 Outcome (2026-12-13)

- Code commit `c1be52c` (`c1be52c918ba9f6982c89cd739b5834c22459b8b`, "Stage 19: learning flow and growth readiness") pushed to `main`; live at https://samor123.github.io/english-upgrade/.
- Shell `VERSION` bumped through the Stage-14 script only: `2026-12-13.8` → `2026-12-13.9`; all 14 discovered `?v=` equal the new `VERSION` (`bump_version --check` clean). Precache list unchanged; no new engine or HTML files (9 engine files, one `index.html`).
- `python scripts/validate.py` prints PASS: Reading 7 lessons · 64 words · 42 phrases · 28 questions; Audio 7 passage + 7 dialogue; Writing 12 lessons · 70 steps · 120 questions; Grammar topics 1–4: 8 steps + 10 questions each (153/151/115/135). `node --check` clean on all 9 engine files + `sw.js`. `grep "EXPECTED\["` shows only `speaking_cards` and `challenges`; no `range(1, 13)`, no `lesson-{pos:02d}` rule; `js/tabs.js` has no `n <= 12` Writing bound (`n >= 1` only). `git status --porcelain` shows 15 `M` entries only (no new files, no deletions, no lesson/audio content touched).
- Growth simulations in `git worktree` (no temporary draft in the tree, worktrees removed afterwards):
  - Reading lesson 8 (copy bounce → `bounce-2`, order 8, `lesson-08.json`, index entry, `READING_VOCAB["bounce-2"]=16`, `SIZE_BUDGETS` row [6906, 27624], hero 8/80/48/32). `validate.py` PASS: Reading 8/80/48/32. Browser: 8 cards vertically, lesson 8 opens (passage, 16 words, quiz 4), previous points to 7, next disabled, resume `0 of 8`, quiz 4, back scrolls card into view, zero console errors. Reuses existing audio (no new MP3 rows needed; a real lesson with new recordings adds one row per MP3).
  - Writing lesson 13 (copy lesson-12 → number 13, id `writing-13`, heading `Lesson 13 — …`, `lesson-13.json`, index entry appended to Phase 3, `WRITING_LESSONS[13]={steps:6,questions:10}`, budget row [20367, 81470], hero 13/13/76/130). `validate.py` PASS: Writing 13/76/130. Browser: 13 roadmap cards vertically, no `aria-pressed`, no `lesson-nav`, lesson 13 opens (heading verbatim, quiz 10, `writing-detail` guard), previous points to 12, next disabled with `data-nav`, resume `0 of 13`, back scrolls card into view, zero errors.
- Negative bite proofs (worktree, one mutation each, exit ≠0 with named message, restore to PASS): missing `WRITING_LESSONS` row; out-of-order phase lesson; missing `data-stat`; duplicate `data-stat`; wrong hero number; wrong hero label; duplicate global lesson id; Reading file outside `lesson-*.json`; grammar numbers out of order; missing `READING_VOCAB` row; missing budget row. All 11 FAIL with the named key/message and restore to PASS. Three execution fixes found by our own verification (not hostile reviewers) and fixed directly: disabled prev/next slots lacked `data-nav` (CSS right-align + smoke), invalid-hash fallback aborted by `hash===expected` check (rewrote to `entryHash` check), and `decorateCards` kept stale badges after reset (now removes before re-render).
- Local smoke (in-app Chromium over `python -m http.server`, zero console errors throughout): lists show 7/12/4 cards vertically (strictly increasing `offsetTop`), no `aria-pressed`, no first-card highlight, resume `0 of N`, no badges; detail hides hero and resume bar, `.back-to-lessons` styled, floating back visible, heading at top with focus, title correct (`reading: index title`, `writing/grammar: lesson heading`), quiz intact (4/10/10); back scroll from `#/reading/meet`, `#/writing/5`, `#/grammar/4` returns with exact card in view (bounding rect); progress answers `1 / N` correct and `0 / N` wrong with explanation, back shows `In progress` + `Continue`, reopen restores disabled options/explanations/score, complete shows `Quiz done` + `1 of N`, reload preserves, reset clears bar/badges (cancel changes nothing), malformed JSON/inner record still loads, malicious `last` (`javascript:…`, `#/reading`, `#/reading/nope`) falls back to `Start`, two tabs survive reload; prev/next first-disabled/last-disabled work, browser back goes detail→detail→list, Reading audio stops on navigation, Writing 2 `.pm` intact, Grammar 4 quiz 10, invalid-hash fallback writes list hash with correct title, rapid hash changes leave one back bar/nav and correct title; layout shows no horizontal overflow, Lesson 1/2 panels inside page, resume/detail-nav/floating do not overlap (fixed control clear via 96px padding), light and dark readable via CSS variables.
- Lighthouse (in-app): `#/reading` Accessibility 1.0, Best Practices 1.0, SEO 1.0, zero failures (current list baseline 1.0, no new failures). One detail (`#/reading/bounce`) Accessibility 0.96, Best Practices 1.0, SEO 1.0 with `color-contrast` + `label-content-name-mismatch` — accepted/excluded as quiz-related (quiz accessibility explicitly excluded in Stage 19), never suppressed.
- CI run `49174100773` watched green (`validate data`, `check engine JS`, `check sw.js` all pass). Run URL: https://github.com/Samor123/english-upgrade/actions/runs/49174100773.
- Live (after Pages deploy + propagation): `/sw.js` serves `2026-12-13.9`; `/` serves nine `data-stat` values/labels (7/64/42/28, 12/12/70/120, 4) and three static fragments (8, 70+, 10); `#/reading`/`#/writing`/`#/grammar` show 7/12/4 cards with empty lesson roots; `#/reading/bounce` (quiz 4), `#/writing/2` (quiz 10, `.pm`), `#/grammar/4` (quiz 10) render with back bar + detail nav + correct titles; `#/reading/nope` falls back to `#/reading`; live progress answers `1 / 4` and restores after reload; zero console errors throughout.

## Stage 20 — Self-hosted fonts (done 2026-12-13)

APPROVAL RECORD: part of the same 2026-12-13 review. The hostile reviewers
found that bundling the network-gated font download with the learning-flow
work made Stage 19 non-atomic (a font failure would abort the flow fixes), and
that the font spec needed per-block `@font-face` output, CSS-relative URL
resolution, a total-byte budget and dead-code removal. Those fixes are in this
stage. Preflight verified on 2026-12-13: 62 `@font-face` blocks, 14 unique
WOFF2 files totalling 413,776 bytes, and the three OFL licences return HTTP
200. Execute only after Stage 19's outcome is recorded.

### Why

The app still loads Lexend, Manrope and Noto Sans Arabic from Google Fonts:
a third-party runtime request that leaks the visitor's IP, can delay first
paint and contradicts the "no dependencies" claim. Self-hosting the exact
families/weights removes the last third-party runtime dependency without
changing the design.

### 20.1 Preflight (all-or-nothing, before any code edit)

- Fetch
  `https://fonts.googleapis.com/css2?family=Lexend:wght@500;600;700;800&family=Manrope:wght@400;500;600;700;800&family=Noto+Sans+Arabic:wght@400;500;600;700&display=swap`
  with a modern Chrome UA so it returns WOFF2.
- Download every distinct `src` URL once (deduplicate by URL/hash); keep one
  local file per unique URL. Measured 2026-12-13: 62 blocks, 14 unique files,
  413,776 bytes. Preserve every block's `font-weight`, `font-style` and
  `unicode-range` when writing the local CSS.
- Names: `<family>-<subset>.woff2` using the CSS comment (`lexend-latin`,
  `lexend-latin-ext`, `lexend-vietnamese`; the six Manrope subsets `cyrillic`,
  `cyrillic-ext`, `greek`, `latin`, `latin-ext`, `vietnamese`; the five Noto
  Sans Arabic subsets `arabic`, `latin`, `latin-ext`, `math`, `symbols`).
- Download the OFL licences:
  `https://raw.githubusercontent.com/google/fonts/main/ofl/lexend/OFL.txt`,
  `.../ofl/manrope/OFL.txt`, `.../ofl/notosansarabic/OFL.txt` as
  `fonts/Lexend-OFL.txt`, `fonts/Manrope-OFL.txt`,
  `fonts/NotoSansArabic-OFL.txt`.
- Verify every WOFF2 is non-empty and starts with `wOF2`; every licence is
  non-empty; record the count, total bytes and SHA-256 for each file. If any
  fetch/parse/signature check fails, STOP with zero code changes and report;
  do not substitute TTF/OTF or a different font.

### 20.2 What changes

- `fonts/` (new): the 14 WOFF2 files and the three OFL files.
- `index.html`: remove the two `preconnect` links and the Google Fonts
  stylesheet link; no other head change.
- `css/styles.css`: prepend one `@font-face` per source block (62 blocks, not
  one per file), with the exact family names `Lexend`, `Manrope`,
  `Noto Sans Arabic`, `font-style: normal`, the block's `font-weight` and
  `unicode-range`, `font-display: swap`, and
  `src: url("../fonts/<file>") format("woff2")`. Font URLs carry NO `?v=`
  (the versioned shell cache handles replacement; a query in CSS would
  desync the precache). The existing family stacks and `[lang="ar"]` rule
  stay.
- `sw.js`: add every font file to `PRECACHE`; remove the
  `fonts.googleapis.com` / `fonts.gstatic.com` branch, the `FONT_CACHE`
  constant and its `CURRENT_CACHES` entry, and the now-dead `allowOpaque`
  parameter/opaque branch of `staleWhileRevalidate`. Update the header comment
  "Google Fonts are stale-while-revalidate" to "local fonts are
  stale-while-revalidate" (the "default Reading data" wording was corrected in
  Stage 19). `VERSION` through the Stage-14 script. Old font caches are
  deleted on activate by the existing prefix rule.
- `scripts/validate.py`: add:
  - every `@font-face` `src` URL resolves relative to `css/styles.css` to a
    file under `fonts/`, and every `.woff2` under `fonts/` is referenced by
    the CSS (both directions; missing/unreferenced = FAIL);
  - every referenced font is in `PRECACHE`, and every precached `fonts/` file
    exists;
  - every font is non-empty, starts with `wOF2`; the three OFL files exist and
    are non-empty;
  - one total-byte budget for `fonts/` using the standard
    `[floor(0.5 × measured), ceil(2 × measured)]` rule (measured 413,776 →
    today's cap `[206,888, 827,552]`; later lawful font changes re-measure in
    their own stage);
  - no `?v=` in a font URL; no remote font URL or `@import` in
    `index.html`/`css/styles.css`/`sw.js`; no `fonts.googleapis.com` or
    `fonts.gstatic.com` anywhere in those three files.
- `AGENTS.md` / `README.md`: structure gains `fonts/`; document the families,
  the three OFL licences, the offline precache and the no-third-party-runtime
  rule; §11's "Google Fonts are cached separately" becomes "local fonts are
  precached with the shell"; the "no dependencies" claim is now true.
- No lesson content, no engine logic, no new engine/HTML file, no new icon.

### 20.3 Strict rules

- No lesson JSON, audio, engine logic, route, quiz key or hero text change.
- The font files are unedited downloads of the exact requested families/
  weights (no cropping/recolouring/replacement); only the URLs in the CSS
  change.
- No framework, no build step, no server, no database, no third-party runtime
  request. Python 3 standard library only.
- British English in UI/code/docs. Writing/Grammar stay 100% English.
- The app stays installable and offline: fonts are shell assets, precached;
  lessons/audio unchanged.

### 20.4 Verification (mandatory)

- Preflight evidence: 62 blocks, 14 unique files, total bytes, per-file
  SHA-256, three OFL files; no remote font URL remains.
- `python scripts/validate.py` PASS; `node --check` all 9 engine files +
  `sw.js`; `bump_version --check` clean.
- Bite proofs (worktree, one mutation each, FAIL with the named message,
  restore to PASS): remove one font file; add an unreferenced `.woff2`;
  remove a font from `PRECACHE`; change a `src` to a remote URL; remove one
  OFL file; corrupt a WOFF2 signature; push the total bytes over the budget;
  add `?v=` to a font URL. Record each.
- Local HTTP: all 14 fonts 200; the CSS references exactly the 14 files;
  `document.fonts.check` is true for Lexend, Manrope and Noto Sans Arabic;
  computed `font-family` uses the local families; the network shows no
  `fonts.googleapis.com`/`fonts.gstatic.com` request; zero console errors.
- Offline: first load online, open one detail, stop the local server, reload;
  the page, list, that detail and the fonts render from the service-worker
  shell/data caches.
- Lighthouse: record the current list/detail baseline; require no new
  failures; record any pre-existing quiz finding as accepted/excluded.
- Push, watch CI green, wait for Pages, and verify live: `sw.js` VERSION, the
  14 fonts 200, no Google Fonts request, offline installability and the
  corrected docs. Record the actual status.
- Report in Arabic with the code commit SHA, the plan commit SHA, the live
  link, the font measurements and the exact handover list. Then mark Stage 20
  done, fill the outcome, set
  `Next: none — future stages will be added when Albert asks`, commit the plan
  on its own, push, and STOP.

### 20.5 Outcome (2026-12-13)

- Code commit `214d424` (`214d42486f9bc4fe46749c275549f677454acac0`, "Stage 20: self-hosted fonts (14 WOFF2 + 3 OFL, no Google Fonts runtime)") pushed to `main`; live at https://samor123.github.io/english-upgrade/.
- Preflight (all-or-nothing, before any edit): Chrome-UA CSS fetch returned 62 `@font-face` blocks and 14 unique WOFF2 URLs; all 14 downloaded non-empty with `wOF2` signatures totalling 413,776 bytes; three OFL licences fetched non-empty (HTTP 200). Per-file SHA-256: lexend-latin 39680 `b7e7538f59bff1812841d7627f8e49e70fe86438f9f7b397a028c0d05301c874`, lexend-latin-ext 34476 `b5d815d42066da25e5894bdfe47a415e1f79ef436486e3f843b475806d2e613c`, lexend-vietnamese 13840 `aab0b318aab11e9f0bcd21ff9d2b0ff6ad7a3f061a071b53af670d4749d2cba2`, manrope-latin 24532 `8c2def024c1bf31aacf3624ae3c4d701269b4ec3dc765c04830839f0d36b2d9e`, manrope-latin-ext 15160 `2f7335119075b2079f1d882530bbc18728461612bf90743203a74a48f4d9b`, manrope-cyrillic 14352 `447c49583b1b735cc6f566151db1d24354cec41076c55dd98455cfbde9e806c1`, manrope-cyrillic-ext 2588 `3c09135e88bbfcd848e99be137710afbb615a8d9a73c5c48e6cb0245a162af1d`, manrope-greek 9268 `e507c109c31789b33994646b457ee288639324516357250607c9b1398186e069`, manrope-vietnamese 8388 `dbf64d973b3987844df30992c93f47d24ac8935ee8c9b1e320942aeb1b367703`, notosansarabic-arabic 165960 `ce85091f020920b65762b387b194ef59457ea5b25b760f2dcc35240a94bb8669`, notosansarabic-latin 31416 `fed070abc960c5f214fcb02b7b178cdab751ef7facd79a899f571bc21d38b8f`, notosansarabic-latin-ext 16816 `27fe6458d54bcf13a2fe92228dd932ef3de9439267ca214e5c9f6bb02659e614`, notosansarabic-math 22716 `2c7bffd56133bb333f6f23d240ba72ee767aa3e7de67cb71fb83bbb3595ded2b`, notosansarabic-symbols 14584 `090786c8626fb5c50809079ed7fe42eb68b95d1afccffeb86943ec10254a2c`; OFL Lexend 4436 `5da8505887d0fa7fe963445fd58852707fda34adfeb65af25c99d152bab285bd`, Manrope 4387 `58172e0c0fac2cda8a37b348164bb55e44b0e69051e557e92b1d3f6910141f7b`, NotoSansArabic 4382 `07fc70bfeb985cc1a87a8587d0a0c80bab11c86c9dc3fd95b6f0cb332f983e96`. No remote font URL remains (one validator path-normalisation bug found by our own verification — `css/../fonts/` failed the `startswith("fonts/")` check — fixed directly by resolving the CSS-relative URL before comparing, then PASS).
- `fonts/` (new): the 14 WOFF2 files plus the three OFL files, unedited downloads. `index.html`: the two `preconnect` links and the Google Fonts stylesheet removed. `css/styles.css`: 62 `@font-face` blocks prepended (one per source block, exact family/weight/style/unicode-range/display, `src: url("../fonts/<file>") format("woff2")`, no `?v=`). `sw.js`: 14 fonts added to `PRECACHE`; `FONT_CACHE`, its `CURRENT_CACHES` entry, the Google-host branch and the dead `allowOpaque`/opaque branch removed; final `staleWhileRevalidate` call simplified; header already read "local fonts". Shell VERSION bumped only through `bump_version.py`: `2026-12-13.9` → `2026-12-13.10`; all 14 `?v=` equal the new VERSION (`--check` clean). `scripts/validate.py`: new `FONTS_TOTAL_BUDGET = (206888, 827552)` and `check_fonts()` (bidirectional CSS↔disk, referenced↔precache, WOFF2 signature, three OFLs, total-byte budget, no `?v`/remote/`@import`/Google). `AGENTS.md`/`README.md`: `fonts/` structure, families, OFLs, precache and no-third-party-runtime documented; §11 Google sentence now reads local precache; §10 gains the font-check sentence. No lesson, engine, route, hero or audio change.
- `python scripts/validate.py` prints PASS (Reading 7/64/42/28, Audio 7+7, Writing 12/70/120, Grammar 1–4: 8 steps + 10 questions each, 153/151/115/135). `node --check` clean on all 9 engine files + `sw.js`. `git status` showed 7 `M` + `fonts/` only.
- Bite proofs (worktree from HEAD with current files copied in, one mutation each, FAIL→remove worktree→main-tree PASS): remove one font → `referenced font file … is missing`; add unreferenced `.woff2` → `unreferenced font file …`; remove font from PRECACHE → `not in PRECACHE`; remote-URL src → `Google Fonts`; remove OFL → `licence`; corrupt signature → `not a valid WOFF2`; append 500 kB → `outside the budget`; add `?v=` to font URL → `?v=`. All 8 FAIL with the named message.
- Local HTTP (`python -m http.server`, in-app Chromium, zero console errors): all 14 fonts 200 as `font/woff2` with expected bytes; CSS holds 62 blocks referencing exactly the 14 files; `document.fonts.check` true for Lexend, Manrope and Noto Sans Arabic; computed `font-family` uses the local stacks; network shows zero `fonts.googleapis.com`/`fonts.gstatic.com` requests. Detail `#/reading/bounce` renders quiz 4 with the correct title. Offline (server stopped, reload): `#/reading/bounce` renders quiz 4 with the correct title and `Lexend` check true; `#/reading` shows 7 cards; zero errors — page, list, detail and fonts served from the SW caches.
- Lighthouse (in-app): `#/reading` Accessibility 1.0, Best Practices 1.0, SEO 1.0, zero failures (current list baseline 1.0, no new failures). One detail (`#/reading/bounce`) Accessibility 0.96, Best Practices 1.0, SEO 1.0 with `color-contrast` + `label-content-name-mismatch` — accepted/excluded as quiz-related (quiz accessibility explicitly excluded since Stage 19), never suppressed.
- CI run `49175664017` watched green (`validate data`, `check engine JS`, `check sw.js`). Run URL: https://github.com/Samor123/english-upgrade/actions/runs/49175664017.
- Live (after Pages deploy): `/sw.js` serves `2026-12-13.10` with 14 `fonts/` precache entries, no `FONT_CACHE`, no Google host; `/` + `/index.html` carry no Google/preconnect links; `css/styles.css` serves the 62 local blocks; `manifest.webmanifest` serves the four `.10` icon sources; all 14 live fonts return 200 with expected bytes; live `#/reading` shows `document.fonts.check` true for all three families with zero console errors and zero Google requests.

## Stage 21 — Add Reading Lesson 8: Renting a Home (done 2026-12-14)

Albert ordered this stage on 2026-12-14; the main agent added this section and the approved lesson file to the repository at his order, so Albert's only steps are placing the two MP3 files in the repository root (binary files cannot be pushed by the main agent's connector) and pasting the trigger phrase. This stage runs only while the `Next` pointer in Current status names Stage 21; if it does not, STOP and report instead of guessing. The lesson was built and APPROVED before this stage: written as a certified curriculum engineer under the amanah principle, hostile-reviewed by two separate agents specialised in educational systems (both FAIL on first draft), every defect fixed, then final review and approval by the main agent. The passage and dialogue audio were generated in the one approved warm British female voice, speed 92, de-click only, 160 kbps — the same voice and method as Lessons 1–7, one voice for the dialogue too. This stage only places the approved files. Do not write, reword, reformat, or regenerate anything: a one-character difference from an approved file is a failure. Execute only this stage, then update this plan and STOP.

### 21.1 The approved files
Three files are supplied in the repository root with this plan. Verify each SHA-256 before touching anything. If any does not match, STOP and report.
- `reading-lesson-08.json` (13,030 bytes, SHA-256 `98843373da29ba306e8232d1fa631f3171ca49eb7484a71565b7d21f281c867d`) → copy VERBATIM to `js/data/reading/lesson-08.json`. It is the same shape as `lesson-07.json` (`schemaVersion` 1, `id` `renting`, `level` `B2`, 17 vocab items, 6 phrases, 6 dialogue lines, 4 quiz questions, `audioPassage` `js/data/audio/renting-passage.mp3`, `audioDialogue` `js/data/audio/renting-dialogue.mp3`). If the working-tree copy differs only by CRLF line endings, verify the hash from the LF bytes / git blob, as in Stages 9–10; a CRLF-only difference is not a mismatch.
- `renting-passage.mp3` (2,155,757 bytes, SHA-256 `45293d0fc005787e4c8f8d0e32359e23dbeb073dc358de4bd96999f8e74c0831`) → copy VERBATIM to `js/data/audio/renting-passage.mp3`.
- `renting-dialogue.mp3` (739,277 bytes, SHA-256 `79bdfbc24bd378311b670c360f55704a5e2a7b5e286bf65b21b8ec9a36ad18e0`) → copy VERBATIM to `js/data/audio/renting-dialogue.mp3`.
- Verify each copy's SHA-256 equals the value above; if any differs, STOP and report. Delete the three root copies in the same commit, after the verbatim copies are verified.

### 21.2 Index entry
- In `js/data/index.json`, append this entry to `reading.lessons` (after `bounce`, order 7), by byte-level splice preserving every existing byte — indent the block to match the existing entries (6-space brace, 8-space fields) and add the comma after the `bounce` entry; no other byte changes — do not load and re-serialise the file:
```json
{
  "id": "renting",
  "order": 8,
  "level": "B2",
  "tag": "Home & housing",
  "tagClass": "t2",
  "title": "Renting a Home",
  "arTitle": "استئجار منزل",
  "meta": "Reading · Will & going to · 17 words",
  "file": "js/data/reading/lesson-08.json"
}
```
- `tagClass` `t2` already exists in the CSS. Do not change the CSS or the engine. Do not touch the other entries, `speakingFile`, or any other tab. The `tabs.reading.footer` text does not change (it names no lessons).

### 21.3 Validator
- In `scripts/validate.py`, add `"renting": 17` to `READING_VOCAB`, after `"bounce": 16`. Recount the vocab items from the copied `lesson-08.json` yourself; if your count differs from 17, STOP and report. A count is never invented or forced.
- Add three rows to `SIZE_BUDGETS`, measured from the approved files with the standing bounds rule [floor(0.5 × measured), ceil(2 × measured)], placed with their groups (reading lessons with reading lessons, audio with audio, alphabetical inside each group as the table already is):
  - `"js/data/reading/lesson-08.json": (6515, 26060)` (measured 13,030)
  - `"js/data/audio/renting-dialogue.mp3": (369638, 1478554)` (measured 739,277)
  - `"js/data/audio/renting-passage.mp3": (1077878, 4311514)` (measured 2,155,757)
- In the `SIZE_BUDGETS` scope comment, `all 14 MP3s` → `all 16 MP3s`. Confirm the grown `js/data/index.json` still sits inside its existing budget row; if it does not, STOP and report instead of widening the bound silently.
- Run `python scripts/validate.py`. It must print `PASS` and exit with code 0, with the summary line `Reading: 8 lessons · 81 words · 48 phrases · 32 questions`. Publishing is forbidden if it fails.

### 21.4 Factual count updates (shell and docs)
- `index.html` (replacement, shell): hero stats only — `data-stat="reading.lessons"` 7 → 8, `data-stat="reading.words"` 64 → 81, `data-stat="reading.phrases"` 42 → 48, `data-stat="reading.questions"` 28 → 32. Nothing else in `index.html` except the `?v=` bump below. (81 = 64 + 17 words, 48 = 42 + 6 phrases, 32 = 28 + 4 questions; recount from the data files and STOP if your recount differs.)
- `AGENTS.md` and `README.md`: update every factual Reading count mention to the new state — 7 → 8 Reading lessons, 64 → 81 words, 42 → 48 phrases, 28 → 32 questions, `all seven Reading lessons` → `all eight Reading lessons`, 14 → 16 MP3s — wherever each appears, changing nothing else. Search both files for each old number and each old phrase so none is missed; a count that belongs to Writing or Grammar does not change.
- `sw.js`, `manifest.webmanifest`, `index.html` icon links: the shell changed, so bump `VERSION` only through `scripts/bump_version.py` (the Stage 14 single-source rule) and confirm with its `--check` that every `?v=` equals the new `VERSION`. Icons themselves unchanged. Lesson and audio files are cached as opened, never precached, so the precache list does not change unless `AGENTS.md` says otherwise.
- No engine change (the Reading engine renders vocab by iteration and plays each lesson's own `audioPassage`/`audioDialogue` files), no CSS change, no other lesson touched.
- Code commit message: `Stage 21: add Reading Lesson 8 — Renting a Home`. Expected handover entries: `js/data/reading/lesson-08.json`, `js/data/audio/renting-passage.mp3`, `js/data/audio/renting-dialogue.mp3` (all new), `js/data/index.json`, `index.html`, `scripts/validate.py`, `sw.js`, `manifest.webmanifest`, `AGENTS.md`, `README.md` (all replacements), `reading-lesson-08.json`, `renting-passage.mp3`, `renting-dialogue.mp3` (deleted from root), then the plan commit on its own.

### 21.5 Verify, publish, verify live
- SHA-256 of each supplied file matches this plan before copying; each copy matches after copying; the diff of `js/data/index.json` shows insertions only (the comma after `bounce` and the new entry) — no modified or deleted lines anywhere else.
- `python scripts/validate.py` prints PASS with Reading 8 lessons / 81 words / 48 phrases / 32 questions; Writing and Grammar counts unchanged.
- Local HTTP, lesson by lesson as the contract requires: the page serves hero stats 8 / 81 / 48 / 32; the Reading picker shows 8 lessons; Lesson 8 opens and renders passage, 17 words, grammar, phrases, dialogue and quiz; the passage and dialogue play buttons play the recorded MP3 files (not device text-to-speech) and stop on second press; an existing lesson (for example `bounce`) still opens and renders unchanged; the Writing and Grammar tabs still open. `lesson-08.json` parses with `id` `renting` and 17 vocab items; `index.json` has 8 reading entries; `sw.js` serves the new `VERSION` and every `?v=` value matches it.
- Push to `main` and watch the CI run green (branch protection requires `validate`; no red main — if it goes red, fix within this stage's scope and re-push). Then verify live (allowing for the Pages propagation delay): `/` serves stats 8 / 81 / 48 / 32; `js/data/reading/lesson-08.json` returns HTTP 200 with the approved SHA-256; `js/data/audio/renting-passage.mp3` and `js/data/audio/renting-dialogue.mp3` return HTTP 200 with the approved sizes; `js/data/index.json` serves 8 reading entries; `sw.js` serves the new `VERSION`; the three supplied root files return 404.
- Then update this plan as every completed stage does: rename the heading to `## Stage 21 — Add Reading Lesson 8: Renting a Home (done DATE)`, add a `### 21.7 Outcome (DATE)` subsection at the end of the Stage 21 section, after §21.6, recording the code commit SHA, the verification results and the live link, and in Current status replace the `Next: Stage 21` pointer with a Stage 21 done line (date, what changed, code SHA, live link) followed by `Next: none — future stages will be added when Albert asks (see "Future stages").` Commit the plan on its own (message like `Update PLAN.md: mark Stage 21 done`), push, and STOP.

### 21.6 Report
- Report in Arabic: what was done, the code commit SHA, the plan commit SHA, the live link, and an exact handover list naming every file and whether it is new, a replacement, or deleted.

### 21.7 Outcome (2026-12-14)

- Code commit `73d25b9bd9121671b068a6b0914379b5f5267ddc` (`Stage 21: add Reading Lesson 8 — Renting a Home`) pushed to `main`; live at https://samor123.github.io/english-upgrade/.
- Approved-file verification passed: `js/data/reading/lesson-08.json` matched the approved LF-byte SHA-256 `98843373da29ba306e8232d1fa631f3171ca49eb7484a71565b7d21f281c867d` at 13,030 bytes; `renting-passage.mp3` matched `45293d0fc005787e4c8f8d0e32359e23dbeb073dc358de4bd96999f8e74c0831` at 2,155,757 bytes; `renting-dialogue.mp3` matched `79bdfbc24bd378311b670c360f55704a5e2a7b5e286bf65b21b8ec9a36ad18e0` at 739,277 bytes. The supplied root JSON copy was deleted after verification; the two audio files were already present with matching bytes and were renamed into their approved target paths.
- `python scripts/validate.py` passed with Reading 8 lessons / 81 words / 48 phrases / 32 questions, Audio 8 passage + 8 dialogue recordings, Writing 12 / 70 / 120, and Grammar topics 1–4 unchanged. `node --check` passed for all engine files and `sw.js`; `python scripts/bump_version.py --check` passed with `VERSION=2026-12-14`.
- Local HTTP smoke check passed: `/`, `js/data/index.json`, `js/data/reading/lesson-08.json`, both renting MP3s returned 200; the old root lesson path returned 404; the index contained 8 Reading entries; the lesson parsed as `renting` with 17 vocabulary items, 6 phrases and 4 questions; hero stats were 8/81/48/32. Albert also confirmed the lesson was visible on mobile.
- CI run `49298683368` passed all validation jobs: https://github.com/Samor123/english-upgrade/actions/runs/49298683368.
- Live verification passed after Pages propagation: `/` served stats 8/81/48/32; the lesson JSON and both MP3s returned 200 with the approved lesson content and audio sizes; `js/data/index.json` contained 8 Reading entries; `sw.js` served `VERSION=2026-12-14`; `reading-lesson-08.json` returned 404.

## Stage 22 — Lesson 8 at full B2 size + Lessons 9 and 10 (three lessons together) (done 2026-12-15)

Albert ordered this stage on 2026-12-15. After seeing Lesson 8 live he judged it relatively small for B2, approved the B2 size standard now recorded in `AGENTS.md` §9.2 (passage 400–450 words with ideas developing across paragraphs, longer dialogue with negotiation or complication, vocabulary up to 20 chosen by density, quiz stays 4 questions), and ordered Lesson 8 itself rebuilt to that standard. He then chose the titles of Lessons 9 (Money and Saving) and 10 (Complaining and Solving Problems) and ordered all three lessons added together in this one stage, superseding the single-lesson Stage 22 prepared earlier the same day, which was never executed. The main agent added this section and the three approved lesson files to the repository at his order, so Albert's only steps are placing the six MP3 files in the repository root (binary files cannot be pushed by the main agent's connector) and pasting the trigger phrase. This stage runs only while the `Next` pointer in Current status names Stage 22; if it does not, STOP and report instead of guessing. All three lessons were written as a certified curriculum engineer under the amanah principle, hostile-reviewed by two separate agents specialised in educational systems (both FAIL on first draft, every time), every defect fixed, then final review and approval by the main agent. Lesson 8 rebuilt: passage 448 words, dialogue 10 lines with negotiation, 20 vocabulary words, 6 phrases, 4 quiz questions, grammar Will & going to. Lesson 9: passage 445 words, dialogue 10 lines with negotiation, 20 words, 6 phrases, 4 questions, grammar First conditional. Lesson 10: passage 446 words, dialogue 10 lines with escalation, 20 words, 6 phrases, 4 questions, grammar Present perfect continuous. All passage and dialogue audio was generated in the one approved warm British female voice, speed 92, de-click only, 160 kbps — the same voice and method as every Reading lesson, one voice for the dialogues too. This stage only places the approved files and updates the counts they change. Do not write, reword, reformat, or regenerate anything: a one-character difference from an approved file is a failure. Execute only this stage, then update this plan and STOP.

### 22.1 The approved files
Nine files are supplied in the repository root with this plan: the three lesson JSON files (pushed by the main agent) and the six MP3 files (placed by Albert). Verify each SHA-256 before touching anything. If any does not match, STOP and report. If the working-tree copy of a JSON file differs only by CRLF line endings, verify the hash from the LF bytes / git blob, as in Stages 9–10; a CRLF-only difference is not a mismatch.
- `reading-lesson-08.json` (16,093 bytes, SHA-256 `b4bc088c3cb18ae9008903281bf91b2fc27ebd763263f26bb24506fd93941929`) → copy VERBATIM over `js/data/reading/lesson-08.json`, replacing the Stage 21 version. Same `id` `renting`, `level` `B2`, `tagClass` `t2`; now 20 vocab items, 10 dialogue lines, `meta` `Reading · Will & going to · 20 words`, `audioPassage`/`audioDialogue` paths unchanged.
- `reading-lesson-09.json` (15,051 bytes, SHA-256 `17e4a7bcdf0bdbd355e7dbab781da57504eed32e1dc43a3e9fa52ad7a4dc325c`) → copy VERBATIM to `js/data/reading/lesson-09.json` (new file). `id` `money`, `level` `B2`, `tagClass` `t3`, 20 vocab items, 10 dialogue lines, `meta` `Reading · First conditional · 20 words`, audio paths `js/data/audio/money-passage.mp3` and `js/data/audio/money-dialogue.mp3`.
- `reading-lesson-10.json` (15,047 bytes, SHA-256 `20b74fbe5114221aebd31cd20d91508f8f9f1aa0e444d65b81f6d839d75cc648`) → copy VERBATIM to `js/data/reading/lesson-10.json` (new file). `id` `problems`, `level` `B2`, `tagClass` `t1`, 20 vocab items, 10 dialogue lines, `meta` `Reading · Present perfect continuous · 20 words`, audio paths `js/data/audio/problems-passage.mp3` and `js/data/audio/problems-dialogue.mp3`.
- `renting-passage.mp3` (3,747,475 bytes, SHA-256 `1b195b5fb939a4d57238e0d8abfec9aecd986615a72264c4b55980fdb80bd3e0`) → copy VERBATIM over `js/data/audio/renting-passage.mp3`.
- `renting-dialogue.mp3` (1,417,555 bytes, SHA-256 `ffcad1ed90e68a9a6a5f2435665d84b0158b5eae4de30324451d97cb59106f98`) → copy VERBATIM over `js/data/audio/renting-dialogue.mp3`.
- `money-passage.mp3` (3,823,315 bytes, SHA-256 `506b5d327a689afc1e4c6a299d52bec2fea8ce6af892b66b9369618c630dd411`) → copy VERBATIM to `js/data/audio/money-passage.mp3` (new file).
- `money-dialogue.mp3` (1,157,875 bytes, SHA-256 `34e0a478382ecd84ea0e29d8d592fbc0c5a95c3df4fbbc43cd26b0c12bb1304f`) → copy VERBATIM to `js/data/audio/money-dialogue.mp3` (new file).
- `problems-passage.mp3` (3,786,835 bytes, SHA-256 `1a31569f357251c8b73e13e13740622146e700563b318678a7fd8b224b184e4c`) → copy VERBATIM to `js/data/audio/problems-passage.mp3` (new file).
- `problems-dialogue.mp3` (1,280,275 bytes, SHA-256 `4623249f12cd2f92c94e377de0ef322521fe0b2865ade4b18d4cede9bc064935`) → copy VERBATIM to `js/data/audio/problems-dialogue.mp3` (new file).
- Verify each copy's SHA-256 equals the value above; if any differs, STOP and report. Delete the nine root copies in the same commit, after the verbatim copies are verified.

### 22.2 Index entries
- In `js/data/index.json`, by byte-level splice preserving every other byte — do not load and re-serialise the file:
  - Change only the `renting` entry's `meta` from `Reading · Will & going to · 17 words` to `Reading · Will & going to · 20 words`.
  - Append the `money` entry immediately after the `renting` entry, then the `problems` entry immediately after `money`, each formatted exactly like the existing entries (same indentation and key order): `id` `money`, `order` 9, `level` `B2`, `tag` `Money & saving`, `tagClass` `t3`, `title` `Money and Saving`, `arTitle` `المال والادخار`, `meta` `Reading · First conditional · 20 words`, `file` `js/data/reading/lesson-09.json`; then `id` `problems`, `order` 10, `level` `B2`, `tag` `Everyday problems`, `tagClass` `t1`, `title` `Complaining and Solving Problems`, `arTitle` `الشكوى وحل المشكلات`, `meta` `Reading · Present perfect continuous · 20 words`, `file` `js/data/reading/lesson-10.json`.
- No other entry, tab, or footer changes. The Reading footer names no lessons and does not change.

### 22.3 Validator
- In `scripts/validate.py`, change `READING_VOCAB` `"renting": 17` → `"renting": 20`, and add `"money": 20` and `"problems": 20` after it, in lesson order. Recount the vocab items from each copied lesson file yourself; if any count differs from 20, STOP and report. A count is never invented or forced.
- Update three `SIZE_BUDGETS` rows and add six, all with the standing bounds rule [floor(0.5 × measured), ceil(2 × measured)] — lawful growth updates its own row with recount proof:
  - `"js/data/reading/lesson-08.json": (8046, 32186)` (measured 16,093; was `(6515, 26060)`)
  - `"js/data/audio/renting-dialogue.mp3": (708777, 2835110)` (measured 1,417,555; was `(369638, 1478554)`)
  - `"js/data/audio/renting-passage.mp3": (1873737, 7494950)` (measured 3,747,475; was `(1077878, 4311514)`)
  - `"js/data/reading/lesson-09.json": (7525, 30102)` (measured 15,051; new row)
  - `"js/data/reading/lesson-10.json": (7523, 30094)` (measured 15,047; new row)
  - `"js/data/audio/money-dialogue.mp3": (578937, 2315750)` (measured 1,157,875; new row)
  - `"js/data/audio/money-passage.mp3": (1911657, 7646630)` (measured 3,823,315; new row)
  - `"js/data/audio/problems-dialogue.mp3": (640137, 2560550)` (measured 1,280,275; new row)
  - `"js/data/audio/problems-passage.mp3": (1893417, 7573670)` (measured 3,786,835; new row)
- In the `SIZE_BUDGETS` comment, change `all 16 MP3s` to `all 20 MP3s`, changing nothing else in the comment.
- Run `python scripts/validate.py`. It must print `PASS` and exit with code 0, with the summary line `Reading: 10 lessons · 124 words · 60 phrases · 40 questions`. Publishing is forbidden if it fails.

### 22.4 Factual count updates (shell and docs)
- `index.html` (replacement, shell): hero stats `data-stat="reading.lessons"` 8 → 10, `data-stat="reading.words"` 81 → 124 (124 = 64 + 20 + 20 + 20 words), `data-stat="reading.phrases"` 48 → 60, `data-stat="reading.questions"` 32 → 40. Recount from the data files and STOP if your recount differs. Nothing else in `index.html` except the `?v=` bump below.
- `AGENTS.md` and `README.md`: update every factual Reading count mention to the new totals (10 lessons, 124 words, 60 phrases, 40 questions) and any mention of Lesson 8 having 17 words to 20, wherever each appears, changing nothing else. Search both files for the old numbers so none is missed; a number that belongs to Writing, Grammar, or another lesson does not change. The B2 size standard in `AGENTS.md` §9.2 does not change.
- `sw.js`, `manifest.webmanifest`, `index.html` icon links: the shell changed, so bump `VERSION` only through `scripts/bump_version.py` (the Stage 14 single-source rule) and confirm with its `--check` that every `?v=` equals the new `VERSION`. Icons themselves unchanged; lesson and audio files are cached as opened, never precached, so the precache list does not change unless `AGENTS.md` says otherwise.
- No engine change, no CSS change, no other lesson touched.
- Code commit message: `Stage 22: Lesson 8 at full B2 size + Lessons 9 and 10`. Expected handover entries: `js/data/reading/lesson-08.json`, `js/data/audio/renting-passage.mp3`, `js/data/audio/renting-dialogue.mp3`, `js/data/index.json`, `index.html`, `scripts/validate.py`, `sw.js`, `manifest.webmanifest`, `AGENTS.md`, `README.md` (all replacements), `js/data/reading/lesson-09.json`, `js/data/reading/lesson-10.json`, `js/data/audio/money-passage.mp3`, `js/data/audio/money-dialogue.mp3`, `js/data/audio/problems-passage.mp3`, `js/data/audio/problems-dialogue.mp3` (all new), the nine supplied root files (deleted from root), then the plan commit on its own.

### 22.5 Verify, publish, verify live
- SHA-256 of each supplied file matches this plan before copying; each copy matches after copying; the diff of `js/data/index.json` shows exactly the `renting` meta line changed and the two appended entries — no other modified, inserted, or deleted lines.
- `python scripts/validate.py` prints PASS with Reading 10 lessons / 124 words / 60 phrases / 40 questions; Writing and Grammar counts unchanged.
- Local HTTP, lesson by lesson as the contract requires: the page serves hero stats 10 / 124 / 60 / 40; the Reading picker shows 10 lessons; Lesson 8 opens and renders the 448-word passage, 20 words, grammar, phrases, the 10-line dialogue and quiz; Lesson 9 opens and renders the 445-word passage, 20 words, grammar, phrases, the 10-line dialogue and quiz; Lesson 10 opens and renders the 446-word passage, 20 words, grammar, phrases, the 10-line dialogue and quiz; for each of the three lessons the passage and dialogue play buttons play the recorded MP3 files (not device text-to-speech) and stop on second press; an existing lesson (for example `bounce`) still opens and renders unchanged; the Writing and Grammar tabs still open. `lesson-08.json`, `lesson-09.json` and `lesson-10.json` parse with `id` `renting`, `money` and `problems` and 20 vocab items each; `index.json` serves the three `20 words` metas; `sw.js` serves the new `VERSION` and every `?v=` value matches it.
- Push to `main` and watch the CI run green (branch protection requires `validate`; no red main — if it goes red, fix within this stage's scope and re-push). Then verify live (allowing for the Pages propagation delay): `/` serves stats 10 / 124 / 60 / 40; `js/data/reading/lesson-08.json`, `lesson-09.json` and `lesson-10.json` return HTTP 200 with the approved SHA-256 values; the six MP3 files under `js/data/audio/` return HTTP 200 with the approved sizes; `js/data/index.json` serves the three `20 words` metas; `sw.js` serves the new `VERSION`; the nine supplied root files return 404.
- Then update this plan as every completed stage does: rename the heading to `## Stage 22 — Lesson 8 at full B2 size + Lessons 9 and 10 (three lessons together) (done DATE)`, add a `### 22.7 Outcome (DATE)` subsection at the end of the Stage 22 section, after §22.6, recording the code commit SHA, the verification results and the live link, and in Current status replace the `Next: Stage 22` pointer with a Stage 22 done line (date, what changed, code SHA, live link) followed by `Next: none — future stages will be added when Albert asks (see "Future stages").` Commit the plan on its own (message like `Update PLAN.md: mark Stage 22 done`), push, and STOP.

### 22.6 Report
- Report in Arabic: what was done, the code commit SHA, the plan commit SHA, the live link, and an exact handover list naming every file and whether it is new, a replacement, or deleted.

### 22.7 Outcome (2026-12-15)

- Code commit `282f6af32b9aa876205db1131df97121527ad1a8` (`Stage 22: Lesson 8 at full B2 size + Lessons 9 and 10`) pushed to `main`; live at https://samor123.github.io/english-upgrade/.
- Approved-file verification passed for all three lesson JSON files and all six Reading MP3 files. `python scripts/validate.py` passed with Reading 10 lessons / 124 words / 60 phrases / 40 questions, Audio 10 passage + 10 dialogue recordings, Writing 12 / 70 / 120, and Grammar topics 1–4 unchanged. `node --check` passed for all nine engine files and `sw.js`; `python scripts/bump_version.py --check` passed with `VERSION=2026-12-15`.
- Local HTTP smoke verification passed for the shell, `index.json`, Lessons 8–10, all six MP3 files and `sw.js`; the three lessons parsed as `renting`, `money` and `problems`, each with 20 vocabulary items, 10 dialogue lines and 4 questions. The nine supplied root paths returned 404. The required GUI browser check was unavailable because browser access to localhost was blocked; Albert explicitly authorised publishing on that basis.
- CI run `49525219747` passed. Live verification passed: the page served stats 10/124/60/40; the three lesson JSON files and six MP3 files returned 200 with the approved SHA-256 values; `js/data/index.json` contained 10 Reading entries with the three `20 words` metas; `sw.js` served `VERSION=2026-12-15`; all nine supplied root paths returned 404.

## Stage 23 — Add Reading Lesson 11: My Vision for PNN's Future (done 2026-12-16)

Albert ordered this stage on 2026-12-16. He supplied the vision-statement text himself, revised it, and ordered the lesson built on the revised text in full, verbatim — a deliberate exception to the B2 passage-size standard in `AGENTS.md` §9.2 (this passage is 919 words), made after the length and public-page points were raised with him. The main agent added this section and the approved lesson file to the repository at his order, so Albert's only steps are placing the two MP3 files in the repository root (binary files cannot be pushed by the main agent's connector) and pasting the trigger phrase. This stage runs only while the `Next` pointer in Current status names Stage 23; if it does not, STOP and report instead of guessing. The lesson was written as a certified curriculum engineer under the amanah principle, hostile-reviewed by two separate agents specialised in educational systems (both FAIL on first draft), every defect fixed, then final review and approval by the main agent. Passage 919 words (Albert's text verbatim, only highlighting, bold headings and bullet lead-ins added), dialogue 10 lines, 20 vocabulary words, 6 phrases, 4 quiz questions, grammar Rather than. Passage and dialogue audio were generated in the one approved warm British female voice, speed 92, de-click only, 160 kbps — the same voice and method as every Reading lesson, one voice for the dialogue too. This stage only places the approved files and updates the counts they change. Do not write, reword, reformat, or regenerate anything: a one-character difference from an approved file is a failure, and the passage text in particular must remain exactly as supplied. Execute only this stage, then update this plan and STOP.

### 23.1 The approved files
Three files are supplied in the repository root with this plan: the lesson JSON file (pushed by the main agent) and the two MP3 files (placed by Albert). Verify each SHA-256 before touching anything. If any does not match, STOP and report. If the working-tree copy of the JSON file differs only by CRLF line endings, verify the hash from the LF bytes / git blob, as in Stages 9–10; a CRLF-only difference is not a mismatch.
- `reading-lesson-11.json` (20,369 bytes, SHA-256 `05ea4ae493f40afe40789f1ee24554762b8c789cb6e6f095b0a93f459f0e65b8`) → copy VERBATIM to `js/data/reading/lesson-11.json` (new file). `id` `vision`, `level` `B2`, `tagClass` `t2`, 20 vocab items, 10 dialogue lines, `meta` `Reading · Rather than · 20 words`, audio paths `js/data/audio/vision-passage.mp3` and `js/data/audio/vision-dialogue.mp3`.
- `vision-passage.mp3` (9,033,235 bytes, SHA-256 `8b05dc05a68899d83b87454185fb49cbcf8870b124dc89ba2b7ed4ef9a45eee0`) → copy VERBATIM to `js/data/audio/vision-passage.mp3` (new file).
- `vision-dialogue.mp3` (1,454,995 bytes, SHA-256 `84c311329641bb223a93f419adde8496e571a2fb5cc4c9b388c27b8b1970d6bc`) → copy VERBATIM to `js/data/audio/vision-dialogue.mp3` (new file).
- Verify each copy's SHA-256 equals the value above; if any differs, STOP and report. Delete the three root copies in the same commit, after the verbatim copies are verified.

### 23.2 Index entry
- In `js/data/index.json`, by byte-level splice preserving every other byte — do not load and re-serialise the file: append the `vision` entry immediately after the `problems` entry, formatted exactly like the existing entries (same indentation and key order): `id` `vision`, `order` 11, `level` `B2`, `tag` `Work & community`, `tagClass` `t2`, `title` `My Vision for PNN's Future`, `arTitle` `رؤيتي لمستقبل PNN`, `meta` `Reading · Rather than · 20 words`, `file` `js/data/reading/lesson-11.json`.
- No other entry, tab, or footer changes. The Reading footer names no lessons and does not change.

### 23.3 Validator
- In `scripts/validate.py`, add `"vision": 20` to `READING_VOCAB` after `"problems": 20`, in lesson order. Recount the vocab items from the copied lesson file yourself; if your count differs from 20, STOP and report. A count is never invented or forced.
- Add three `SIZE_BUDGETS` rows with the standing bounds rule [floor(0.5 × measured), ceil(2 × measured)]:
  - `"js/data/reading/lesson-11.json": (10184, 40738)` (measured 20,369; new row)
  - `"js/data/audio/vision-dialogue.mp3": (727497, 2909990)` (measured 1,454,995; new row)
  - `"js/data/audio/vision-passage.mp3": (4516617, 18066470)` (measured 9,033,235; new row)
- In the `SIZE_BUDGETS` comment, change `all 20 MP3s` to `all 22 MP3s`, changing nothing else in the comment.
- Run `python scripts/validate.py`. It must print `PASS` and exit with code 0, with the summary line `Reading: 11 lessons · 144 words · 66 phrases · 44 questions`. Publishing is forbidden if it fails.

### 23.4 Factual count updates (shell and docs)
- `index.html` (replacement, shell): hero stats `data-stat="reading.lessons"` 10 → 11, `data-stat="reading.words"` 124 → 144, `data-stat="reading.phrases"` 60 → 66, `data-stat="reading.questions"` 40 → 44. Recount from the data files and STOP if your recount differs. Nothing else in `index.html` except the `?v=` bump below.
- `AGENTS.md` and `README.md`: update every factual Reading count mention to the new totals (11 lessons, 144 words, 66 phrases, 44 questions) wherever each appears, changing nothing else. Search both files for the old numbers so none is missed; a number that belongs to Writing, Grammar, or another lesson does not change. The B2 size standard in `AGENTS.md` §9.2 does not change; Lesson 11 is Albert's deliberate exception to it, recorded in this plan, not a new standard.
- `sw.js`, `manifest.webmanifest`, `index.html` icon links: the shell changed, so bump `VERSION` only through `scripts/bump_version.py` (the Stage 14 single-source rule) and confirm with its `--check` that every `?v=` equals the new `VERSION`. Icons themselves unchanged; lesson and audio files are cached as opened, never precached, so the precache list does not change unless `AGENTS.md` says otherwise.
- No engine change, no CSS change, no other lesson touched.
- Code commit message: `Stage 23: Add Reading Lesson 11 (My Vision for PNN's Future)`. Expected handover entries: `js/data/index.json`, `index.html`, `scripts/validate.py`, `sw.js`, `manifest.webmanifest`, `AGENTS.md`, `README.md` (all replacements), `js/data/reading/lesson-11.json`, `js/data/audio/vision-passage.mp3`, `js/data/audio/vision-dialogue.mp3` (all new), the three supplied root files (deleted from root), then the plan commit on its own.

### 23.5 Verify, publish, verify live
- SHA-256 of each supplied file matches this plan before copying; each copy matches after copying; the diff of `js/data/index.json` shows exactly the one appended entry — no other modified, inserted, or deleted lines.
- `python scripts/validate.py` prints PASS with Reading 11 lessons / 144 words / 66 phrases / 44 questions; Writing and Grammar counts unchanged.
- Local HTTP, lesson by lesson as the contract requires: the page serves hero stats 11 / 144 / 66 / 44; the Reading picker shows 11 lessons; Lesson 11 opens and renders the full passage with its four sections, 20 words, grammar, phrases, the 10-line dialogue and quiz; the passage and dialogue play buttons play the recorded MP3 files (not device text-to-speech) and stop on second press; an existing lesson (for example `problems`) still opens and renders unchanged; the Writing and Grammar tabs still open. `lesson-11.json` parses with `id` `vision` and 20 vocab items; `index.json` serves the `20 words` meta; `sw.js` serves the new `VERSION` and every `?v=` value matches it.
- Push to `main` and watch the CI run green (branch protection requires `validate`; no red main — if it goes red, fix within this stage's scope and re-push). Then verify live (allowing for the Pages propagation delay): `/` serves stats 11 / 144 / 66 / 44; `js/data/reading/lesson-11.json` returns HTTP 200 with the approved SHA-256; the two MP3 files under `js/data/audio/` return HTTP 200 with the approved sizes; `js/data/index.json` serves the `20 words` meta; `sw.js` serves the new `VERSION`; the three supplied root files return 404.
- Then update this plan as every completed stage does: rename the heading to `## Stage 23 — Add Reading Lesson 11: My Vision for PNN's Future (done DATE)`, add a `### 23.7 Outcome (DATE)` subsection at the end of the Stage 23 section, after §23.6, recording the code commit SHA, the verification results and the live link, and in Current status replace the `Next: Stage 23` pointer with a Stage 23 done line (date, what changed, code SHA, live link) followed by `Next: none — future stages will be added when Albert asks (see "Future stages").` Commit the plan on its own (message like `Update PLAN.md: mark Stage 23 done`), push, and STOP.

### 23.6 Report
- Report in Arabic: what was done, the code commit SHA, the plan commit SHA, the live link, and an exact handover list naming every file and whether it is new, a replacement, or deleted.

### 23.7 Outcome (2026-12-16)

- Code commit `e2b1a09` (`e2b1a09186449b9cc6668e694f1525dcf407813a`, "Stage 23: Add Reading Lesson 11 (My Vision for PNN's Future)") pushed to `main`; live at https://samor123.github.io/english-upgrade/.
- Approved-file verification passed before copying: `reading-lesson-11.json` LF bytes (20,369 bytes) SHA-256 `05ea4ae493f40afe40789f1ee24554762b8c789cb6e6f095b0a93f459f0e65b8` (working-tree CRLF copy 20,748 bytes differs by line endings only, as in Stages 9–10); `vision-passage.mp3` (9,033,235 bytes) SHA-256 `8b05dc05a68899d83b87454185fb49cbcf8870b124dc89ba2b7ed4ef9a45eee0`; `vision-dialogue.mp3` (1,454,995 bytes) SHA-256 `84c311329641bb223a93f419adde8496e571a2fb5cc4c9b388c27b8b1970d6bc`. Deviation recorded: Albert placed the two MP3s directly in their final paths (`js/data/audio/vision-passage.mp3`, `js/data/audio/vision-dialogue.mp3`, untracked) rather than the repository root, so there were no root MP3 copies to delete; their bytes already matched the approved hashes, and the stage added them as new files. The root `reading-lesson-11.json` was deleted in the same commit after the verbatim copy was verified (git records a rename with 100% similarity).
- Vocab recount from the copied `lesson-11.json`: 20 items, matching the new `READING_VOCAB["vision"]` row; phrases 6, quiz 4, dialogue 10 lines. `js/data/index.json` diff shows exactly the one appended `vision` entry (11 insertions, 0 deletions) with `meta` `Reading · Rather than · 20 words`.
- `python scripts/validate.py` prints PASS with Reading 11 lessons / 144 words / 66 phrases / 44 questions; Audio 11 passage + 11 dialogue; Writing 12 / 70 / 120; Grammar topics 1–4 unchanged (153/151/115/135). `node --check` clean on all 9 engine files + `sw.js`; `python scripts/bump_version.py --check` clean with `VERSION=2026-12-16`.
- Shell `VERSION` bumped only through the script: `2026-12-15` → `2026-12-16`; all 14 discovered `?v=` (7 sw.js + 4 manifest + 3 index.html) equal the new `VERSION`. No engine, CSS, lesson-content or audio change beyond the addition.
- Local HTTP (in-repo server, real HTTP requests): `/` serves hero stats 11/144/66/44; `index.json` serves 11 reading entries ending in `vision`; `lesson-11.json` parses with `id` `vision`, 20 vocab, 6 phrases, 10-line dialogue, 4 questions and both audio paths; both MP3s return 200 with valid MP3 signatures; `problems` still parses unchanged; Writing lesson 2 and Grammar topic 4 parse; `sw.js` serves the new `VERSION` with all `?v=` matching. A GUI browser smoke was unavailable in this environment (no browser tool); the HTTP + JSON assertions above are the verification evidence, and the same detail renders live.
- CI run `49794136481` watched green (`validate data`, `check engine JS`, `check sw.js` all pass). Run URL: https://github.com/Samor123/english-upgrade/actions/runs/49794136481.
- Live (Pages deployed, verified immediately): `/` serves stats 11/144/66/44; `js/data/reading/lesson-11.json` returns 200 with the approved SHA-256; both MP3s return 200 with approved sizes and SHAs; `js/data/index.json` serves 11 entries with the `20 words` meta; `sw.js` serves `2026-12-16`; `reading-lesson-11.json` in the root returns 404.

## Stage 24 — Replace Reading Lesson 11 with the committee-final text

Albert ordered this stage on 2026-12-16. After Stage 23 added Lesson 11, he finalised his vision statement for the PNN committee, kept the final English text in his Drive folder "PNN Vision 2029 — رؤية PNN 2029", and ordered the lesson rebuilt on that final text and the live lesson replaced. The rebuilt lesson was written as a certified curriculum engineer under the amanah principle, hostile-reviewed by two separate agents specialised in educational systems (both FAIL on first draft), every defect fixed, then final review and approval by the main agent, including a word-for-word check of the passage against Albert's final text. Passage 848 words (his text verbatim, only highlighting, bold headings and bullet lead-ins added — the same deliberate exception to the B2 passage-size standard in `AGENTS.md` §9.2 as Stage 23), dialogue 10 lines, 20 vocabulary words, 6 phrases, 4 quiz questions, grammar Rather than. Passage and dialogue audio were regenerated in the one approved warm British female voice, speed 92, de-click only, 160 kbps. This stage only replaces the three approved files and updates the size budgets they change: counts, hero stats, index entry and meta are unchanged (11 lessons, 144 words, 66 phrases, 44 questions). Do not write, reword, reformat, or regenerate anything: a one-character difference from an approved file is a failure, and the passage text in particular must remain exactly as supplied. This stage runs only while the `Next` pointer in Current status names Stage 24; if it does not, STOP and report instead of guessing. Execute only this stage, then update this plan and STOP.

### 24.1 The approved files
Three files are supplied in the repository root with this plan: the lesson JSON file (pushed by the main agent) and the two MP3 files (placed by Albert). Verify each SHA-256 before touching anything. If any does not match, STOP and report. If the working-tree copy of the JSON file differs only by CRLF line endings, verify the hash from the LF bytes / git blob, as in Stages 9–10; a CRLF-only difference is not a mismatch.
- `reading-lesson-11.json` (19,952 bytes, SHA-256 `3f82605be1b9708acc77bce174f4aec792417c0d04ef27b74fd4eaa92543edf1`) → copy VERBATIM over `js/data/reading/lesson-11.json` (replacement). `id` `vision`, `level` `B2`, `tagClass` `t2`, 20 vocab items, 10 dialogue lines, `meta` `Reading · Rather than · 20 words`, audio paths unchanged.
- `vision-passage.mp3` (8,853,235 bytes, SHA-256 `ca27ea344935e429f7775957c33ef2fdff66c781a945b2a116ba81a7495fc128`) → copy VERBATIM over `js/data/audio/vision-passage.mp3` (replacement).
- `vision-dialogue.mp3` (1,328,275 bytes, SHA-256 `074fb4c75f09064a6cb64e8e346a90a1fd035280410742b9306a671b3c8df711`) → copy VERBATIM over `js/data/audio/vision-dialogue.mp3` (replacement).
- Verify each copy's SHA-256 equals the value above; if any differs, STOP and report. Delete the three root copies in the same commit, after the verbatim copies are verified.
- `js/data/index.json` does not change: the `vision` entry, its meta and every other entry stay exactly as they are.

### 24.2 Validator
- In `scripts/validate.py`, update exactly three `SIZE_BUDGETS` rows to the standing bounds rule [floor(0.5 × measured), ceil(2 × measured)]:
  - `"js/data/reading/lesson-11.json": (10184, 40738)` → `(9976, 39904)` (measured 19,952)
  - `"js/data/audio/vision-dialogue.mp3": (727497, 2909990)` → `(664137, 2656550)` (measured 1,328,275)
  - `"js/data/audio/vision-passage.mp3": (4516617, 18066470)` → `(4426617, 17706470)` (measured 8,853,235)
- `READING_VOCAB` does not change (`"vision": 20` stands; recount the vocab items from the copied lesson file yourself and STOP if your count differs from 20). The MP3 count comment does not change (still 22 MP3s). No other validator change.
- Run `python scripts/validate.py`. It must print `PASS` and exit with code 0, with the summary line `Reading: 11 lessons · 144 words · 66 phrases · 44 questions`. Publishing is forbidden if it fails.

### 24.3 Version bump
- The lesson and audio content changed at unchanged paths, so bump `VERSION` only through `scripts/bump_version.py` (the Stage 14 single-source rule) so returning learners receive the new lesson and audio instead of cached copies, and confirm with its `--check` that every `?v=` equals the new `VERSION`. Nothing else in `index.html`, `sw.js` or `manifest.webmanifest` changes. No engine change, no CSS change, no other lesson touched, no count changes anywhere.
- Code commit message: `Stage 24: Replace Reading Lesson 11 with the committee-final text`. Expected handover entries: `js/data/reading/lesson-11.json`, `js/data/audio/vision-passage.mp3`, `js/data/audio/vision-dialogue.mp3`, `scripts/validate.py`, `sw.js`, `manifest.webmanifest`, `index.html` (all replacements), the three supplied root files (deleted from root), then the plan commit on its own.

### 24.4 Verify, publish, verify live
- SHA-256 of each supplied file matches this plan before copying; each copy matches after copying.
- `python scripts/validate.py` prints PASS with Reading 11 lessons / 144 words / 66 phrases / 44 questions; Writing and Grammar counts unchanged.
- Local HTTP, lesson by lesson as the contract requires: the page serves hero stats 11 / 144 / 66 / 44; the Reading picker shows 11 lessons; Lesson 11 opens and renders the committee-final passage (refugees, asylum seekers and homeless people; advisory services 10am to 1pm; in-kind assistance; integration in practice), 20 words, grammar, phrases, the 10-line dialogue and quiz; the passage and dialogue play buttons play the new recorded MP3 files (not device text-to-speech) and stop on second press; an existing lesson (for example `problems`) still opens and renders unchanged; the Writing and Grammar tabs still open. `lesson-11.json` parses with `id` `vision` and 20 vocab items; `sw.js` serves the new `VERSION` and every `?v=` value matches it.
- Push to `main` and watch the CI run green (branch protection requires `validate`; no red main — if it goes red, fix within this stage's scope and re-push). Then verify live (allowing for the Pages propagation delay): `/` serves stats 11 / 144 / 66 / 44; `js/data/reading/lesson-11.json` returns HTTP 200 with the approved SHA-256; the two MP3 files under `js/data/audio/` return HTTP 200 with the approved sizes; `sw.js` serves the new `VERSION`; the three supplied root files return 404.
- Then update this plan as every completed stage does: rename the heading to `## Stage 24 — Replace Reading Lesson 11 with the committee-final text (done DATE)`, add a `### 24.6 Outcome (DATE)` subsection at the end of the Stage 24 section, after §24.5, recording the code commit SHA, the verification results and the live link, and in Current status replace the `Next: Stage 24` pointer with a Stage 24 done line (date, what changed, code SHA, live link) followed by `Next: none — future stages will be added when Albert asks (see "Future stages").` Commit the plan on its own (message like `Update PLAN.md: mark Stage 24 done`), push, and STOP.

### 24.5 Report
- Report in Arabic: what was done, the code commit SHA, the plan commit SHA, the live link, and an exact handover list naming every file and whether it is new, a replacement, or deleted.
