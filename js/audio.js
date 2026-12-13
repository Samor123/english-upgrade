(function(EU) {
  "use strict";

  /* ============ PLAYBACK (recorded audio first, speech synthesis fallback) ============
     A listen button carries data-speak (always) and, for the Reading passage
     and the Reading dialogue, data-audio (the lesson's recorded MP3, wired
     from the data). Pressing a button plays its sound; pressing the same
     button again stops it. Starting any sound stops the previous one. */
  var audioEl = null;
  var audioFallback = null;
  var audioToken = -1;
  var currentBtn = null;
  var playToken = 0;

  function ensureAudio() {
    if (!audioEl) {
      audioEl = new Audio();
      audioEl.preload = "none";
      audioEl.addEventListener("ended", function () {
        if (audioToken === playToken) resetPlaying();
      });
      audioEl.addEventListener("error", function () {
        if (audioToken !== playToken) return;
        var text = audioFallback;
        audioFallback = null;
        if (text) speakText(text, currentBtn, playToken);
        else resetPlaying();
      });
    }
    return audioEl;
  }

  function markPlaying(btn) {
    currentBtn = btn;
    if (!btn.getAttribute("data-label")) btn.setAttribute("data-label", btn.innerHTML);
    btn.classList.add("playing");
    btn.setAttribute("aria-pressed", "true");
    btn.innerHTML = btn.classList.contains("icon-btn") ? "⏹" : "⏹ Stop";
    var aria = btn.getAttribute("aria-label");
    if (aria && aria.indexOf("(stop)") === -1) btn.setAttribute("aria-label", aria + " (stop)");
  }

  function resetPlaying() {
    if (!currentBtn) return;
    currentBtn.classList.remove("playing");
    currentBtn.setAttribute("aria-pressed", "false");
    var label = currentBtn.getAttribute("data-label");
    if (label !== null) currentBtn.innerHTML = label;
    var aria = currentBtn.getAttribute("aria-label");
    if (aria) currentBtn.setAttribute("aria-label", aria.replace(/ \(stop\)$/, ""));
    currentBtn = null;
  }

  function stopPlayback() {
    playToken++;
    audioFallback = null;
    if (audioEl) {
      try { audioEl.pause(); } catch (e) { /* never block the page */ }
    }
    try {
      if (window.speechSynthesis) speechSynthesis.cancel();
    } catch (e) { /* speech is an enhancement, never a blocker */ }
    resetPlaying();
  }

  function speakText(text, btn, token) {
    try {
      var u = new SpeechSynthesisUtterance(text);
      u.lang = "en-GB";
      u.rate = 0.92;
      var voices = window.speechSynthesis ? speechSynthesis.getVoices() : [];
      for (var i = 0; i < voices.length; i++) {
        if (voices[i].lang && voices[i].lang.indexOf("en-GB") === 0) {
          u.voice = voices[i];
          break;
        }
      }
      u.onend = u.onerror = function () {
        if (token === playToken) resetPlaying();
      };
      speechSynthesis.cancel();
      speechSynthesis.speak(u);
    } catch (e) {
      if (token === playToken) resetPlaying();
    }
  }

  function playRecording(url, fallbackText, btn, token) {
    try {
      var a = ensureAudio();
      audioToken = token;
      audioFallback = fallbackText || null;
      a.src = url;
      var played = a.play();
      if (played && played.catch) played.catch(function () {
        audioFallback = null;
        if (token !== playToken) return;
        if (fallbackText) speakText(fallbackText, btn, token);
        else resetPlaying();
      });
    } catch (e) {
      if (fallbackText) speakText(fallbackText, btn, token);
      else resetPlaying();
    }
  }

  if (window.speechSynthesis) {
    speechSynthesis.onvoiceschanged = function () {};
  }

  /* One delegated listener covers every listen button, including the buttons
     stored inside the Writing and Grammar lesson HTML. */
  document.addEventListener("click", function (e) {
    var btn = e.target && e.target.closest ? e.target.closest("[data-audio],[data-speak]") : null;
    if (!btn) return;
    if (btn === currentBtn) {
      stopPlayback();
      return;
    }
    stopPlayback();
    var token = playToken;
    var url = btn.getAttribute("data-audio");
    var text = btn.getAttribute("data-speak") || "";
    markPlaying(btn);
    if (url) playRecording(url, text, btn, token);
    else if (text) speakText(text, btn, token);
    else resetPlaying();
  });

  EU.stopPlayback = stopPlayback;
})(window.EU);
