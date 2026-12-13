(function(EU) {
  "use strict";

  async function init() {
    EU.bindTabs();
    window.addEventListener("hashchange", function () {
      EU.renderRoute().catch(function (err) {
        EU.showError(err, EU.state.tab || "reading");
      });
    });
    try {
      EU.state.index = await EU.getJSON(EU.DATA_ROOT + "index.json");
      if (!window.location.hash) {
        window.location.replace("#/reading");
      }
      await EU.renderRoute();
    } catch (err) {
      EU.showError(err, "reading");
    }
  }

  EU.registerServiceWorker();
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})(window.EU);
