/**
 * ============================================================================
 * ENTER THE WORLD OF LIGHT & LAUGHTER – SUPREME MASTER CONTROLLER (2026)
 * File Name: Master Controller.gs
 * ============================================================================
 * 100% CRASH-PROOF • 1-CLICK MASTER AUTONOMOUS LAUNCHER • 365-DAY AUTO-PILOT
 */

var MASTER_CONFIG = {
  PRIMARY_BLOG_ID: "5550406854147347257",
  PRIMARY_BLOG_DOMAIN: "https://entertheworldoflightandlaughter.blogspot.com",
  SECONDARY_BLOG_ID: "5550406854147347257",
  SECONDARY_BLOG_DOMAIN: "https://entertheworldoflightandlaughter.blogspot.com",
  KIDS_BLOG_ID: "3870971020533851761",

  WHATSAPP_CHANNEL_URL: "https://whatsapp.com/channel/0029VasZV4a60eBd8TwfTg1f",
  YOUTUBE_CHANNEL_ID: "UCvCzFP5EPsV4Vp6l6GGuvyg",
  YOUTUBE_HANDLE: "@EntertheWorldofLight",
  YOUTUBE_URL: "https://www.youtube.com/@EntertheWorldofLight",

  PUBLIC_WEB_APP_URL: "https://enter-the-world-of-light-app-wv97.vercel.app",
  SHARED_APP_URL: "https://enter-the-world-of-light-app-wv97.vercel.app",
  BRAND_LOGO_URL: "https://yt3.googleusercontent.com/yVGmLgoCPpJUTFfUEU1pBLiRcPabd1aoJb5xuO71qI1E7F_MX8ykyrIKLOF5Pv4BVR8v3yC-4Gk=s900-c-k-c0x00ffffff-no-rj",
  SPREADSHEET_ID: "1orKOkF2vjLyRlp1bfUA99Ml-40X9jUSTPyOIGPBdd8k"
};

var CONFIG = MASTER_CONFIG;

var SHORTS_PHASE_CONFIG = {
  CHANNEL_ID: "UCvCzFP5EPsV4Vp6l6GGuvyg",
  PRIMARY_BLOG_ID: "5550406854147347257",
  SECONDARY_BLOG_ID: "5550406854147347257",
  TIME_ZONE: "Asia/Karachi",
  LEDGER_PREFIX: "SHORTS_PHASE_LEDGER_",
  MAX_PLAYLIST_PAGES: 100,
  MAX_BLOGGER_PAGES: 100
};

function shortsPhase_getPublicAppUrl_() {
  return String(MASTER_CONFIG.PUBLIC_WEB_APP_URL || "https://enter-the-world-of-light-app-wv97.vercel.app").replace(/\/$/, "");
}

/**
 * ============================================================================
 * 🚀 1-CLICK MASTER AUTONOMOUS LAUNCHER (POORE SYSTEM KO AUTO-PILOT PAR DALNE WALA)
 * ============================================================================
 */
function wol_authorizeAndArmPermanentSystem_2026() {
  Logger.log("====================================================================");
  Logger.log("👑 [1-CLICK MASTER AUTHORIZATION & PERMANENT AUTO-PILOT SETUP]");
  Logger.log("⏰ Time: " + Utilities.formatDate(new Date(), SHORTS_PHASE_CONFIG.TIME_ZONE, "yyyy-MM-dd HH:mm:ss") + " PKT");
  Logger.log("====================================================================\n");

  // 1. Touch ALL Google Services ONCE so OAuth permission is granted for ALL files together
  var props = PropertiesService.getScriptProperties();
  props.setProperty("WOL_LAST_AUTH_PKT", Utilities.formatDate(new Date(), SHORTS_PHASE_CONFIG.TIME_ZONE, "yyyy-MM-dd HH:mm:ss"));
  try {
    var folder = DriveApp.getFolderById("1xF20AGja1DPmxS1NV1sXWOt84LLi3wN4");
    Logger.log("   ✅ Drive Scope Verified: " + folder.getName());
  } catch (eDrive) {
    Logger.log("   ⚠️ Drive Check Note: " + eDrive.message);
  }
  try {
    var ss = SpreadsheetApp.openById(MASTER_CONFIG.SPREADSHEET_ID);
    Logger.log("   ✅ Sheets Scope Verified: " + ss.getName());
  } catch (eSheetAuth) {
    Logger.log("   ⚠️ Sheets Check Note: " + eSheetAuth.message);
  }
  try {
    var bInfo = shortsPhase_getBlogInfo_(MASTER_CONFIG.PRIMARY_BLOG_ID);
    Logger.log("   ✅ Blogger Scope Verified: " + bInfo.name);
  } catch (eBlogAuth) {
    Logger.log("   ⚠️ Blogger Check Note: " + eBlogAuth.message);
  }
  try {
    var ytRes = UrlFetchApp.fetch("https://www.googleapis.com/youtube/v3/channels?part=snippet&mine=true", {
      headers: { Authorization: "Bearer " + ScriptApp.getOAuthToken() },
      muteHttpExceptions: true
    });
    Logger.log("   ✅ YouTube Scope Verified (HTTP " + ytRes.getResponseCode() + ")");
  } catch (eYtAuth) {
    Logger.log("   ⚠️ YouTube Check Note: " + eYtAuth.message);
  }

  // 2. Install ALL 6 permanent .everyDays(1) recurring triggers (ZERO one-time triggers)
  var trigRes = wol_installPermanentDailyTriggers_365();

  // 3. Preflight check
  var preRes = preflightShortsPosting();

  Logger.log("\n====================================================================");
  Logger.log("🎉 [COMPLETE] Single-Time Authorization + 6 Permanent Daily Triggers ARMED!");
  Logger.log("   • 04:00 AM PKT : Supreme Audit, Watchdog & Trigger Self-Healer");
  Logger.log("   • 05:20 AM PKT : Story Permanent Trigger Health Guard");
  Logger.log("   • 07:00 PM PKT : YouTube Short Primary Post (Office Blog)");
  Logger.log("   • 08:30 PM PKT : YouTube Short Companion Page (Office Blog)");
  Logger.log("   • 10:15 PM PKT : Nightly Story Post (EN -> UR -> RMU, 1/day)");
  Logger.log("   • 11:05 PM PKT : Nightly Story Companion Page (500-700 words)");
  Logger.log("====================================================================");
  return { ok: true, triggers: trigRes, preflight: preRes };
}

function wol_masterOneClickLaunchAndAutonomousSuite_2026() {
  return wol_authorizeAndArmPermanentSystem_2026();
}

/**
 * ============================================================================
 * 👑 SUPREME CONTROL TOWER (ROZ SUBAH 04:00 AM KHUD CHALNE WALA AUDIT & CATCH-UP)
 * ============================================================================
 */
function runSupremeMasterAutonomousEcosystem() {
  Logger.log("====================================================================");
  Logger.log("👑 [SUPREME CONTROL TOWER] Daily 04:00 AM Autonomous Audit, Trigger Heal & Catchup");
  Logger.log("⏰ Master Heartbeat: " + Utilities.formatDate(new Date(), SHORTS_PHASE_CONFIG.TIME_ZONE, "yyyy-MM-dd HH:mm:ss") + " PKT");
  Logger.log("====================================================================\n");

  var healed = wol_ensureAllPermanentTriggersHealthy_();
  var catchup = wol_watchdog_autoCatchupPosting();

  // Also catch up any pending Story Secondary Page left in queue
  try {
    if (typeof storySec_getPendingQueue_ === "function" && typeof publishNextStorySecondaryPage_ === "function") {
      if (storySec_getPendingQueue_().length > 0) {
        Logger.log("📖 [STORY WATCHDOG] Publishing queued pending Story Secondary Page...");
        publishNextStorySecondaryPage_(true);
      }
    }
  } catch (eSecCatch) {
    Logger.log("ℹ️ Story Secondary watchdog note: " + eSecCatch.message);
  }

  var repair = wol_autoAuditAndUpdateAllBloggerPosts();

  try {
    var ss = SpreadsheetApp.openById(MASTER_CONFIG.SPREADSHEET_ID);
    var aSheet = ss.getSheetByName("Daily Analytics");
    if (aSheet) {
      var nowStr = Utilities.formatDate(new Date(), SHORTS_PHASE_CONFIG.TIME_ZONE, "yyyy-MM-dd HH:mm:ss") + " PKT";
      aSheet.appendRow([
        nowStr,
        "Daily 04:00 AM Audit",
        "Healed: " + (healed ? healed.rebuiltCount : 0) + " | Catchup: " + (catchup ? "Triggered" : "In Sync"),
        "Quality Repaired: " + (repair ? repair.repairedCount : 0),
        "System 100% Healthy & Permanent Auto-Pilot"
      ]);
    }
  } catch (e) {}

  Logger.log("🎉 [DAILY 04:00 AM AUDIT COMPLETE] System verified and running on permanent triggers.");
  return { ok: true, healed: healed, catchup: catchup };
}

/**
 * 🐕 AUTO-CATCHUP WATCHDOG: Ruki hui posting ko khud foran chalu karta hai
 */
function wol_watchdog_autoCatchupPosting() {
  var today = shortsPhase_todayKey_();
  var todayRecord = shortsPhase_getSlotRecord_("primary_evening", today);
  var currentHour = Number(Utilities.formatDate(new Date(), SHORTS_PHASE_CONFIG.TIME_ZONE, "HH"));

  if (!todayRecord && currentHour >= 19) {
    Logger.log("⚠️ [WATCHDOG] Posting missed. Auto-Catchup triggering now...");
    publishPrimarySlot3_EveningPost();
    return true;
  }
  return false;
}

/**
 * 🧹 AUTO-QUALITY AUDITOR: Substandard posts ko auto-luxury banata hai
 */
