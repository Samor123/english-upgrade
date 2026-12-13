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
    grammarToken: 0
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
})(window.EU);
