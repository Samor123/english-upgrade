/* ==========================================================================
   English Upgrade — generic lesson engine
   The engine contains no lesson content. Everything that belongs to a lesson
   lives in js/data/*.json and is rendered here.
   ========================================================================== */
(function () {
  "use strict";

  var DATA_ROOT = "js/data/";
  var state = {
    index: null,
    tab: null,
    speaking: null,
    readingLessons: {},
    grammar: {},
    writing: {},
    readingLesson: 0,
    writingLesson: 1,
    grammarLesson: 1,
    readingToken: 0,
    writingToken: 0,
    grammarToken: 0
  };
  var cache = {};

  function el(id) { return document.getElementById(id); }

  function getJSON(url) {
    if (!cache[url]) {
      cache[url] = fetch(url, { cache: "no-cache" }).then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status + " for " + url);
        return res.json();
      }).catch(function (err) {
        delete cache[url];
        throw err;
      });
    }
    return cache[url];
  }

  function escAttr(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function stripTags(html) {
    var d = document.createElement("div");
    d.innerHTML = html;
    return d.textContent || "";
  }

  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function scrollToId(id) {
    var target = document.getElementById(id);
    if (!target) return;
    target.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
  }

  /* ============ PLAYBACK (recorded audio first, speech synthesis fallback) ============
     A listen button carries data-speak (always) and, for the Reading passage
     and the Reading dialogue, data-audio (the lesson's recorded MP3, wired
     from the data). Pressing a button plays its sound; pressing the same
     button again stops it. Starting any sound stops the previous one. */
  var audioEl = null;
  var audioFallback = null;
  var audioToken = -1;
  var currentBtn = null;
  var playToken = 0;

  function ensureAudio() {
    if (!audioEl) {
      audioEl = new Audio();
      audioEl.preload = "none";
      audioEl.addEventListener("ended", function () {
        if (audioToken === playToken) resetPlaying();
      });
      audioEl.addEventListener("error", function () {
        if (audioToken !== playToken) return;
        var text = audioFallback;
        audioFallback = null;
        if (text) speakText(text, currentBtn, playToken);
        else resetPlaying();
      });
    }
    return audioEl;
  }

  function markPlaying(btn) {
    currentBtn = btn;
    if (!btn.getAttribute("data-label")) btn.setAttribute("data-label", btn.innerHTML);
    btn.classList.add("playing");
    btn.setAttribute("aria-pressed", "true");
    btn.innerHTML = btn.classList.contains("icon-btn") ? "⏹" : "⏹ Stop";
    var aria = btn.getAttribute("aria-label");
    if (aria && aria.indexOf("(stop)") === -1) btn.setAttribute("aria-label", aria + " (stop)");
  }

  function resetPlaying() {
    if (!currentBtn) return;
    currentBtn.classList.remove("playing");
    currentBtn.setAttribute("aria-pressed", "false");
    var label = currentBtn.getAttribute("data-label");
    if (label !== null) currentBtn.innerHTML = label;
    var aria = currentBtn.getAttribute("aria-label");
    if (aria) currentBtn.setAttribute("aria-label", aria.replace(/ \(stop\)$/, ""));
    currentBtn = null;
  }

  function stopPlayback() {
    playToken++;
    audioFallback = null;
    if (audioEl) {
      try { audioEl.pause(); } catch (e) { /* never block the page */ }
    }
    try {
      if (window.speechSynthesis) speechSynthesis.cancel();
    } catch (e) { /* speech is an enhancement, never a blocker */ }
    resetPlaying();
  }

  function speakText(text, btn, token) {
    try {
      var u = new SpeechSynthesisUtterance(text);
      u.lang = "en-GB";
      u.rate = 0.92;
      var voices = window.speechSynthesis ? speechSynthesis.getVoices() : [];
      for (var i = 0; i < voices.length; i++) {
        if (voices[i].lang && voices[i].lang.indexOf("en-GB") === 0) {
          u.voice = voices[i];
          break;
        }
      }
      u.onend = u.onerror = function () {
        if (token === playToken) resetPlaying();
      };
      speechSynthesis.cancel();
      speechSynthesis.speak(u);
    } catch (e) {
      if (token === playToken) resetPlaying();
    }
  }

  function playRecording(url, fallbackText, btn, token) {
    try {
      var a = ensureAudio();
      audioToken = token;
      audioFallback = fallbackText || null;
      a.src = url;
      var played = a.play();
      if (played && played.catch) played.catch(function () {
        audioFallback = null;
        if (token !== playToken) return;
        if (fallbackText) speakText(fallbackText, btn, token);
        else resetPlaying();
      });
    } catch (e) {
      if (fallbackText) speakText(fallbackText, btn, token);
      else resetPlaying();
    }
  }

  if (window.speechSynthesis) {
    speechSynthesis.onvoiceschanged = function () {};
  }

  /* One delegated listener covers every listen button, including the buttons
     stored inside the Writing and Grammar lesson HTML. */
  document.addEventListener("click", function (e) {
    var btn = e.target && e.target.closest ? e.target.closest("[data-audio],[data-speak]") : null;
    if (!btn) return;
    if (btn === currentBtn) {
      stopPlayback();
      return;
    }
    stopPlayback();
    var token = playToken;
    var url = btn.getAttribute("data-audio");
    var text = btn.getAttribute("data-speak") || "";
    markPlaying(btn);
    if (url) playRecording(url, text, btn, token);
    else if (text) speakText(text, btn, token);
    else resetPlaying();
  });

  /* ============ READING ============ */
  var READY_BADGE =
    '<span class="ready-badge" role="img" aria-label="Ready" title="Ready">' +
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
    '<path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"/><line x1="16" y1="8" x2="2" y2="22"/><line x1="17.5" y1="15" x2="9" y2="15"/>' +
    "</svg></span>";

  function renderReadingPicker() {
    var picker = el("lessonPicker");
    if (!picker || !state.index) return;
    picker.innerHTML = state.index.reading.lessons.map(function (L, idx) {
      return '<button type="button" class="lesson-card" aria-pressed="' + (idx === 0 ? "true" : "false") + '">' +
        '<span class="tag ' + L.tagClass + '">' + L.tag + "</span>" +
        "<h3>" + L.title + ' <span class="lvl-badge">' + L.level + "</span></h3>" +
        '<p lang="ar" dir="rtl" style="text-align:right">' + L.arTitle + "</p>" +
        '<div class="meta">' + L.meta + "</div>" +
        "</button>";
    }).join("");
    picker.querySelectorAll(".lesson-card").forEach(function (card, idx) {
      card.addEventListener("click", function () { selectReadingLesson(idx, true); });
    });
  }

  function readingEntry(idx) {
    if (!state.index) return null;
    return state.index.reading.lessons[idx] || null;
  }

  async function selectReadingLesson(idx, scroll) {
    var entry = readingEntry(idx);
    if (!entry) return;
    stopPlayback();
    var picker = el("lessonPicker");
    if (picker) {
      picker.querySelectorAll(".lesson-card").forEach(function (card, i) {
        card.setAttribute("aria-pressed", i === idx ? "true" : "false");
      });
    }
    var token = ++state.readingToken;
    var lesson = state.readingLessons[idx];
    if (!lesson) {
      try {
        lesson = await getJSON(entry.file);
      } catch (err) {
        if (token !== state.readingToken) return;
        showError(err, "reading");
        return;
      }
      state.readingLessons[idx] = lesson;
    }
    if (token !== state.readingToken) return;
    state.readingLesson = idx;
    renderReadingLesson(lesson);
    if (scroll && state.tab === "reading") scrollToId("lessonRoot");
  }

  function renderReadingLesson(L) {
    var root = el("lessonRoot");
    if (!root) return;
    var html = "";

    /* Reading passage */
    html += '<section class="panel"><div class="panel-head"><div><h2>📖 Reading — ' + L.passageTitle + '</h2>' +
      '<p class="sub">' + L.passageSub + ' Press listen and follow the text with your eyes.</p></div>' +
      '<button class="listen-btn" type="button"' + (L.audioPassage ? ' data-audio="' + escAttr(L.audioPassage) + '"' : '') + ' data-speak="' + escAttr(L.passage.map(stripTags).join(" ")) + '">🔊 Listen</button></div>' +
      '<div class="passage">' + L.passage.map(function (p) { return "<p>" + p + "</p>"; }).join("") + "</div>" +
      '<div class="check"><b>Check yourself:</b><p>' + L.checkQ + '</p><p style="margin-top:8px"><b style="display:inline">Answer:</b> ' + L.checkA + "</p></div></section>";

    /* Vocabulary */
    html += '<section class="panel"><div class="panel-head"><div><h2>Vocabulary in context</h2>' +
      '<p class="sub">Every word below appears in the reading above — that is how words stick. <span lang="ar" dir="rtl">كل كلمة هنا وردت في النص أعلاه.</span></p></div></div><div class="vocab-grid">';
    L.vocab.forEach(function (v) {
      html += '<div class="word"><div class="wrow"><div><span class="w">' + v.w + '</span> <span class="pos">' + v.pos + "</span></div>" +
        '<button class="icon-btn" type="button" aria-label="Listen to ' + escAttr(v.w) + '" data-speak="' + escAttr(v.w + ". " + stripTags(v.ex)) + '">🔊</button></div>' +
        '<p class="def">' + v.def + '</p><p class="ar" lang="ar" dir="rtl" style="text-align:right">' + v.ar + "</p>" +
        '<p class="ex">' + v.ex + "</p></div>";
    });
    html += "</div></section>";

    /* Grammar focus */
    html += '<section class="panel"><div class="panel-head"><div><h2>Grammar focus</h2><p class="sub">' + L.grammarTitle + "</p></div></div>" +
      '<p style="margin-top:0">' + L.grammarIntro + "</p>";
    L.grammar.forEach(function (g) {
      html += '<div class="grammar-rule"><h3>' + g.h + "</h3><p>" + g.p + "</p>" +
        g.ex.map(function (e) { return '<div class="exline">' + e + "</div>"; }).join("") + "</div>";
    });
    html += '<table class="compare"><thead><tr>' + L.compare.head.map(function (h) { return "<th>" + h + "</th>"; }).join("") +
      "</tr></thead><tbody>" + L.compare.rows.map(function (r) {
        return "<tr>" + r.map(function (c) { return "<td>" + c + "</td>"; }).join("") + "</tr>";
      }).join("") + "</tbody></table></section>";

    /* Phrases */
    html += '<section class="panel"><div class="panel-head"><div><h2>Phrases for real conversations</h2>' +
      '<p class="sub">Say each one aloud after listening. <span lang="ar" dir="rtl">قل كل عبارة بصوت مرتفع بعد الاستماع.</span></p></div></div><div class="phrase-list">';
    L.phrases.forEach(function (p) {
      html += '<div class="phrase"><div><div class="en">' + p.en + '</div><div class="ar2" lang="ar" dir="rtl">' + p.ar + "</div></div>" +
        '<button class="icon-btn" type="button" aria-label="Listen" data-speak="' + escAttr(p.en) + '">🔊</button></div>';
    });
    html += "</div></section>";

    /* Dialogue */
    html += '<section class="panel"><div class="panel-head"><div><h2>Dialogue</h2><p class="sub">' + L.dialogueTitle + "</p></div>" +
      '<button class="listen-btn secondary" type="button"' + (L.audioDialogue ? ' data-audio="' + escAttr(L.audioDialogue) + '"' : '') + ' data-speak="' + escAttr(L.dialogue.map(function (t) { return t.text; }).join(" ")) + '">🔊 Play all</button></div><div class="dialogue">';
    L.dialogue.forEach(function (t) {
      html += '<div class="turn"><div class="avatar ' + t.cls + '">' + t.init + '</div><div class="bubble"><div class="who">' + t.who + '</div><p>' + t.text + "</p></div>" +
        '<button class="icon-btn" type="button" aria-label="Listen to this line" data-speak="' + escAttr(t.text) + '">🔊</button></div>';
    });
    html += '</div><div class="check"><b>Your speaking task:</b><p>' + L.speakPrompt + "</p></div></section>";

    /* Quiz */
    html += renderQuizPanel(L.id, {
      title: "Test yourself",
      subtitle: "Four questions. You get the answer and the reason immediately.",
      questions: L.quiz
    }, true);

    root.innerHTML = html;
    wireQuiz(root, L.id, L.quiz, null);
  }

  function renderSpeakGrid() {
    var grid = el("speakGrid");
    if (!grid || !state.speaking) return;
    grid.innerHTML = state.speaking.speakingToolkit.map(function (c) {
      return '<div class="speak-card"><h3>' + c.title + "</h3><p>" + c.description + "</p>" +
        '<div class="prompt">' + c.prompt + "</div>" +
        '<button class="listen-btn" type="button" data-speak="' + escAttr(c.speech) + '">🔊 Listen &amp; repeat</button></div>';
    }).join("");
  }

  function renderChallenges() {
    var box = el("challenges");
    if (!box || !state.speaking) return;
    box.innerHTML = state.speaking.challenges.map(function (c) {
      return '<section class="challenge"><h2>' + c.title + "</h2>\n<p>" + c.intro + "</p>\n<ol>\n" +
        c.days.map(function (d) { return "<li><b>" + d.label + "</b> " + d.text + "</li>"; }).join("\n") +
        "\n</ol></section>";
    }).join("\n");
  }

  /* ============ WRITING ============ */
  function writingEntry(n) {
    if (!state.index) return null;
    return state.index.writing.lessons.filter(function (e) { return e.number === n; })[0] || null;
  }

  function renderWritingRoadmap() {
    var box = el("writingRoadmap");
    if (!box || !state.index) return;
    var html = "";
    state.index.writing.phases.forEach(function (phase) {
      html += '<h3 class="phase-title"><span>' + phase.label + "</span> — " + phase.title + '</h3>\n<div class="lessons">';
      phase.lessons.forEach(function (n) {
        var e = writingEntry(n);
        if (!e) return;
        html += '<div class="lesson-card lesson-nav" role="button" tabindex="0" data-target="writing-lesson-' + n + '" aria-pressed="false">' +
          '<span class="tag ' + e.roadmapTagClass + '">' + e.roadmapTag + "</span>" + (e.ready ? READY_BADGE : "") + "\n" +
          "<h3>" + e.roadmapTitle + "</h3>\n<p>" + e.roadmapDescription + "</p>\n" +
          '<div class="meta">' + e.roadmapMeta + "</div>\n</div>";
      });
      html += "</div>";
    });
    box.innerHTML = html;
    box.querySelectorAll(".lesson-card[data-target]").forEach(function (card) {
      function go() {
        var m = /^writing-lesson-(\d+)$/.exec(card.getAttribute("data-target") || "");
        if (!m) return;
        selectWritingLesson(parseInt(m[1], 10), true);
      }
      card.addEventListener("click", go);
      card.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          go();
        }
      });
    });
  }

  function renderWritingPicker() {
    var picker = el("writingPicker");
    if (!picker || !state.index) return;
    picker.innerHTML = state.index.writing.lessons.map(function (e) {
      return '<button type="button" class="lesson-card" aria-pressed="false" data-wlesson="' + e.number + '">' +
        '<span class="tag ' + e.pickerTagClass + '">' + e.pickerTag + "</span>" + (e.ready ? READY_BADGE : "") + "\n" +
        "<h3>" + e.pickerTitle + "</h3>\n<p>" + e.pickerDescription + "</p>\n" +
        '<div class="meta">' + e.pickerMeta + "</div>\n</button>";
    }).join("\n");
    picker.querySelectorAll(".lesson-card[data-wlesson]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        selectWritingLesson(parseInt(btn.getAttribute("data-wlesson"), 10), true);
      });
    });
  }

  function markWritingSelection(n) {
    document.querySelectorAll("#writingPicker .lesson-card[data-wlesson]").forEach(function (b) {
      b.setAttribute("aria-pressed", parseInt(b.getAttribute("data-wlesson"), 10) === n ? "true" : "false");
    });
    document.querySelectorAll("#writingView .lesson-card[data-target]").forEach(function (card) {
      card.setAttribute("aria-pressed", card.getAttribute("data-target") === "writing-lesson-" + n ? "true" : "false");
    });
  }

  async function selectWritingLesson(n, scroll) {
    var entry = writingEntry(n);
    if (!entry) return;
    stopPlayback();
    var token = ++state.writingToken;
    var lesson = state.writing[n];
    if (!lesson) {
      try {
        lesson = await getJSON(entry.file);
      } catch (err) {
        showError(err, "writing");
        return;
      }
      state.writing[n] = lesson;
    }
    if (token !== state.writingToken) return;
    state.writingLesson = n;
    markWritingSelection(n);
    renderWritingLesson(lesson);
    if (scroll && state.tab === "writing") scrollToId("writing-lesson-" + n);
  }

  function renderWritingLesson(lesson) {
    var root = el("writingRoot");
    if (!root) return;
    var html = '<div id="writing-block-' + lesson.number + '">' +
      '<h2 class="section-title lesson-start" id="writing-lesson-' + lesson.number + '">' + lesson.heading + "</h2>\n" +
      '<p class="section-sub">' + lesson.subtitle + "</p>\n" +
      '<section class="panel">' + lesson.overview + "</section>\n" +
      lesson.steps.map(function (s) { return '<section class="panel">' + s.html + "</section>"; }).join("\n") + "\n" +
      (lesson.summary ? '<div class="correct-box">' + lesson.summary + "</div>\n" : "") +
      '<section class="panel">' + lesson.task.html + "</section>\n" +
      renderQuizPanel(lesson.id, lesson.quiz) +
      "</div>";
    root.innerHTML = html;
    if (lesson.number === 2) stylePunctuation();
    wireQuiz(root, lesson.id, lesson.quiz.questions, lesson.quiz.note);
  }

  /* Writing Lesson 2 only: wrap a punctuation mark in a .pm span (slightly
     larger, bold, accent colour) ONLY where the mark is introduced as the
     subject. Ported unchanged from the original page; it changes presentation,
     never wording. */
  function stylePunctuation() {
    var root = document.getElementById("writing-block-2");
    if (!root) return;
    var targets = [];
    var i, j, k, f;
    var cells = root.querySelectorAll("table.compare tbody td:first-child");
    for (i = 0; i < cells.length; i++) targets.push(cells[i]);
    var panels = root.querySelectorAll(".panel");
    for (j = 0; j < panels.length; j++) {
      if (!panels[j].querySelector(".step-badge")) continue;
      var kids = panels[j].children;
      for (k = 0; k < kids.length; k++) { if (kids[k].tagName === "H2") targets.push(kids[k]); }
      var subs = panels[j].querySelectorAll(".grammar-rule > h3");
      for (k = 0; k < subs.length; k++) targets.push(subs[k]);
    }
    var formulas = root.querySelectorAll(".formula");
    for (f = 0; f < formulas.length; f++) targets.push(formulas[f]);

    var chars = ".?!,;:'\"/()[]\u2014\u2013-\u201C\u201D\u2018\u2019\u2026";
    var test = new RegExp("[" + chars.replace(/[-\\\]^]/g, "\\$&") + "]");
    var re = /(\.\.\.|\u2026|[.?!,;:'"\/()\[\]\u2014\u2013-\u201C\u201D\u2018\u2019])/g;
    targets.forEach(function (target) {
      var walker = document.createTreeWalker(target, NodeFilter.SHOW_TEXT, {
        acceptNode: function (node) {
          if (!node.nodeValue || !test.test(node.nodeValue)) return NodeFilter.FILTER_REJECT;
          var parent = node.parentElement;
          if (!parent || parent.closest("button")) return NodeFilter.FILTER_REJECT;
          return NodeFilter.FILTER_ACCEPT;
        }
      });
      var nodes = [], n;
      while ((n = walker.nextNode())) nodes.push(n);
      nodes.forEach(function (node) {
        var text = node.nodeValue, frag = document.createDocumentFragment(), last = 0, m;
        re.lastIndex = 0;
        while ((m = re.exec(text)) !== null) {
          if (m.index > last) frag.appendChild(document.createTextNode(text.slice(last, m.index)));
          var sp = document.createElement("span");
          sp.className = "pm";
          sp.textContent = m[0];
          frag.appendChild(sp);
          last = m.index + m[0].length;
        }
        if (last < text.length) frag.appendChild(document.createTextNode(text.slice(last)));
        if (node.parentNode) node.parentNode.replaceChild(frag, node);
      });
    });
  }

  /* ============ GRAMMAR ============ */
  function grammarEntry(n) {
    if (!state.index) return null;
    return state.index.grammar.lessons.filter(function (e) { return e.number === n; })[0] || null;
  }

  function renderGrammarPicker() {
    var picker = el("grammarPicker");
    if (!picker || !state.index) return;
    picker.innerHTML = state.index.grammar.lessons.map(function (e, idx) {
      return '<button type="button" class="lesson-card" aria-pressed="' + (idx === 0 ? "true" : "false") + '" data-glesson="' + e.number + '">' +
        '<span class="tag ' + e.tagClass + '">' + e.tag + "</span>\n" +
        "<h3>" + e.title + "</h3>\n<p>" + e.description + "</p>\n" +
        '<div class="meta">' + e.meta + "</div>\n</button>";
    }).join("\n");
    picker.querySelectorAll(".lesson-card[data-glesson]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        selectGrammarLesson(parseInt(btn.getAttribute("data-glesson"), 10), true);
      });
    });
  }

  function markGrammarSelection(n) {
    document.querySelectorAll("#grammarPicker .lesson-card[data-glesson]").forEach(function (b) {
      b.setAttribute("aria-pressed", parseInt(b.getAttribute("data-glesson"), 10) === n ? "true" : "false");
    });
  }

  async function selectGrammarLesson(n, scroll) {
    var entry = grammarEntry(n);
    if (!entry) return;
    stopPlayback();
    var token = ++state.grammarToken;
    var lesson = state.grammar[n];
    if (!lesson) {
      try {
        lesson = await getJSON(entry.file);
      } catch (err) {
        showError(err, "grammar");
        return;
      }
      state.grammar[n] = lesson;
    }
    if (token !== state.grammarToken) return;
    state.grammarLesson = n;
    markGrammarSelection(n);
    renderGrammarLesson(lesson);
    if (scroll && state.tab === "grammar") scrollToId("grammar-lesson-" + n);
  }

  function renderGrammarLesson(lesson) {
    var root = el("grammarRoot");
    if (!root) return;
    var html = '<h2 class="section-title lesson-start" id="grammar-lesson-' + lesson.number + '">' + lesson.heading + "</h2>\n" +
      '<p class="section-sub">' + lesson.subtitle + "</p>\n" +
      '<section class="panel">' + lesson.overview + "</section>\n" +
      lesson.steps.map(function (s) { return '<section class="panel">' + s.html + "</section>"; }).join("\n") + "\n" +
      '<section class="panel">' + lesson.summary + "</section>\n" +
      renderQuizPanel(lesson.id, lesson.quiz);
    root.innerHTML = html;
    wireQuiz(root, lesson.id, lesson.quiz.questions, lesson.quiz.note);
  }

  /* ============ QUIZ (shared by all three tabs) ============ */
  function renderQuizPanel(lessonId, quiz, tight) {
    var sep = tight ? "" : "\n";
    return '<section class="panel"><div class="panel-head"><div><h2>' + quiz.title + "</h2>" +
      '<p class="sub">' + quiz.subtitle + "</p></div></div>" + sep +
      '<div id="quiz-' + lessonId + '"></div>' + sep +
      '<div class="scorebar"><span>Your score: <b id="score-' + lessonId + '">0 / ' + quiz.questions.length + "</b></span>" +
      '<button class="reset-btn" type="button" id="reset-' + lessonId + '">↺ Try the quiz again</button></div></section>';
  }

  function wireQuiz(root, lessonId, questions, defaultNote) {
    var quizEl = document.getElementById("quiz-" + lessonId);
    var scoreEl = document.getElementById("score-" + lessonId);
    var resetEl = document.getElementById("reset-" + lessonId);
    if (!quizEl || !scoreEl || !resetEl) return;
    var score = { answered: 0, correct: 0 };

    function build() {
      score = { answered: 0, correct: 0 };
      var html = "";
      questions.forEach(function (q, qi) {
        var note = q.qar
          ? '<p class="qar" lang="ar" dir="rtl" style="text-align:right">' + q.qar + "</p>"
          : (defaultNote ? '<p class="qar">' + defaultNote + "</p>" : "");
        html += '<div class="q" data-q="' + qi + '"><p class="qtext">' + (qi + 1) + ". " + q.q + "</p>" + note +
          '<div class="opts">' + q.opts.map(function (o, oi) {
            return '<button class="opt" type="button" data-oi="' + oi + '">' + o + "</button>";
          }).join("") + "</div>" +
          '<div class="explain" id="ex-' + lessonId + "-" + qi + '">' + q.why + "</div></div>";
      });
      quizEl.innerHTML = html;
      scoreEl.textContent = "0 / " + questions.length;
      quizEl.querySelectorAll(".q").forEach(function (qEl) {
        var qi = parseInt(qEl.getAttribute("data-q"), 10);
        var q = questions[qi];
        qEl.querySelectorAll(".opt").forEach(function (opt) {
          opt.addEventListener("click", function () {
            var oi = parseInt(opt.getAttribute("data-oi"), 10);
            qEl.querySelectorAll(".opt").forEach(function (o) { o.disabled = true; });
            qEl.querySelectorAll(".opt")[q.a].classList.add("correct");
            score.answered++;
            if (oi === q.a) score.correct++;
            else opt.classList.add("wrong");
            var explain = document.getElementById("ex-" + lessonId + "-" + qi);
            if (explain) explain.classList.add("show");
            scoreEl.textContent = score.correct + " / " + questions.length +
              (score.answered === questions.length
                ? (score.correct === questions.length ? " — perfect! 🎉" : " — finished")
                : "");
          });
        });
      });
    }

    resetEl.addEventListener("click", build);
    build();
  }

  /* ============ TABS ============ */
  function setPressed(id, value) {
    var b = el(id);
    if (b) b.setAttribute("aria-pressed", value ? "true" : "false");
  }

  function showError(err, tab) {
    if (window.console && console.error) console.error(err);
    var root = el(tab === "writing" ? "writingRoot" : tab === "grammar" ? "grammarRoot" : "lessonRoot");
    if (root) {
      root.innerHTML = '<p class="section-sub">The lesson data could not be loaded. Please check your connection and try again.</p>';
    }
  }

  async function showReading() {
    if (!state.speaking) state.speaking = await getJSON(state.index.reading.speakingFile);
    renderReadingPicker();
    renderSpeakGrid();
    renderChallenges();
    await selectReadingLesson(0, false);
  }

  async function showWriting() {
    renderWritingRoadmap();
    renderWritingPicker();
    await selectWritingLesson(1, false);
  }

  async function showGrammar() {
    renderGrammarPicker();
    await selectGrammarLesson(1, false);
  }

  async function activateTab(tab, initial) {
    if (!initial && state.tab === tab) return;
    state.tab = tab;
    setPressed("lvlReading", tab === "reading");
    setPressed("lvlWriting", tab === "writing");
    setPressed("lvlGrammar", tab === "grammar");
    var main = el("mainLevelView");
    var grammar = el("grammarView");
    var writing = el("writingView");
    if (main) main.classList.toggle("hidden", tab !== "reading");
    if (grammar) grammar.classList.toggle("hidden", tab !== "grammar");
    if (writing) writing.classList.toggle("hidden", tab !== "writing");
    if (state.index && state.index.tabs[tab] && el("pageFooter")) {
      el("pageFooter").textContent = state.index.tabs[tab].footer;
    }
    if (!initial) window.scrollTo({ top: 0, behavior: "smooth" });
    try {
      if (tab === "reading") await showReading();
      else if (tab === "writing") await showWriting();
      else await showGrammar();
    } catch (err) {
      showError(err, tab);
    }
  }

  function bindTabs() {
    var pairs = [["lvlReading", "reading"], ["lvlWriting", "writing"], ["lvlGrammar", "grammar"]];
    pairs.forEach(function (pair) {
      var btn = el(pair[0]);
      if (btn) btn.addEventListener("click", function () { activateTab(pair[1], false); });
    });
  }

  /* ============ BACK TO LESSONS (floating button) ============ */
  var PICKER_FOR_TAB = { reading: "lessonPicker", writing: "writingPicker", grammar: "grammarPicker" };

  function updateToPicker() {
    var btn = el("toPicker");
    if (!btn) return;
    btn.classList.toggle("show", window.scrollY > 500);
  }

  function bindToPicker() {
    var btn = el("toPicker");
    if (!btn) return;
    btn.addEventListener("click", function () {
      scrollToId(PICKER_FOR_TAB[state.tab] || "lessonPicker");
    });
    var ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      (window.requestAnimationFrame || function (fn) { fn(); })(function () {
        ticking = false;
        updateToPicker();
      });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    updateToPicker();
  }

  /* ============ INSTALLABLE APP (PWA) ============ */
  function registerServiceWorker() {
    if (!("serviceWorker" in navigator) || location.protocol === "file:") return;
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("./sw.js", { updateViaCache: "none" })
        .catch(function (err) {
          if (window.console && console.warn) console.warn("Service worker registration failed:", err);
        });
    });
  }

  async function init() {
    bindTabs();
    bindToPicker();
    try {
      state.index = await getJSON(DATA_ROOT + "index.json");
      await activateTab("reading", true);
    } catch (err) {
      showError(err, "reading");
    }
  }

  registerServiceWorker();
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