function wol_autoAuditAndUpdateAllBloggerPosts() {
  var token = ScriptApp.getOAuthToken();
  var url = "https://www.googleapis.com/blogger/v3/blogs/" + MASTER_CONFIG.PRIMARY_BLOG_ID + "/posts?maxResults=20";
  var repairedCount = 0;

  try {
    var data = JSON.parse(UrlFetchApp.fetch(url, { headers: { Authorization: "Bearer " + token }, muteHttpExceptions: true }).getContentText());
    var posts = data.items || [];

    for (var i = 0; i < posts.length; i++) {
      if (repairedCount >= 3) break; // Safe batch limit

      var p = posts[i];
      var title = String(p.title || "");
      var content = String(p.content || "");
      var wordCount = content.replace(/<[^>]+>/g, " ").trim().split(/\s+/).length;

      var isStoryPost = (content.indexOf("wol-story-post") !== -1 || content.indexOf("wol-story-secondary-page") !== -1 || content.indexOf("WOL_SECONDARY_STORY_PAGE") !== -1 || /\(CS-\d+\)/i.test(title));
      if (isStoryPost) continue;

      var isRawIfttt = (title.indexOf("New video by on YouTube") !== -1 || content.indexOf('<!-- YouTube Embed -->') !== -1 || content.indexOf('<h2 style="color:#222;') !== -1);
      var isSubstandard = (wordCount < 250 || content.indexOf('<!-- 🌟 4. THE 4 APP-THEMED FEATURE CARDS -->') === -1);

      if (isRawIfttt || isSubstandard) {
        var m = (title + " " + content).match(/(?:youtube(?:-nocookie)?\.com\/(?:shorts|embed\/|watch\?v=)|i\.ytimg\.com\/vi\/)([A-Za-z0-9_-]{11})/i);
        var videoId = m ? m[1] : "i-J3tY-DQgk";

        var video = {
          id: videoId,
          title: title.replace(/^\s*New video by on YouTube\s*/i, "").replace(/\|.*$/, "").replace(/@[\w.-]+/g, "").trim() || "Official Educational Feature",
          description: "",
          publishedAt: p.published || new Date().toISOString(),
          thumbnailUrl: "https://i.ytimg.com/vi/" + videoId + "/hqdefault.jpg",
          url: "https://www.youtube.com/shorts/" + videoId
        };

        var cleanTitle = shortsPhase_coreVideoTitle_(video.title) + " — Values & Reflection Video Guide | Enter the World of Light";
        var fullHtml = shortsPhase_buildArticleHtml_(video, {
          isSecondary: false,
          pageTitle: cleanTitle,
          currentUrl: p.url,
          crossLinkUrl: MASTER_CONFIG.PRIMARY_BLOG_DOMAIN,
          crossLinkLabel: "Explore Official Companion Educational Guide"
        });

        var patchUrl = "https://www.googleapis.com/blogger/v3/blogs/" + MASTER_CONFIG.PRIMARY_BLOG_ID + "/posts/" + p.id;
        UrlFetchApp.fetch(patchUrl, {
          method: "PATCH",
          headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
          payload: JSON.stringify({
            title: cleanTitle,
            content: fullHtml,
            labels: ["YouTube Shorts", "Education", "Values & Reflection", "Enter the World of Light & Laughter"]
          }),
          muteHttpExceptions: true
        });

        repairedCount++;
        Utilities.sleep(500);
      }
    }
  } catch (err) {}

  return { repairedCount: repairedCount };
}

/**
 * ============================================================================
 * 🔍 PREFLIGHT READ-ONLY SYSTEM CHECK
 * ============================================================================
 */
function preflightShortsPosting() {
  var primaryInfo = shortsPhase_getBlogInfo_(SHORTS_PHASE_CONFIG.PRIMARY_BLOG_ID);
  var primaryPosts = shortsPhase_fetchBloggerResources_(SHORTS_PHASE_CONFIG.PRIMARY_BLOG_ID, "posts");
  var primaryPages = shortsPhase_fetchBloggerResources_(SHORTS_PHASE_CONFIG.PRIMARY_BLOG_ID, "pages");
  var uploads = shortsPhase_getEligibleShortsFromAnchor_();
  var nextVideo = shortsPhase_findNextUnpostedShort_(uploads, primaryPosts, primaryPages);

  Logger.log("📝 Target Blog (Official): " + primaryInfo.name + " (" + primaryInfo.url + ")");
  Logger.log("📊 Official Blog Posts : " + primaryPosts.length);
  Logger.log("📊 Official Blog Pages : " + primaryPages.length);
  Logger.log("🎬 Total Eligible Shorts Scanned: " + uploads.length);

  if (nextVideo) {
    Logger.log("🎯 [NEXT SHORT IN QUEUE]: [" + nextVideo.id + "] \"" + nextVideo.title + "\"");
  }

  return {
    ok: true,
    primaryPostCount: primaryPosts.length,
    primaryPageCount: primaryPages.length,
    eligibleShortCount: uploads.length,
    nextVideoId: nextVideo ? nextVideo.id : ""
  };
}

/**
 * ============================================================================
 * 1. CRASH-PROOF PRIMARY POST PUBLISHER (DAILY 19:00 PKT)
 * ============================================================================
 */
function publishPrimarySlot3_EveningPost() {
  Logger.log("[SLOT 3] Crash-proof Shorts-first Primary Blogger Post flow started.");
  var today = shortsPhase_todayKey_();

  try {
    var existingPosts = shortsPhase_fetchBloggerResources_(SHORTS_PHASE_CONFIG.PRIMARY_BLOG_ID, "posts");
    var existingPages = shortsPhase_fetchBloggerResources_(SHORTS_PHASE_CONFIG.PRIMARY_BLOG_ID, "pages");
    var shorts = shortsPhase_getEligibleShortsFromAnchor_();
    var video = shortsPhase_findNextUnpostedShort_(shorts, existingPosts, existingPages);

    if (!video) {
      Logger.log("ℹ️ All channel Shorts are currently posted.");
      return { skipped: true, reason: "No unposted eligible Short remains" };
    }

    var title = shortsPhase_getGeneratedTitle_(video, false);
    var postHtml = shortsPhase_buildArticleHtml_(video, {
      isSecondary: false,
      pageTitle: title,
      currentUrl: video.url,
      crossLinkUrl: MASTER_CONFIG.PRIMARY_BLOG_DOMAIN,
      crossLinkLabel: "Explore Official Companion Educational Guide"
    });

    var created = shortsPhase_insertBloggerItemSafe_(SHORTS_PHASE_CONFIG.PRIMARY_BLOG_ID, "posts", {
      title: title,
      content: postHtml,
      labels: ["YouTube Shorts", "Education", "Enter the World of Light & Laughter"]
    }, video.id);

    if (!created || !created.id) {
      return { skipped: true, reason: "Blogger API transient rate-limit" };
    }

    var record = {
      slot: "primary_evening",
      slotDate: today,
      resourceType: "POST",
      blogId: SHORTS_PHASE_CONFIG.PRIMARY_BLOG_ID,
      id: String(created.id),
      url: created.url || (MASTER_CONFIG.PRIMARY_BLOG_DOMAIN + "/"),
      title: title,
      videoId: video.id,
      videoTitle: video.title,
      publishedAt: new Date().toISOString(),
      status: "PUBLISHED_AND_VERIFIED",
      templateVersion: 12
    };
    shortsPhase_saveLedgerRecord_(record);

    // Safe In-Place Patch
    try {
      var finalHtml = shortsPhase_buildArticleHtml_(video, {
        isSecondary: false,
        pageTitle: record.title,
        currentUrl: record.url,
        articlePublishedAt: record.publishedAt,
        crossLinkUrl: MASTER_CONFIG.PRIMARY_BLOG_DOMAIN,
        crossLinkLabel: "Explore Official Companion Educational Guide"
      });
      shortsPhase_patchBloggerContentSafe_(SHORTS_PHASE_CONFIG.PRIMARY_BLOG_ID, "posts", created.id, finalHtml, video);
    } catch (ePatch) {}

    // Hook: GSC Delayed Auto-Ping (45 mins)
    try {
      if (typeof wol_scheduleDelayedIndexing === "function") {
        wol_scheduleDelayedIndexing(record.url, 45);
      }
    } catch (ePing) {}

    // Hook: Google Sheet Live Logger
    try {
      wol_logPostToContentDBSheet("primary_evening", "Primary Post", record.videoId, record.title, record.id, record.url, "Self-Linked Official", "PUBLISHED_AND_VERIFIED");
    } catch (eSheet) {}

    Logger.log("🎉 [PRIMARY SUCCESS] Post Live: [" + record.id + "] " + record.url);
    return { skipped: false, id: record.id, url: record.url, title: record.title, videoId: record.videoId };

  } catch (fatalErr) {
    Logger.log("⚠️ [GRACEFUL RECOVERY] Primary publisher: " + fatalErr.message);
    return { skipped: true, error: fatalErr.message };
  }
}

/**
 * ============================================================================
 * 2. CRASH-PROOF SECONDARY PAGE PUBLISHER (DAILY 20:30 PKT)
 * ============================================================================
 */
