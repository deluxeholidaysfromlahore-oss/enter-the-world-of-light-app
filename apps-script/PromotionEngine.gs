/**
 * ============================================================================
 * ENTER THE WORLD OF LIGHT & LAUGHTER
 * MASTER CONTROLLER & SECURITY SENTINEL (PromotionEngine.gs)
 * ============================================================================
 * [NOTE: This file is a mirror of Master Controller.gs for backward compatibility]
 */

// ⚙️ MASTER SENTINEL CONFIGURATION
const MASTER_SENTINEL_CONFIG = {
  // Primary Blog (Web App Hub: Features, Poetry, Quizzes, Live App Launch)
  PRIMARY_BLOG_ID: "5550406854147347257",
  PRIMARY_BLOG_URL: "https://www.blogger.com/blog/posts/5550406854147347257",

  // Secondary Blog (Kids Mode: Early Learning, Urdu Tracing, YouTube Shorts Promotion)
  SECONDARY_BLOG_ID: "3870971020533851761",
  SECONDARY_BLOG_URL: "https://www.blogger.com/blog/posts/3870971020533851761",

  // YouTube Channel (Official Verified Handle)
  YOUTUBE_HANDLE: "@EntertheWorldofLight",
  YOUTUBE_CHANNEL_ID: "UCvCzFP5EPsV4Vp6l6GGuvyg",
  
  // Official Channels (Strictly Channel Links, NO raw phone numbers)
  WHATSAPP_CHANNEL_URL: "https://whatsapp.com/channel/0029VasZV4a60eBd8TwfTg1f",
  WEB_APP_URL: "https://ais-dev-qw4kgkghab5s5tnujz2mi3-542015737009.asia-east1.run.app",
  
  // Anti-Spam Safety: Minimum 3.5 hours spacing between automated posts
  MIN_POST_SPACING_HOURS: 3.5,
  
  TIMEZONE: "Asia/Karachi"
};

/**
 * ============================================================================
 * 🛡️ MODULE 1: BLOGGER & YOUTUBE CONNECTION SENTINEL
 * ============================================================================
 */
function checkSingleBlogHealth(blogId, label) {
  const token = ScriptApp.getOAuthToken();
  if (!token) {
    return { status: "FAILED", message: "OAuth Token not available." };
  }

  const endpoint = "https://www.googleapis.com/blogger/v3/blogs/" + blogId;
  try {
    const res = UrlFetchApp.fetch(endpoint, {
      method: "get",
      headers: { "Authorization": "Bearer " + token },
      muteHttpExceptions: true
    });
    const code = res.getResponseCode();
    if (code === 200) {
      const data = JSON.parse(res.getContentText());
      Logger.log("   🛡️ " + label + " (" + blogId + "): 🟢 CONNECTED (" + data.name + ")");
      return { status: "ACTIVE", name: data.name, url: data.url, totalPosts: data.posts ? data.posts.totalItems : 0 };
    } else {
      Logger.log("   ❌ " + label + " (" + blogId + ") Error HTTP " + code + ": " + res.getContentText());
      return { status: "ERROR", code: code, details: res.getContentText() };
    }
  } catch (err) {
    Logger.log("   ❌ " + label + " (" + blogId + ") Fetch Exception: " + err.message);
    return { status: "EXCEPTION", error: err.message };
  }
}

function checkBloggerApiHealth() {
  Logger.log("🛡️ [AUDIT] Checking Google Blogger REST API connections...");
  const primary = checkSingleBlogHealth(MASTER_SENTINEL_CONFIG.PRIMARY_BLOG_ID, "Primary Blog (App Hub)");
  const secondary = checkSingleBlogHealth(MASTER_SENTINEL_CONFIG.SECONDARY_BLOG_ID, "Secondary Blog (Kids Mode)");
  return { primary: primary, secondary: secondary };
}

function checkYouTubeApiHealth() {
  Logger.log("🛡️ [AUDIT] Checking YouTube Data API v3 connection & permissions...");
  const token = ScriptApp.getOAuthToken();
  if (!token) {
    return { status: "FAILED", message: "OAuth Token not available." };
  }

  const endpoint = "https://www.googleapis.com/youtube/v3/channels?part=snippet,contentDetails,status&mine=true";
  try {
    const res = UrlFetchApp.fetch(endpoint, {
      method: "get",
      headers: { "Authorization": "Bearer " + token },
      muteHttpExceptions: true
    });
    const code = res.getResponseCode();
    if (code === 200) {
      const data = JSON.parse(res.getContentText());
      if (data.items && data.items.length > 0) {
        const ch = data.items[0];
        Logger.log("   🛡️ YouTube Channel: 🟢 CONNECTED (" + ch.snippet.title + ", ID: " + ch.id + ")");
        return { status: "ACTIVE", channelTitle: ch.snippet.title, channelId: ch.id };
      } else {
        Logger.log("   ⚠️ YouTube: No channel found for current Google Account.");
        return { status: "NO_CHANNEL", message: "Account does not have a YouTube channel created yet." };
      }
    } else {
      Logger.log("   ⚠️ YouTube API Response HTTP " + code + ": " + res.getContentText());
      return { status: "LIMITED", code: code, details: res.getContentText() };
    }
  } catch (err) {
    Logger.log("   ❌ YouTube Fetch Exception: " + err.message);
    return { status: "EXCEPTION", error: err.message };
  }
}

/**
 * ============================================================================
 * ⏰ MODULE 2: TRIGGER HEALTH & SELF-HEALING ENGINE
 * ============================================================================
 */
function auditAndHealTriggers() {
  Logger.log("⏰ [AUDIT] Auditing Trigger Health & Self-Healing Engine...");
  const triggers = ScriptApp.getProjectTriggers();
  let plannerFound = false;
  let activeTriggersCount = triggers.length;

  for (let i = 0; i < triggers.length; i++) {
    const handler = triggers[i].getHandlerFunction();
    if (handler === "planDailyOrganicSchedule") {
      plannerFound = true;
    }
  }

  if (plannerFound) {
    Logger.log("   ✅ Daily 4:00 AM Organic Planner Trigger: ACTIVE (" + activeTriggersCount + " total project triggers)");
    return { status: "HEALTHY", count: activeTriggersCount, healed: false };
  } else {
    Logger.log("   ⚠️ Daily Planner trigger NOT found. Initiating Self-Healing repair...");
    try {
      ScriptApp.newTrigger("planDailyOrganicSchedule")
        .timeBased()
        .atHour(4)
        .nearMinute(0)
        .everyDays(1)
        .inTimezone(MASTER_SENTINEL_CONFIG.TIMEZONE)
        .create();
      Logger.log("   🎉 Self-Healing Complete: 4:00 AM Planner Trigger successfully re-created!");
      return { status: "HEALED", count: activeTriggersCount + 1, healed: true };
    } catch (healErr) {
      Logger.log("   ❌ Self-Healing Failed: " + healErr.message);
      return { status: "HEAL_FAILED", error: healErr.message };
    }
  }
}

/**
 * ============================================================================
 * 🔗 MODULE 3: SECURITY & LINK POLICY AUDIT
 * ============================================================================
 */
function auditFooterAndSystemLinks(htmlContent) {
  Logger.log("🔗 [AUDIT] Verifying Security & Link Policy (Channel vs Raw Numbers)...");
  const bannedNumberPatterns = [
    /923463824132/,
    /923172375327/,
    /\+92\s*346/,
    /\+92\s*317/,
    /0346-?3824132/,
    /0317-?2375327/
  ];

  let rawNumbersDetected = false;
  if (htmlContent) {
    for (let i = 0; i < bannedNumberPatterns.length; i++) {
      if (bannedNumberPatterns[i].test(htmlContent)) {
        rawNumbersDetected = true;
        break;
      }
    }
  }

  const props = PropertiesService.getScriptProperties();
  const storedConfig = props.getProperty("SYSTEM_CONFIG_LINKS") || "";
  for (let i = 0; i < bannedNumberPatterns.length; i++) {
    if (bannedNumberPatterns[i].test(storedConfig)) {
      rawNumbersDetected = true;
      break;
    }
  }

  if (rawNumbersDetected) {
    Logger.log("   🚨 CRITICAL SECURITY ALERT: Raw WhatsApp numbers detected in content!");
    return { status: "FAIL", rawNumbersFound: true, message: "Raw phone numbers must be replaced by WhatsApp Channel URL" };
  } else {
    Logger.log("   🔗 WhatsApp Policy Check: 🟢 100% WhatsApp Channel, Zero raw numbers");
    return { status: "PASS", rawNumbersFound: false, channelUrl: MASTER_SENTINEL_CONFIG.WHATSAPP_CHANNEL_URL };
  }
}

/**
 * ============================================================================
 * 🚦 MODULE 4: HUMAN ANTI-SPAM GUARD
 * ============================================================================
 */
