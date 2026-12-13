(function(EU) {
  "use strict";

  /* ============ TABS ============ */
  function setPressed(id, value) {
    var b = EU.el(id);
    if (b) b.setAttribute("aria-pressed", value ? "true" : "false");
  }

  async function showReading() {
    if (!EU.state.speaking) EU.state.speaking = await EU.getJSON(EU.state.index.reading.speakingFile);
    EU.renderReadingPicker();
    EU.renderSpeakGrid();
    EU.renderChallenges();
  }

  async function showWriting() {
    EU.renderWritingRoadmap();
    EU.renderWritingPicker();
  }

  async function showGrammar() {
    EU.renderGrammarPicker();
  }

  async function activateTab(tab, initial) {
    if (!initial && EU.state.tab === tab) return;
    EU.state.tab = tab;
    setPressed("lvlReading", tab === "reading");
    setPressed("lvlWriting", tab === "writing");
    setPressed("lvlGrammar", tab === "grammar");
    var main = EU.el("mainLevelView");
    var grammar = EU.el("grammarView");
    var writing = EU.el("writingView");
    if (main) main.classList.toggle("hidden", tab !== "reading");
    if (grammar) grammar.classList.toggle("hidden", tab !== "grammar");
    if (writing) writing.classList.toggle("hidden", tab !== "writing");
    if (EU.state.index && EU.state.index.tabs[tab] && EU.el("pageFooter")) {
      EU.el("pageFooter").textContent = EU.state.index.tabs[tab].footer;
    }
    if (!initial) window.scrollTo({ top: 0, behavior: "smooth" });
    try {
      if (tab === "reading") await showReading();
      else if (tab === "writing") await showWriting();
      else await showGrammar();
    } catch (err) {
      EU.showError(err, tab);
    }
  }

  function bindTabs() {
    var pairs = [["lvlReading", "reading"], ["lvlWriting", "writing"], ["lvlGrammar", "grammar"]];
    pairs.forEach(function (pair) {
      var btn = EU.el(pair[0]);
      if (btn) btn.addEventListener("click", function () { window.location.hash = "#/" + pair[1]; });
    });
  }

  /* ============ LIST / DETAIL ROUTER ============
     List views hold navigation only (hero, picker, roadmap, toolkit,
     challenges); detail views hold study only (back bar plus the lesson).
     Every card and every tab button writes the hash only; this renderer is
     the single place that reads it. */
  var prevDetail = null;

  function parseHash() {
    var h = window.location.hash || "";
    if (h === "#/reading") return { tab: "reading", kind: "list", key: null };
    if (h === "#/writing") return { tab: "writing", kind: "list", key: null };
    if (h === "#/grammar") return { tab: "grammar", kind: "list", key: null };
    var m;
    m = /^#\/reading\/([^\/]+)$/.exec(h);
    if (m) {
      var id = m[1];
      if (/^[a-z0-9-]+$/.test(id)) {
        if (EU.state.index) {
          var found = EU.state.index.reading.lessons.some(function (e) { return e.id === id; });
          if (found) return { tab: "reading", kind: "detail", key: id };
        } else {
          return { tab: "reading", kind: "detail", key: id };
        }
      }
      return { tab: "reading", kind: "list", key: null };
    }
    m = /^#\/writing\/([^\/]+)$/.exec(h);
    if (m) {
      var s = m[1];
      if (/^\d+$/.test(s)) {
        var n = parseInt(s, 10);
        if (EU.state.index) {
          var ok = EU.state.index.writing.lessons.some(function (e) { return e.number === n; });
          if (ok) return { tab: "writing", kind: "detail", key: n };
        } else if (n >= 1 && n <= 12) {
          return { tab: "writing", kind: "detail", key: n };
        }
      }
      return { tab: "writing", kind: "list", key: null };
    }
    m = /^#\/grammar\/([^\/]+)$/.exec(h);
    if (m) {
      var g = m[1];
      if (/^\d+$/.test(g)) {
        var gn = parseInt(g, 10);
        if (EU.state.index) {
          var gok = EU.state.index.grammar.lessons.some(function (e) { return e.number === gn; });
          if (gok) return { tab: "grammar", kind: "detail", key: gn };
        } else if (gn >= 1) {
          return { tab: "grammar", kind: "detail", key: gn };
        }
      }
      return { tab: "grammar", kind: "list", key: null };
    }
    if (h.indexOf("#/writing") === 0) return { tab: "writing", kind: "list", key: null };
    if (h.indexOf("#/grammar") === 0) return { tab: "grammar", kind: "list", key: null };
    if (h.indexOf("#/reading") === 0) return { tab: "reading", kind: "list", key: null };
    return { tab: "reading", kind: "list", key: null };
  }

  function setListVisible(viewId, pickerIds, visible) {
    var view = EU.el(viewId);
    if (view) {
      var nodes = view.querySelectorAll(".section-title, .section-sub, .how");
      for (var i = 0; i < nodes.length; i++) nodes[i].classList.toggle("hidden", !visible);
    }
    for (var j = 0; j < pickerIds.length; j++) {
      var el = EU.el(pickerIds[j]);
      if (el) el.classList.toggle("hidden", !visible);
    }
  }

  function scrollCardIntoView(pickerId, idx) {
    var picker = EU.el(pickerId);
    if (!picker) return;
    var cards = picker.querySelectorAll(".lesson-card");
    if (cards[idx]) {
      try {
        cards[idx].scrollIntoView({ block: "start" });
      } catch (e) {
        cards[idx].scrollIntoView();
      }
    }
  }

  function focusHeading(id) {
    var hEl = document.getElementById(id);
    if (hEl && hEl.focus) {
      try {
        hEl.focus({ preventScroll: true });
      } catch (e) {
        hEl.focus();
      }
    }
  }

  async function renderRoute() {
    EU.stopPlayback();
    var lessonRoot = EU.el("lessonRoot");
    var writingRoot = EU.el("writingRoot");
    var grammarRoot = EU.el("grammarRoot");
    if (lessonRoot) lessonRoot.innerHTML = "";
    if (writingRoot) writingRoot.innerHTML = "";
    if (grammarRoot) grammarRoot.innerHTML = "";
    if (!EU.state.index) {
      EU.state.index = await EU.getJSON(EU.DATA_ROOT + "index.json");
    }
    var r = EU.parseHash();
    var tab = r.tab;
    var expected = r.kind === "detail" ? "#/" + tab + "/" + r.key : "#/" + tab;
    EU.state.tab = tab;
    setPressed("lvlReading", tab === "reading");
    setPressed("lvlWriting", tab === "writing");
    setPressed("lvlGrammar", tab === "grammar");
    var main = EU.el("mainLevelView");
    var grammarView = EU.el("grammarView");
    var writingView = EU.el("writingView");
    if (main) main.classList.toggle("hidden", tab !== "reading");
    if (grammarView) grammarView.classList.toggle("hidden", tab !== "grammar");
    if (writingView) writingView.classList.toggle("hidden", tab !== "writing");
    if (EU.state.index && EU.state.index.tabs[tab] && EU.el("pageFooter")) {
      EU.el("pageFooter").textContent = EU.state.index.tabs[tab].footer;
    }
    if (tab === "reading") {
      await showReading();
      if (r.kind === "detail") {
        setListVisible("mainLevelView", ["lessonPicker", "speakGrid", "challenges"], false);
        var idx = -1;
        for (var i = 0; i < EU.state.index.reading.lessons.length; i++) {
          if (EU.state.index.reading.lessons[i].id === r.key) idx = i;
        }
        await EU.selectReadingLesson(idx, false);
        var root = EU.el("lessonRoot");
        if (root) {
          root.insertAdjacentHTML("afterbegin", '<button type="button" id="backToPicker" aria-label="Back to lessons">\u2190 Lessons</button>');
          var back = document.getElementById("backToPicker");
          if (back) back.addEventListener("click", function () { window.location.hash = "#/reading"; });
        }
        var entry = EU.state.index.reading.lessons[idx];
        document.title = entry.title + " \u2014 English Upgrade";
        window.scrollTo(0, 0);
        focusHeading("reading-lesson");
        prevDetail = { tab: "reading", key: r.key, idx: idx };
      } else {
        setListVisible("mainLevelView", ["lessonPicker", "speakGrid", "challenges"], true);
        document.title = "English Upgrade";
        if (prevDetail && prevDetail.tab === "reading") {
          scrollCardIntoView("lessonPicker", prevDetail.idx);
          prevDetail = null;
        } else {
          window.scrollTo(0, 0);
        }
      }
    } else if (tab === "writing") {
      await showWriting();
      if (r.kind === "detail") {
        setListVisible("writingView", ["writingRoadmap", "writingPicker"], false);
        await EU.selectWritingLesson(r.key, false);
        var wroot = EU.el("writingRoot");
        if (wroot) {
          wroot.insertAdjacentHTML("afterbegin", '<button type="button" id="backToPicker" aria-label="Back to lessons">\u2190 Lessons</button>');
          var wback = document.getElementById("backToPicker");
          if (wback) wback.addEventListener("click", function () { window.location.hash = "#/writing"; });
        }
        var wlesson = EU.state.writing[r.key];
        document.title = (wlesson ? wlesson.heading : "Lesson " + r.key) + " \u2014 English Upgrade";
        window.scrollTo(0, 0);
        focusHeading("writing-lesson-" + r.key);
        var widx = -1;
        for (var w = 0; w < EU.state.index.writing.lessons.length; w++) {
          if (EU.state.index.writing.lessons[w].number === r.key) widx = w;
        }
        prevDetail = { tab: "writing", key: r.key, idx: widx };
      } else {
        setListVisible("writingView", ["writingRoadmap", "writingPicker"], true);
        document.title = "English Upgrade";
        if (prevDetail && prevDetail.tab === "writing") {
          scrollCardIntoView("writingPicker", prevDetail.idx);
          prevDetail = null;
        } else {
          window.scrollTo(0, 0);
        }
      }
    } else {
      await showGrammar();
      if (r.kind === "detail") {
        setListVisible("grammarView", ["grammarPicker"], false);
        await EU.selectGrammarLesson(r.key, false);
        var groot = EU.el("grammarRoot");
        if (groot) {
          groot.insertAdjacentHTML("afterbegin", '<button type="button" id="backToPicker" aria-label="Back to lessons">\u2190 Lessons</button>');
          var gback = document.getElementById("backToPicker");
          if (gback) gback.addEventListener("click", function () { window.location.hash = "#/grammar"; });
        }
        var glesson = EU.state.grammar[r.key];
        document.title = (glesson ? glesson.heading : "Lesson " + r.key) + " \u2014 English Upgrade";
        window.scrollTo(0, 0);
        focusHeading("grammar-lesson-" + r.key);
        var gidx = -1;
        for (var gi = 0; gi < EU.state.index.grammar.lessons.length; gi++) {
          if (EU.state.index.grammar.lessons[gi].number === r.key) gidx = gi;
        }
        prevDetail = { tab: "grammar", key: r.key, idx: gidx };
      } else {
        setListVisible("grammarView", ["grammarPicker"], true);
        document.title = "English Upgrade";
        if (prevDetail && prevDetail.tab === "grammar") {
          scrollCardIntoView("grammarPicker", prevDetail.idx);
          prevDetail = null;
        } else {
          window.scrollTo(0, 0);
        }
      }
    }
    if (window.location.hash !== expected) {
      window.location.hash = expected;
    }
  }

  EU.setPressed = setPressed;
  EU.showReading = showReading;
  EU.showWriting = showWriting;
  EU.showGrammar = showGrammar;
  EU.activateTab = activateTab;
  EU.bindTabs = bindTabs;
  EU.parseHash = parseHash;
  EU.renderRoute = renderRoute;
})(window.EU);