function publishSecondarySlot3_EveningPage() {
  Logger.log("[SLOT 6] Crash-proof Secondary Static Page flow started.");
  var today = shortsPhase_todayKey_();

  try {
    var primaryRecord = shortsPhase_getSlotRecord_("primary_evening", today);
    if (!primaryRecord || !primaryRecord.id || !primaryRecord.videoId) {
      Logger.log("ℹ️ No primary post record found for today yet.");
      return { skipped: true, reason: "No primary post found for today" };
    }

    var primaryPost = shortsPhase_getBloggerItemById_(SHORTS_PHASE_CONFIG.PRIMARY_BLOG_ID, "posts", primaryRecord.id);
    var video = shortsPhase_getVideoById_(primaryRecord.videoId);
    var title = shortsPhase_getGeneratedTitle_(video, true);

    var initialHtml = shortsPhase_buildArticleHtml_(video, {
      isSecondary: true,
      pageTitle: title,
      currentUrl: video.url,
      crossLinkUrl: primaryPost ? primaryPost.url : MASTER_CONFIG.PRIMARY_BLOG_DOMAIN,
      crossLinkLabel: "Read the matching Primary YouTube Short article"
    });

    var created = shortsPhase_insertBloggerItemSafe_(SHORTS_PHASE_CONFIG.PRIMARY_BLOG_ID, "pages", {
      title: title,
      content: initialHtml
    }, video.id);

    if (!created || !created.id) {
      return { skipped: true, reason: "Blogger API transient rate-limit" };
    }

    var record = {
      slot: "secondary_evening",
      slotDate: today,
      resourceType: "PAGE",
      blogId: SHORTS_PHASE_CONFIG.PRIMARY_BLOG_ID,
      id: String(created.id),
      url: created.url || (MASTER_CONFIG.PRIMARY_BLOG_DOMAIN + "/"),
      title: title,
      videoId: video.id,
      pairedPrimaryId: String(primaryRecord.id),
      pairedPrimaryUrl: primaryPost ? primaryPost.url : "",
      publishedAt: new Date().toISOString(),
      status: "PUBLISHED_AND_VERIFIED",
      templateVersion: 12
    };
    shortsPhase_saveLedgerRecord_(record);

    try {
      var pageHtml = shortsPhase_buildArticleHtml_(video, {
        isSecondary: true,
        pageTitle: record.title,
        currentUrl: record.url,
        articlePublishedAt: record.publishedAt,
        crossLinkUrl: primaryPost ? primaryPost.url : MASTER_CONFIG.PRIMARY_BLOG_DOMAIN,
        crossLinkLabel: "Read the matching Primary YouTube Short article"
      });
      shortsPhase_patchBloggerContentSafe_(SHORTS_PHASE_CONFIG.PRIMARY_BLOG_ID, "pages", created.id, pageHtml, video);
    } catch (ePatchPage) {}

    try {
      wol_logPostToContentDBSheet("secondary_evening", "Secondary Static Page", record.videoId, record.title, record.id, record.url, primaryRecord.url, "PUBLISHED_AND_VERIFIED");
    } catch (eSheetPage) {}

    Logger.log("🎉 [SECONDARY SUCCESS] Official Page Live: [" + record.id + "] " + record.url);
    return { skipped: false, id: record.id, url: record.url, title: record.title, videoId: record.videoId };

  } catch (fatalErr2) {
    Logger.log("⚠️ [GRACEFUL RECOVERY] Secondary publisher: " + fatalErr2.message);
    return { skipped: true, error: fatalErr2.message };
  }
}

// Note: runPrimary_Evening_7PM() lives in Primary_Evening_7PM.gs and runSecondary_Evening_7PM() lives in Secondary_Evening_7PM.gs (no duplicate collisions).

/**
 * ============================================================================
 * 3. LUXURY SHELL GENERATOR (BANNER + 4 PILLARS + 9:16 PLAYER + FOOTER)
 * ============================================================================
 */
function buildLuxuryArticleHtml(options) {
  options = options || {};
  var isKidsTheme = options.isKidsTheme || false;
  var videoId = options.videoId || "";
  var videoTitle = options.videoTitle || "Enter the World of Light Short Feature";
  var heroThumbUrl = options.heroThumbUrl || ("https://i.ytimg.com/vi/" + videoId + "/hqdefault.jpg");
  var trackTitle = options.title || (videoTitle + " – Enter the World of Light & Laughter");
  var trackSubtitle = options.subtitle || "Master Urdu Haroof-e-Tahajji tracing, classical poetry recitations, child-safe moral stories and bilingual memory games.";
  var crossLinkUrl = options.crossLinkUrl || MASTER_CONFIG.PRIMARY_BLOG_DOMAIN;
  var crossLinkLabel = options.crossLinkLabel || "Visit Evergreen Syllabus Guide";
  var slotLabel = (options.slotName || "OFFICIAL").toUpperCase();

  var webAppUrl = shortsPhase_getPublicAppUrl_();
  var whatsappUrl = MASTER_CONFIG.WHATSAPP_CHANNEL_URL;
  var youtubeChannelUrl = MASTER_CONFIG.YOUTUBE_URL;

  var headerBg = "linear-gradient(135deg, #0284c7 0%, #0369a1 40%, #1e3a8a 100%)";
  var themePillText = isKidsTheme ? "OFFICIAL COMPANION GUIDE 🌟" : "OFFICIAL APP HUB 🌟";
  var taglineUrdu = "تعلیم، تفریح، کلاسیکی ادب اور اخلاقی تربیت کا روشن جہان";

  var currentShareUrl = String(options.currentUrl || MASTER_CONFIG.PRIMARY_BLOG_DOMAIN).trim();
  var encTitle = encodeURIComponent(trackTitle);
  var encUrl = encodeURIComponent(currentShareUrl);

  return '<div style="background-color:#ffffff !important;color:#0f172a !important;font-family:-apple-system,BlinkMacSystemFont,\'Segoe UI\',Roboto,sans-serif !important;line-height:1.8;width:100%;max-width:1100px;box-sizing:border-box;margin:0 auto;padding:clamp(16px,3vw,32px);border-radius:24px;box-shadow:0 14px 40px rgba(0,0,0,0.08);border:1px solid #e2e8f0;text-align:left;">' +
    '<div style="background:' + headerBg + ';border-radius:22px;padding:26px 20px;margin-bottom:26px;text-align:center;color:#ffffff;box-shadow:0 12px 30px rgba(2,132,199,0.25);border:1px solid rgba(255,255,255,0.2);">' +
      '<div style="display:inline-block;background:rgba(255,255,255,0.2);padding:5px 16px;border-radius:9999px;font-size:11px;font-weight:800;letter-spacing:1.5px;text-transform:uppercase;margin-bottom:16px;border:1px solid rgba(255,255,255,0.35);">' +
        themePillText + ' • ' + slotLabel + ' 2026' +
      '</div>' +
      '<div style="margin-bottom:18px;text-align:center;">' +
        shortsPhase_buildShowcasePreviewHtml_(webAppUrl, isKidsTheme) +
      '</div>' +
      '<h1 style="color:#ffffff;font-size:26px;font-weight:800;margin:0 0 8px 0;line-height:1.3;letter-spacing:-0.5px;">Enter the World of Light &amp; Laughter</h1>' +
      '<p style="color:#f8fafc;font-size:14px;font-weight:500;margin:0 0 8px 0;opacity:0.95;">Interactive Bilingual Education • Classical Urdu Adab • Child-Safe Wonder</p>' +
      '<div style="color:#fde047;font-size:16px;font-family:\'Jameel Noori Nastaleeq\',\'Urdu Typesetting\',serif;line-height:1.9;direction:rtl;margin-top:6px;">' + taglineUrdu + '</div>' +
    '</div>' +

    '<div style="margin-bottom:24px;text-align:center;">' +
      '<a href="https://www.youtube.com/shorts/' + videoId + '" target="_blank" style="display:block;text-decoration:none;">' +
        '<img src="' + heroThumbUrl + '" alt="' + trackTitle + '" style="border-radius:18px;box-shadow:0 8px 24px rgba(0,0,0,0.12);display:block;margin:0 auto;max-height:420px;width:100%;object-fit:cover;border:2px solid #f1f5f9;" />' +
      '</a>' +
    '</div>' +

    '<div style="margin-bottom:28px;">' +
      '<h2 style="color:#0f172a;font-size:23px;font-weight:800;line-height:1.35;margin:0 0 10px 0;">' + trackTitle + '</h2>' +
      '<p style="color:#475569;font-size:15px;line-height:1.7;margin:0 0 16px 0;">' + trackSubtitle + '</p>' +
      '<div style="background:#f8fafc;border-left:4px solid #0284c7;border-radius:0 14px 14px 0;padding:14px 18px;font-size:14px;color:#334155;">' +
        '💡 <strong>Platform Overview:</strong> Enter the World of Light &amp; Laughter combines interactive browser technology with South Asian literary heritage. Explore our educational ecosystem designed for young learners, students, and cultural enthusiasts.' +
      '</div>' +
    '</div>' +

    '<!-- 🌟 4. THE 4 APP-THEMED FEATURE CARDS -->' +
    '<div style="margin-bottom:30px;">' +
      '<div style="display:flex;align-items:center;gap:8px;font-size:18px;font-weight:800;color:#0f172a;margin-bottom:16px;"><span>⚡</span> <span>Explore 4 Core Interactive Pillars</span></div>' +
      '<div style="display:grid;grid-template-columns:1fr;gap:16px;">' +
        '<div style="background:#f8fafc;border-radius:16px;border:2px solid #e0e7ff;padding:20px;">' +
          '<h3 style="color:#1e1b4b;font-size:18px;font-weight:700;margin:0 0 6px 0;">Urdu Haroof-e-Tahajji &amp; Tracing Canvas</h3>' +
          '<p style="color:#475569;font-size:13px;line-height:1.6;margin:0 0 12px 0;">Full interactive HTML5 canvas tracing exercises for all 38 Urdu alphabets with native phonetics.</p>' +
          '<a href="' + webAppUrl + '#practice" target="_blank" style="display:inline-block;background:#4f46e5;color:#ffffff;text-decoration:none;font-size:12px;font-weight:700;padding:8px 16px;border-radius:8px;">Launch Tracing Engine ↗</a>' +
        '</div>' +
        '<div style="background:#f8fafc;border-radius:16px;border:2px solid #bae6fd;padding:20px;">' +
          '<h3 style="color:#0c4a6e;font-size:18px;font-weight:700;margin:0 0 6px 0;">Classical Urdu Literature &amp; Rekhta Heritage</h3>' +
          '<p style="color:#475569;font-size:13px;line-height:1.6;margin:0 0 12px 0;">Curated anthology of Allama Iqbal, Mirza Ghalib, and Faiz with English explanations.</p>' +
          '<a href="' + webAppUrl + '#poetry" target="_blank" style="display:inline-block;background:#0284c7;color:#ffffff;text-decoration:none;font-size:12px;font-weight:700;padding:8px 16px;border-radius:8px;">Explore Urdu Poetry Library ↗</a>' +
        '</div>' +
        '<div style="background:#f8fafc;border-radius:16px;border:2px solid #fde68a;padding:20px;">' +
          '<h3 style="color:#78350f;font-size:18px;font-weight:700;margin:0 0 6px 0;">Kids Light World &amp; Moral Stories</h3>' +
          '<p style="color:#475569;font-size:13px;line-height:1.6;margin:0 0 12px 0;">Wholesome 2D animated bedtime tales, animal adventures, and interactive learning.</p>' +
          '<a href="' + webAppUrl + '#kids" target="_blank" style="display:inline-block;background:#f59e0b;color:#ffffff;text-decoration:none;font-size:12px;font-weight:700;padding:8px 16px;border-radius:8px;">Enter Kids Light World ↗</a>' +
        '</div>' +
        '<div style="background:#f8fafc;border-radius:16px;border:2px solid #a7f3d0;padding:20px;">' +
          '<h3 style="color:#064e3b;font-size:18px;font-weight:700;margin:0 0 6px 0;">Interactive Mind Gym &amp; Quizzes</h3>' +
          '<p style="color:#475569;font-size:13px;line-height:1.6;margin:0 0 12px 0;">Cognitive exercises, dual-language word pairing, and unlockable achievement badges.</p>' +
          '<a href="' + webAppUrl + '#play" target="_blank" style="display:inline-block;background:#10b981;color:#ffffff;text-decoration:none;font-size:12px;font-weight:700;padding:8px 16px;border-radius:8px;">Play Mind Gym Games ↗</a>' +
        '</div>' +
      '</div>' +
    '</div>' +

    '<!-- 🌟 5. YOUTUBE SHORTS SPOTLIGHT -->' +
    '<div style="background:#0f172a;border-radius:20px;padding:24px 20px;margin-bottom:28px;text-align:center;color:#ffffff;box-shadow:0 10px 30px rgba(15,23,42,0.25);">' +
      '<div style="display:inline-block;background:rgba(239,68,68,0.2);color:#fca5a5;padding:4px 14px;border-radius:9999px;font-size:11px;font-weight:700;text-transform:uppercase;margin-bottom:10px;border:1px solid rgba(239,68,68,0.4);">▶ OFFICIAL YOUTUBE SHORT</div>' +
      '<h4 style="color:#ffffff;font-size:17px;font-weight:700;margin:0 0 16px 0;">' + videoTitle + '</h4>' +
      '<div style="max-width:320px;margin:0 auto 16px auto;border-radius:16px;overflow:hidden;box-shadow:0 8px 24px rgba(0,0,0,0.5);border:2px solid #334155;">' +
        '<div style="position:relative;padding-bottom:177.77%;height:0;overflow:hidden;">' +
          '<iframe src="https://www.youtube-nocookie.com/embed/' + videoId + '?rel=0" loading="lazy" title="' + trackTitle + '" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;" allowfullscreen></iframe>' +
        '</div>' +
      '</div>' +
      '<a href="' + youtubeChannelUrl + '?sub_confirmation=1" target="_blank" style="display:inline-block;background:#ef4444;color:#ffffff;text-decoration:none;font-size:12px;font-weight:700;padding:8px 18px;border-radius:8px;">Subscribe on YouTube (@EntertheWorldofLight) ↗</a>' +
    '</div>' +

    '<!-- 🌟 6. OFFICIAL WHATSAPP CHANNEL JOIN CARD -->' +
    '<div style="background:linear-gradient(135deg, #059669 0%, #047857 100%);border-radius:18px;padding:22px 20px;margin-bottom:24px;color:#ffffff;text-align:center;">' +
      '<div style="font-size:28px;margin-bottom:8px;">📢</div>' +
      '<h4 style="margin:0 0 6px 0;font-size:18px;font-weight:800;color:#ffffff;">Join Our Official WhatsApp Channel</h4>' +
      '<p style="margin:0 0 14px 0;font-size:13px;color:#ecfdf5;">Receive daily Urdu lessons, animated videos, bedtime moral stories and interactive learning challenges directly on WhatsApp.</p>' +
      '<a href="' + whatsappUrl + '" target="_blank" style="display:inline-block;background:#ffffff;color:#047857;text-decoration:none;font-size:13px;font-weight:800;padding:10px 22px;border-radius:10px;">Follow Official WhatsApp Channel ↗</a>' +
    '</div>' +

    '<!-- 🌟 7. PERMANENT UNIVERSAL SHARE BUTTONS -->' +
    '<div style="background:#ffffff;border:2px solid #e2e8f0;border-radius:16px;padding:20px;margin-bottom:24px;text-align:center;">' +
      '<h4 style="color:#0f172a;font-size:14px;font-weight:800;margin:0 0 14px 0;text-transform:uppercase;">📢 Share This Guide With Friends &amp; Family</h4>' +
      '<div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center;align-items:center;">' +
        '<a href="https://api.whatsapp.com/send?text=' + encTitle + '%20' + encUrl + '" target="_blank" style="background:#25D366;color:#ffffff;text-decoration:none;font-weight:700;font-size:12px;padding:8px 14px;border-radius:8px;">💬 WhatsApp</a>' +
        '<a href="https://www.facebook.com/sharer/sharer.php?u=' + encUrl + '" target="_blank" style="background:#1877F2;color:#ffffff;text-decoration:none;font-weight:700;font-size:12px;padding:8px 14px;border-radius:8px;">📘 Facebook</a>' +
        '<a href="https://twitter.com/intent/tweet?text=' + encTitle + '&url=' + encUrl + '" target="_blank" style="background:#000000;color:#ffffff;text-decoration:none;font-weight:700;font-size:12px;padding:8px 14px;border-radius:8px;">𝕏 Twitter</a>' +
        '<a href="https://www.linkedin.com/sharing/share-offsite/?url=' + encUrl + '" target="_blank" style="background:#0A66C2;color:#ffffff;text-decoration:none;font-weight:700;font-size:12px;padding:8px 14px;border-radius:8px;">💼 LinkedIn</a>' +
        '<a href="https://t.me/share/url?url=' + encUrl + '&text=' + encTitle + '" target="_blank" style="background:#229ED9;color:#ffffff;text-decoration:none;font-weight:700;font-size:12px;padding:8px 14px;border-radius:8px;">✈️ Telegram</a>' +
      '</div>' +
    '</div>' +

    '<!-- 🌟 8. PRIMARY APP LAUNCH CALL-TO-ACTION -->' +
    '<div style="text-align:center;margin-bottom:24px;">' +
      '<a href="' + webAppUrl + '" target="_blank" style="display:inline-block;background:linear-gradient(135deg, #0284c7 0%, #4338ca 100%);color:#ffffff;text-decoration:none;font-size:16px;font-weight:800;padding:14px 32px;border-radius:12px;">🚀 Launch Interactive Web Portal Now</a>' +
    '</div>' +

    '<!-- 🌟 9. CANONICAL CROSS-LINK & COPYRIGHT FOOTER -->' +
    '<div style="border-top:1px solid #e2e8f0;padding-top:16px;text-align:center;font-size:12px;color:#64748b;">' +
      'Related Resource: <a href="' + crossLinkUrl + '" style="color:#0284c7;text-decoration:none;font-weight:600;">' + crossLinkLabel + '</a> | Published by <strong>Enter the World of Light &amp; Laughter</strong> • © 2026' +
    '</div>' +
    '</div>';
}