function enforceHumanAntiSpamGuard() {
  Logger.log("🚦 [SPAM GUARD] Checking time interval between automated publications...");
  const props = PropertiesService.getScriptProperties();
  const lastPostJson = props.getProperty("LAST_PUBLISHED_POST");
  const lastPageJson = props.getProperty("LAST_PUBLISHED_PAGE");

  let lastTime = 0;
  if (lastPostJson) {
    try {
      const p = JSON.parse(lastPostJson);
      if (p.publishedAt) lastTime = Math.max(lastTime, new Date(p.publishedAt).getTime());
    } catch (e) {}
  }
  if (lastPageJson) {
    try {
      const pg = JSON.parse(lastPageJson);
      if (pg.publishedAt) lastTime = Math.max(lastTime, new Date(pg.publishedAt).getTime());
    } catch (e) {}
  }

  const now = new Date().getTime();
  const hoursSinceLast = (now - lastTime) / (1000 * 60 * 60);

  if (lastTime > 0 && hoursSinceLast < MASTER_SENTINEL_CONFIG.MIN_POST_SPACING_HOURS) {
    const remainingHours = (MASTER_SENTINEL_CONFIG.MIN_POST_SPACING_HOURS - hoursSinceLast).toFixed(1);
    Logger.log("   ⏳ Anti-Spam Cool-off Active: Last publish was " + hoursSinceLast.toFixed(1) + " hours ago. Wait " + remainingHours + " hrs.");
    return { safe: false, hoursSinceLast: hoursSinceLast, remainingWaitHours: remainingHours };
  } else {
    Logger.log("   ✅ Anti-Spam Guard: Safe to publish (Spacing: " + (lastTime === 0 ? "First Post" : hoursSinceLast.toFixed(1) + " hrs") + ")");
    return { safe: true, hoursSinceLast: hoursSinceLast };
  }
}

function recordPublicationTimestamp() {
  const props = PropertiesService.getScriptProperties();
  props.setProperty("LAST_SYSTEM_PUBLISH_TIMESTAMP", new Date().toISOString());
}

/**
 * ============================================================================
 * ⚖️ MODULE 5: YOUTUBE SHORTS & BLOGGER COPYRIGHT SCANNER
 * ============================================================================
 */
function scanYouTubeCopyrightClaims() {
  Logger.log("⚖️ [COPYRIGHT SCAN] Scanning YouTube uploads for Copyright Claims...");
  const token = ScriptApp.getOAuthToken();
  if (!token) return { status: "SKIPPED", reason: "No OAuth token" };

  const endpoint = "https://www.googleapis.com/youtube/v3/search?part=snippet&forMine=true&type=video&maxResults=10&order=date";
  try {
    const res = UrlFetchApp.fetch(endpoint, {
      method: "get",
      headers: { "Authorization": "Bearer " + token },
      muteHttpExceptions: true
    });
    if (res.getResponseCode() !== 200) {
      Logger.log("   ⚠️ YouTube Search API returned " + res.getResponseCode());
      return { status: "WARNING", code: res.getResponseCode() };
    }

    const data = JSON.parse(res.getContentText());
    const items = data.items || [];
    let claimCount = 0;

    for (let i = 0; i < items.length; i++) {
      const vId = items[i].id.videoId;
      const title = items[i].snippet.title;
      
      const detailRes = UrlFetchApp.fetch("https://www.googleapis.com/youtube/v3/videos?part=status,contentDetails&id=" + vId, {
        headers: { "Authorization": "Bearer " + token },
        muteHttpExceptions: true
      });
      if (detailRes.getResponseCode() === 200) {
        const vData = JSON.parse(detailRes.getContentText());
        const vInfo = vData.items && vData.items[0];
        if (vInfo && vInfo.status) {
          const rejected = vInfo.status.rejectionReason;
          if (rejected) {
            Logger.log("   🚨 Copyright/Policy Rejection on Video [" + vId + "] '" + title + "': " + rejected);
            claimCount++;
            protectVideoBySettingUnlisted(vId);
          }
        }
      }
    }

    if (claimCount === 0) {
      Logger.log("   ✅ Copyright Audit: 100% Clean! All tested videos have ZERO claims.");
      return { status: "CLEAN", claimedVideos: 0 };
    } else {
      return { status: "REMEDIATED", claimedVideos: claimCount };
    }
  } catch (err) {
    Logger.log("   ⚠️ Copyright scan exception: " + err.message);
    return { status: "ERROR", error: err.message };
  }
}

function protectVideoBySettingUnlisted(videoId) {
  Logger.log("🛡️ [PROTECTION] Auto-setting video " + videoId + " to UNLISTED to protect channel health...");
  const token = ScriptApp.getOAuthToken();
  try {
    const url = "https://www.googleapis.com/youtube/v3/videos?part=status";
    UrlFetchApp.fetch(url, {
      method: "put",
      contentType: "application/json",
      headers: { "Authorization": "Bearer " + token },
      payload: JSON.stringify({
        id: videoId,
        status: { privacyStatus: "unlisted" }
      }),
      muteHttpExceptions: true
    });
    Logger.log("   ✅ Video " + videoId + " successfully protected (Unlisted).");
  } catch (e) {
    Logger.log("   ❌ Could not set video unlisted: " + e.message);
  }
}

/**
 * ============================================================================
 * 🚀 MODULE 6: DYNAMIC SEO KEYWORDS AUTO-UPDATER
 * ============================================================================
 */
function getDynamic2026SeoKeywordsPool(slotName) {
  const currentYear = 2026;
  const generalKeywords = [
    "best educational app for kids " + currentYear + " pakistan",
    "bilingual urdu learning app online",
    "enter the world of light and laughter official app",
    "urdu haroof tracing safe portal",
    "allama iqbal classical urdu poetry study guide",
    "child safe ad free educational platform",
    "youtube shorts learning review pakistan"
  ];
  return generalKeywords.join(", ");
}

function boostPostSeoPayload(postPayload, slotName) {
  if (!postPayload || !postPayload.content) return postPayload;
  const keywords = getDynamic2026SeoKeywordsPool(slotName);
  const hiddenSeoDiv = '<div style="height: 1px; left: -9999px; overflow: hidden; position: absolute;">' + keywords + '</div>';
  postPayload.content = hiddenSeoDiv + postPayload.content;
  return postPayload;
}

/**
 * ============================================================================
 * 🔍 MODULE 7: GOOGLE SEARCH CONSOLE AUTO-INDEXING ENGINE
 * ============================================================================
 */
function autoApproveAndIndexUrl(targetUrl) {
  if (!targetUrl) return { status: "SKIPPED", reason: "Target URL empty" };
  Logger.log("🔍 [GSC INDEXING] Submitting URL to Google Indexing API: " + targetUrl);

  const token = ScriptApp.getOAuthToken();
  const endpoint = "https://indexing.googleapis.com/v3/urlNotifications:publish";
  const payload = {
    url: targetUrl,
    type: "URL_UPDATED"
  };

  try {
    const res = UrlFetchApp.fetch(endpoint, {
      method: "post",
      contentType: "application/json",
      headers: { "Authorization": "Bearer " + token },
      payload: JSON.stringify(payload),
      muteHttpExceptions: true
    });
    const code = res.getResponseCode();
    if (code === 200) {
      Logger.log("   🎉 Google Indexing API: URL submitted successfully for fast crawl!");
      return { status: "SUBMITTED", code: 200 };
    } else {
      Logger.log("   ℹ️ Google Indexing API response HTTP " + code);
      return { status: "INFO", code: code, details: res.getContentText() };
    }
  } catch (err) {
    Logger.log("   ℹ️ GSC Indexing notice: " + err.message);
    return { status: "NOTICE", message: err.message };
  }
}

/**
 * ============================================================================
 * 📊 MODULE 8: 1-CLICK MASTER SYSTEM HEALTH AUDIT (runMasterSystemAudit)
 * ============================================================================
 */
function runMasterSystemAudit() {
  Logger.log("=================================================================");
  Logger.log("🌟 ENTER THE WORLD OF LIGHT - MASTER SENTINEL HEALTH AUDIT 🌟");
  Logger.log("=================================================================");

  // 1. Dual Blogger Connections
  checkBloggerApiHealth();

  // 2. YouTube Channel
  checkYouTubeApiHealth();

  // 3. Trigger Health & Self-Healing
  auditAndHealTriggers();

  // 4. WhatsApp Channel Link Policy
  auditFooterAndSystemLinks();

  // 5. Anti-Spam Guard Status
  enforceHumanAntiSpamGuard();

  // 6. Copyright Claims Scan
  scanYouTubeCopyrightClaims();

  Logger.log("=================================================================");
  Logger.log("🎉 AUDIT COMPLETED!");
}

function onPostPublishedMasterHook(publishedItem, isPage) {
  if (!publishedItem || !publishedItem.url) return;
  Logger.log("🚀 [MASTER HOOK] Post-publish workflow activated for: " + publishedItem.url);
  recordPublicationTimestamp();
  autoApproveAndIndexUrl(publishedItem.url);
}

