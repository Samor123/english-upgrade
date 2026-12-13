(function(EU) {
  "use strict";

  /* ============ WRITING ============ */
  function writingEntry(n) {
    if (!EU.state.index) return null;
    return EU.state.index.writing.lessons.filter(function (e) { return e.number === n; })[0] || null;
  }

  function renderWritingRoadmap() {
    var box = EU.el("writingRoadmap");
    if (!box || !EU.state.index) return;
    var html = "";
    EU.state.index.writing.phases.forEach(function (phase) {
      html += '<h3 class="phase-title"><span>' + phase.label + "</span> — " + phase.title + '</h3>\n<div class="lessons">';
      phase.lessons.forEach(function (n) {
        var e = writingEntry(n);
        if (!e) return;
        html += '<div class="lesson-card lesson-nav" role="button" tabindex="0" data-target="writing-lesson-' + n + '" aria-pressed="false">' +
          '<span class="tag ' + e.roadmapTagClass + '">' + e.roadmapTag + "</span>" + (e.ready ? EU.READY_BADGE : "") + "\n" +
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
        window.location.hash = "#/writing/" + parseInt(m[1], 10);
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
    var picker = EU.el("writingPicker");
    if (!picker || !EU.state.index) return;
    picker.innerHTML = EU.state.index.writing.lessons.map(function (e) {
      return '<button type="button" class="lesson-card" aria-pressed="false" data-wlesson="' + e.number + '">' +
        '<span class="tag ' + e.pickerTagClass + '">' + e.pickerTag + "</span>" + (e.ready ? EU.READY_BADGE : "") + "\n" +
        "<h3>" + e.pickerTitle + "</h3>\n<p>" + e.pickerDescription + "</p>\n" +
        '<div class="meta">' + e.pickerMeta + "</div>\n</button>";
    }).join("\n");
    picker.querySelectorAll(".lesson-card[data-wlesson]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        window.location.hash = "#/writing/" + parseInt(btn.getAttribute("data-wlesson"), 10);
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
    EU.stopPlayback();
    var token = ++EU.state.writingToken;
    var lesson = EU.state.writing[n];
    if (!lesson) {
      try {
        lesson = await EU.getJSON(entry.file);
      } catch (err) {
        EU.showError(err, "writing");
        return;
      }
      EU.state.writing[n] = lesson;
    }
    if (token !== EU.state.writingToken) return;
    EU.state.writingLesson = n;
    markWritingSelection(n);
    renderWritingLesson(lesson);
    if (scroll && EU.state.tab === "writing") EU.scrollToId("writing-lesson-" + n);
  }

  function renderWritingLesson(lesson) {
    var root = EU.el("writingRoot");
    if (!root) return;
    var html = '<div id="writing-block-' + lesson.number + '">' +
      '<h2 class="section-title lesson-start" id="writing-lesson-' + lesson.number + '" tabindex="-1">' + lesson.heading + "</h2>\n" +
      '<p class="section-sub">' + lesson.subtitle + "</p>\n" +
      '<section class="panel">' + lesson.overview + "</section>\n" +
      lesson.steps.map(function (s) { return '<section class="panel">' + s.html + "</section>"; }).join("\n") + "\n" +
      (lesson.summary ? '<div class="correct-box">' + lesson.summary + "</div>\n" : "") +
      '<section class="panel">' + lesson.task.html + "</section>\n" +
      EU.renderQuizPanel(lesson.id, lesson.quiz) +
      "</div>";
    root.innerHTML = html;
    if (lesson.number === 2) stylePunctuation();
    EU.wireQuiz(root, lesson.id, lesson.quiz.questions, lesson.quiz.note);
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

  EU.writingEntry = writingEntry;
  EU.renderWritingRoadmap = renderWritingRoadmap;
  EU.renderWritingPicker = renderWritingPicker;
  EU.markWritingSelection = markWritingSelection;
  EU.selectWritingLesson = selectWritingLesson;
  EU.renderWritingLesson = renderWritingLesson;
})(window.EU);