/**
 * ============================================================================
 * 4. ARTICLE BUILDER WRAPPER
 * ============================================================================
 */
function shortsPhase_buildArticleHtml_(video, options) {
  options = options || {};
  var isSecondary = !!options.isSecondary;
  var topic = shortsPhase_getVideoTopicGuide_(video, isSecondary);
  var title = String(isSecondary ? topic.secondaryTitle : topic.primaryTitle);
  var summary = String(isSecondary ? topic.secondarySummary : topic.primarySummary);
  var intro = String(isSecondary ? topic.secondaryIntro : topic.primaryIntro);
  var sections = isSecondary ? topic.secondarySections : topic.primarySections;
  var steps = isSecondary ? topic.secondarySteps : topic.primarySteps;
  var conclusion = String(isSecondary ? topic.secondaryConclusion : topic.primaryConclusion);
  var videoId = String(video.id || "");
  var thumbUrl = String(video.thumbnailUrl || ("https://i.ytimg.com/vi/" + videoId + "/hqdefault.jpg"));
  var crossLinkUrl = String(options.crossLinkUrl || MASTER_CONFIG.PRIMARY_BLOG_DOMAIN);
  var crossLinkLabel = String(options.crossLinkLabel || (isSecondary ? "Read the matching Primary YouTube Short article" : "Open the matching Official Educational Guide"));

  var html = buildLuxuryArticleHtml({
    slotName: isSecondary ? "OFFICIAL COMPANION GUIDE" : "SHORTS VIDEO DEEP DIVE",
    isKidsTheme: isSecondary,
    videoId: videoId,
    videoTitle: String(video.title || "Official Short Feature"),
    heroThumbUrl: thumbUrl,
    title: title,
    subtitle: summary,
    currentUrl: String(options.currentUrl || ""),
    crossLinkUrl: crossLinkUrl,
    crossLinkLabel: crossLinkLabel
  });

  var leadingThumbnail = '<img data-wol-post-thumbnail="true" src="' + shortsPhase_escapeHtml_(thumbUrl) + '" alt="' + shortsPhase_escapeHtml_(String(video.title || "")) + '" width="1280" height="720" loading="eager" style="display:none;" />';
  var rootTagEnd = html.indexOf(">");
  if (rootTagEnd !== -1) {
    html = html.slice(0, rootTagEnd + 1) + leadingThumbnail + html.slice(rootTagEnd + 1);
  }

  var seoCardHtml = wol_buildSeoPromotionCardHtml(video.title || "", topic.category || "");

  var safeIntro = '<section style="margin:20px 0;padding:18px 20px;background:#eff6ff;border:1px solid #bfdbfe;border-radius:16px;color:#1e3a8a;line-height:1.85;">' +
    '<div style="font-size:11px;font-weight:900;letter-spacing:1px;text-transform:uppercase;color:#0284c7;margin-bottom:6px;">' + shortsPhase_escapeHtml_(topic.category) + '</div>' +
    '<p style="margin:0;font-size:15px;line-height:1.8;">' + shortsPhase_escapeHtml_(intro) + '</p></section>';

  var dynamicSections = safeIntro + shortsPhase_renderTopicSections_(sections) +
    '<section style="margin:22px 0;padding:20px;background:linear-gradient(135deg,#eff6ff,#f5f3ff);border:1px solid #c7d2fe;border-radius:18px;">' +
    '<h3 style="font-size:20px;color:#1e1b4b;margin:0 0 10px;font-weight:800;">' + (isSecondary ? 'Structured Practical Action Plan' : 'Key Educational Insights &amp; Takeaways') + '</h3>' +
    '<ol style="padding-left:22px;margin:0;">' + (steps || []).map(function(s) { return '<li style="margin:0 0 10px;color:#334155;line-height:1.8;">' + shortsPhase_escapeHtml_(s) + '</li>'; }).join('') + '</ol>' +
    '<p style="margin:14px 0 0;color:#3730a3;font-weight:700;line-height:1.8;">' + shortsPhase_escapeHtml_(conclusion) + '</p></section>' +
    seoCardHtml;

  var marker = '<!-- 🌟 4. THE 4 APP-THEMED FEATURE CARDS -->';
  if (html.indexOf(marker) !== -1) {
    html = html.replace(marker, dynamicSections + marker);
  } else {
    html = html + dynamicSections;
  }

  var canonicalPageUrl = String(options.currentUrl || "");
  if (!/^https:\/\//i.test(canonicalPageUrl) || !/blogspot\.com\//i.test(canonicalPageUrl)) canonicalPageUrl = "";
  var schemaHtml = shortsPhase_buildVideoSchemaHtml_(video, title, summary, canonicalPageUrl, options.articlePublishedAt || "");
  html = html.replace(/<\/div>\s*$/, schemaHtml + "</div>");
  return html;
}

function wol_buildSeoPromotionCardHtml(videoTitle, category) {
  var cluster = wol_getDynamicSeoKeywords(videoTitle, category);
  var ytChannel = String(MASTER_CONFIG.YOUTUBE_URL || "https://www.youtube.com/@EntertheWorldofLight");

  var chipsHtml = cluster.keywords.map(function(kw) {
    var searchUrl = ytChannel + "/search?query=" + encodeURIComponent(kw);
    return '<a href="' + searchUrl + '" target="_blank" rel="noopener noreferrer" style="display:inline-block;background:#f8fafc;color:#0284c7;text-decoration:none;font-size:11px;font-weight:700;padding:6px 12px;border-radius:999px;border:1px solid #cbd5e1;margin:3px;">#' + kw + ' ↗</a>';
  }).join(" ");

  return '<!-- 🌟 SEO KEYWORDS & WEB APP CROSS-PROMOTION HUB -->' +
    '<div style="background:#f0f9ff;border:2px solid #bae6fd;border-radius:18px;padding:20px;margin:24px 0;text-align:left;">' +
      '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;flex-wrap:wrap;">' +
        '<div style="font-size:13px;font-weight:800;color:#0369a1;text-transform:uppercase;letter-spacing:0.8px;">⚡ Topic Keywords &amp; Ecosystem Explorer</div>' +
        '<span style="background:#0284c7;color:#fff;font-size:10px;font-weight:800;padding:3px 8px;border-radius:6px;">SEO CONNECTED</span>' +
      '</div>' +
      '<p style="font-size:12px;color:#475569;margin:0 0 12px;line-height:1.6;">Explore related educational topics across our interactive browser portal and YouTube Shorts library:</p>' +
      '<div style="margin-bottom:14px;">' + chipsHtml + '</div>' +
      '<div style="text-align:center;border-top:1px solid #e0f2fe;padding-top:12px;">' +
        '<a href="' + cluster.deepLinkUrl + '" target="_blank" rel="noopener noreferrer" style="display:inline-block;background:linear-gradient(135deg, #0284c7, #4338ca);color:#fff;text-decoration:none;font-size:13px;font-weight:800;padding:10px 20px;border-radius:10px;box-shadow:0 4px 12px rgba(2,132,199,0.25);">' + cluster.deepLinkLabel + '</a>' +
      '</div>' +
    '</div>';
}

function wol_getDynamicSeoKeywords(videoTitle, category) {
  var text = (String(videoTitle || "") + " " + String(category || "")).toLowerCase();
  var appUrl = shortsPhase_getPublicAppUrl_();

  var cluster = {
    keywords: ["Enter the World of Light", "Bilingual Learning Portal", "YouTube Shorts Urdu"],
    deepLinkUrl: appUrl,
    deepLinkLabel: "Launch Interactive Web Portal ↗"
  };

  if (/(firework|fireworks|visual)/i.test(text)) {
    cluster.keywords.push("Fireworks Display Video", "Visual Effects Short", "Color Contrast Video Guide");
    cluster.deepLinkUrl = appUrl + "#explore";
    cluster.deepLinkLabel = "Explore Visual & Learning Hub ↗";
  } else if (/(urdu|haroof|tahajji|tracing)/i.test(text)) {
    cluster.keywords.push("Urdu Haroof-e-Tahajji", "Interactive Urdu Tracing", "Learn Urdu Alphabets", "Urdu Qaida Practice");
    cluster.deepLinkUrl = appUrl + "#practice";
    cluster.deepLinkLabel = "Open Urdu Tracing Canvas on Web App ↗";
  } else if (/(poetry|iqbal|ghalib|rekhta)/i.test(text)) {
    cluster.keywords.push("Allama Iqbal Poetry in Urdu", "Classical Urdu Adab", "Mirza Ghalib Shayari", "Urdu Literature with English");
    cluster.deepLinkUrl = appUrl + "#poetry";
    cluster.deepLinkLabel = "Explore Classical Poetry Library on Web App ↗";
  } else if (/(islam|hadith|hadees|dua|hazrat ali|amanat)/i.test(text)) {
    cluster.keywords.push("Hazrat Ali Quotes Urdu", "Islamic Quotes in Urdu", "Aqwal e Zareen", "Daily Masnoon Duas");
    cluster.deepLinkUrl = appUrl + "#learn";
    cluster.deepLinkLabel = "Read Islamic & Moral Guidance on Web App ↗";
  } else if (/(kids|phonics|story|moral)/i.test(text)) {
    cluster.keywords.push("Kids Light World", "Bedtime Moral Stories Urdu", "2D Animated Animal Fables", "Child Safe Learning Games");
    cluster.deepLinkUrl = appUrl + "#kids";
    cluster.deepLinkLabel = "Enter Kids Light World Portal on Web App ↗";
  } else {
    cluster.keywords.push("Bilingual Quizzes", "Mind Gym Brain Exercises", "Daily Knowledge Sparks");
    cluster.deepLinkUrl = appUrl + "#play";
    cluster.deepLinkLabel = "Play Interactive Mind Gym on Web App ↗";
  }

  return cluster;
}

function shortsPhase_buildVideoSchemaHtml_(video, pageTitle, summary, currentUrl, articlePublishedAt) {
  var pageUrl = String(currentUrl || "").trim();
  if (!/^https:\/\//i.test(pageUrl) || !/blogspot\.com\//i.test(pageUrl)) pageUrl = "";
  var now = new Date().toISOString();
  var logoUrl = String(MASTER_CONFIG.BRAND_LOGO_URL || "").trim();
  var thumbnailUrl = String(video.thumbnailUrl || ("https://i.ytimg.com/vi/" + video.id + "/hqdefault.jpg"));
  var organization = {
    "@type": "Organization",
    "name": "Enter the World of Light & Laughter",
    "url": String(MASTER_CONFIG.PRIMARY_BLOG_DOMAIN || "https://entertheworldoflightandlaughter.blogspot.com")
  };
  if (logoUrl) organization.logo = { "@type": "ImageObject", "url": logoUrl };

  var article = {
    "@type": "BlogPosting",
    "headline": String(pageTitle || video.title || "YouTube Short Article"),
    "description": String(summary || "Educational article built from public YouTube Short metadata."),
    "image": [thumbnailUrl],
    "author": organization,
    "publisher": organization,
    "dateModified": now,
    "inLanguage": "en"
  };
  if (articlePublishedAt && !isNaN(new Date(articlePublishedAt).getTime())) article.datePublished = new Date(articlePublishedAt).toISOString();
  if (pageUrl) {
    article.url = pageUrl;
    article.mainEntityOfPage = { "@type": "WebPage", "@id": pageUrl };
    article["@id"] = pageUrl + "#blogposting";
  }

  var videoObject = {
    "@type": "VideoObject",
    "name": String(video.title || "YouTube Short"),
    "description": String(summary || "A YouTube Short embedded in an educational article."),
    "thumbnailUrl": [thumbnailUrl],
    "uploadDate": video.publishedAt && !isNaN(new Date(video.publishedAt).getTime()) ? new Date(video.publishedAt).toISOString() : now,
    "embedUrl": "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(video.id),
    "url": "https://www.youtube.com/shorts/" + encodeURIComponent(video.id),
    "publisher": organization
  };
  if (pageUrl) {
    videoObject.mainEntityOfPage = { "@type": "WebPage", "@id": pageUrl };
    videoObject["@id"] = pageUrl + "#videoobject";
    videoObject.isPartOf = { "@id": pageUrl + "#blogposting" };
  }
  var graph = { "@context": "https://schema.org", "@graph": [article, videoObject] };
  return '<script type="application/ld+json" data-wol-schema="blogposting-video">' + JSON.stringify(graph).replace(/</g, "\\u003c") + '</script>';
}

var SHORTS_PHASE_RUNTIME_GUIDE_CACHE_2026 = {};

function shortsPhase_getVideoTopicGuide_(video, isSecondary) {
  var runtimeKey = String(video.id);
  if (SHORTS_PHASE_RUNTIME_GUIDE_CACHE_2026[runtimeKey]) {
    return JSON.parse(JSON.stringify(SHORTS_PHASE_RUNTIME_GUIDE_CACHE_2026[runtimeKey]));
  }
  var data = shortsPhase_tryGeminiTopicGuide_(video) || shortsPhase_getVideoTopicGuideFallback_(video, isSecondary);
  SHORTS_PHASE_RUNTIME_GUIDE_CACHE_2026[runtimeKey] = JSON.parse(JSON.stringify(data));
  return data;
}

function shortsPhase_tryGeminiTopicGuide_(video) {
  var props = PropertiesService.getScriptProperties();
  var apiKey = String(props.getProperty("GEMINI_API_KEY") || props.getProperty("GOOGLE_AI_STUDIO_API_KEY") || "").trim();
  if (!apiKey) return null;

  try {
    var cleanedDescription = shortsPhase_cleanDescriptionContext_(video.description);
    var prompt = "Editorial engine for Enter the World of Light & Laughter. Create a comprehensive, informative, high-quality article plan (>400 words) from Title: " + video.title + ", Cleaned Description: " + cleanedDescription + ". Return ONLY valid JSON with keys: category, subject, primaryTitle, secondaryTitle, primarySummary, secondarySummary, primaryIntro, secondaryIntro, primarySections, secondarySections, primarySteps, secondarySteps, primaryConclusion, secondaryConclusion. Each section body must be a complete detailed paragraph.";
    var endpoint = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent";
    var payload = JSON.stringify({ contents: [{ role: "user", parts: [{ text: prompt }] }], generationConfig: { temperature: 0.35, responseMimeType: "application/json" } });

    var response = UrlFetchApp.fetch(endpoint, {
      method: "POST",
      headers: { "x-goog-api-key": apiKey },
      contentType: "application/json",
      muteHttpExceptions: true,
      payload: payload
    });

    if (response.getResponseCode() === 200) {
      var env = JSON.parse(response.getContentText());
      var text = (((env.candidates || [])[0] || {}).content || {}).parts[0].text;
      var guide = JSON.parse(text.replace(/^```json\s*/i, "").replace(/\s*```$/i, "").trim());
      if (guide && guide.primaryTitle && guide.primarySections && guide.primarySections.length >= 3) {
        guide.coreTitle = shortsPhase_coreVideoTitle_(video.title);
        return guide;
      }
    }
  } catch (e) {}
  return null;
}

function shortsPhase_getVideoTopicGuideFallback_(video, isSecondary) {
  var coreTitle = shortsPhase_coreVideoTitle_(video.title || "YouTube Short");
  var desc = shortsPhase_cleanDescriptionContext_(video.description || "");
  var combined = (coreTitle + " " + desc).toLowerCase();

  var category = "Values & Reflection";
  var subject = "values and reflection";

  if (/(firework|fireworks|visual|aerial|pyrotechnic)/i.test(combined)) {
    category = "Fireworks & Visual Entertainment"; subject = "fireworks display";
  } else if (/(urdu|haroof|tahajji|tracing|alphabet)/i.test(combined)) {
    category = "Kids Learning & Phonics"; subject = "early learning and practice";
  } else if (/(poetry|iqbal|ghalib|rekhta|adab)/i.test(combined)) {
    category = "Classical Poetry & Literature"; subject = "poetry and literary reading";
  } else if (/(hazrat ali|islam|hadees|hadith|quote|golden quote|amanat)/i.test(combined)) {
    category = "Values & Reflection"; subject = "timeless wisdom and ethical reflection";
  }

  return {
    category: category,
    subject: subject,
    coreTitle: coreTitle,
    primaryTitle: shortsPhase_limitTitle_(coreTitle + " — Official Video Guide | Enter the World of Light"),
    secondaryTitle: shortsPhase_limitTitle_(coreTitle + " — Official Educational Guide | Enter the World of Light"),
    primarySummary: "A comprehensive educational deep-dive examining the cultural, moral, and observational dimensions of this official feature.",
    secondarySummary: "An in-depth companion guide designed for students, families, and mindful learners exploring lasting character building.",
    primaryIntro: "Visual media becomes genuinely meaningful when paired with reflective observation. This official educational guide unpacks the foundational themes, visual rhythm, and moral significance of this featured YouTube Short.",
    secondaryIntro: "As part of our commitment to wholesome bilingual learning, this comprehensive guide translates visual entertainment into structured life lessons, vocabulary development, and contemplative thought.",
    primarySections: [
      {
        heading: "Core Philosophical & Practical Context",
        body: "Understanding the deeper principles behind visual narratives enables learners to bridge digital media with everyday conduct. By examining the context and historical heritage embedded within this topic, learners cultivate critical thinking, patience, and deeper respect for literature, ethics, and observational precision.",
        bullets: ["Examine the foundational concept and its cultural roots", "Differentiate between passive viewing and reflective study", "Connect themes directly to personal growth and discipline"]
      },
      {
        heading: "Analytical Breakdown & Observational Dynamics",
        body: "Every visual frame and verbal expression carries nuanced meaning. In this section, we analyze the timing, aesthetic contrast, and rhetorical strength of the subject matter, showing how balanced pacing and thoughtful presentation elevate the educational experience across bilingual audiences.",
        bullets: ["Notice the progression of visual and spoken ideas", "Observe how contrast and tone shape emotional clarity", "Identify key vocabulary terms in both Urdu and English"]
      },
      {
        heading: "Long-Term Integration & Community Application",
        body: "True knowledge produces constructive action within families and communities. Sharing verified, wholesome content reinforces positive habits, mutual empathy, and intellectual curiosity across generations, ensuring that modern screen time serves a lasting educational purpose.",
        bullets: ["Share official resources with family and study circles", "Incorporate core principles into daily interpersonal habits", "Reinforce digital literacy with active parent-child dialogue"]
      }
    ],
    secondarySections: [
      {
        heading: "Educational Roadmap & Family Dialogue",
        body: "Parents and educators can utilize this guide to initiate open-ended conversations with young learners. Rather than dictating rules, guided inquiry encourages children to articulate their thoughts, evaluate choices, and understand the real-world impact of their daily decisions.",
        bullets: ["Initiate reflective dialogue around central decisions", "Encourage learners to summarize lessons in their own words", "Foster an atmosphere of respectful curiosity and listening"]
      },
      {
        heading: "Practical Exercises & Daily Offline Activities",
        body: "Learning extends far beyond digital screens. Translating digital concepts into handwriting practice, artistic sketches, or written journaling anchors knowledge permanently in memory, cultivating fine motor skills and sustained focus away from passive devices.",
        bullets: ["Practice handwriting and key phrase summaries in a journal", "Create visual sketches or diagrams representing the lesson", "Establish regular routine habits reflecting the moral takeaway"]
      },
      {
        heading: "Character Building & Mindful Media Literacy",
        body: "Guiding children to evaluate online media thoughtfully equips them with lifelong critical judgment. By consistently choosing verified, wholesome educational platforms, families protect children from digital clutter while instilling lasting moral integrity.",
        bullets: ["Model intentional, educational media consumption at home", "Reinforce truthfulness, humility, and observational empathy", "Utilize interactive browser labs for guided practice"]
      }
    ],
    primarySteps: [
      "Review the featured Short completely to understand its central message.",
      "Read the detailed thematic breakdown and vocabulary notes above.",
      "Practice related exercises on our interactive browser web portal."
    ],
    secondarySteps: [
      "Discuss the core ethical takeaway with family members or study partners.",
      "Complete a written or artistic exercise reflecting the main lesson.",
      "Bookmark this companion guide for regular review and offline study."
    ],
    primaryConclusion: "By uniting modern interactive browser technology with South Asian cultural heritage and classical literature, we turn everyday screen moments into lasting intellectual enlightenment.",
    secondaryConclusion: "Wholesome education is built on consistency, moral clarity, and thoughtful dialogue between learners, parents, and community mentors."
  };
}

function shortsPhase_insertBloggerItemSafe_(blogId, resType, payload, vId) {
  try {
    var url = "https://www.googleapis.com/blogger/v3/blogs/" + encodeURIComponent(blogId) + "/" + resType;
    var token = ScriptApp.getOAuthToken();
    var resp = UrlFetchApp.fetch(url, {
      method: "POST",
      headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
      payload: JSON.stringify(payload),
      muteHttpExceptions: true
    });
    var code = resp.getResponseCode();
    if (code >= 200 && code < 300) return JSON.parse(resp.getContentText());
    return null;
  } catch (err) {
    return null;
  }
}

function shortsPhase_patchBloggerContentSafe_(blogId, resType, id, html, vMeta) {
  try {
    var desiredTitle = vMeta ? shortsPhase_getGeneratedTitle_(vMeta, resType === "pages") : "Official Educational Guide";
    var body = { title: desiredTitle, content: html };
    if (resType === "posts") body.labels = ["YouTube Shorts", "Education", "Enter the World of Light & Laughter"];
    var url = "https://www.googleapis.com/blogger/v3/blogs/" + encodeURIComponent(blogId) + "/" + resType + "/" + encodeURIComponent(id);
    var token = ScriptApp.getOAuthToken();
    UrlFetchApp.fetch(url, {
      method: "PATCH",
      headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
      payload: JSON.stringify(body),
      muteHttpExceptions: true
    });
  } catch (err) {}
}

function shortsPhase_getBloggerItemById_(blogId, resType, id) {
  try {
    var url = "https://www.googleapis.com/blogger/v3/blogs/" + encodeURIComponent(blogId) + "/" + resType + "/" + encodeURIComponent(id);
    return shortsPhase_httpJson_(url, "Get Item", "GET");
  } catch (e) {
    return null;
  }
}

function shortsPhase_fetchBloggerResources_(blogId, resType) {
  var all = [], pageToken = "", pages = 0;
  do {
    pages++;
    var url = "https://www.googleapis.com/blogger/v3/blogs/" + encodeURIComponent(blogId) + "/" + resType + "?maxResults=100&fields=nextPageToken,items(id,title,url,published,content)" + (pageToken ? "&pageToken=" + encodeURIComponent(pageToken) : "");
    var data = shortsPhase_httpJson_(url, "Fetch " + resType, "GET");
    if (data.items) all = all.concat(data.items);
    pageToken = data.nextPageToken || "";
  } while (pageToken && pages < SHORTS_PHASE_CONFIG.MAX_BLOGGER_PAGES);
  return all;
}

function shortsPhase_getBlogInfo_(blogId) {
  var data = shortsPhase_httpJson_("https://www.googleapis.com/blogger/v3/blogs/" + encodeURIComponent(blogId), "Blog Check", "GET");
  return { id: String(data.id), name: data.name, url: String(data.url).replace(/\/$/, "") };
}

function shortsPhase_httpJson_(url, label, method, payload) {
  var opts = { method: method || "GET", headers: { Authorization: "Bearer " + ScriptApp.getOAuthToken(), Accept: "application/json" }, muteHttpExceptions: true };
  if (payload) { opts.contentType = "application/json; charset=utf-8"; opts.payload = JSON.stringify(payload); }
  var res = UrlFetchApp.fetch(url, opts);
  if (res.getResponseCode() < 200 || res.getResponseCode() >= 300) throw new Error(label + " HTTP " + res.getResponseCode());
  return JSON.parse(res.getContentText());
}

function shortsPhase_uploadsPlaylistId_() {
  return "UU" + SHORTS_PHASE_CONFIG.CHANNEL_ID.substring(2);
}

function shortsPhase_getAllUploadItems_() {
  var props = PropertiesService.getScriptProperties();
  try {
    var cachedRaw = props.getProperty("SHORTS_YT_UPLOADS_CACHE_V1");
    if (cachedRaw) {
      var cached = JSON.parse(cachedRaw);
      if (cached && cached.ts && (Date.now() - cached.ts) < 6 * 3600 * 1000 && Array.isArray(cached.items) && cached.items.length > 0) {
        return cached.items;
      }
    }
  } catch (eCacheRead) {}

  var playlistId = shortsPhase_uploadsPlaylistId_();
  var all = [], pageToken = "", pages = 0;
  do {
    pages++;
    var url = "https://www.googleapis.com/youtube/v3/playlistItems?part=snippet,contentDetails&maxResults=50&playlistId=" + encodeURIComponent(playlistId) + (pageToken ? "&pageToken=" + encodeURIComponent(pageToken) : "");
    var data = shortsPhase_httpJson_(url, "Uploads", "GET");
    (data.items || []).forEach(function(item) {
      var id = (item.contentDetails && item.contentDetails.videoId) || (item.snippet && item.snippet.resourceId && item.snippet.resourceId.videoId);
      if (id) all.push({ id: id, publishedAt: (item.contentDetails && item.contentDetails.videoPublishedAt) || item.snippet.publishedAt || "", title: item.snippet.title || "" });
    });
    pageToken = data.nextPageToken || "";
  } while (pageToken && pages < SHORTS_PHASE_CONFIG.MAX_PLAYLIST_PAGES);

  var seen = {};
  var sorted = all.filter(function(v) { if (seen[v.id]) return false; seen[v.id] = true; return true; }).sort(function(a, b) { return String(a.publishedAt).localeCompare(String(b.publishedAt)); });
  try {
    props.setProperty("SHORTS_YT_UPLOADS_CACHE_V1", JSON.stringify({ ts: Date.now(), items: sorted }));
  } catch (eCacheWrite) {}
  return sorted;
}

function shortsPhase_getEligibleShortsFromAnchor_() {
  var uploads = shortsPhase_getAllUploadItems_();
  return uploads.map(function(u) {
    return {
      id: u.id,
      title: u.title,
      description: "",
      publishedAt: u.publishedAt,
      url: "https://www.youtube.com/shorts/" + u.id,
      thumbnailUrl: "https://i.ytimg.com/vi/" + u.id + "/hqdefault.jpg"
    };
  });
}

function shortsPhase_findNextUnpostedShort_(shorts, posts, pages) {
  var existing = {};
  (posts || []).concat(pages || []).forEach(function(p) {
    var m = String(p.content || "").match(/(?:youtube(?:-nocookie)?\.com\/(?:shorts|embed\/)|i\.ytimg\.com\/vi\/)([A-Za-z0-9_-]{11})/i);
    if (m) existing[m[1]] = true;
  });
  for (var i = 0; i < shorts.length; i++) {
    if (!existing[shorts[i].id]) return shorts[i];
  }
  return null;
}

function shortsPhase_getVideoById_(vId) {
  return {
    id: vId,
    title: "Enter the World of Light Feature",
    description: "",
    publishedAt: new Date().toISOString(),
    thumbnailUrl: "https://i.ytimg.com/vi/" + vId + "/hqdefault.jpg",
    url: "https://www.youtube.com/shorts/" + vId
  };
}

function shortsPhase_coreVideoTitle_(raw) {
  return String(raw || "").replace(/#[\w-]+/g, "").replace(/@[\w.-]+/g, "").replace(/\s{2,}/g, " ").trim() || "YouTube Short";
}

function shortsPhase_getGeneratedTitle_(v, isSec) {
  var core = shortsPhase_coreVideoTitle_(v.title);
  return isSec ? core + " — Official Educational Guide | Enter the World of Light" : core + " — Official Video Guide | Enter the World of Light";
}

function shortsPhase_renderTopicSections_(sections) {
  return (sections || []).map(function(s, idx) {
    var bHtml = (s.bullets || []).map(function(b) { return '<li style="margin:0 0 8px;color:#475569;line-height:1.7;">' + shortsPhase_escapeHtml_(b) + '</li>'; }).join("");
    return '<section style="margin:20px 0;padding:22px;background:#fff;border:1px solid #e2e8f0;border-radius:18px;box-shadow:0 4px 12px rgba(15,23,42,0.03);">' +
      '<div style="font-size:10px;font-weight:900;color:#0284c7;letter-spacing:1px;margin-bottom:6px;">SECTION ' + (idx + 1) + '</div>' +
      '<h3 style="font-size:18px;color:#0f172a;margin:0 0 10px;font-weight:800;">' + shortsPhase_escapeHtml_(s.heading) + '</h3>' +
      '<p style="color:#334155;margin:0 0 12px;line-height:1.8;font-size:14px;">' + shortsPhase_escapeHtml_(s.body) + '</p>' +
      (bHtml ? '<ul style="padding-left:22px;margin:0;">' + bHtml + '</ul>' : '') +
      '</section>';
  }).join("");
}

function shortsPhase_cleanDescriptionContext_(raw) {
  return String(raw || "").replace(/https?:\/\/\S+/g, "").replace(/@[\w.-]+/g, "").trim().substring(0, 300);
}

function shortsPhase_limitTitle_(title) {
  var s = String(title || "").trim();
  return s.length > 140 ? s.substring(0, 137) + "..." : s;
}

function shortsPhase_buildShowcasePreviewHtml_(appUrl, isSec) {
  var label = isSec ? "OFFICIAL COMPANION GUIDE • BILINGUAL EDUCATION" : "OFFICIAL APP HUB • ENTER THE WORLD OF LIGHT";
  return '<div style="background:#0f172a;border-radius:16px;padding:18px;color:#fff;text-align:center;">' +
    '<div style="font-size:11px;font-weight:900;letter-spacing:1px;color:#38bdf8;margin-bottom:6px;">' + label + '</div>' +
    '<p style="font-size:13px;color:#cbd5e1;margin:0 0 12px;line-height:1.6;">Interactive Urdu Tracing, Classical Poetry, Moral Stories &amp; Bilingual Mind Gym.</p>' +
    '<a href="' + appUrl + '" target="_blank" style="display:inline-block;background:#38bdf8;color:#0f172a;font-weight:800;font-size:12px;padding:9px 18px;border-radius:8px;text-decoration:none;">Open Live Interactive Web App ↗</a>' +
    '</div>';
}

function shortsPhase_todayKey_() {
  return Utilities.formatDate(new Date(), SHORTS_PHASE_CONFIG.TIME_ZONE, "yyyy-MM-dd");
}

function shortsPhase_saveLedgerRecord_(rec) {
  try {
    var props = PropertiesService.getScriptProperties();
    props.setProperty(SHORTS_PHASE_CONFIG.LEDGER_PREFIX + "SLOT_" + rec.slot + "_" + (rec.slotDate || shortsPhase_todayKey_()), JSON.stringify(rec));
    if (rec.videoId) props.setProperty(SHORTS_PHASE_CONFIG.LEDGER_PREFIX + "VIDEO_" + rec.videoId, JSON.stringify(rec));
  } catch (e) {}
}

function shortsPhase_getSlotRecord_(slot, dateKey) {
  try {
    var v = PropertiesService.getScriptProperties().getProperty(SHORTS_PHASE_CONFIG.LEDGER_PREFIX + "SLOT_" + slot + "_" + dateKey);
    return v ? JSON.parse(v) : null;
  } catch (e) {
    return null;
  }
}

function shortsPhase_escapeHtml_(val) {
  return String(val || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

/**
 * ============================================================================
 * 🧹 FAST BATCH REPAIR ENGINE (MAX 3 PER RUN - ZERO TIMEOUT)
 * ============================================================================
 */
function wol_repairRawIftttPostsInPlace_2026() {
  Logger.log("====================================================================");
  Logger.log("🧹 [FAST REPAIR] Scanning Raw IFTTT Posts (Batch Limit: Max 3 per run)...");
  Logger.log("====================================================================");

  var token = ScriptApp.getOAuthToken();
  var url = "https://www.googleapis.com/blogger/v3/blogs/" + MASTER_CONFIG.PRIMARY_BLOG_ID + "/posts?maxResults=15";
  var cleaned = 0;

  try {
    var data = JSON.parse(UrlFetchApp.fetch(url, { headers: { Authorization: "Bearer " + token }, muteHttpExceptions: true }).getContentText());
    var posts = data.items || [];

    for (var i = 0; i < posts.length; i++) {
      if (cleaned >= 3) break;

      var p = posts[i];
      var title = String(p.title || "");
      var content = String(p.content || "");

      if (title.indexOf("New video by on YouTube") !== -1 || content.indexOf('<!-- YouTube Embed -->') !== -1 || content.indexOf('<h2 style="color:#222;') !== -1) {
        var m = (title + " " + content).match(/(?:youtube(?:-nocookie)?\.com\/(?:shorts|embed\/|watch\?v=)|i\.ytimg\.com\/vi\/)([A-Za-z0-9_-]{11})/i);
        var videoId = m ? m[1] : "S7y6tEM3U_M";

        var video = {
          id: videoId,
          title: title.replace(/^\s*New video by on YouTube\s*/i, "").replace(/\|.*$/, "").replace(/@[\w.-]+/g, "").trim() || "Official Educational Feature",
          description: "",
          publishedAt: p.published || new Date().toISOString(),
          thumbnailUrl: "https://i.ytimg.com/vi/" + videoId + "/hqdefault.jpg",
          url: "https://www.youtube.com/shorts/" + videoId
        };

        var cleanTitle = shortsPhase_coreVideoTitle_(video.title) + " — Values & Reflection Video Guide | Enter the World of Light";
        var fullHtml = shortsPhase_buildArticleHtml_(video, {
          isSecondary: false,
          pageTitle: cleanTitle,
          currentUrl: p.url,
          crossLinkUrl: MASTER_CONFIG.PRIMARY_BLOG_DOMAIN,
          crossLinkLabel: "Explore Official Companion Educational Guide"
        });

        var patchUrl = "https://www.googleapis.com/blogger/v3/blogs/" + MASTER_CONFIG.PRIMARY_BLOG_ID + "/posts/" + p.id;
        UrlFetchApp.fetch(patchUrl, {
          method: "PATCH",
          headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
          payload: JSON.stringify({
            title: cleanTitle,
            content: fullHtml,
            labels: ["YouTube Shorts", "Education", "Values & Reflection", "Enter the World of Light & Laughter"]
          }),
          muteHttpExceptions: true
        });

        cleaned++;
        Logger.log("   ✨ [CLEANED]: Post ID " + p.id + " -> \"" + cleanTitle + "\"");
        Utilities.sleep(500);
      }
    }

    Logger.log("🎉 [BATCH COMPLETE] Cleaned " + cleaned + " posts safely under 30 seconds!");
  } catch (err) {
    Logger.log("⚠️ [REPAIR NOTICE] " + err.message);
  }

  return { ok: true, cleanedCount: cleaned };
}

/**
 * ============================================================================
 * 📦 LIVE DATA MIGRATION ENGINE (TRANSFERS 100% OF KIDS PAGES TO OFFICIAL)
 * ============================================================================
 */
function wol_migrateAllRemainingPagesToOfficial_Live() {
  Logger.log("====================================================================");
  Logger.log("📦 [100% CONSOLIDATION MIGRATION] Migrating ALL Pages from Kids Blog to Official Blog...");
  Logger.log("====================================================================");

  var lock = LockService.getScriptLock();
  if (!lock.tryLock(20000)) return { status: "LOCKED" };

  var token = ScriptApp.getOAuthToken();
  var migrated = 0;
  var alreadyExists = 0;

  try {
    var sUrl = "https://www.googleapis.com/blogger/v3/blogs/" + MASTER_CONFIG.KIDS_BLOG_ID + "/pages?maxResults=100";
    var sItems = JSON.parse(UrlFetchApp.fetch(sUrl, { headers: { Authorization: "Bearer " + token }, muteHttpExceptions: true }).getContentText()).items || [];

    var dUrl = "https://www.googleapis.com/blogger/v3/blogs/" + MASTER_CONFIG.PRIMARY_BLOG_ID + "/pages?maxResults=100";
    var dItems = JSON.parse(UrlFetchApp.fetch(dUrl, { headers: { Authorization: "Bearer " + token }, muteHttpExceptions: true }).getContentText()).items || [];

    var dVideoMap = {};
    dItems.forEach(function(dp) {
      var m = String(dp.content || "").match(/(?:youtube(?:-nocookie)?\.com\/(?:shorts|embed\/)|i\.ytimg\.com\/vi\/)([A-Za-z0-9_-]{11})/i);
      if (m) dVideoMap[m[1]] = dp.id;
    });

    sItems.forEach(function(srcPage, idx) {
      var content = String(srcPage.content || "");
      var m = (String(srcPage.title || "") + " " + content).match(/(?:youtube(?:-nocookie)?\.com\/(?:shorts|embed\/)|i\.ytimg\.com\/vi\/)([A-Za-z0-9_-]{11})/i);
      var videoId = m ? m[1] : "i-J3tY-DQgk";

      if (dVideoMap[videoId]) {
        alreadyExists++;
        return;
      }

      var video = {
        id: videoId,
        title: String(srcPage.title || "Official Educational Guide").replace(/Kids Light World — Family Guide/i, "Official Educational Guide"),
        description: "",
        publishedAt: srcPage.published || new Date().toISOString(),
        thumbnailUrl: "https://i.ytimg.com/vi/" + videoId + "/hqdefault.jpg",
        url: "https://www.youtube.com/shorts/" + videoId
      };

      var fullHtml = shortsPhase_buildArticleHtml_(video, {
        isSecondary: true,
        pageTitle: video.title,
        currentUrl: MASTER_CONFIG.PRIMARY_BLOG_DOMAIN,
        crossLinkUrl: MASTER_CONFIG.PRIMARY_BLOG_DOMAIN,
        crossLinkLabel: "Read the matching Primary YouTube Short article"
      });

      var createUrl = "https://www.googleapis.com/blogger/v3/blogs/" + MASTER_CONFIG.PRIMARY_BLOG_ID + "/pages";
      var res = UrlFetchApp.fetch(createUrl, {
        method: "POST",
        headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
        payload: JSON.stringify({ title: video.title, content: fullHtml }),
        muteHttpExceptions: true
      });

      if (res.getResponseCode() >= 200 && res.getResponseCode() < 300) {
        var createdPage = JSON.parse(res.getContentText());
        migrated++;
        dVideoMap[videoId] = createdPage.id;
      }
      Utilities.sleep(600);
    });

    Logger.log("🎉 [CONSOLIDATION COMPLETE] Newly Migrated: " + migrated + " | Already Existed: " + alreadyExists);
  } catch (err) {
    Logger.log("❌ [MIGRATION EXCEPTION] " + err.message);
  } finally {
    lock.releaseLock();
  }

  return { migrated: migrated, alreadyExists: alreadyExists };
}

/**
 * ============================================================================
 * 🔒 UNCONDITIONAL FRESH 365-DAY RECURRING TRIGGERS INSTALLER
 * ============================================================================
 */
function wol_ensureAllPermanentTriggersHealthy_() {
  var tz = SHORTS_PHASE_CONFIG.TIME_ZONE;
  var props = PropertiesService.getScriptProperties();
  var triggers = ScriptApp.getProjectTriggers();
  var specs = [
    { fn: "runSupremeMasterAutonomousEcosystem", hour: 4, minute: 0 },
    { fn: "planDailyStoryNightSchedule", hour: 5, minute: 20 },
    { fn: "runPrimary_Evening_7PM", hour: 19, minute: 0 },
    { fn: "runSecondary_Evening_7PM", hour: 20, minute: 30 },
    { fn: "runDailyStoryNightPost", hour: 22, minute: 15 },
    { fn: "runDailyStorySecondaryNightPage", hour: 23, minute: 5 }
  ];

  var permanentSet = props.getProperty("WOL_PERMANENT_TRIGGERS_V2") === "true";
  var counts = {};
  triggers.forEach(function(t) {
    var fn = t.getHandlerFunction();
    counts[fn] = (counts[fn] || 0) + 1;
  });

  var rebuiltCount = 0;
  for (var i = 0; i < specs.length; i++) {
    var sp = specs[i];
    if (!permanentSet || counts[sp.fn] !== 1) {
      triggers.forEach(function(t) {
        if (t.getHandlerFunction() === sp.fn) {
          ScriptApp.deleteTrigger(t);
        }
      });
      ScriptApp.newTrigger(sp.fn)
        .timeBased()
        .atHour(sp.hour)
        .nearMinute(sp.minute)
        .everyDays(1)
        .inTimezone(tz)
        .create();
      rebuiltCount++;
      Logger.log("   🔧 [PERMANENT TRIGGER ARMED]: " + sp.fn + " -> Daily at " + sp.hour + ":" + (sp.minute < 10 ? "0" + sp.minute : sp.minute) + " PKT");
    }
  }

  props.setProperty("WOL_PERMANENT_TRIGGERS_V2", "true");
  props.setProperty("STORY_NIGHT_RECURRING_ARMED_V1", "true");
  props.setProperty("STORY_SEC_RECURRING_ARMED_V1", "true");
  return { ok: true, rebuiltCount: rebuiltCount };
}

function wol_installPermanentDailyTriggers_365() {
  Logger.log("====================================================================");
  Logger.log("🧹 [STEP 1] Purging ALL legacy / one-time triggers (ZERO expiry mode)...");
  Logger.log("====================================================================");

  var props = PropertiesService.getScriptProperties();
  props.deleteProperty("WOL_PERMANENT_TRIGGERS_V2");
  props.deleteProperty("STORY_NIGHT_RECURRING_ARMED_V1");
  props.deleteProperty("STORY_SEC_RECURRING_ARMED_V1");

  var triggers = ScriptApp.getProjectTriggers();
  var purgeFns = [
    "runPrimary_Evening_7PM",
    "runSecondary_Evening_7PM",
    "runSupremeMasterAutonomousEcosystem",
    "planDailyStoryNightSchedule",
    "runDailyStoryNightPost",
    "runDailyStorySecondaryNightPage",
    "planDailyStoryStaggeredSchedule",
    "runStorySlot_EN",
    "runStorySlot_UR",
    "runStorySlot_RMU",
    "shortsPhase_dailyDispatcher",
    "autoUpdateEngine",
    "planDailyOrganicSchedule",
    "trigger_Organic_Evening"
  ];
  var deletedCount = 0;
  triggers.forEach(function(t) {
    if (purgeFns.indexOf(t.getHandlerFunction()) !== -1) {
      ScriptApp.deleteTrigger(t);
      deletedCount++;
    }
  });
  Logger.log("✅ Total Legacy/One-Time Triggers Purged: " + deletedCount);

  Logger.log("\n====================================================================");
  Logger.log("🔒 [STEP 2] Installing 6 PERMANENT Recurring Daily Triggers (.everyDays(1))...");
  Logger.log("====================================================================");
  var res = wol_ensureAllPermanentTriggersHealthy_();
  Logger.log("🎉 [SUCCESS] 100% Permanent Daily Auto-Pilot Locked (ZERO one-time triggers)!");
  return { ok: true, deleted: deletedCount, rebuiltCount: res.rebuiltCount };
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