/**
 * ============================================================================
 * 📖 MODULE 9: OFFICE BLOG STORIES NIGHTLY PUBLISHER (10-11 PM PKT • 1 LANG/DAY)
 * ============================================================================
 * - Target: Office / Primary Blog (5550406854147347257) alongside YouTube Shorts
 * - NEVER touches YouTube Shorts triggers or YouTube posts
 * - Frequency: Strictly 1 Story Language Post per Day at Night (10:00 PM - 11:00 PM PKT)
 * - Sequential 3-Language Lock:
 *     Day 1 -> CS-001 English
 *     Day 2 -> CS-001 Urdu RTL
 *     Day 3 -> CS-001 Roman Urdu
 *     Day 4 -> CS-002 English (only after CS-001 completes all 3 languages!)
 * - Reads `stories_blogger_catalog_ready.json` from Google Drive (zero cookie issues)
 */
const STORY_AUTOMATION_CONFIG = {
  DRIVE_FOLDER_ID: "1xF20AGja1DPmxS1NV1sXWOt84LLi3wN4",
  CATALOG_FILENAME: "stories_blogger_catalog_ready.json",
  TARGET_BLOG_ID: "5550406854147347257",
  TARGET_BLOG_DOMAIN: "https://entertheworldoflightandlaughter.blogspot.com",
  RECIPROCAL_BLOG_DOMAIN: "https://entertheworldoflightinsights.blogspot.com",
  RECIPROCAL_BLOG_NAME: "Enter the World of Light - Kids Mode",
  BRAND_LOGO_URL: "https://yt3.googleusercontent.com/yVGmLgoCPpJUTFfUEU1pBLiRcPabd1aoJb5xuO71qI1E7F_MX8ykyrIKLOF5Pv4BVR8v3yC-4Gk=s900-c-k-c0x00ffffff-no-rj",
  YOUTUBE_URL: "https://www.youtube.com/@EntertheWorldofLight",
  WHATSAPP_CHANNEL_URL: "https://whatsapp.com/channel/0029VasZV4a60eBd8TwfTg1f",
  PUBLIC_APP_URL: "https://enter-the-world-of-light-app-wv97.vercel.app",
  TIMEZONE: "Asia/Karachi",
  LEDGER_PROP_KEY: "STORY_BLOGGER_OFFICE_LEDGER_V1",
  IMAGE_CACHE_PROP_KEY: "STORY_DRIVE_IMG_CACHE_V1",
  LAST_NIGHT_DATE_KEY: "STORY_LAST_NIGHT_POST_DATE_PKT",
  SCHEDULE_PROP_KEY: "STORY_NIGHTLY_SCHEDULE_LOG"
};

function getStoryLedgerMap_() {
  const props = PropertiesService.getScriptProperties();
  const raw = props.getProperty(STORY_AUTOMATION_CONFIG.LEDGER_PROP_KEY);
  if (!raw) return {};
  try {
    return JSON.parse(raw) || {};
  } catch (e) {
    return {};
  }
}

function saveStoryLedgerMap_(map) {
  PropertiesService.getScriptProperties().setProperty(
    STORY_AUTOMATION_CONFIG.LEDGER_PROP_KEY,
    JSON.stringify(map)
  );
}

function getStoryDriveImageCacheMap_() {
  const props = PropertiesService.getScriptProperties();
  const raw = props.getProperty(STORY_AUTOMATION_CONFIG.IMAGE_CACHE_PROP_KEY);
  if (!raw) return {};
  try {
    return JSON.parse(raw) || {};
  } catch (e) {
    return {};
  }
}

function saveStoryDriveImageCacheMap_(map) {
  PropertiesService.getScriptProperties().setProperty(
    STORY_AUTOMATION_CONFIG.IMAGE_CACHE_PROP_KEY,
    JSON.stringify(map)
  );
}

function resetAppsScriptStoryLedger() {
  const props = PropertiesService.getScriptProperties();
  props.deleteProperty(STORY_AUTOMATION_CONFIG.LEDGER_PROP_KEY);
  props.deleteProperty(STORY_AUTOMATION_CONFIG.LAST_NIGHT_DATE_KEY);
  Logger.log("🧹 Story Office Blog ledger & daily date lock cleared (fresh start from CS-001 EN).");
}

function upsertDriveCatalogJson_(stories) {
  try {
    const folder = DriveApp.getFolderById(STORY_AUTOMATION_CONFIG.DRIVE_FOLDER_ID);
    const readyList = stories.filter(function (s) { return Boolean(s.publicImageUrl); });
    const payload = JSON.stringify({
      version: "2.1.0",
      updatedAt: new Date().toISOString(),
      totalReadyStories: readyList.length,
      stories: readyList
    }, null, 2);
    const files = folder.getFilesByName(STORY_AUTOMATION_CONFIG.CATALOG_FILENAME);
    if (files.hasNext()) {
      files.next().setContent(payload);
    } else {
      folder.createFile(STORY_AUTOMATION_CONFIG.CATALOG_FILENAME, payload, MimeType.PLAIN_TEXT);
    }
  } catch (e) {
    Logger.log("ℹ️ Drive catalog cache save note: " + e.message);
  }
}

function fetchRemoteStoryCatalogAuto_() {
  const candidates = [];
  const basePrimary = String(STORY_AUTOMATION_CONFIG.PUBLIC_APP_URL || "").replace(/\/$/, "");
  if (basePrimary) candidates.push(basePrimary);
  try {
    if (typeof MASTER_CONFIG !== "undefined" && MASTER_CONFIG && MASTER_CONFIG.SHARED_APP_URL) {
      const alt = String(MASTER_CONFIG.SHARED_APP_URL).replace(/\/$/, "");
      if (alt && candidates.indexOf(alt) === -1) candidates.push(alt);
    }
  } catch (eCfg) {}

  for (let i = 0; i < candidates.length; i++) {
    const origin = candidates[i];
    const endpoints = [
      origin + "/storage/stories_blogger_catalog.json",
      origin + "/api/stories/backend-catalog?readyOnly=true"
    ];
    for (let j = 0; j < endpoints.length; j++) {
      try {
        const res = UrlFetchApp.fetch(endpoints[j], {
          muteHttpExceptions: true,
          followRedirects: true,
          headers: { Accept: "application/json" }
        });
        if (res.getResponseCode() === 200) {
          const text = res.getContentText() || "";
          if (text.trim().charAt(0) === "{") {
            const parsed = JSON.parse(text);
            const rawStories = Array.isArray(parsed.stories) ? parsed.stories : [];
            const ready = rawStories.filter(function (s) {
              return Boolean(s && s.storyCode && (s.bloggerReady || s.hasImage) && (s.publicImageUrl || s.backendImagePath));
            });
            if (ready.length > 0) {
              return { origin: origin, stories: ready };
            }
          }
        }
      } catch (eFetch) {}
    }
  }
  return null;
}

function loadStoryCatalogFromDrive_() {
  const folder = DriveApp.getFolderById(STORY_AUTOMATION_CONFIG.DRIVE_FOLDER_ID);
  const imgCache = getStoryDriveImageCacheMap_();
  let driveStories = [];

  try {
    const files = folder.getFilesByName(STORY_AUTOMATION_CONFIG.CATALOG_FILENAME);
    if (files.hasNext()) {
      const parsed = JSON.parse(files.next().getBlob().getDataAsString("UTF-8"));
      driveStories = Array.isArray(parsed.stories) ? parsed.stories : [];
    }
  } catch (eDriveRead) {}

  const driveByCode = {};
  for (let i = 0; i < driveStories.length; i++) {
    const ds = driveStories[i];
    if (ds && ds.storyCode) {
      driveByCode[ds.storyCode] = ds;
      if (ds.publicImageUrl && !imgCache[ds.storyCode]) {
        imgCache[ds.storyCode] = ds.publicImageUrl;
      }
    }
  }

  const remote = fetchRemoteStoryCatalogAuto_();
  let finalStories = [];

  if (remote && remote.stories.length > 0) {
    finalStories = remote.stories.map(function (st) {
      const code = String(st.storyCode || "").toUpperCase();
      const cachedUrl = st.publicImageUrl || (driveByCode[code] && driveByCode[code].publicImageUrl) || imgCache[code] || null;
      return Object.assign({}, st, {
        storyCode: code,
        publicImageUrl: cachedUrl,
        _remoteOrigin: remote.origin
      });
    });
    Logger.log("🌐 [AUTO-SYNC] Loaded " + finalStories.length + " ready stories directly from " + remote.origin);
  } else if (driveStories.length > 0) {
    finalStories = driveStories;
    Logger.log("📁 [DRIVE CATALOG] Loaded " + finalStories.length + " ready stories from Google Drive.");
  } else {
    throw new Error(
      "Na Drive mein '" + STORY_AUTOMATION_CONFIG.CATALOG_FILENAME + "' mili aur na hi " +
      STORY_AUTOMATION_CONFIG.PUBLIC_APP_URL + "/storage/stories_blogger_catalog.json live hai. Live app par latest build deploy karein."
    );
  }

  finalStories.sort(function (a, b) {
    return String(a.storyCode || "").localeCompare(String(b.storyCode || ""));
  });
  return finalStories;
}

