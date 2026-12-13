window.EU = window.EU || {};
(function(EU) {
  "use strict";

  EU.DATA_ROOT = "js/data/";
  EU.state = {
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
    grammarToken: 0,
    routeToken: 0
  };
  EU.cache = {};

  EU.el = function(id) { return document.getElementById(id); };

  EU.getJSON = function(url) {
    if (!EU.cache[url]) {
      EU.cache[url] = fetch(url, { cache: "no-cache" }).then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status + " for " + url);
        return res.json();
      }).catch(function (err) {
        delete EU.cache[url];
        throw err;
      });
    }
    return EU.cache[url];
  };

  EU.escAttr = function(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  };

  EU.stripTags = function(html) {
    var d = document.createElement("div");
    d.innerHTML = html;
    return d.textContent || "";
  };

  EU.prefersReducedMotion = function() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  };

  EU.scrollToId = function(id) {
    var target = document.getElementById(id);
    if (!target) return;
    target.scrollIntoView({ behavior: EU.prefersReducedMotion() ? "auto" : "smooth", block: "start" });
  };

  EU.showError = function(err, tab) {
    if (window.console && console.error) console.error(err);
    var root = EU.el(tab === "writing" ? "writingRoot" : tab === "grammar" ? "grammarRoot" : "lessonRoot");
    if (root) {
      root.innerHTML = '<p class="section-sub">The lesson data could not be loaded. Please check your connection and try again.</p>';
    }
  };

  EU.READY_BADGE =
    '<span class="ready-badge" role="img" aria-label="Ready" title="Ready">' +
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
    '<path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"/><line x1="16" y1="8" x2="2" y2="22"/><line x1="17.5" y1="15" x2="9" y2="15"/>' +
    "</svg></span>";

  /* ============ PROGRESS (local-only learning memory) ============
     One key, JSON, no network, no account. The lesson id is the stable key;
     changing an id intentionally loses that lesson's progress. */
  EU.PROGRESS_KEY = "english-upgrade:progress:v1";
  EU.progressState = { version: 1, last: { reading: null, writing: null, grammar: null }, lessons: {} };

  function progressEmpty() {
    return { version: 1, last: { reading: null, writing: null, grammar: null }, lessons: {} };
  }

  function progressValidRecord(rec) {
    if (!rec || typeof rec !== "object" || Array.isArray(rec)) return false;
    if (typeof rec.opened !== "number" || !isFinite(rec.opened)) return false;
    if (rec.quiz !== undefined) {
      var q = rec.quiz;
      if (!q || typeof q !== "object" || Array.isArray(q)) return false;
      if (!Array.isArray(q.answers)) return false;
      if (typeof q.total !== "number" || Math.floor(q.total) !== q.total) return false;
      if (q.answers.length !== q.total) return false;
      for (var i = 0; i < q.answers.length; i++) {
        var a = q.answers[i];
        if (a !== null && !(typeof a === "number" && Math.floor(a) === a && a >= 0)) return false;
      }
      if (q.updated !== undefined && (typeof q.updated !== "number" || !isFinite(q.updated))) return false;
    }
    return true;
  }

  function progressSanitize(obj) {
    if (!obj || typeof obj !== "object" || Array.isArray(obj)) return progressEmpty();
    if (obj.version !== 1) return progressEmpty();
    if (!obj.lessons || typeof obj.lessons !== "object" || Array.isArray(obj.lessons)) return progressEmpty();
    if (!obj.last || typeof obj.last !== "object" || Array.isArray(obj.last)) return progressEmpty();
    for (var k = 0; k < ["reading", "writing", "grammar"].length; k++) {
      var tab = ["reading", "writing", "grammar"][k];
      var v = obj.last[tab];
      if (!(v === null || typeof v === "string")) return progressEmpty();
    }
    var clean = { version: 1, last: { reading: obj.last.reading, writing: obj.last.writing, grammar: obj.last.grammar }, lessons: {} };
    for (var id in obj.lessons) {
      if (!Object.prototype.hasOwnProperty.call(obj.lessons, id)) continue;
      var rec = obj.lessons[id];
      if (progressValidRecord(rec)) clean.lessons[id] = rec;
    }
    return clean;
  }

  function progressReadStored() {
    try {
      var raw = window.localStorage ? window.localStorage.getItem(EU.PROGRESS_KEY) : null;
      if (!raw) return null;
      return progressSanitize(JSON.parse(raw));
    } catch (e) {
      return null;
    }
  }

  function progressWrite(state) {
    try {
      if (window.localStorage) window.localStorage.setItem(EU.PROGRESS_KEY, JSON.stringify(state));
    } catch (e) { /* private mode or quota: session-only, never blocks */ }
  }

  EU.progressLoad = function() {
    var stored = progressReadStored();
    EU.progressState = stored || progressEmpty();
    if (!stored) progressWrite(EU.progressState);
  };

  EU.progressGet = function(id) {
    if (!EU.progressState || !EU.progressState.lessons) return null;
    return EU.progressState.lessons[id] || null;
  };

  EU.progressQuiz = function(id) {
    var rec = EU.progressGet(id);
    return rec && rec.quiz ? rec.quiz : null;
  };

  EU.progressOpen = function(tab, id, hash) {
    if (!EU.progressState) EU.progressLoad();
    var now = Date.now();
    var rec = EU.progressState.lessons[id];
    if (!rec || typeof rec.opened !== "number" || !isFinite(rec.opened)) {
      rec = { opened: now };
      EU.progressState.lessons[id] = rec;
    }
    if (!EU.progressState.last) EU.progressState.last = { reading: null, writing: null, grammar: null };
    EU.progressState.last[tab] = hash;
    var stored = progressReadStored();
    if (stored) {
      if (!stored.lessons[id] || typeof stored.lessons[id].opened !== "number" || !isFinite(stored.lessons[id].opened)) {
        stored.lessons[id] = { opened: rec.opened };
      }
      if (rec.quiz) stored.lessons[id].quiz = rec.quiz;
      stored.last[tab] = hash;
      EU.progressState = stored;
      progressWrite(stored);
    } else {
      progressWrite(EU.progressState);
    }
  };

  EU.progressSaveQuiz = function(id, quiz) {
    if (!EU.progressState) EU.progressLoad();
    var rec = EU.progressState.lessons[id];
    if (!rec) {
      rec = { opened: Date.now() };
      EU.progressState.lessons[id] = rec;
    }
    rec.quiz = quiz;
    var stored = progressReadStored();
    if (stored) {
      if (!stored.lessons[id]) stored.lessons[id] = { opened: rec.opened };
      stored.lessons[id].quiz = quiz;
      if (typeof stored.lessons[id].opened !== "number" || !isFinite(stored.lessons[id].opened)) {
        stored.lessons[id].opened = rec.opened;
      }
      EU.progressState = stored;
      progressWrite(stored);
    } else {
      progressWrite(EU.progressState);
    }
  };

  EU.progressClearQuiz = function(id) {
    if (!EU.progressState) EU.progressLoad();
    var rec = EU.progressState.lessons[id];
    if (rec && rec.quiz) delete rec.quiz;
    var stored = progressReadStored();
    if (stored) {
      if (stored.lessons[id] && stored.lessons[id].quiz) delete stored.lessons[id].quiz;
      EU.progressState = stored;
      if (EU.progressState.lessons[id] && EU.progressState.lessons[id].quiz) delete EU.progressState.lessons[id].quiz;
      progressWrite(stored);
    } else {
      progressWrite(EU.progressState);
    }
  };

  EU.progressClearTab = function(tab, ids) {
    if (!EU.progressState) EU.progressLoad();
    for (var i = 0; i < ids.length; i++) {
      if (EU.progressState.lessons[ids[i]]) delete EU.progressState.lessons[ids[i]];
    }
    if (EU.progressState.last) EU.progressState.last[tab] = null;
    var stored = progressReadStored();
    if (stored) {
      for (var j = 0; j < ids.length; j++) {
        if (stored.lessons[ids[j]]) delete stored.lessons[ids[j]];
      }
      if (stored.last) stored.last[tab] = null;
      EU.progressState = stored;
      progressWrite(stored);
    } else {
      progressWrite(EU.progressState);
    }
  };

  EU.quizDone = function(quiz) {
    if (!quiz || !Array.isArray(quiz.answers) || quiz.answers.length === 0) return false;
    if (typeof quiz.total === "number" && quiz.answers.length !== quiz.total) return false;
    for (var i = 0; i < quiz.answers.length; i++) {
      if (quiz.answers[i] === null || quiz.answers[i] === undefined) return false;
    }
    return true;
  };
})(window.EU);
