(function(EU) {
  "use strict";

  /* ============ READING ============ */
  function renderReadingPicker() {
    var picker = EU.el("lessonPicker");
    if (!picker || !EU.state.index) return;
    picker.innerHTML = EU.state.index.reading.lessons.map(function (L, idx) {
      return '<button type="button" class="lesson-card" aria-pressed="' + (idx === 0 ? "true" : "false") + '">' +
        '<span class="tag ' + L.tagClass + '">' + L.tag + "</span>" +
        "<h3>" + L.title + ' <span class="lvl-badge">' + L.level + "</span></h3>" +
        '<p lang="ar" dir="rtl" style="text-align:right">' + L.arTitle + "</p>" +
        '<div class="meta">' + L.meta + "</div>" +
        "</button>";
    }).join("");
    picker.querySelectorAll(".lesson-card").forEach(function (card, idx) {
      var entry = EU.state.index.reading.lessons[idx];
      card.addEventListener("click", function () {
        if (entry) window.location.hash = "#/reading/" + entry.id;
      });
    });
  }

  function readingEntry(idx) {
    if (!EU.state.index) return null;
    return EU.state.index.reading.lessons[idx] || null;
  }

  async function selectReadingLesson(idx, scroll) {
    var entry = readingEntry(idx);
    if (!entry) return;
    EU.stopPlayback();
    var picker = EU.el("lessonPicker");
    if (picker) {
      picker.querySelectorAll(".lesson-card").forEach(function (card, i) {
        card.setAttribute("aria-pressed", i === idx ? "true" : "false");
      });
    }
    var token = ++EU.state.readingToken;
    var lesson = EU.state.readingLessons[idx];
    if (!lesson) {
      try {
        lesson = await EU.getJSON(entry.file);
      } catch (err) {
        if (token !== EU.state.readingToken) return;
        EU.showError(err, "reading");
        return;
      }
      EU.state.readingLessons[idx] = lesson;
    }
    if (token !== EU.state.readingToken) return;
    EU.state.readingLesson = idx;
    renderReadingLesson(lesson);
    if (scroll && EU.state.tab === "reading") EU.scrollToId("lessonRoot");
  }

  function renderReadingLesson(L) {
    var root = EU.el("lessonRoot");
    if (!root) return;
    var html = "";

    /* Reading passage */
    html += '<section class="panel"><div class="panel-head"><div><h2 id="reading-lesson" tabindex="-1">📖 Reading — ' + L.passageTitle + '</h2>' +
      '<p class="sub">' + L.passageSub + ' Press listen and follow the text with your eyes.</p></div>' +
      '<button class="listen-btn" type="button"' + (L.audioPassage ? ' data-audio="' + EU.escAttr(L.audioPassage) + '"' : '') + ' data-speak="' + EU.escAttr(L.passage.map(EU.stripTags).join(" ")) + '">🔊 Listen</button></div>' +
      '<div class="passage">' + L.passage.map(function (p) { return "<p>" + p + "</p>"; }).join("") + "</div>" +
      '<div class="check"><b>Check yourself:</b><p>' + L.checkQ + '</p><p style="margin-top:8px"><b style="display:inline">Answer:</b> ' + L.checkA + "</p></div></section>";

    /* Vocabulary */
    html += '<section class="panel"><div class="panel-head"><div><h2>Vocabulary in context</h2>' +
      '<p class="sub">Every word below appears in the reading above — that is how words stick. <span lang="ar" dir="rtl">كل كلمة هنا وردت في النص أعلاه.</span></p></div></div><div class="vocab-grid">';
    L.vocab.forEach(function (v) {
      html += '<div class="word"><div class="wrow"><div><span class="w">' + v.w + '</span> <span class="pos">' + v.pos + "</span></div>" +
        '<button class="icon-btn" type="button" aria-label="Listen to ' + EU.escAttr(v.w) + '" data-speak="' + EU.escAttr(v.w + ". " + EU.stripTags(v.ex)) + '">🔊</button></div>' +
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
        '<button class="icon-btn" type="button" aria-label="Listen" data-speak="' + EU.escAttr(p.en) + '">🔊</button></div>';
    });
    html += "</div></section>";

    /* Dialogue */
    html += '<section class="panel"><div class="panel-head"><div><h2>Dialogue</h2><p class="sub">' + L.dialogueTitle + "</p></div>" +
      '<button class="listen-btn secondary" type="button"' + (L.audioDialogue ? ' data-audio="' + EU.escAttr(L.audioDialogue) + '"' : '') + ' data-speak="' + EU.escAttr(L.dialogue.map(function (t) { return t.text; }).join(" ")) + '">🔊 Play all</button></div><div class="dialogue">';
    L.dialogue.forEach(function (t) {
      html += '<div class="turn"><div class="avatar ' + t.cls + '">' + t.init + '</div><div class="bubble"><div class="who">' + t.who + '</div><p>' + t.text + "</p></div>" +
        '<button class="icon-btn" type="button" aria-label="Listen to this line" data-speak="' + EU.escAttr(t.text) + '">🔊</button></div>';
    });
    html += '</div><div class="check"><b>Your speaking task:</b><p>' + L.speakPrompt + "</p></div></section>";

    /* Quiz */
    html += EU.renderQuizPanel(L.id, {
      title: "Test yourself",
      subtitle: "Four questions. You get the answer and the reason immediately.",
      questions: L.quiz
    }, true);

    root.innerHTML = html;
    EU.wireQuiz(root, L.id, L.quiz, null);
  }

  function renderSpeakGrid() {
    var grid = EU.el("speakGrid");
    if (!grid || !EU.state.speaking) return;
    grid.innerHTML = EU.state.speaking.speakingToolkit.map(function (c) {
      return '<div class="speak-card"><h3>' + c.title + "</h3><p>" + c.description + "</p>" +
        '<div class="prompt">' + c.prompt + "</div>" +
        '<button class="listen-btn" type="button" data-speak="' + EU.escAttr(c.speech) + '">🔊 Listen &amp; repeat</button></div>';
    }).join("");
  }

  function renderChallenges() {
    var box = EU.el("challenges");
    if (!box || !EU.state.speaking) return;
    box.innerHTML = EU.state.speaking.challenges.map(function (c) {
      return '<section class="challenge"><h2>' + c.title + "</h2>\n<p>" + c.intro + "</p>\n<ol>\n" +
        c.days.map(function (d) { return "<li><b>" + d.label + "</b> " + d.text + "</li>"; }).join("\n") +
        "\n</ol></section>";
    }).join("\n");
  }

  EU.renderReadingPicker = renderReadingPicker;
  EU.readingEntry = readingEntry;
  EU.selectReadingLesson = selectReadingLesson;
  EU.renderReadingLesson = renderReadingLesson;
  EU.renderSpeakGrid = renderSpeakGrid;
  EU.renderChallenges = renderChallenges;
})(window.EU);
