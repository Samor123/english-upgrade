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
    await EU.selectReadingLesson(0, false);
  }

  async function showWriting() {
    EU.renderWritingRoadmap();
    EU.renderWritingPicker();
    await EU.selectWritingLesson(1, false);
  }

  async function showGrammar() {
    EU.renderGrammarPicker();
    await EU.selectGrammarLesson(1, false);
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
      if (btn) btn.addEventListener("click", function () { activateTab(pair[1], false); });
    });
  }

  /* ============ BACK TO LESSONS (floating button) ============ */
  EU.PICKER_FOR_TAB = { reading: "lessonPicker", writing: "writingPicker", grammar: "grammarPicker" };

  function updateToPicker() {
    var btn = EU.el("toPicker");
    if (!btn) return;
    btn.classList.toggle("show", window.scrollY > 500);
  }

  function bindToPicker() {
    var btn = EU.el("toPicker");
    if (!btn) return;
    btn.addEventListener("click", function () {
      EU.scrollToId(EU.PICKER_FOR_TAB[EU.state.tab] || "lessonPicker");
    });
    var ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      (window.requestAnimationFrame || function (fn) { fn(); })(function () {
        ticking = false;
        updateToPicker();
      });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    updateToPicker();
  }

  EU.setPressed = setPressed;
  EU.showReading = showReading;
  EU.showWriting = showWriting;
  EU.showGrammar = showGrammar;
  EU.activateTab = activateTab;
  EU.bindTabs = bindTabs;
  EU.updateToPicker = updateToPicker;
  EU.bindToPicker = bindToPicker;
})(window.EU);