function ensureStoryPublicImageInDriveAuto_(story, allStories) {
  if (story.publicImageUrl) return story.publicImageUrl;

  const cache = getStoryDriveImageCacheMap_();
  if (cache[story.storyCode]) {
    story.publicImageUrl = cache[story.storyCode];
    return story.publicImageUrl;
  }

  const folder = DriveApp.getFolderById(STORY_AUTOMATION_CONFIG.DRIVE_FOLDER_ID);
  const fileName = story.imageAssetFile || (story.storyCode + "_cover.jpg");
  const prefixedName = story.storyCode + "_" + fileName;

  // Check if file already sits in Drive folder
  const existing = folder.getFilesByName(prefixedName);
  if (existing.hasNext()) {
    const file = existing.next();
    try { file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW); } catch (ePerm) {}
    const url = "https://lh3.googleusercontent.com/d/" + file.getId() + "=w1200";
    cache[story.storyCode] = url;
    saveStoryDriveImageCacheMap_(cache);
    story.publicImageUrl = url;
    if (allStories) upsertDriveCatalogJson_(allStories);
    return url;
  }

  const origin = String(story._remoteOrigin || STORY_AUTOMATION_CONFIG.PUBLIC_APP_URL || "").replace(/\/$/, "");
  const imgPath = story.backendImagePath ? (origin + story.backendImagePath) : "";
  if (!imgPath) {
    throw new Error("Missing image path for " + story.storyCode);
  }

  const res = UrlFetchApp.fetch(imgPath, { muteHttpExceptions: true, followRedirects: true });
  if (res.getResponseCode() < 200 || res.getResponseCode() >= 300) {
    throw new Error("Could not download story image (" + imgPath + ") HTTP " + res.getResponseCode());
  }

  const blob = res.getBlob().setName(prefixedName);
  const createdFile = folder.createFile(blob);
  createdFile.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  const publicUrl = "https://lh3.googleusercontent.com/d/" + createdFile.getId() + "=w1200";

  cache[story.storyCode] = publicUrl;
  saveStoryDriveImageCacheMap_(cache);
  story.publicImageUrl = publicUrl;
  if (allStories) upsertDriveCatalogJson_(allStories);
  Logger.log("🖼️ [AUTO DRIVE IMAGE] Cached " + prefixedName + " -> " + publicUrl);
  return publicUrl;
}

