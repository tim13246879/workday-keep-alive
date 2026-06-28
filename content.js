(() => {
  "use strict";

  const DIALOG_TITLE = "Session Timeout";
  const DIALOG_MESSAGE = "Your session is about to expire.";
  const RESET_BUTTON_TEXT = "Reset";
  const FALLBACK_CHECK_INTERVAL_MS = 15_000;

  function normalizedText(element) {
    return (element?.textContent || "").replace(/\s+/g, " ").trim();
  }

  function isVisible(element) {
    if (!element || !element.isConnected || element.getClientRects().length === 0) {
      return false;
    }

    const style = window.getComputedStyle(element);
    return style.display !== "none" && style.visibility !== "hidden";
  }

  function clickSessionResetIfNeeded() {
    const dialogs = document.querySelectorAll('[role="dialog"]');

    for (const dialog of dialogs) {
      if (!isVisible(dialog)) {
        continue;
      }

      const text = normalizedText(dialog);
      if (!text.includes(DIALOG_TITLE) || !text.includes(DIALOG_MESSAGE)) {
        continue;
      }

      const resetButtons = Array.from(
        dialog.querySelectorAll("button")
      ).filter((button) => normalizedText(button) === RESET_BUTTON_TEXT);

      if (
        resetButtons.length === 1 &&
        isVisible(resetButtons[0]) &&
        !resetButtons[0].disabled
      ) {
        resetButtons[0].click();
        console.info(
          "[UBC Workday Keep Alive] Clicked the session-timeout Reset button."
        );
      }
    }
  }

  const observer = new MutationObserver(clickSessionResetIfNeeded);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["aria-hidden", "class", "style"],
    childList: true,
    subtree: true
  });

  window.setInterval(clickSessionResetIfNeeded, FALLBACK_CHECK_INTERVAL_MS);
  clickSessionResetIfNeeded();
})();
