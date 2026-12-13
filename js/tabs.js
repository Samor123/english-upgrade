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
    var floatBtn = EU.el("detailBackFloat");
    if (floatBtn && !floatBtn.getAttribute("data-bound")) {
      floatBtn.setAttribute("data-bound", "true");
      floatBtn.addEventListener("click", function () {
        var tab = EU.state.tab || "reading";
        window.location.hash = "#/" + tab;
      });
    }
  }

  /* ============ LIST / DETAIL ROUTER ============
     List views hold navigation only (hero, picker, roadmap, toolkit,
     challenges); detail views hold study only (back bar plus the lesson).
     Every card and every tab button writes the hash only; this renderer is
     the single place that reads it. */
  var prevDetail = null;

  function parseHash(hashArg) {
    var h = (typeof hashArg === "string" ? hashArg : window.location.hash) || "";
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
        } else if (n >= 1) {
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
      var nodes = view.querySelectorAll(".section-title, .section-sub, .how, .hero, .resume-host");
      for (var i = 0; i < nodes.length; i++) nodes[i].classList.toggle("hidden", !visible);
    }
    for (var j = 0; j < pickerIds.length; j++) {
      var el = EU.el(pickerIds[j]);
      if (el) el.classList.toggle("hidden", !visible);
    }
  }

  function scrollCardIntoView(pickerId, lessonId) {
    var picker = EU.el(pickerId);
    if (!picker) return;
    var card = null;
    if (lessonId) {
      try {
        card = picker.querySelector('[data-lesson-id="' + lessonId + '"]');
      } catch (e) {
        card = null;
      }
    }
    if (card) {
      try {
        card.scrollIntoView({ block: "start" });
      } catch (e) {
        card.scrollIntoView();
      }
    } else {
      try {
        picker.scrollIntoView({ block: "start" });
      } catch (e) {
        picker.scrollIntoView();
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

  function renderDetailNav(tab, key, root) {
    if (!root || !EU.state.index) return;
    var i, pos = -1;
    if (tab === "reading") {
      var entries = EU.state.index.reading.lessons || [];
      for (i = 0; i < entries.length; i++) if (entries[i].id === key) pos = i;
      if (pos < 0) return;
      var prev = pos > 0 ? entries[pos - 1] : null;
      var next = pos < entries.length - 1 ? entries[pos + 1] : null;
      var prevHtml = prev ? '<a class="detail-nav-link" data-nav="prev" href="#/reading/' + EU.escAttr(prev.id) + '"><small>\u2190 Previous</small><b>' + EU.escAttr(prev.title) + '</b></a>' : '<span class="detail-nav-link is-disabled" data-nav="prev" aria-hidden="true"><small>\u2190 Previous</small></span>';
      var nextHtml = next ? '<a class="detail-nav-link" data-nav="next" href="#/reading/' + EU.escAttr(next.id) + '"><small>Next \u2192</small><b>' + EU.escAttr(next.title) + '</b></a>' : '<span class="detail-nav-link is-disabled" data-nav="next" aria-hidden="true"><small>Next \u2192</small></span>';
      root.insertAdjacentHTML("beforeend", '<nav class="detail-nav" aria-label="Lesson navigation">' + prevHtml + nextHtml + '</nav>');
    } else if (tab === "writing") {
      var flat = [];
      var phases = EU.state.index.writing.phases || [];
      var p, q, k;
      for (p = 0; p < phases.length; p++) {
        var ls = (phases[p] && phases[p].lessons) || [];
        for (q = 0; q < ls.length; q++) {
          var e = null;
          for (k = 0; k < EU.state.index.writing.lessons.length; k++) {
            if (EU.state.index.writing.lessons[k].number === ls[q]) e = EU.state.index.writing.lessons[k];
          }
          if (e) flat.push(e);
        }
      }
      if (!flat.length) flat = EU.state.index.writing.lessons || [];
      for (i = 0; i < flat.length; i++) if (flat[i].number === key) pos = i;
      if (pos < 0) return;
      var wprev = pos > 0 ? flat[pos - 1] : null;
      var wnext = pos < flat.length - 1 ? flat[pos + 1] : null;
      var wprevHtml = wprev ? '<a class="detail-nav-link" data-nav="prev" href="#/writing/' + wprev.number + '"><small>\u2190 Previous</small><b>' + EU.escAttr(wprev.roadmapTitle) + '</b></a>' : '<span class="detail-nav-link is-disabled" data-nav="prev" aria-hidden="true"><small>\u2190 Previous</small></span>';
      var wnextHtml = wnext ? '<a class="detail-nav-link" data-nav="next" href="#/writing/' + wnext.number + '"><small>Next \u2192</small><b>' + EU.escAttr(wnext.roadmapTitle) + '</b></a>' : '<span class="detail-nav-link is-disabled" data-nav="next" aria-hidden="true"><small>Next \u2192</small></span>';
      root.insertAdjacentHTML("beforeend", '<nav class="detail-nav" aria-label="Lesson navigation">' + wprevHtml + wnextHtml + '</nav>');
    } else if (tab === "grammar") {
      var gentries = EU.state.index.grammar.lessons || [];
      for (i = 0; i < gentries.length; i++) if (gentries[i].number === key) pos = i;
      if (pos < 0) return;
      var gprev = pos > 0 ? gentries[pos - 1] : null;
      var gnext = pos < gentries.length - 1 ? gentries[pos + 1] : null;
      var gprevHtml = gprev ? '<a class="detail-nav-link" data-nav="prev" href="#/grammar/' + gprev.number + '"><small>\u2190 Previous</small><b>' + EU.escAttr(gprev.title) + '</b></a>' : '<span class="detail-nav-link is-disabled" data-nav="prev" aria-hidden="true"><small>\u2190 Previous</small></span>';
      var gnextHtml = gnext ? '<a class="detail-nav-link" data-nav="next" href="#/grammar/' + gnext.number + '"><small>Next \u2192</small><b>' + EU.escAttr(gnext.title) + '</b></a>' : '<span class="detail-nav-link is-disabled" data-nav="next" aria-hidden="true"><small>Next \u2192</small></span>';
      root.insertAdjacentHTML("beforeend", '<nav class="detail-nav" aria-label="Lesson navigation">' + gprevHtml + gnextHtml + '</nav>');
    }
  }

  function renderProgress(tab) {
    var hostId = tab === "reading" ? "readingResume" : tab === "writing" ? "writingResume" : "grammarResume";
    var host = EU.el(hostId);
    if (!host) return;
    if (!EU.state.index) { host.innerHTML = ""; return; }
    var entries = [];
    var ids = [];
    var i;
    if (tab === "reading") {
      entries = EU.state.index.reading.lessons || [];
      ids = entries.map(function (e) { return e.id; });
    } else if (tab === "writing") {
      entries = EU.state.index.writing.lessons || [];
      ids = entries.map(function (e) { return e.id; });
    } else {
      entries = EU.state.index.grammar.lessons || [];
      ids = entries.map(function (e) { return e.id; });
    }
    if (!entries.length) { host.innerHTML = ""; return; }
    var completed = 0;
    for (i = 0; i < ids.length; i++) {
      var q = null;
      try { q = EU.progressQuiz ? EU.progressQuiz(ids[i]) : null; } catch (e) { q = null; }
      if (EU.quizDone && EU.quizDone(q)) completed++;
    }
    var summary = completed + " of " + entries.length + " quizzes completed";
    var lastHash = null;
    try { if (EU.progressState && EU.progressState.last) lastHash = EU.progressState.last[tab]; } catch (e) { lastHash = null; }
    var targetEntry = null;
    var targetHref = null;
    if (typeof lastHash === "string" && lastHash) {
      var parsed = null;
      try { parsed = EU.parseHash(lastHash); } catch (e) { parsed = null; }
      if (parsed && parsed.kind === "detail" && parsed.tab === tab) {
        var k;
        if (tab === "reading") {
          for (k = 0; k < entries.length; k++) if (entries[k].id === parsed.key) { targetEntry = entries[k]; targetHref = "#/reading/" + entries[k].id; }
        } else if (tab === "writing") {
          for (k = 0; k < entries.length; k++) if (entries[k].number === parsed.key) { targetEntry = entries[k]; targetHref = "#/writing/" + entries[k].number; }
        } else {
          for (k = 0; k < entries.length; k++) if (entries[k].number === parsed.key) { targetEntry = entries[k]; targetHref = "#/grammar/" + entries[k].number; }
        }
      }
    }
    var linkHref, linkTitle, linkLabel;
    if (targetEntry) {
      linkHref = targetHref;
      if (tab === "reading") linkTitle = targetEntry.title;
      else if (tab === "writing") linkTitle = targetEntry.roadmapTitle;
      else linkTitle = targetEntry.title;
      linkLabel = "Continue: " + linkTitle;
    } else {
      var first = entries[0];
      if (tab === "reading") { linkHref = "#/reading/" + first.id; linkTitle = first.title; }
      else if (tab === "writing") { linkHref = "#/writing/" + first.number; linkTitle = first.roadmapTitle; }
      else { linkHref = "#/grammar/" + first.number; linkTitle = first.title; }
      linkLabel = "Start: " + linkTitle;
    }
    var hasAny = false;
    for (i = 0; i < ids.length; i++) {
      var rec = null;
      try { rec = EU.progressGet ? EU.progressGet(ids[i]) : null; } catch (e) { rec = null; }
      if (rec && (rec.opened || rec.quiz)) { hasAny = true; break; }
    }
    var html = '<div class="resume-bar"><span class="resume-summary">' + EU.escAttr(summary) + '</span><a class="resume-action" href="' + EU.escAttr(linkHref) + '">' + EU.escAttr(linkLabel) + '</a>';
    if (hasAny) html += '<button type="button" class="reset-progress">Reset progress</button>';
    html += '</div>';
    host.innerHTML = html;
    var resetBtn = host.querySelector(".reset-progress");
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        if (!window.confirm("Reset progress for this section?")) return;
        try { if (EU.progressClearTab) EU.progressClearTab(tab, ids); } catch (e) {}
        EU.renderProgress(tab);
      });
    }
    EU.decorateCards(tab);
  }

  function decorateCards(tab) {
    var containerId = tab === "reading" ? "lessonPicker" : tab === "writing" ? "writingRoadmap" : "grammarPicker";
    var container = EU.el(containerId);
    if (!container) return;
    var cards = container.querySelectorAll("[data-lesson-id]");
    for (var i = 0; i < cards.length; i++) {
      var card = cards[i];
      var existingBadge = card.querySelector(".progress-badge");
      if (existingBadge) existingBadge.remove();
      var id = card.getAttribute("data-lesson-id");
      var quiz = null, rec = null;
      try { quiz = EU.progressQuiz ? EU.progressQuiz(id) : null; } catch (e) { quiz = null; }
      try { rec = EU.progressGet ? EU.progressGet(id) : null; } catch (e) { rec = null; }
      var badge = null;
      if (EU.quizDone && EU.quizDone(quiz)) {
        badge = document.createElement("span");
        badge.className = "progress-badge done";
        badge.textContent = "Quiz done";
      } else if (rec && rec.opened) {
        badge = document.createElement("span");
        badge.className = "progress-badge started";
        badge.textContent = "In progress";
      } else {
        continue;
      }
      var meta = card.querySelector(".meta");
      if (meta && meta.parentNode) {
        if (meta.nextSibling) meta.parentNode.insertBefore(badge, meta.nextSibling);
        else meta.parentNode.appendChild(badge);
      } else {
        card.appendChild(badge);
      }
    }
  }

  async function renderRoute() {
    var myToken = ++EU.state.routeToken;
    var entryHash = window.location.hash || "";
    EU.stopPlayback();
    var lessonRoot = EU.el("lessonRoot");
    var writingRoot = EU.el("writingRoot");
    var grammarRoot = EU.el("grammarRoot");
    if (lessonRoot) lessonRoot.innerHTML = "";
    if (writingRoot) writingRoot.innerHTML = "";
    if (grammarRoot) grammarRoot.innerHTML = "";
    if (!EU.state.index) {
      try {
        EU.state.index = await EU.getJSON(EU.DATA_ROOT + "index.json");
      } catch (err) {
        if (myToken !== EU.state.routeToken) return;
        EU.showError(err, "reading");
        return;
      }
      if (myToken !== EU.state.routeToken) return;
    }
    var r = EU.parseHash();
    var tab = r.tab;
    var expected = r.kind === "detail" ? "#/" + tab + "/" + r.key : "#/" + tab;
    var floatBtn = EU.el("detailBackFloat");
    if (floatBtn) floatBtn.classList.toggle("hidden", r.kind !== "detail");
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
      try {
        await showReading();
      } catch (err) {
        if (myToken !== EU.state.routeToken || window.location.hash !== entryHash) return;
        EU.showError(err, tab);
        return;
      }
      if (myToken !== EU.state.routeToken || window.location.hash !== entryHash) return;
      if (r.kind === "detail") {
        setListVisible("mainLevelView", ["lessonPicker", "speakGrid", "challenges"], false);
        var idx = -1;
        var ii;
        for (ii = 0; ii < EU.state.index.reading.lessons.length; ii++) {
          if (EU.state.index.reading.lessons[ii].id === r.key) idx = ii;
        }
        if (idx < 0) { window.location.hash = "#/reading"; return; }
        var ok = await EU.selectReadingLesson(idx, false);
        if (myToken !== EU.state.routeToken || window.location.hash !== entryHash) return;
        if (!ok) return;
        var root = EU.el("lessonRoot");
        if (root) {
          root.insertAdjacentHTML("afterbegin", '<button type="button" id="backToPicker" class="back-to-lessons" aria-label="Back to lessons">\u2190 Lessons</button>');
          var back = document.getElementById("backToPicker");
          if (back) back.addEventListener("click", function () { window.location.hash = "#/reading"; });
        }
        var entry = EU.state.index.reading.lessons[idx];
        document.title = entry.title + " \u2014 English Upgrade";
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
        focusHeading("reading-lesson");
        prevDetail = { tab: "reading", id: entry.id };
        EU.renderDetailNav("reading", r.key, root);
      } else {
        setListVisible("mainLevelView", ["lessonPicker", "speakGrid", "challenges"], true);
        document.title = "English Upgrade";
        try { EU.renderProgress("reading"); } catch (e) {}
        if (prevDetail && prevDetail.tab === "reading") {
          scrollCardIntoView("lessonPicker", prevDetail.id);
          prevDetail = null;
        } else {
          window.scrollTo({ top: 0, left: 0, behavior: "instant" });
        }
      }
    } else if (tab === "writing") {
      try {
        await showWriting();
      } catch (err) {
        if (myToken !== EU.state.routeToken || window.location.hash !== entryHash) return;
        EU.showError(err, tab);
        return;
      }
      if (myToken !== EU.state.routeToken || window.location.hash !== entryHash) return;
      if (r.kind === "detail") {
        setListVisible("writingView", ["writingRoadmap"], false);
        var okW = await EU.selectWritingLesson(r.key, false);
        if (myToken !== EU.state.routeToken || window.location.hash !== entryHash) return;
        if (!okW) return;
        var wroot = EU.el("writingRoot");
        if (wroot) {
          wroot.insertAdjacentHTML("afterbegin", '<button type="button" id="backToPicker" class="back-to-lessons" aria-label="Back to lessons">\u2190 Lessons</button>');
          var wback = document.getElementById("backToPicker");
          if (wback) wback.addEventListener("click", function () { window.location.hash = "#/writing"; });
        }
        var wlesson = EU.state.writing[r.key];
        document.title = (wlesson ? wlesson.heading : "Lesson " + r.key) + " \u2014 English Upgrade";
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
        focusHeading("writing-lesson-" + r.key);
        var wentry = null;
        var wi;
        for (wi = 0; wi < EU.state.index.writing.lessons.length; wi++) {
          if (EU.state.index.writing.lessons[wi].number === r.key) wentry = EU.state.index.writing.lessons[wi];
        }
        prevDetail = { tab: "writing", id: wentry ? wentry.id : null };
        EU.renderDetailNav("writing", r.key, wroot);
      } else {
        setListVisible("writingView", ["writingRoadmap"], true);
        document.title = "English Upgrade";
        try { EU.renderProgress("writing"); } catch (e) {}
        if (prevDetail && prevDetail.tab === "writing") {
          scrollCardIntoView("writingRoadmap", prevDetail.id);
          prevDetail = null;
        } else {
          window.scrollTo({ top: 0, left: 0, behavior: "instant" });
        }
      }
    } else {
      try {
        await showGrammar();
      } catch (err) {
        if (myToken !== EU.state.routeToken || window.location.hash !== entryHash) return;
        EU.showError(err, tab);
        return;
      }
      if (myToken !== EU.state.routeToken || window.location.hash !== entryHash) return;
      if (r.kind === "detail") {
        setListVisible("grammarView", ["grammarPicker"], false);
        var okG = await EU.selectGrammarLesson(r.key, false);
        if (myToken !== EU.state.routeToken || window.location.hash !== entryHash) return;
        if (!okG) return;
        var groot = EU.el("grammarRoot");
        if (groot) {
          groot.insertAdjacentHTML("afterbegin", '<button type="button" id="backToPicker" class="back-to-lessons" aria-label="Back to lessons">\u2190 Lessons</button>');
          var gback = document.getElementById("backToPicker");
          if (gback) gback.addEventListener("click", function () { window.location.hash = "#/grammar"; });
        }
        var glesson = EU.state.grammar[r.key];
        document.title = (glesson ? glesson.heading : "Lesson " + r.key) + " \u2014 English Upgrade";
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
        focusHeading("grammar-lesson-" + r.key);
        var gentry = null;
        var gi;
        for (gi = 0; gi < EU.state.index.grammar.lessons.length; gi++) {
          if (EU.state.index.grammar.lessons[gi].number === r.key) gentry = EU.state.index.grammar.lessons[gi];
        }
        prevDetail = { tab: "grammar", id: gentry ? gentry.id : null };
        EU.renderDetailNav("grammar", r.key, groot);
      } else {
        setListVisible("grammarView", ["grammarPicker"], true);
        document.title = "English Upgrade";
        try { EU.renderProgress("grammar"); } catch (e) {}
        if (prevDetail && prevDetail.tab === "grammar") {
          scrollCardIntoView("grammarPicker", prevDetail.id);
          prevDetail = null;
        } else {
          window.scrollTo({ top: 0, left: 0, behavior: "instant" });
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
  EU.renderDetailNav = renderDetailNav;
  EU.renderProgress = renderProgress;
  EU.decorateCards = decorateCards;
})(window.EU);
