/**
 * ============================================================================
 * SECONDARY SLOT 6: PERMANENT STATIC PAGE paired to the Primary Short Post.
 * File Name: Secondary_Evening_7PM.gs
 * ============================================================================
 * Runs on permanent daily ~8:30 PM PKT trigger (ZERO one-time triggers).
 */
function runSecondary_Evening_7PM() {
  Logger.log("[SLOT 6] Starting paired Secondary Static Page publication.");
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(20000)) {
    Logger.log("[SKIPPED] Another publishing operation already holds the script lock.");
    return { skipped: true, reason: "Lock busy" };
  }
  try {
    var today = typeof shortsPhase_todayKey_ === "function"
      ? shortsPhase_todayKey_()
      : Utilities.formatDate(new Date(), "Asia/Karachi", "yyyy-MM-dd");

    if (typeof shortsPhase_getSlotRecord_ !== "function") {
      throw new Error("shortsPhase_getSlotRecord_ is not defined. Please ensure 'Master Controller.gs' is saved in your Apps Script project.");
    }
    var primary = shortsPhase_getSlotRecord_("primary_evening", today);
    if (!primary || !primary.id || !primary.videoId) {
      Logger.log("[ABORTED] No verified Primary evening Post exists for today (" + today + "). No orphaned Page will be created.");
      return { skipped: true, reason: "No matching verified Primary Post for today" };
    }

    if (typeof publishSecondarySlot3_EveningPage !== "function") {
      throw new Error("publishSecondarySlot3_EveningPage is not defined. Please ensure 'Master Controller.gs' is saved in your Apps Script project.");
    }
    var result = publishSecondarySlot3_EveningPage();
    if (result && result.skipped) {
      Logger.log("[SECONDARY NOT RECREATED] " + result.reason);
      if (result.id && result.url) Logger.log("[EXISTING SECONDARY PAGE URL] " + result.url);
      return result;
    }
    if (!result || !result.id || !result.url || result.templateFinalized === false) {
      throw new Error("Secondary publisher did not return a fully finalized Page ID/URL.");
    }
    Logger.log("[SECONDARY PAGE VERIFIED] ID: " + result.id);
    Logger.log("[SECONDARY PAGE VERIFIED] URL: " + result.url);
    if (typeof wol_ensureAllPermanentTriggersHealthy_ === "function") {
      wol_ensureAllPermanentTriggersHealthy_();
    }
    return result;
  } catch (err) {
    Logger.log("[SLOT 6 FAILED] " + err.message);
    throw err;
  } finally {
    lock.releaseLock();
  }
}
