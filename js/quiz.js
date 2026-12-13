(function(EU) {
  "use strict";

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
    var stored = null;
    try { stored = EU.progressQuiz ? EU.progressQuiz(lessonId) : null; } catch (e) { stored = null; }
    if (stored) {
      if (typeof stored.total !== "number" || stored.total !== questions.length || !Array.isArray(stored.answers) || stored.answers.length !== stored.total) {
        try { if (EU.progressClearQuiz) EU.progressClearQuiz(lessonId); } catch (e) {}
        stored = null;
      }
    }
    var answers = [];
    var i;
    if (stored) {
      for (i = 0; i < questions.length; i++) answers.push(stored.answers[i] === undefined ? null : stored.answers[i]);
    } else {
      for (i = 0; i < questions.length; i++) answers.push(null);
    }
    var score = { answered: 0, correct: 0 };

    function save() {
      try {
        if (EU.progressSaveQuiz) EU.progressSaveQuiz(lessonId, { answers: answers.slice(), total: questions.length, updated: Date.now() });
      } catch (e) {}
    }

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
        var a = answers[qi];
        if (typeof a === "number" && Math.floor(a) === a && a >= 0 && a < q.opts.length) {
          qEl.querySelectorAll(".opt").forEach(function (o) { o.disabled = true; });
          qEl.querySelectorAll(".opt")[q.a].classList.add("correct");
          score.answered++;
          if (a === q.a) score.correct++;
          else {
            var wrongBtn = qEl.querySelectorAll(".opt")[a];
            if (wrongBtn) wrongBtn.classList.add("wrong");
          }
          var explain = document.getElementById("ex-" + lessonId + "-" + qi);
          if (explain) explain.classList.add("show");
        }
      });
      scoreEl.textContent = score.correct + " / " + questions.length +
        (score.answered === questions.length
          ? (score.correct === questions.length ? " — perfect! 🎉" : " — finished")
          : "");
      quizEl.querySelectorAll(".q").forEach(function (qEl) {
        var qi = parseInt(qEl.getAttribute("data-q"), 10);
        var q = questions[qi];
        var a = answers[qi];
        if (typeof a === "number" && Math.floor(a) === a && a >= 0 && a < q.opts.length) return;
        qEl.querySelectorAll(".opt").forEach(function (opt) {
          opt.addEventListener("click", function () {
            var oi = parseInt(opt.getAttribute("data-oi"), 10);
            var k;
            for (k = 0; k < answers.length; k++) {
              if (k === qi) continue;
              var v = answers[k];
              if (typeof v === "number" && !(v >= 0 && v < questions[k].opts.length)) answers[k] = null;
            }
            answers[qi] = oi;
            save();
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

    resetEl.addEventListener("click", function () {
      try { if (EU.progressClearQuiz) EU.progressClearQuiz(lessonId); } catch (e) {}
      answers = [];
      var k;
      for (k = 0; k < questions.length; k++) answers.push(null);
      build();
    });
    build();
  }

  EU.renderQuizPanel = renderQuizPanel;
  EU.wireQuiz = wireQuiz;
})(window.EU);
