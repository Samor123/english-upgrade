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

  EU.renderQuizPanel = renderQuizPanel;
  EU.wireQuiz = wireQuiz;
})(window.EU);
