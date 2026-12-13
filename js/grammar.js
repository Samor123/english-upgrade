(function(EU) {
  "use strict";

  /* ============ GRAMMAR ============ */
  function grammarEntry(n) {
    if (!EU.state.index) return null;
    return EU.state.index.grammar.lessons.filter(function (e) { return e.number === n; })[0] || null;
  }

  function renderGrammarPicker() {
    var picker = EU.el("grammarPicker");
    if (!picker || !EU.state.index) return;
    picker.innerHTML = EU.state.index.grammar.lessons.map(function (e, idx) {
      return '<button type="button" class="lesson-card" aria-pressed="' + (idx === 0 ? "true" : "false") + '" data-glesson="' + e.number + '">' +
        '<span class="tag ' + e.tagClass + '">' + e.tag + "</span>\n" +
        "<h3>" + e.title + "</h3>\n<p>" + e.description + "</p>\n" +
        '<div class="meta">' + e.meta + "</div>\n</button>";
    }).join("\n");
    picker.querySelectorAll(".lesson-card[data-glesson]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        window.location.hash = "#/grammar/" + parseInt(btn.getAttribute("data-glesson"), 10);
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
    EU.stopPlayback();
    var token = ++EU.state.grammarToken;
    var lesson = EU.state.grammar[n];
    if (!lesson) {
      try {
        lesson = await EU.getJSON(entry.file);
      } catch (err) {
        EU.showError(err, "grammar");
        return;
      }
      EU.state.grammar[n] = lesson;
    }
    if (token !== EU.state.grammarToken) return;
    EU.state.grammarLesson = n;
    markGrammarSelection(n);
    renderGrammarLesson(lesson);
    if (scroll && EU.state.tab === "grammar") EU.scrollToId("grammar-lesson-" + n);
  }

  function renderGrammarLesson(lesson) {
    var root = EU.el("grammarRoot");
    if (!root) return;
    var html = '<h2 class="section-title lesson-start" id="grammar-lesson-' + lesson.number + '" tabindex="-1">' + lesson.heading + "</h2>\n" +
      '<p class="section-sub">' + lesson.subtitle + "</p>\n" +
      '<section class="panel">' + lesson.overview + "</section>\n" +
      lesson.steps.map(function (s) { return '<section class="panel">' + s.html + "</section>"; }).join("\n") + "\n" +
      '<section class="panel">' + lesson.summary + "</section>\n" +
      EU.renderQuizPanel(lesson.id, lesson.quiz);
    root.innerHTML = html;
    EU.wireQuiz(root, lesson.id, lesson.quiz.questions, lesson.quiz.note);
  }

  EU.grammarEntry = grammarEntry;
  EU.renderGrammarPicker = renderGrammarPicker;
  EU.markGrammarSelection = markGrammarSelection;
  EU.selectGrammarLesson = selectGrammarLesson;
  EU.renderGrammarLesson = renderGrammarLesson;
})(window.EU);