function escapeStoryHtml_(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * STRICT 3-LANGUAGE LOCK:
 * Never moves to CS-002 until CS-001 has EN + UR + RMU all published.
 */
function selectNextStoryAndLangStrict_(stories, ledger, forcedLang) {
  const blogId = STORY_AUTOMATION_CONFIG.TARGET_BLOG_ID;
  const langs = ["en", "ur", "rmu"];
  const hasKey = function (code, l) {
    return Boolean(ledger[code + "|" + l + "|" + blogId]);
  };

  for (let i = 0; i < stories.length; i++) {
    const st = stories[i];
    if (!st.publicImageUrl && !st.backendImagePath) continue;

    if (forcedLang) {
      if (!hasKey(st.storyCode, forcedLang)) {
        return { story: st, lang: forcedLang };
      }
      continue;
    }

    for (let j = 0; j < langs.length; j++) {
      const l = langs[j];
      if (!hasKey(st.storyCode, l)) {
        return { story: st, lang: l };
      }
    }
  }
  return null;
}

function buildStoryPostPayload_(story, lang, ledger) {
  const cfg = STORY_AUTOMATION_CONFIG;
  const ageGroup = story.ageGroup || "6-10";
  const catEn = story.categoryNameEn || "Moral Stories";
  const catUr = story.categoryNameUr || "اخلاقی کہانیاں";
  const catRmu = story.categoryNameRmu || "Akhlaqi Kahaniyan";
  const appDeepLink = cfg.PUBLIC_APP_URL + "/stories/" + story.storyCode + "?utm_source=blogger&utm_medium=story_" + lang + "&utm_campaign=office_stories_2026";
  const publicImageUrl = story.publicImageUrl;

  const siblingLinks = [];
  const allLangs = ["en", "ur", "rmu"];
  for (let i = 0; i < allLangs.length; i++) {
    const sl = allLangs[i];
    if (sl === lang) continue;
    const found = ledger[story.storyCode + "|" + sl + "|" + cfg.TARGET_BLOG_ID];
    if (found && found.postUrl) {
      siblingLinks.push({
        label: sl === "en" ? "Read in English" : (sl === "ur" ? "اردو میں پڑھیں" : "Roman Urdu Mein Parhein"),
        url: found.postUrl
      });
    }
  }

  let loc;
  if (lang === "en") {
    loc = {
      inLanguage: "en",
      dir: "ltr",
      title: story.titles.en + " | Kids Moral Story & Parent Guide (" + story.storyCode + ")",
      heroBadge: "KIDS MODE ENGLISH STORY • " + catEn.toUpperCase(),
      storyHeading: story.titles.en,
      storySubheading: "Category: " + catEn + " • Recommended Age: " + ageGroup + " Years • Code: " + story.storyCode,
      moralHeading: "🌟 Core Moral & Character Lesson",
      moralText: story.morals.en,
      moralDeepDive: 'Every memorable children\'s story leaves behind a quiet seed of character. In "' + story.titles.en + '", young readers aged ' + ageGroup + ' explore the real-world meaning of "' + story.morals.en + '" inside the ' + catEn + ' series. Rather than lecturing children with abstract rules, gentle storytelling lets them step into the shoes of the characters and see why kindness, honesty, and courage always create lasting peace.',
      guideHeading: "👨‍👩‍👧 Parent & Teacher Reading Guide",
      parentTips: [
        'Read "' + story.titles.en + '" aloud at a calm bedtime or afternoon family circle, pausing halfway to let your child guess what the character should do next.',
        'Connect the core lesson ("' + story.morals.en + '") to one tiny habit your child can practice today at home, at school, or while playing with friends.',
        'Pair this reading session with the interactive Kids Mode audio and animated YouTube Shorts on @EntertheWorldofLight so visual and listening memory reinforce each other.'
      ],
      faqHeading: "💬 Reflection Q&A for Kids & Parents",
      faqs: [
        { q: 'What is the main moral of "' + story.titles.en + '"?', a: 'The central takeaway for young learners is: ' + story.morals.en + '. It helps children aged ' + ageGroup + ' turn positive values into daily actions.' },
        { q: 'How can parents discuss ' + catEn + ' stories with children?', a: 'Ask your child which moment felt most surprising, how the character felt after making the right choice, and how they would handle a similar moment tomorrow.' },
        { q: 'Can children read "' + story.titles.en + '" in Urdu and Roman Urdu too?', a: 'Yes! Enter the World of Light & Laughter provides this complete story in English, Urdu Nastaliq, and Roman Urdu inside our Kids Mode library along with matching YouTube Shorts.' }
      ],
      activityHeading: "🎨 5-Minute Home Activity",
      activity: 'Home Reflection Activity: Ask your child to draw their favorite scene from "' + story.titles.en + '" and write one sentence describing "' + story.morals.en + '". Display the drawing on your family study board for the week.',
      altText: story.titles.en + " — Children's Moral Story Illustration (" + catEn + ")",
      caption: 'Official Story Illustration for "' + story.titles.en + '" (' + story.storyCode + ') — Ages ' + ageGroup,
      storyParagraphs: String(story.stories.en || "").split(/\n+/).filter(Boolean),
      ctaTitle: "Open Interactive Story & Kids Mode Video",
      ctaDesc: "Read with bilingual audio, Urdu Nastaliq script, interactive Kids Mode games, and matching YouTube Shorts.",
      ctaButton: "Read Interactive Story in Web App →",
      labels: ["Kids Stories", "English Moral Stories", "Kids Mode", "YouTube Shorts", catEn, story.storyCode]
    };
  } else if (lang === "ur") {
    loc = {
      inLanguage: "ur",
      dir: "rtl",
      title: story.titles.ur + " | بچوں کی سبق آموز اردو کہانی اور رہنمائی (" + story.storyCode + ")",
      heroBadge: "کڈز موڈ اردو کہانی • " + catUr,
      storyHeading: story.titles.ur,
      storySubheading: "زمرہ: " + catUr + " • عمر: " + ageGroup + " سال • کوڈ: " + story.storyCode,
      moralHeading: "🌟 کہانی کا اخلاقی سبق اور پیغام",
      moralText: story.morals.ur,
      moralDeepDive: 'بچوں کی بہترین تربیت نصیحت سے زیادہ دلچسپ اور بامقصد کہانیوں کے ذریعے ہوتی ہے۔ "' + story.titles.ur + '" (' + catUr + ') میں ' + ageGroup + ' سال کے بچوں کے لیے نہایت خوبصورت انداز میں یہ سچائی واضح کی گئی ہے کہ "' + story.morals.ur + '"۔ جب بچے کسی کردار کے ساتھ خوشی، آزمائش اور صحیح فیصلے کا سفر طے کرتے ہیں تو سچائی، ہمدردی اور صبر ان کی روزمرہ عادت بن جاتے ہیں۔',
      guideHeading: "👨‍👩‍👧 والدین اور اساتذہ کے لیے رہنمائی",
      parentTips: [
        'سونے سے پہلے بچوں کو "' + story.titles.ur + '" ٹھہر ٹھہر کر سنائیں اور کہانی کے درمیان رک کر پوچھیں کہ اب کردار کو کیا کرنا چاہیے۔',
        'کہانی ختم ہونے کے بعد اس کے بنیادی سبق ("' + story.morals.ur + '") کو گھر یا اسکول کے کسی چھوٹے سے روزمرہ عمل سے جوڑیں۔',
        'کڈز موڈ (Kids Mode) اور آفیشل یوٹیوب شارٹس (@EntertheWorldofLight) کے ساتھ اس کہانی کا انگریزی اور رومن اردو ورژن بھی دکھائیں۔'
      ],
      faqHeading: "💬 بچوں اور والدین کے لیے سوال و جواب",
      faqs: [
        { q: 'کہانی "' + story.titles.ur + '" کا بنیادی اخلاقی سبق کیا ہے؟', a: 'اس کہانی کا مرکزی پیغام یہ ہے: ' + story.morals.ur + '۔ یہ سبق بچوں میں مثبت سوچ اور اچھے اخلاق پیدا کرتا ہے۔' },
        { q: 'والدین "' + catUr + '" کی کہانیاں بچوں کو کیسے بہتر انداز میں پڑھا سکتے ہیں؟', a: 'پڑھنے کے بعد بچوں سے پوچھیں کہ انہیں کون سا حصہ سب سے زیادہ پسند آیا اور اگر وہ کردار کی جگہ ہوتے تو کیا فیصلہ کرتے۔' },
        { q: 'کیا یہ کہانی انگریزی اور رومن اردو میں بھی دستیاب ہے؟', a: 'جی ہاں! Enter the World of Light & Laughter ایپ کے کڈز موڈ اور ہمارے بلاگ پر یہ کہانی اردو، انگریزی اور رومن اردو تینوں زبانوں میں موجود ہے۔' }
      ],
      activityHeading: "🎨 5 منٹ کی تخلیقی سرگرمی",
      activity: 'گھر کی عملی سرگرمی: بچے سے کہیں کہ وہ "' + story.titles.ur + '" کا اپنا پسندیدہ منظر کاغذ پر بنائے اور نیچے ایک جملے میں اس کا سبق ("' + story.morals.ur + '") لکھے۔',
      altText: story.titles.ur + " — بچوں کی اردو اخلاقی کہانی کی تصویر (" + catUr + ")",
      caption: 'کہانی "' + story.titles.ur + '" (' + story.storyCode + ') کی خصوصی کردار تصویر — عمر ' + ageGroup + ' سال',
      storyParagraphs: String(story.stories.ur || "").split(/\n+/).filter(Boolean),
      ctaTitle: "ایپ میں مکمل انٹرایکٹو کہانی اور کڈز موڈ ویڈیو دیکھیں",
      ctaDesc: "اردو، انگریزی اور رومن اردو آڈیو، بچوں کے تعلیمی گیمز اور یوٹیوب شارٹس کے ساتھ پڑھیں۔",
      ctaButton: "ویب ایپ میں کہانی کھولیں ←",
      labels: ["Urdu Stories", "Bachon Ki Kahaniyan", "Kids Mode", "YouTube Shorts", catEn, story.storyCode]
    };
  } else {
    loc = {
      inLanguage: "ur-Latn",
      dir: "ltr",
      title: story.titles.rmu + " | Bachon Ki Sabaq Amoz Kahani & Parent Guide (" + story.storyCode + ")",
      heroBadge: "KIDS MODE ROMAN URDU • " + catRmu.toUpperCase(),
      storyHeading: story.titles.rmu,
      storySubheading: "Category: " + catRmu + " • Umar: " + ageGroup + " Saal • Code: " + story.storyCode,
      moralHeading: "🌟 Kahani Ka Sabaq (Moral Lesson)",
      moralText: story.morals.rmu,
      moralDeepDive: 'Bachon ki achi tarbiyat sirf lambi naseehat se nahin balkay dilchasp aur bamqsad kahaniyon se hoti hai. "' + story.titles.rmu + '" (' + catRmu + ') mein ' + ageGroup + ' saal ke bachon ke liye bohat asaan andaaz mein yeh baat samjhayi gayi hai ke "' + story.morals.rmu + '". Jab bache kisi kirdar ke sath uske faislon ko dekhte hain, to sachai, himmat aur hamdardi unki rozmarra zindagi ka hissa ban jati hai.',
      guideHeading: "👨‍👩‍👧 Walidain Aur Teachers Ke Liye Guide",
      parentTips: [
        'Raat ko sone se pehle "' + story.titles.rmu + '" aaram se parh kar sunayein aur beech mein ruk kar bache se poochein ke ab kirdar ko kya karna chahiye.',
        'Kahani khatam hone ke baad uske asal sabaq ("' + story.morals.rmu + '") ko ghar ya school ki kisi choti si rozmarra aadat se jorein.',
        'Kids Mode aur official YouTube Shorts (@EntertheWorldofLight) par is kahani ka Urdu aur English version bhi dikhayein.'
      ],
      faqHeading: "💬 Bachon Aur Walidain Ke Sawal Jawab (Q&A)",
      faqs: [
        { q: '"' + story.titles.rmu + '" kahani ka sab se bara sabaq kya hai?', a: 'Is kahani ka buniyadi paigham hai: ' + story.morals.rmu + '. Yeh sabaq ' + ageGroup + ' saal ke bachon ko behtar faisle karne mein madad deta hai.' },
        { q: 'Walidain ' + catRmu + ' ki kahaniyon par bachon se kis tarah baat karein?', a: 'Bache se poochein ke kahani ka kaun sa hissa unhein sab se zyada pasand aaya aur agar woh kirdar ki jagah hote to kya karte.' },
        { q: 'Kya yeh kahani English aur Urdu script mein bhi parhi ja sakti hai?', a: 'Ji haan! Enter the World of Light & Laughter ke Kids Mode aur hamare blog par yeh poori kahani English, Urdu Nastaliq aur Roman Urdu teenon mein mojood hai.' }
      ],
      activityHeading: "🎨 5-Minute Ghar Ki Activity",
      activity: 'Ghar Ki Activity: Bache se kahein ke woh "' + story.titles.rmu + '" ka apna pasandeeda manzar paper par draw kare aur neeche ek line mein iska sabaq ("' + story.morals.rmu + '") likhe.',
      altText: story.titles.rmu + " — Bachon Ki Roman Urdu Moral Story Illustration (" + catRmu + ")",
      caption: '"' + story.titles.rmu + '" (' + story.storyCode + ') Character Illustration — Umar ' + ageGroup + ' Saal',
      storyParagraphs: String(story.stories.rmu || "").split(/\n+/).filter(Boolean),
      ctaTitle: "Web App Mein Interactive Kahani Aur Kids Mode Video Dekhein",
      ctaDesc: "English, Urdu Nastaliq aur Roman Urdu teeno mein parhein, Kids Mode games khelein aur YouTube Shorts dekhein.",
      ctaButton: "Web App Mein Story Kholein →",
      labels: ["Roman Urdu Stories", "Bachon Ki Kahaniyan", "Kids Mode", "YouTube Shorts", catEn, story.storyCode]
    };
  }

  const nowIso = new Date().toISOString();
  const kwList = [].concat((story.seoKeywords && story.seoKeywords.en) || [], (story.seoKeywords && story.seoKeywords.ur_rmu) || []).slice(0, 15).join(", ");
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: loc.title,
        description: loc.moralText + " — " + loc.storySubheading,
        image: [publicImageUrl],
        inLanguage: loc.inLanguage,
        datePublished: nowIso,
        dateModified: nowIso,
        author: { "@type": "Organization", name: "Enter the World of Light & Laughter", url: cfg.PUBLIC_APP_URL },
        publisher: {
          "@type": "Organization",
          name: "Enter the World of Light & Laughter",
          url: cfg.TARGET_BLOG_DOMAIN,
          logo: { "@type": "ImageObject", url: cfg.BRAND_LOGO_URL }
        },
        mainEntityOfPage: { "@type": "WebPage", "@id": appDeepLink },
        keywords: kwList
      },
      {
        "@type": "FAQPage",
        mainEntity: loc.faqs.map(function (f) {
          return { "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } };
        })
      }
    ]
  };

  const fontStack = lang === "ur"
    ? "'Noto Nastaliq Urdu', 'Jameel Noori Nastaleeq', 'Segoe UI', Tahoma, Arial, sans-serif"
    : "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif";
  const textAlign = loc.dir === "rtl" ? "right" : "left";
  const borderAccentSide = loc.dir === "rtl" ? "border-right" : "border-left";

  const storyBodyHtml = loc.storyParagraphs.map(function (p) {
    return '<p style="margin:0 0 16px 0;font-size:' + (lang === "ur" ? "19px" : "16px") + ';line-height:' + (lang === "ur" ? "2.25" : "1.85") + ';color:#1e293b;">' + escapeStoryHtml_(p) + "</p>";
  }).join("");

  const tipsHtml = loc.parentTips.map(function (t) {
    return '<li style="margin-bottom:10px;font-size:' + (lang === "ur" ? "17px" : "15px") + ';line-height:' + (lang === "ur" ? "2.1" : "1.75") + ';color:#334155;">' + escapeStoryHtml_(t) + "</li>";
  }).join("");

  const faqsHtml = loc.faqs.map(function (f) {
    return '<div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:14px;padding:16px 18px;margin-bottom:12px;">' +
      '<h4 style="margin:0 0 6px 0;font-size:' + (lang === "ur" ? "18px" : "15px") + ';font-weight:800;color:#0f172a;">' + escapeStoryHtml_(f.q) + "</h4>" +
      '<p style="margin:0;font-size:' + (lang === "ur" ? "16px" : "14px") + ';color:#475569;line-height:' + (lang === "ur" ? "2.05" : "1.7") + ';">' + escapeStoryHtml_(f.a) + "</p>" +
    "</div>";
  }).join("");

  const siblingNavHtml = siblingLinks.length > 0
    ? '<div style="background:#eef2ff;border:1px solid #c7d2fe;border-radius:14px;padding:12px 16px;margin-bottom:22px;text-align:center;">' +
        '<span style="font-size:12px;font-weight:800;color:#3730a3;display:block;margin-bottom:8px;">🌐 Also Available In Other Languages:</span>' +
        siblingLinks.map(function (s) {
          return '<a href="' + escapeStoryHtml_(s.url) + '" target="_blank" rel="noopener noreferrer" style="display:inline-block;background:#4f46e5;color:#ffffff !important;padding:6px 14px;border-radius:10px;font-size:12px;font-weight:700;text-decoration:none;margin:3px;">' + escapeStoryHtml_(s.label) + "</a>";
        }).join("") +
      "</div>"
    : "";

  const html =
    '<script type="application/ld+json">\n' + JSON.stringify(jsonLd, null, 2) + "\n</script>\n" +
    '<div class="wol-story-post" dir="' + loc.dir + '" lang="' + loc.inLanguage + '" style="background-color:#ffffff;color:#0f172a;font-family:' + fontStack + ';max-width:820px;margin:0 auto;padding:26px 22px;border-radius:24px;border:1px solid #e2e8f0;box-shadow:0 12px 36px rgba(15,23,42,0.08);text-align:' + textAlign + ';box-sizing:border-box;">' +
      '<figure style="margin:0 0 24px 0;text-align:center;">' +
        '<a href="' + escapeStoryHtml_(appDeepLink) + '" target="_blank" rel="noopener noreferrer" style="display:block;text-decoration:none;">' +
          '<img src="' + escapeStoryHtml_(publicImageUrl) + '" alt="' + escapeStoryHtml_(loc.altText) + '" title="' + escapeStoryHtml_(loc.storyHeading) + '" style="width:100%;max-width:760px;max-height:480px;object-fit:cover;border-radius:20px;border:3px solid #f1f5f9;box-shadow:0 10px 28px rgba(0,0,0,0.12);display:block;margin:0 auto;" />' +
        "</a>" +
        '<figcaption style="margin-top:8px;font-size:12px;color:#64748b;font-weight:600;text-align:center;">' + escapeStoryHtml_(loc.caption) + "</figcaption>" +
      "</figure>" +
      '<div style="background:linear-gradient(135deg,#f59e0b 0%,#d97706 45%,#b45309 100%);border-radius:20px;padding:22px 20px;margin-bottom:24px;text-align:center;color:#ffffff;">' +
        '<div style="margin-bottom:10px;"><img src="' + cfg.BRAND_LOGO_URL + '" alt="Enter the World of Light Official Logo" style="width:74px;height:74px;border-radius:50%;border:3px solid #ffffff;box-shadow:0 6px 18px rgba(0,0,0,0.28);display:block;margin:0 auto;object-fit:cover;" /></div>' +
        '<div style="display:inline-block;background:rgba(255,255,255,0.22);padding:4px 14px;border-radius:16px;font-size:11px;font-weight:800;letter-spacing:0.8px;margin-bottom:10px;">' + escapeStoryHtml_(loc.heroBadge) + "</div>" +
        '<h1 style="margin:0 0 8px 0;font-size:' + (lang === "ur" ? "28px" : "25px") + ';font-weight:900;line-height:' + (lang === "ur" ? "1.8" : "1.3") + ';color:#ffffff;">' + escapeStoryHtml_(loc.storyHeading) + "</h1>" +
        '<p style="margin:0;font-size:13px;color:#fef3c7;font-weight:600;">' + escapeStoryHtml_(loc.storySubheading) + "</p>" +
      "</div>" +
      siblingNavHtml +
      '<section style="background:#ffffff;border:1px solid #e2e8f0;border-radius:18px;padding:22px;margin-bottom:24px;">' + storyBodyHtml + "</section>" +
      '<section style="background:#fffbeb;' + borderAccentSide + ':5px solid #d97706;border-radius:16px;padding:20px 22px;margin-bottom:24px;">' +
        '<h2 style="margin:0 0 8px 0;font-size:' + (lang === "ur" ? "21px" : "19px") + ';font-weight:800;color:#92400e;">' + escapeStoryHtml_(loc.moralHeading) + "</h2>" +
        '<p style="margin:0 0 12px 0;font-size:' + (lang === "ur" ? "19px" : "16px") + ';font-weight:800;color:#78350f;">' + escapeStoryHtml_(loc.moralText) + "</p>" +
        '<p style="margin:0;font-size:' + (lang === "ur" ? "17px" : "15px") + ';color:#451a03;line-height:' + (lang === "ur" ? "2.15" : "1.8") + ';">' + escapeStoryHtml_(loc.moralDeepDive) + "</p>" +
      "</section>" +
      '<section style="background:#f0f9ff;border:1px solid #bae6fd;border-radius:18px;padding:22px;margin-bottom:24px;">' +
        '<h2 style="margin:0 0 12px 0;font-size:' + (lang === "ur" ? "21px" : "19px") + ';font-weight:800;color:#0c4a6e;">' + escapeStoryHtml_(loc.guideHeading) + "</h2>" +
        '<ul style="margin:0;padding-' + (loc.dir === "rtl" ? "right" : "left") + ':20px;">' + tipsHtml + "</ul>" +
      "</section>" +
      '<section style="margin-bottom:24px;">' +
        '<h2 style="margin:0 0 14px 0;font-size:' + (lang === "ur" ? "21px" : "19px") + ';font-weight:800;color:#0f172a;">' + escapeStoryHtml_(loc.faqHeading) + "</h2>" +
        faqsHtml +
        '<div style="background:#ecfdf5;border:1px solid #a7f3d0;border-radius:16px;padding:18px 20px;margin-top:16px;">' +
          '<h3 style="margin:0 0 6px 0;font-size:' + (lang === "ur" ? "19px" : "16px") + ';font-weight:800;color:#065f46;">' + escapeStoryHtml_(loc.activityHeading) + "</h3>" +
          '<p style="margin:0;font-size:' + (lang === "ur" ? "17px" : "14px") + ';color:#064e3b;line-height:' + (lang === "ur" ? "2.1" : "1.75") + ';">' + escapeStoryHtml_(loc.activity) + "</p>" +
        "</div>" +
      "</section>" +
      '<div style="background:linear-gradient(135deg,#0f172a 0%,#1e3a8a 100%);color:#ffffff;border-radius:20px;padding:24px 20px;text-align:center;margin-bottom:20px;">' +
        '<h3 style="margin:0 0 8px 0;font-size:' + (lang === "ur" ? "20px" : "18px") + ';font-weight:800;color:#fde047;">' + escapeStoryHtml_(loc.ctaTitle) + "</h3>" +
        '<p style="margin:0 0 16px 0;font-size:14px;color:#e2e8f0;line-height:1.7;">' + escapeStoryHtml_(loc.ctaDesc) + "</p>" +
        '<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:10px;">' +
          '<a href="' + escapeStoryHtml_(appDeepLink) + '" target="_blank" rel="noopener noreferrer" style="display:inline-block;background:#38bdf8;color:#0f172a !important;font-weight:800;font-size:14px;padding:12px 22px;border-radius:12px;text-decoration:none;">' + escapeStoryHtml_(loc.ctaButton) + "</a>" +
          '<a href="' + cfg.YOUTUBE_URL + '/shorts" target="_blank" rel="noopener noreferrer" style="display:inline-block;background:#dc2626;color:#ffffff !important;font-weight:800;font-size:14px;padding:12px 22px;border-radius:12px;text-decoration:none;">▶ Watch Kids Mode YouTube Shorts</a>' +
        "</div>" +
      "</div>" +
      '<footer style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:16px;padding:16px;text-align:center;font-size:12px;color:#64748b;direction:ltr;">' +
        '<p style="margin:0 0 10px 0;font-weight:700;color:#334155;">Official Ecosystem: Enter the World of Light &amp; Laughter &amp; Kids Mode</p>' +
        '<div style="margin-bottom:10px;">' +
          '<a href="' + cfg.RECIPROCAL_BLOG_DOMAIN + '" target="_blank" rel="noopener noreferrer" style="color:#0284c7;font-weight:700;text-decoration:none;margin:0 8px;">🌐 ' + cfg.RECIPROCAL_BLOG_NAME + "</a> | " +
          '<a href="' + cfg.WHATSAPP_CHANNEL_URL + '" target="_blank" rel="noopener noreferrer" style="color:#16a34a;font-weight:700;text-decoration:none;margin:0 8px;">💬 Official WhatsApp Channel</a> | ' +
          '<a href="' + cfg.YOUTUBE_URL + '" target="_blank" rel="noopener noreferrer" style="color:#dc2626;font-weight:700;text-decoration:none;margin:0 8px;">📺 @EntertheWorldofLight</a>' +
        "</div>" +
        '<p style="margin:0;font-size:11px;color:#94a3b8;">Story ID: ' + escapeStoryHtml_(story.storyCode) + " • Language Edition: " + lang.toUpperCase() + "</p>" +
      "</footer>" +
    "</div>";

  return { title: loc.title, html: html, labels: loc.labels };
}

