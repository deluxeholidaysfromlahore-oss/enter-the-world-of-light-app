/**
 * ENTER THE WORLD OF LIGHT & LAUGHTER — SHORTS-FIRST & OFFICE STORIES NIGHTLY MENU
 * Preserves Shorts-only operations menu intact and adds Nightly Story (10-11 PM PKT, 1 Lang/Day) controls.
 * Publishing logic remains in Master Controller.gs / PromotionEngine.gs.
 */
function onOpen() {
  try {
    var ui = SpreadsheetApp.getUi();

    // 1. Existing Shorts-First Blogger Publishing Menu (Untouched)
    ui.createMenu("🎬 Shorts-First Blogger Publishing")
      .addItem("1. Read-only preflight (no publishing)", "preflightShortsPosting")
      .addSeparator()
      .addItem("2. Refresh existing Short post design (no new post)", "repairExistingShortsPostDesign")
      .addItem("3. Publish next eligible Short now", "runPrimary_Evening_7PM")
      .addItem("4. Install daily Shorts-only schedule (after live tests)", "setupShortsOnlyDailyTrigger")
      .addSeparator()
      .addItem("Remove only Shorts-managed triggers", "removeShortsOnlyManagedTriggers")
      .addToUi();

    // 2. Office Blog Stories Nightly Publisher (10-11 PM PKT, 1 Language/Day, Strict 3-Lang Lock)
    ui.createMenu("📖 Stories Nightly Publisher (Office Blog)")
      .addItem("1. Install Nightly 10-11 PM Schedule (1 Lang/Day)", "setupStoryAutoPosting24x7")
      .addItem("2. Refresh Tonight's 10-11 PM Slot", "planDailyStoryNightSchedule")
      .addSeparator()
      .addItem("3. Publish Next Pending Language Now (Strict 3-Lang Lock)", "runDailyStoryNightPostManual")
      .addSeparator()
      .addItem("Reset Story Ledger (Restart Fresh from CS-001)", "resetAppsScriptStoryLedger")
      .addItem("Remove Only Story Triggers (YouTube Safe)", "removeStoryAutoTriggers")
      .addToUi();
  } catch (err) {
    // Script may be run outside a spreadsheet UI; functions remain available in the editor dropdown.
    Logger.log("Operations menu was not added in this context: " + err.message);
  }
}
