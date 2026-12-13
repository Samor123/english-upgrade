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
    picker.innerHTML = EU.state.index.grammar.lessons.map(function (e) {
      return '<button type="button" class="lesson-card" data-glesson="' + e.number + '" data-lesson-id="' + EU.escAttr(e.id) + '">' +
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

  async function selectGrammarLesson(n, scroll) {
    var entry = grammarEntry(n);
    if (!entry) return false;
    EU.stopPlayback();
    var token = ++EU.state.grammarToken;
    var lesson = EU.state.grammar[n];
    if (!lesson) {
      try {
        lesson = await EU.getJSON(entry.file);
      } catch (err) {
        if (token !== EU.state.grammarToken) return false;
        EU.showError(err, "grammar");
        return false;
      }
      EU.state.grammar[n] = lesson;
    }
    if (token !== EU.state.grammarToken) return false;
    EU.state.grammarLesson = n;
    renderGrammarLesson(lesson);
    if (scroll && EU.state.tab === "grammar") EU.scrollToId("grammar-lesson-" + n);
    return true;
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
    try { if (EU.progressOpen) EU.progressOpen("grammar", lesson.id, "#/grammar/" + lesson.number); } catch (e) {}
  }

  EU.grammarEntry = grammarEntry;
  EU.renderGrammarPicker = renderGrammarPicker;
  EU.selectGrammarLesson = selectGrammarLesson;
  EU.renderGrammarLesson = renderGrammarLesson;
})(window.EU);