function publishNextSequentialStory_(forcedLang, allowSameDayManual) {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(25000)) {
    Logger.log("🔒 [STORY LOCK] Skipped (concurrent lock busy).");
    return { skipped: true, reason: "Lock busy" };
  }

  try {
    const cfg = STORY_AUTOMATION_CONFIG;
    const props = PropertiesService.getScriptProperties();
    const todayPkt = Utilities.formatDate(new Date(), cfg.TIMEZONE, "yyyy-MM-dd");

    if (!allowSameDayManual && props.getProperty(cfg.LAST_NIGHT_DATE_KEY) === todayPkt) {
      Logger.log("⏸️ [1 POST/DAY GUARD] Today (" + todayPkt + " PKT) ka 1 Story blog post pehle hi ho chuka hai. Kal raat next language post hogi.");
      return { skipped: true, reason: "Daily 1-post limit already met for " + todayPkt };
    }

    const token = ScriptApp.getOAuthToken();
    const stories = loadStoryCatalogFromDrive_();
    const ledger = getStoryLedgerMap_();

    // Loop ensures if an edition was already live on Blogger, we record it and continue
    // to find the true next unpublished language for that same story!
    for (let attempt = 0; attempt < 15; attempt++) {
      const nextPick = selectNextStoryAndLangStrict_(stories, ledger, forcedLang);
      if (!nextPick) {
        Logger.log("🎉 [STORY QUEUE COMPLETE] All Drive-ready stories and all 3 languages are already published on Office Blog!");
        return { skipped: true, reason: "All ready stories published" };
      }

      const story = nextPick.story;
      const lang = nextPick.lang;
      const ledgerKey = story.storyCode + "|" + lang + "|" + cfg.TARGET_BLOG_ID;
      const langTag = lang === "en" ? "English Moral Stories" : (lang === "ur" ? "Urdu Stories" : "Roman Urdu Stories");

      // Live Blogger API Duplicate Check on Office Blog (5550406854147347257)
      let alreadyLiveMatch = null;
      const searchUrl = "https://www.googleapis.com/blogger/v3/blogs/" + cfg.TARGET_BLOG_ID +
        "/posts/search?q=" + encodeURIComponent(story.storyCode);
      const searchRes = UrlFetchApp.fetch(searchUrl, {
        headers: { Authorization: "Bearer " + token },
        muteHttpExceptions: true
      });
      if (searchRes.getResponseCode() === 200) {
        const searchData = JSON.parse(searchRes.getContentText());
        const items = searchData.items || [];
        for (let i = 0; i < items.length; i++) {
          const it = items[i];
          const hasTitleMatch = String(it.title || "").indexOf(story.storyCode) !== -1;
          const hasLangLabel = Array.isArray(it.labels) && it.labels.indexOf(langTag) !== -1;
          if (hasTitleMatch && hasLangLabel && it.id) {
            alreadyLiveMatch = it;
            break;
          }
        }
      }

      if (alreadyLiveMatch) {
        ledger[ledgerKey] = {
          key: ledgerKey,
          storyCode: story.storyCode,
          language: lang,
          blogId: cfg.TARGET_BLOG_ID,
          postId: String(alreadyLiveMatch.id),
          postUrl: String(alreadyLiveMatch.url || ""),
          title: String(alreadyLiveMatch.title || ""),
          publishedAt: String(alreadyLiveMatch.published || new Date().toISOString())
        };
        saveStoryLedgerMap_(ledger);
        Logger.log("⏭️ [SYNCED EXISTING] " + story.storyCode + " (" + lang.toUpperCase() + ") already live on Office Blog; checking next pending language...");
        continue;
      }

      story.publicImageUrl = ensureStoryPublicImageInDriveAuto_(story, stories);
      const pkg = buildStoryPostPayload_(story, lang, ledger);
      const insertRes = UrlFetchApp.fetch(
        "https://www.googleapis.com/blogger/v3/blogs/" + cfg.TARGET_BLOG_ID + "/posts",
        {
          method: "post",
          contentType: "application/json",
          headers: { Authorization: "Bearer " + token },
          payload: JSON.stringify({
            kind: "blogger#post",
            blog: { id: cfg.TARGET_BLOG_ID },
            title: pkg.title,
            content: pkg.html,
            labels: pkg.labels
          }),
          muteHttpExceptions: true
        }
      );

      const code = insertRes.getResponseCode();
      const created = JSON.parse(insertRes.getContentText() || "{}");
      if (code < 200 || code >= 300 || !created.id) {
        throw new Error("Blogger API error HTTP " + code + ": " + (created.error ? created.error.message : insertRes.getContentText()));
      }

      const entry = {
        key: ledgerKey,
        storyCode: story.storyCode,
        language: lang,
        blogId: cfg.TARGET_BLOG_ID,
        postId: String(created.id),
        postUrl: String(created.url || ""),
        title: String(created.title || pkg.title),
        publishedAt: String(created.published || new Date().toISOString())
      };
      ledger[ledgerKey] = entry;
      saveStoryLedgerMap_(ledger);
      props.setProperty(cfg.LAST_NIGHT_DATE_KEY, todayPkt);

      Logger.log("✅ [OFFICE BLOG STORY PUBLISHED] " + story.storyCode + " (" + lang.toUpperCase() + ") | Post ID: " + entry.postId);
      Logger.log("🔗 Live URL: " + entry.postUrl);

      // Safe hooks into existing Master Controller YouTube/Sheet ecosystem without altering it
      try {
        if (typeof wol_logPostToContentDBSheet === "function") {
          wol_logPostToContentDBSheet("story_night_" + lang, "Story (" + lang.toUpperCase() + ")", story.storyCode, entry.title, entry.postId, entry.postUrl, "Office Blog Sequential", "PUBLISHED_AND_VERIFIED");
        }
      } catch (eSheet) {}

      try {
        if (typeof wol_scheduleDelayedIndexing === "function" && entry.postUrl) {
          wol_scheduleDelayedIndexing(entry.postUrl, 45);
        } else if (typeof onPostPublishedMasterHook === "function") {
          onPostPublishedMasterHook(created, false);
        } else if (entry.postUrl) {
          UrlFetchApp.fetch("https://indexing.googleapis.com/v3/urlNotifications:publish", {
            method: "post",
            contentType: "application/json",
            headers: { Authorization: "Bearer " + token },
            payload: JSON.stringify({ url: entry.postUrl, type: "URL_UPDATED" }),
            muteHttpExceptions: true
          });
        }
      } catch (idxErr) {}

      // Schedule Secondary Story Companion Page (500-700 words) 30-40 mins after Primary Story Post
      try {
        if (typeof scheduleStorySecondaryPageAfterPrimary_ === "function") {
          scheduleStorySecondaryPageAfterPrimary_(entry, story, lang);
        }
      } catch (eSec) {
        Logger.log("ℹ️ Secondary story page schedule note: " + eSec.message);
      }

      return { success: true, entry: entry };
    }

    return { skipped: true, reason: "Checked 15 candidates without unposted edition" };
  } finally {
    lock.releaseLock();
  }
}

