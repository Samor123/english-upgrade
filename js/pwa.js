(function(EU) {
  "use strict";

  /* ============ INSTALLABLE APP (PWA) ============ */
  function registerServiceWorker() {
    if (!("serviceWorker" in navigator) || location.protocol === "file:") return;
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("./sw.js", { updateViaCache: "none" })
        .catch(function (err) {
          if (window.console && console.warn) console.warn("Service worker registration failed:", err);
        });
    });
  }

  EU.registerServiceWorker = registerServiceWorker;
})(window.EU);
