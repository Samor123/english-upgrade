(function(EU) {
  "use strict";

  async function init() {
    EU.bindTabs();
    EU.bindToPicker();
    try {
      EU.state.index = await EU.getJSON(EU.DATA_ROOT + "index.json");
      await EU.activateTab("reading", true);
    } catch (err) {
      EU.showError(err, "reading");
    }
  }

  EU.registerServiceWorker();
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})(window.EU);