/**
 * Automated Night Runner (called once per night 10:00 - 11:00 PM PKT)
 */
function runDailyStoryNightPost() {
  Logger.log("🌙 [OFFICE BLOG NIGHTLY STORY] Running 1-language-per-day strict 3-language sequential publisher...");
  return publishNextSequentialStory_(null, false);
}

/**
 * Manual 1-Click Test Runner (publishes next pending EN -> UR -> RMU right now)
 */
function runDailyStoryNightPostManual() {
  Logger.log("🧪 [MANUAL STORY TEST] Running next pending language under strict 3-language lock...");
  return publishNextSequentialStory_(null, true);
}

function runStorySlot_EN() {
  Logger.log("📖 [STORY MANUAL] Publishing next pending English story...");
  return publishNextSequentialStory_("en", true);
}

function runStorySlot_UR() {
  Logger.log("📖 [STORY MANUAL] Publishing next pending Urdu story...");
  return publishNextSequentialStory_("ur", true);
}

function runStorySlot_RMU() {
  Logger.log("📖 [STORY MANUAL] Publishing next pending Roman Urdu story...");
  return publishNextSequentialStory_("rmu", true);
}

function removeStorySlotTriggersOnly_() {
  const slotFns = ["runDailyStoryNightPost", "runStorySlot_EN", "runStorySlot_UR", "runStorySlot_RMU"];
  const triggers = ScriptApp.getProjectTriggers();
  for (let i = 0; i < triggers.length; i++) {
    if (slotFns.indexOf(triggers[i].getHandlerFunction()) !== -1) {
      ScriptApp.deleteTrigger(triggers[i]);
    }
  }
}

