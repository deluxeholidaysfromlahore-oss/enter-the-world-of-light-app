/**
 * ENTER THE WORLD OF LIGHT & LAUGHTER — PERMANENT 24/7 OPERATIONS MENU
 * File Name: Code.gs
 * Zero one-time triggers • 1-Click All-Scopes Authorization & Permanent Auto-Pilot
 */
function onOpen() {
  try {
    var ui = SpreadsheetApp.getUi();

    // 1. Master Permanent System & YouTube Shorts Publishing Menu
    ui.createMenu("🎬 Shorts-First & Permanent Auto-Pilot")
      .addItem("👑 1-Click Authorize All & Install Permanent Triggers", "authorizeAllAndInstallPermanentTriggers")
      .addSeparator()
      .addItem("1. Read-only preflight (no publishing)", "preflightShortsPosting")
      .addItem("2. Publish next eligible Short now", "runPrimary_Evening_7PM")
      .addItem("3. Publish paired Secondary Page now", "runSecondary_Evening_7PM")
      .addItem("4. Re-install Permanent Daily Triggers (365-Day)", "wol_installPermanentDailyTriggers_365")
      .addToUi();

    // 2. Office Blog Stories Nightly Publisher (~10:15 PM Post + ~11:05 PM Page, 1 Lang/Day)
    ui.createMenu("📖 Stories Nightly Publisher (Office Blog)")
      .addItem("1. Install Permanent Nightly Schedule (1 Lang/Day)", "setupStoryAutoPosting24x7")
      .addItem("2. Verify/Heal Permanent Story Triggers", "planDailyStoryNightSchedule")
      .addSeparator()
      .addItem("3. Publish Next Pending Language Now (Strict 3-Lang Lock)", "runDailyStoryNightPostManual")
      .addItem("4. Publish Pending Story Secondary Page Now (500-700w)", "runStorySecondaryPageManual")
      .addSeparator()
      .addItem("Reset Story Ledger (Restart Fresh from CS-001)", "resetAppsScriptStoryLedger")
      .addItem("Remove Only Story Triggers (YouTube Safe)", "removeStoryAutoTriggers")
      .addToUi();
  } catch (err) {
    Logger.log("Operations menu was not added in this context: " + err.message);
  }
}

/**
 * 1-Click Master Runner directly callable from Code.gs or Menu:
 * Authorizes all scopes ONCE across all files and installs all 6 permanent daily triggers.
 */
function authorizeAllAndInstallPermanentTriggers() {
  if (typeof wol_authorizeAndArmPermanentSystem_2026 === "function") {
    return wol_authorizeAndArmPermanentSystem_2026();
  }
  throw new Error("Please ensure updated 'Master Controller.gs' is saved in your Apps Script project.");
}
