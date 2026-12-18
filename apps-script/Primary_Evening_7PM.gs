/**
 * ============================================================================
 * PRIMARY TRACK - SLOT 3: SHAAM / EVENING (BLOGGER POST - YOUTUBE SHORT)
 * File Name: Primary_Evening_7PM.gs
 * ============================================================================
 * Publishes Primary Blog 3 Evening Post: Chronological YouTube Short Deep-Dive.
 * Companion Secondary Page runs on permanent daily 8:30 PM PKT trigger
 * (ZERO one-time triggers).
 */
function runPrimary_Evening_7PM() {
  Logger.log("[SLOT 3] Starting oldest-first YouTube Short Blogger publication.");
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(20000)) {
    Logger.log("[SKIPPED] Another publishing operation already holds the script lock.");
    return { skipped: true, reason: "Lock busy" };
  }
  try {
    if (typeof publishPrimarySlot3_EveningPost !== "function") {
      throw new Error("publishPrimarySlot3_EveningPost is not defined. Please ensure 'Master Controller.gs' is saved in your Apps Script project.");
    }
    var result = publishPrimarySlot3_EveningPost();
    if (result && result.skipped) {
      Logger.log("[PRIMARY NOT RECREATED] " + result.reason);
      if (result.id && result.url) Logger.log("[EXISTING PRIMARY URL] " + result.url);
      return result;
    }
    if (!result || !result.id || !result.url) {
      throw new Error("Publisher returned no verified Blogger Post ID/URL.");
    }
    Logger.log("[PRIMARY POST RESULT] ID: " + result.id);
    Logger.log("[PRIMARY POST RESULT] URL: " + result.url);
    if (result.templateFinalized === false) {
      Logger.log("[SECONDARY NOT SCHEDULED] Primary template finalization is pending; fix it before pairing.");
      return result;
    }
    if (typeof wol_ensureAllPermanentTriggersHealthy_ === "function") {
      wol_ensureAllPermanentTriggersHealthy_();
    }
    Logger.log("[SECONDARY PAGE] Daily 8:30 PM PKT permanent recurring trigger (runSecondary_Evening_7PM) will publish the companion Page.");
    return result;
  } catch (err) {
    Logger.log("[SLOT 3 FAILED] " + err.message);
    throw err;
  } finally {
    lock.releaseLock();
  }
}