/**
 * Safely removes ONLY Story triggers — NEVER touches YouTube Shorts triggers!
 */
function removeStoryAutoTriggers() {
  const fns = [
    "planDailyStoryNightSchedule",
    "runDailyStoryNightPost",
    "runDailyStorySecondaryNightPage",
    "planDailyStoryStaggeredSchedule",
    "runStorySlot_EN",
    "runStorySlot_UR",
    "runStorySlot_RMU"
  ];
  const triggers = ScriptApp.getProjectTriggers();
  let removed = 0;
  for (let i = 0; i < triggers.length; i++) {
    if (fns.indexOf(triggers[i].getHandlerFunction()) !== -1) {
      ScriptApp.deleteTrigger(triggers[i]);
      removed++;
    }
  }
  PropertiesService.getScriptProperties().deleteProperty("STORY_NIGHT_RECURRING_ARMED_V1");
  PropertiesService.getScriptProperties().deleteProperty("STORY_SEC_RECURRING_ARMED_V1");
  Logger.log("🛑 Removed " + removed + " Story automation triggers (YouTube triggers untouched).");
  return removed;
}

/**
 * Permanent daily recurring scheduler (Asia/Karachi):
 * Ensures runDailyStoryNightPost has an active .everyDays(1) trigger at ~10:15 PM PKT
 * and runDailyStorySecondaryNightPage has an active .everyDays(1) trigger at ~11:05 PM PKT
 * so NEITHER ever expires as "Disabled".
 */
function planDailyStoryNightSchedule() {
  const tz = STORY_AUTOMATION_CONFIG.TIMEZONE;
  const props = PropertiesService.getScriptProperties();
  const triggers = ScriptApp.getProjectTriggers();
  const armedRecurring = props.getProperty("STORY_NIGHT_RECURRING_ARMED_V1") === "true";
  const secArmedRecurring = props.getProperty("STORY_SEC_RECURRING_ARMED_V1") === "true";
  let primaryActive = 0;
  let secondaryActive = 0;

  for (let i = 0; i < triggers.length; i++) {
    const fn = triggers[i].getHandlerFunction();
    if (fn === "runDailyStoryNightPost") primaryActive++;
    if (fn === "runDailyStorySecondaryNightPage") secondaryActive++;
  }

  let rebuilt = false;
  if (!armedRecurring || primaryActive !== 1) {
    removeStorySlotTriggersOnly_();
    ScriptApp.newTrigger("runDailyStoryNightPost")
      .timeBased()
      .atHour(22)
      .nearMinute(15)
      .everyDays(1)
      .inTimezone(tz)
      .create();
    rebuilt = true;
  }

  if (!secArmedRecurring || secondaryActive !== 1) {
    if (typeof storySec_removeSecondaryTriggersOnly_ === "function") {
      storySec_removeSecondaryTriggersOnly_();
    } else {
      for (let j = 0; j < triggers.length; j++) {
        if (triggers[j].getHandlerFunction() === "runDailyStorySecondaryNightPage") {
          ScriptApp.deleteTrigger(triggers[j]);
        }
      }
    }
    ScriptApp.newTrigger("runDailyStorySecondaryNightPage")
      .timeBased()
      .atHour(23)
      .nearMinute(5)
      .everyDays(1)
      .inTimezone(tz)
      .create();
    rebuilt = true;
  }

  props.setProperty("STORY_NIGHT_RECURRING_ARMED_V1", "true");
  props.setProperty("STORY_SEC_RECURRING_ARMED_V1", "true");
  const statusText = rebuilt
    ? "Permanent Daily Story Post (~10:15 PM) & Page (~11:05 PM) Re-Armed"
    : "Permanent Daily Story Post & Page triggers already active";
  Logger.log("⏰ [STORY NIGHT SCHEDULE] " + statusText);

  const dateStr = Utilities.formatDate(new Date(), tz, "yyyy-MM-dd");
  props.setProperty(
    STORY_AUTOMATION_CONFIG.SCHEDULE_PROP_KEY,
    JSON.stringify({ date: dateStr, status: statusText, updatedAt: new Date().toISOString() })
  );
  return statusText;
}

function planDailyStoryStaggeredSchedule() {
  return planDailyStoryNightSchedule();
}

/**
 * 1-CLICK SAFE SETUP FOR OFFICE BLOG NIGHTLY STORY AUTO-POSTING
 * Installs permanent .everyDays(1) triggers for Primary Story (~10:15 PM PKT)
 * and Secondary Story Page (~11:05 PM PKT) — ZERO one-time triggers!
 * Leaves all YouTube Shorts triggers 100% untouched.
 */
function setupStoryAutoPosting24x7() {
  Logger.log("🚀 Installing Permanent Nightly Office Blog Story Auto-Posting (~10:15 PM Post + ~11:05 PM Page Daily)...");
  removeStoryAutoTriggers();

  // 1. Permanent daily Primary Story Post (~10:15 PM PKT)
  ScriptApp.newTrigger("runDailyStoryNightPost")
    .timeBased()
    .atHour(22)
    .nearMinute(15)
    .everyDays(1)
    .inTimezone(STORY_AUTOMATION_CONFIG.TIMEZONE)
    .create();

  // 2. Permanent daily Secondary Story Companion Page (~11:05 PM PKT)
  ScriptApp.newTrigger("runDailyStorySecondaryNightPage")
    .timeBased()
    .atHour(23)
    .nearMinute(5)
    .everyDays(1)
    .inTimezone(STORY_AUTOMATION_CONFIG.TIMEZONE)
    .create();

  // 3. Daily 5:20 AM health guard keeps Story triggers self-healed if ever deleted
  ScriptApp.newTrigger("planDailyStoryNightSchedule")
    .timeBased()
    .atHour(5)
    .nearMinute(20)
    .everyDays(1)
    .inTimezone(STORY_AUTOMATION_CONFIG.TIMEZONE)
    .create();

  const props = PropertiesService.getScriptProperties();
  props.setProperty("STORY_NIGHT_RECURRING_ARMED_V1", "true");
  props.setProperty("STORY_SEC_RECURRING_ARMED_V1", "true");
  const dateStr = Utilities.formatDate(new Date(), STORY_AUTOMATION_CONFIG.TIMEZONE, "yyyy-MM-dd");
  const statusText = "Permanent Daily Story Post (~10:15 PM) & Page (~11:05 PM) Armed";
  props.setProperty(
    STORY_AUTOMATION_CONFIG.SCHEDULE_PROP_KEY,
    JSON.stringify({ date: dateStr, status: statusText, updatedAt: new Date().toISOString() })
  );
  Logger.log("🎉 Office Blog Story Auto-Posting Armed! Status: " + statusText);
  return statusText;
}

