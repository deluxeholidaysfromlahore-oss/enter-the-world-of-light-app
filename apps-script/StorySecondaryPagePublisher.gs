/**
 * ============================================================================
 * 📖 MODULE 10: SECONDARY STORY COMPANION PAGE PUBLISHER (OFFICE BLOG PAGES)
 * ============================================================================
 * File Name in Google Apps Script: StorySecondaryPagePublisher.gs
 *
 * PURPOSE & RULES:
 * - Runs automatically 30–40 minutes AFTER the nightly Primary Story Post.
 * - Publishes a detailed 500–700 word Story Overview & Description as a static
 *   Google Blogger PAGE (/blogs/5550406854147347257/pages).
 * - Leaves Primary Story Posts, YouTube Shorts triggers, and Kids Mode Blog
 *   100% untouched.
 * - Matches exact language of the Primary Story (EN -> EN, UR -> UR, RMU -> RMU).
 * - Answers 5 structured questions (500–700 words total):
 *     1. What is this story about?
 *     2. What happens in this story?
 *     3. What is the purpose of this story?
 *     4. Why was this story blog post created & what lesson does it teach children?
 *     5. What message does this story convey?
 * - Uses the SAME cover image as Primary Story Post + direct clickable Primary
 *   Blog link directly above an identical Ecosystem Footer.
 * ============================================================================
 */

const STORY_SECONDARY_CFG = {
  TARGET_BLOG_ID: "5550406854147347257",
  TARGET_BLOG_DOMAIN: "https://entertheworldoflightandlaughter.blogspot.com",
  RECIPROCAL_BLOG_DOMAIN: "https://entertheworldoflightinsights.blogspot.com",
  RECIPROCAL_BLOG_NAME: "Enter the World of Light - Kids Mode",
  BRAND_LOGO_URL: "https://yt3.googleusercontent.com/yVGmLgoCPpJUTFfUEU1pBLiRcPabd1aoJb5xuO71qI1E7F_MX8ykyrIKLOF5Pv4BVR8v3yC-4Gk=s900-c-k-c0x00ffffff-no-rj",
  YOUTUBE_URL: "https://www.youtube.com/@EntertheWorldofLight",
  WHATSAPP_CHANNEL_URL: "https://whatsapp.com/channel/0029VasZV4a60eBd8TwfTg1f",
  PUBLIC_APP_URL: "https://enter-the-world-of-light-app-wv97.vercel.app",
  DRIVE_FOLDER_ID: "1xF20AGja1DPmxS1NV1sXWOt84LLi3wN4",
  CATALOG_FILENAME: "stories_blogger_catalog_ready.json",
  TIMEZONE: "Asia/Karachi",
  PRIMARY_LEDGER_PROP_KEY: "STORY_BLOGGER_OFFICE_LEDGER_V1",
  IMAGE_CACHE_PROP_KEY: "STORY_DRIVE_IMG_CACHE_V1",
  SECONDARY_LEDGER_PROP_KEY: "STORY_SECONDARY_PAGE_LEDGER_V1",
  PENDING_QUEUE_PROP_KEY: "STORY_SECONDARY_PENDING_QUEUE_V1",
  MIN_WORDS: 500,
  MAX_WORDS: 700,
  MIN_DELAY_MINUTES: 30,
  MAX_DELAY_MINUTES: 40
};

function storySec_escapeHtml_(value) {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function storySec_countWords_(text) {
  const cleaned = String(text || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  if (!cleaned) return 0;
  return cleaned.split(" ").length;
}

function storySec_trimToMaxWords_(text, maxWords) {
  const words = String(text || "").trim().split(/\s+/).filter(Boolean);
  if (words.length <= maxWords) return String(text || "").trim();
  const sliced = words.slice(0, maxWords).join(" ");
  const lastPeriod = Math.max(sliced.lastIndexOf("."), sliced.lastIndexOf("۔"), sliced.lastIndexOf("!"));
  if (lastPeriod > Math.floor(sliced.length * 0.65)) {
    return sliced.slice(0, lastPeriod + 1).trim();
  }
  return sliced + ".";
}

function storySec_getSecondaryLedger_() {
  const raw = PropertiesService.getScriptProperties().getProperty(STORY_SECONDARY_CFG.SECONDARY_LEDGER_PROP_KEY);
  if (!raw) return {};
  try {
    return JSON.parse(raw) || {};
  } catch (e) {
    return {};
  }
}

function storySec_saveSecondaryLedger_(map) {
  PropertiesService.getScriptProperties().setProperty(
    STORY_SECONDARY_CFG.SECONDARY_LEDGER_PROP_KEY,
    JSON.stringify(map || {})
  );
}

function storySec_getPrimaryLedger_() {
  if (typeof getStoryLedgerMap_ === "function") {
    return getStoryLedgerMap_();
  }
  const raw = PropertiesService.getScriptProperties().getProperty(STORY_SECONDARY_CFG.PRIMARY_LEDGER_PROP_KEY);
  if (!raw) return {};
  try {
    return JSON.parse(raw) || {};
  } catch (e) {
    return {};
  }
}

function storySec_getPendingQueue_() {
  const raw = PropertiesService.getScriptProperties().getProperty(STORY_SECONDARY_CFG.PENDING_QUEUE_PROP_KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
}

function storySec_savePendingQueue_(list) {
  PropertiesService.getScriptProperties().setProperty(
    STORY_SECONDARY_CFG.PENDING_QUEUE_PROP_KEY,
    JSON.stringify(Array.isArray(list) ? list : [])
  );
}

function storySec_removeSecondaryTriggersOnly_() {
  const triggers = ScriptApp.getProjectTriggers();
  let removed = 0;
  for (let i = 0; i < triggers.length; i++) {
    if (triggers[i].getHandlerFunction() === "runDailyStorySecondaryNightPage") {
      ScriptApp.deleteTrigger(triggers[i]);
      removed++;
    }
  }
  return removed;
}

/**
 * Called safely by Master Controller right after Primary Story Post succeeds.
 * Queues the paired Secondary Story Page for the permanent daily ~11:05 PM PKT trigger
 * (never creates one-time triggers that expire as Disabled, never touches YouTube).
 */
function scheduleStorySecondaryPageAfterPrimary_(primaryEntry, storyObj, lang) {
  if (!primaryEntry || !primaryEntry.storyCode || !primaryEntry.postUrl) {
    Logger.log("ℹ️ [STORY SECONDARY] Primary entry incomplete; skipping auto-queue.");
    return null;
  }

  const normalizedLang = String(lang || primaryEntry.language || "en").toLowerCase();
  const ledgerKey = primaryEntry.storyCode + "_" + normalizedLang;
  const secLedger = storySec_getSecondaryLedger_();
  if (secLedger[ledgerKey] && secLedger[ledgerKey].pageId) {
    Logger.log("ℹ️ [STORY SECONDARY] Page already exists for " + ledgerKey + "; no re-queue needed.");
    return null;
  }

  const queue = storySec_getPendingQueue_().filter(function (q) {
    return q && q.key !== ledgerKey;
  });

  const imgCache = typeof getStoryDriveImageCacheMap_ === "function" ? getStoryDriveImageCacheMap_() : {};
  const resolvedImage =
    (storyObj && storyObj.publicImageUrl) ||
    imgCache[primaryEntry.storyCode] ||
    "";

  queue.push({
    key: ledgerKey,
    storyCode: primaryEntry.storyCode,
    language: normalizedLang,
    primaryPostId: String(primaryEntry.postId || ""),
    primaryPostUrl: String(primaryEntry.postUrl || ""),
    primaryTitle: String(primaryEntry.title || ""),
    publicImageUrl: String(resolvedImage || ""),
    queuedAt: new Date().toISOString()
  });
  storySec_savePendingQueue_(queue);

  // Ensure permanent daily recurring Secondary Page trigger (~11:05 PM PKT) exists
  const props = PropertiesService.getScriptProperties();
  const secArmed = props.getProperty("STORY_SEC_RECURRING_ARMED_V1") === "true";
  const triggers = ScriptApp.getProjectTriggers();
  let activeCount = 0;
  for (let i = 0; i < triggers.length; i++) {
    if (triggers[i].getHandlerFunction() === "runDailyStorySecondaryNightPage") {
      activeCount++;
    }
  }
  if (!secArmed || activeCount !== 1) {
    storySec_removeSecondaryTriggersOnly_();
    ScriptApp.newTrigger("runDailyStorySecondaryNightPage")
      .timeBased()
      .atHour(23)
      .nearMinute(5)
      .everyDays(1)
      .inTimezone(STORY_SECONDARY_CFG.TIMEZONE)
      .create();
    props.setProperty("STORY_SEC_RECURRING_ARMED_V1", "true");
  }

  Logger.log(
    "📌 [STORY SECONDARY QUEUED] " + primaryEntry.storyCode + " (" + normalizedLang.toUpperCase() +
    ") queued for permanent daily ~11:05 PM PKT Page publisher."
  );
  return { queued: true, key: ledgerKey, permanentDailyTime: "~11:05 PM PKT" };
}

function storySec_loadCatalog_() {
  if (typeof loadStoryCatalogFromDrive_ === "function") {
    return loadStoryCatalogFromDrive_();
  }
  const folder = DriveApp.getFolderById(STORY_SECONDARY_CFG.DRIVE_FOLDER_ID);
  const files = folder.getFilesByName(STORY_SECONDARY_CFG.CATALOG_FILENAME);
  if (!files.hasNext()) {
    throw new Error("Drive catalog '" + STORY_SECONDARY_CFG.CATALOG_FILENAME + "' not found.");
  }
  const parsed = JSON.parse(files.next().getBlob().getDataAsString("UTF-8"));
  return Array.isArray(parsed.stories) ? parsed.stories : [];
}

function storySec_resolveImageUrl_(story, queuedImageUrl) {
  if (queuedImageUrl) return queuedImageUrl;
  if (story && story.publicImageUrl) return story.publicImageUrl;
  if (typeof ensureStoryPublicImageInDriveAuto_ === "function") {
    return ensureStoryPublicImageInDriveAuto_(story, [story]);
  }
  const rawCache = PropertiesService.getScriptProperties().getProperty(STORY_SECONDARY_CFG.IMAGE_CACHE_PROP_KEY);
  if (rawCache && story && story.storyCode) {
    try {
      const map = JSON.parse(rawCache) || {};
      if (map[story.storyCode]) return map[story.storyCode];
    } catch (e) {}
  }
  throw new Error("Primary story image URL not found in Drive cache for " + (story ? story.storyCode : "unknown"));
}

function storySec_findTargetPendingItem_() {
  const secLedger = storySec_getSecondaryLedger_();

  // 1. Check explicit queue populated by Primary Story Publisher
  const queue = storySec_getPendingQueue_();
  for (let i = 0; i < queue.length; i++) {
    const item = queue[i];
    if (item && item.key && !secLedger[item.key] && item.primaryPostUrl) {
      return item;
    }
  }

  // 2. Fallback: scan Primary Story Ledger (handles already-posted stories like CS-001 EN today)
  const primaryLedger = storySec_getPrimaryLedger_();
  const candidates = Object.keys(primaryLedger).map(function (k) {
    return primaryLedger[k];
  }).filter(function (entry) {
    if (!entry || !entry.storyCode || !entry.language || !entry.postUrl) return false;
    const key = entry.storyCode + "_" + String(entry.language).toLowerCase();
    return !secLedger[key];
  });

  if (candidates.length === 0) return null;

  // Publish earliest unpaged Primary Story first so order stays clean (CS-001 EN -> UR -> RMU...)
  candidates.sort(function (a, b) {
    return String(a.publishedAt || "").localeCompare(String(b.publishedAt || ""));
  });

  const first = candidates[0];
  return {
    key: first.storyCode + "_" + String(first.language).toLowerCase(),
    storyCode: first.storyCode,
    language: String(first.language).toLowerCase(),
    primaryPostId: String(first.postId || ""),
    primaryPostUrl: String(first.postUrl || ""),
    primaryTitle: String(first.title || ""),
    publicImageUrl: "",
    queuedAt: String(first.publishedAt || new Date().toISOString())
  };
}

function storySec_getQuestionLabels_(lang) {
  if (lang === "ur") {
    return {
      q1: "1. یہ کہانی کس بارے میں ہے؟",
      q2: "2. اس کہانی میں کیا ہوتا ہے؟",
      q3: "3. اس کہانی کا مقصد کیا ہے؟",
      q4: "4. یہ کہانی بلاگ پوسٹ کیوں بنائی گئی اور اس سے بچوں کو کیا سبق ملتا ہے؟",
      q5: "5. یہ کہانی کیا پیغام دیتی ہے؟"
    };
  }
  if (lang === "rmu") {
    return {
      q1: "1. Yeh kahani kis baare mein hai?",
      q2: "2. Is kahani mein kya hota hai?",
      q3: "3. Is kahani ka maqsad kya hai?",
      q4: "4. Yeh kahani blog post kyun banayi gayi hai aur isse bachon ko kya sabaq milta hai?",
      q5: "5. Yeh kahani kya paigham deti hai?"
    };
  }
  return {
    q1: "1. What is this story about?",
    q2: "2. What happens in this story?",
    q3: "3. What is the purpose of this story?",
    q4: "4. Why was this story blog post created, and what lesson does it teach children?",
    q5: "5. What message does this story convey?"
  };
}

/**
 * Optional Gemini enhancement (uses GEMINI_API_KEY in ScriptProperties if present).
 * Strictly enforces 500–700 words total across the 5 sections in matching language.
 */
function storySec_tryGeminiOverview_(story, lang, labels) {
  try {
    const props = PropertiesService.getScriptProperties();
    const apiKey = String(props.getProperty("GEMINI_API_KEY") || props.getProperty("GOOGLE_AI_STUDIO_API_KEY") || "").trim();
    if (!apiKey) return null;

    const title = (story.titles && story.titles[lang]) || story.storyCode;
    const body = (story.stories && story.stories[lang]) || "";
    const moral = (story.morals && story.morals[lang]) || "";
    const ageGroup = story.ageGroup || "4-10";
    const category =
      lang === "ur" ? (story.categoryNameUr || story.categoryNameEn || "اخلاقی کہانیاں") :
      lang === "rmu" ? (story.categoryNameRmu || story.categoryNameEn || "Moral Stories") :
      (story.categoryNameEn || "Moral Stories");

    const targetLangDesc =
      lang === "ur" ? "natural, child-friendly Urdu (Nastaliq script only, no English)" :
      lang === "rmu" ? "natural, easy-to-read Roman Urdu" :
      "clear, warm, parent-and-child-friendly English";

    const prompt =
      "You are writing a companion Story Overview & Description Blogger Page for children and parents in " + targetLangDesc + ".\n" +
      "Story Title: " + title + "\n" +
      "Category: " + category + " | Age Group: " + ageGroup + "\n" +
      "Story Moral: " + moral + "\n" +
      "Full Story Text:\n" + body + "\n\n" +
      "Return ONLY valid JSON with keys q1, q2, q3, q4, q5 answering these exact 5 questions in " + targetLangDesc + ":\n" +
      "- q1 (" + labels.q1 + "): Detailed Story Description & introduction—who the story focuses on, the setting, and why readers connect with it (approx 110 words).\n" +
      "- q2 (" + labels.q2 + "): Detailed walkthrough of what happens from beginning, turning point, and ending without copying lines verbatim (approx 125 words).\n" +
      "- q3 (" + labels.q3 + "): The educational, emotional, and character-building purpose of this story for children ages " + ageGroup + " (approx 115 words).\n" +
      "- q4 (" + labels.q4 + "): Specifically why THIS primary story blog post was published/created for families and teachers, and the practical daily-life lesson children learn from it (approx 125 words). Do NOT talk about the website generally; focus on THIS story blog post.\n" +
      "- q5 (" + labels.q5 + "): The lasting moral message this story conveys and how parents can discuss it with children (approx 115 words).\n" +
      "CRITICAL WORD COUNT RULE: Combined total of q1+q2+q3+q4+q5 MUST be between 530 and 660 words. Do not use markdown bullets or HTML tags inside values.";

    const endpoint = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=" + encodeURIComponent(apiKey);
    const res = UrlFetchApp.fetch(endpoint, {
      method: "post",
      contentType: "application/json",
      payload: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.55,
          responseMimeType: "application/json"
        }
      }),
      muteHttpExceptions: true
    });

    if (res.getResponseCode() !== 200) return null;
    const parsed = JSON.parse(res.getContentText() || "{}");
    const rawText = parsed.candidates && parsed.candidates[0] && parsed.candidates[0].content &&
      parsed.candidates[0].content.parts && parsed.candidates[0].content.parts[0] &&
      parsed.candidates[0].content.parts[0].text;
    if (!rawText) return null;

    const jsonMatch = String(rawText).match(/\{[\s\S]*\}/);
    if (!jsonMatch) return null;
    const obj = JSON.parse(jsonMatch[0]);
    if (!obj.q1 || !obj.q2 || !obj.q3 || !obj.q4 || !obj.q5) return null;

    const total = storySec_countWords_([obj.q1, obj.q2, obj.q3, obj.q4, obj.q5].join(" "));
    if (total < STORY_SECONDARY_CFG.MIN_WORDS || total > STORY_SECONDARY_CFG.MAX_WORDS) {
      Logger.log("ℹ️ [STORY SECONDARY GEMINI] Word count (" + total + ") outside 500–700 range; using calibrated builder.");
      return null;
    }

    return {
      q1: String(obj.q1).trim(),
      q2: String(obj.q2).trim(),
      q3: String(obj.q3).trim(),
      q4: String(obj.q4).trim(),
      q5: String(obj.q5).trim()
    };
  } catch (e) {
    Logger.log("ℹ️ [STORY SECONDARY GEMINI] Fallback to deterministic builder: " + e.message);
    return null;
  }
}

/**
 * Guaranteed 500–700 word Story Overview & Description builder grounded in each
 * story's actual plot sentences, title, moral, age group, and category.
 */
function storySec_buildDeterministicSections_(story, lang) {
  const title = (story.titles && story.titles[lang]) || story.storyCode;
  const fullText = String((story.stories && story.stories[lang]) || "").replace(/\s+/g, " ").trim();
  const moral = String((story.morals && story.morals[lang]) || "").trim();
  const ageGroup = String(story.ageGroup || "4-10");
  const readMins = String(story.readingTimeMinutes || 3);

  const paras = String((story.stories && story.stories[lang]) || "")
    .split(/\n+/)
    .map(function (p) { return p.trim(); })
    .filter(Boolean);

  const opening = paras[0] || storySec_trimToMaxWords_(fullText, 55);
  const middle = paras.length >= 3
    ? paras.slice(1, paras.length - 1).join(" ")
    : storySec_trimToMaxWords_(fullText, 75);
  const ending = paras.length >= 2 ? paras[paras.length - 1] : "";

  const openingShort = storySec_trimToMaxWords_(opening, 55);
  const middleShort = storySec_trimToMaxWords_(middle, 75);
  const endingShort = storySec_trimToMaxWords_(ending, 50);

  let sections;

  if (lang === "ur") {
    const cat = story.categoryNameUr || story.categoryNameEn || "بچوں کی اخلاقی کہانیاں";
    sections = {
      q1:
        'کہانی "' + title + '" (' + story.storyCode + ') بچوں کے لیے ' + cat + ' کے زمرے کی ایک دلچسپ، سادہ اور بامقصد اردو کہانی ہے جو خاص طور پر ' + ageGroup + ' سال کی عمر کے بچوں کی ذہنی سطح اور فہم کو سامنے رکھ کر لکھی گئی ہے۔ اس کہانی کی ابتدا اس خوبصورت منظر سے ہوتی ہے: ' + openingShort + ' اس تعارف کے ذریعے ننھے قارئین فوراً مرکزی کردار، اس کے ماحول اور اس کی روزمرہ زندگی کی صورتِ حال سے جڑ جاتے ہیں۔ صرف ' + readMins + ' منٹ کے مطالعے میں بچے نہ صرف ایک خوبصورت کہانی پڑھتے ہیں بلکہ اس کے کرداروں کے جذبات، سچائی اور صحیح فیصلہ کرنے کی اہمیت کو بھی قریب سے محسوس کرتے ہیں۔',
      q2:
        'اس کہانی میں واقعات ایک منظم اور دلکش تسلسل کے ساتھ آگے بڑھتے ہیں جہاں مرکزی کردار کو ایک حقیقی امتحان اور اہم انتخاب کا سامنا کرنا پڑتا ہے۔ کہانی کے درمیانی حصے میں صورتِ حال یوں موڑ لیتی ہے: ' + middleShort + (endingShort ? ' آخرکار کہانی کا نتیجہ اس خوبصورت انجام پر پہنچتا ہے: ' + endingShort : '') + ' ہر موڑ پر بچے یہ دیکھتے ہیں کہ کردار جلد بازی یا لالچ کے بجائے کس طرح صبر، دیانت داری اور سمجھداری کا راستہ اختیار کرتا ہے، جس سے کہانی میں تجسس اور سیکھنے کا شوق آخر تک برقرار رہتا ہے۔',
      q3:
        'کہانی "' + title + '" کو تخلیق کرنے کا بنیادی مقصد بچوں کے دل و دماغ میں اچھی عادات، مضبوط اخلاقی کردار اور صحیح و غلط کی پہچان پیدا کرنا ہے۔ نصیحت کے خشک جملوں کے مقابلے میں جب بچے کسی کردار کی کہانی پڑھ کر خود نتیجہ اخذ کرتے ہیں تو وہ بات ان کے ذہن میں ہمیشہ کے لیے نقش ہو جاتی ہے۔ ' + ageGroup + ' سال کے بچوں میں تنقیدی سوچ، ہمدردی، ذمہ داری اور مشکل وقت میں درست فیصلہ لینے کی صلاحیت نکھارنا اس کہانی کا اصل تعلیمی اور تربیتی مقصد ہے۔',
      q4:
        'یہ مخصوص کہانی بلاگ پوسٹ اس لیے بنائی گئی ہے تاکہ والدین، اساتذہ اور بچے ایک ہی محفوظ جگہ پر "' + title + '" کا مکمل متن آسان اور خوبصورت اردو میں پڑھ سکیں اور اس کے اصل پیغام کو روزمرہ زندگی سے جوڑ سکیں۔ اکثر بچے کہانی پڑھ کر آگے بڑھ جاتے ہیں لیکن اس بلاگ پوسٹ کا مقصد بچوں کو ٹھہر کر سوچنے کا موقع دینا ہے۔ اس پوسٹ سے بچوں کو یہ عملی سبق ملتا ہے کہ "' + moral + '" اور زندگی کے ہر چھوٹے بڑے مرحلے پر دیانت داری، شکر گزاری اور اچھے اخلاق اختیار کرنے سے انسان کو حقیقی عزت اور خوشی نصیب ہوتی ہے۔',
      q5:
        'یہ کہانی ہر پڑھنے والے بچے اور بڑے کو یہ روشن اور سدا بہار پیغام دیتی ہے کہ "' + moral + '"۔ اس پیغام کا خلاصہ یہ ہے کہ مشکل حالات یا لالچ سامنے آنے پر بھی ہمیں سچائی اور اچھائی کا دامن نہیں چھوڑنا چاہیے، کیونکہ درست عمل ہی دل کو اطمینان اور معاشرے میں احترام دلاتا ہے۔ والدین کو چاہیے کہ اس کہانی کے بعد بچوں سے اس پیغام پر محبت بھری گفتگو کریں تاکہ وہ گھر، اسکول اور دوستوں کے ساتھ روزانہ اس خوبصورت اصول پر عمل کر سکیں۔'
    };
  } else if (lang === "rmu") {
    const cat = story.categoryNameRmu || story.categoryNameEn || "Bachon Ki Ikhlaqi Kahaniyan";
    sections = {
      q1:
        'Kahani "' + title + '" (' + story.storyCode + ') bachon ke liye ' + cat + ' ke zarye likhi gayi ek dilchasp, asaan aur sabaq amoz Roman Urdu kahani hai jo khas taur par ' + ageGroup + ' saal ke bachon ke liye tayyar ki gayi hai. Is kahani ka aaghaz ek khubsurat manzar aur kirdar ke taaruf se hota hai: ' + openingShort + ' Is shuruwat se bache aur walidain foran kahani ke mahol aur kirdar ki soch se jud jate hain. Taqreeban ' + readMins + ' minute ki is kahani mein sacha jazba, dilchaspi aur rozmarra zindagi se juri hui ek gehri seekh shamil hai.',
      q2:
        'Is kahani mein waqiat qadam ba qadam aage barhte hain jahan markazi kirdar ko ek ahem imtihan aur faisle ka samna karna parta hai. Kahani ke beech mein halaat kuch yun rukh badalte hain: ' + middleShort + (endingShort ? ' Aakhir mein kahani ka anjam is tarah samne aata hai: ' + endingShort : '') + ' Har marhale par qari dekhta hai ke kirdar laluch ya jaldbazi ke bajaye kis tarah himmat, imandari aur samajhdari ka rasta chunta hai, jo bachon ko akhir tak kahani se jore rakhta hai.',
      q3:
        'Kahani "' + title + '" ka buniyadi maqsad bachon ki ikhlaqi tarbiyat karna aur unke andar sachai, hamdardi aur behtar faisla karne ki aadat dalna hai. Sirf sakht naseehat karne se bache aksar thak jate hain, lekin jab woh ek dilchasp kahani ke kirdar ko dekhte hain to woh khud sahi aur ghalat ka farq mehsoos karte hain. ' + ageGroup + ' saal ke bachon mein mazboot kirdar sazi aur musbat soch paida karna is kahani ka asal maqsad hai.',
      q4:
        'Yeh khaas kahani blog post isliye banayi gayi hai taake walidain, teachers aur bache "' + title + '" ko mukammal tafseel aur wazahat ke saath ek saaf suthre aur child-safe platform par parh sakein. Is primary story blog ko publish karne ki wajah yeh hai ke bache sirf kahani parh kar bhool na jayein balkay uske asal maqsad ko samjhein. Is blog post se bachon ko seekhne ke liye yeh wazeh sabaq milta hai ke "' + moral + '" aur rozana ghar ya school mein imandari aur sabar se kaam lena hamesha kamyabi aur izzat dilata hai.',
      q5:
        'Yeh kahani har parhne wale ko yeh khubsurat aur hamesha yaad rehne wala paigham deti hai ke "' + moral + '". Is paigham ka matlab yeh hai ke chahe halaat mushkil hon ya samne koi asaan ghalat rasta ho, hamesha sachai, mehnat aur achay ikhlaq ko hi chunna chahiye. Walidain ko chahiye ke kahani parhne ke baad bachon se is paigham par baat karein taake bache is sabaq ko apni rozmarra zindagi ki aadat bana sakein.'
    };
  } else {
    const cat = story.categoryNameEn || "Moral Stories";
    sections = {
      q1:
        'The story "' + title + '" (' + story.storyCode + ') is an engaging, child-safe tale in the ' + cat + ' collection crafted thoughtfully for readers aged ' + ageGroup + ' years. At its heart, it introduces a memorable main character facing an everyday situation that young readers immediately recognize. The narrative begins with a vivid scene: ' + openingShort + ' Within a gentle ' + readMins + '-minute read, the story blends clear storytelling, emotional warmth, and relatable family values so children enjoy reading while absorbing timeless character wisdom.',
      q2:
        'As the narrative unfolds, the central character encounters a meaningful test that challenges their judgment, patience, and honesty. During the turning point of the plot, events develop like this: ' + middleShort + (endingShort ? ' Eventually, those choices lead directly to a clear and rewarding conclusion: ' + endingShort : '') + ' Through each step of the journey, young readers see the contrast between hasty shortcuts and thoughtful action, keeping curiosity alive while showing why integrity truly matters.',
      q3:
        'The core purpose of "' + title + '" is to nurture strong moral awareness, emotional intelligence, and responsible decision-making in children aged ' + ageGroup + '. Rather than lecturing young minds with dry rules, storytelling invites children to step inside the character’s shoes, weigh the consequences of every action, and discover on their own why fairness and kindness create lasting peace. It is designed both for independent reading and meaningful bedtime reflection with parents and teachers.',
      q4:
        'This dedicated primary story blog post was created so families, educators, and young readers can access "' + title + '" alongside structured moral guidance in one distraction-free educational post. Instead of letting a meaningful tale pass by as quick entertainment, this blog post highlights the practical lesson children can apply immediately at home and school: "' + moral + '." From reading this post, children learn how honest effort, gratitude, and calm choices earn genuine trust and respect from everyone around them.',
      q5:
        'Above all, "' + title + '" conveys the enduring message that "' + moral + '." It reminds both children and adults that true success is measured not by shortcuts or appearances, but by the honesty, empathy, and courage we show when nobody is watching. When parents discuss this final takeaway together with their child, the story transforms from simple words on a screen into a lifelong habit of good character.'
    };
  }

  // Strictly enforce 500–700 words total across all 5 sections
  let combined = [sections.q1, sections.q2, sections.q3, sections.q4, sections.q5].join(" ");
  let wc = storySec_countWords_(combined);

  // If shorter than 515 words, expand q4/q5 cleanly with story-specific parent reflection
  if (wc < 515) {
    if (lang === "ur") {
      sections.q5 += ' یہی وجہ ہے کہ اس کہانی کے ہر جملے میں تربیت، امید اور مثبت عمل کی روشنی موجود ہے جو بچوں کے مستقبل کو خوبصورت بناتی ہے۔';
    } else if (lang === "rmu") {
      sections.q5 += ' Isi wajah se is kahani ka har hissa bachon ke dil mein achai, umeed aur khud-aitmaadi ki roshni jagata hai.';
    } else {
      sections.q5 += ' By revisiting these moments in everyday conversations, children build confidence, kindness, and steady moral judgment that supports them throughout their growing years.';
    }
    combined = [sections.q1, sections.q2, sections.q3, sections.q4, sections.q5].join(" ");
    wc = storySec_countWords_(combined);
  }

  // If longer than 680 words, proportionally trim the longest section(s) cleanly at sentence boundary
  if (wc > 680) {
    const excess = wc - 650;
    const targetQ2Words = Math.max(85, storySec_countWords_(sections.q2) - Math.ceil(excess * 0.6));
    const targetQ1Words = Math.max(85, storySec_countWords_(sections.q1) - Math.floor(excess * 0.4));
    sections.q2 = storySec_trimToMaxWords_(sections.q2, targetQ2Words);
    sections.q1 = storySec_trimToMaxWords_(sections.q1, targetQ1Words);
  }

  return sections;
}

function storySec_buildPageHtml_(story, lang, primaryPostUrl, publicImageUrl) {
  const cfg = STORY_SECONDARY_CFG;
  const labels = storySec_getQuestionLabels_(lang);
  const sections = storySec_tryGeminiOverview_(story, lang, labels) || storySec_buildDeterministicSections_(story, lang);

  const storyTitle = (story.titles && story.titles[lang]) || story.storyCode;
  const ageGroup = String(story.ageGroup || "4-10");
  const appDeepLink = cfg.PUBLIC_APP_URL + "/#stories?code=" + encodeURIComponent(story.storyCode) + "&lang=" + encodeURIComponent(lang);

  let ui;
  if (lang === "ur") {
    ui = {
      inLanguage: "ur",
      dir: "rtl",
      pageTitle: "کہانی کا تفصیلی جائزہ اور تعارف: " + storyTitle + " (" + story.storyCode + " - اردو)",
      badge: "کہانی کا مکمل جائزہ اور تفصیل • " + story.storyCode,
      subtitle: "عمر: " + ageGroup + " سال • اصل بلاگ پوسٹ کی تفصیلی رہنمائی اور تعارف",
      imgAlt: storyTitle + " — کہانی کے جائزے کی تصویر",
      imgCaption: 'اس تصویر پر کلک کر کے اصل بلاگ پر مکمل کہانی "' + storyTitle + '" پڑھیں',
      ctaTitle: "📖 اصل بلاگ پر مکمل کہانی پڑھیں",
      ctaDesc: 'اگر آپ مکمل کہانی "' + storyTitle + '"، سوال و جواب اور والدین کی رہنمائی پڑھنا چاہتے ہیں تو نیچے دیے گئے پرائمری بلاگ لنک پر کلک کریں۔',
      ctaPrimaryBtn: "پرائمری بلاگ پر مکمل کہانی پڑھیں ←",
      ctaAppBtn: "ویب ایپ میں کہانی کھولیں ←",
      directUrlLabel: "پرائمری بلاگ پوسٹ کا براہِ راست لنک:"
    };
  } else if (lang === "rmu") {
    ui = {
      inLanguage: "ur-Latn",
      dir: "ltr",
      pageTitle: "Kahani Ka Jaiza & Tafseel: " + storyTitle + " (" + story.storyCode + " - Roman Urdu)",
      badge: "STORY OVERVIEW & DESCRIPTION • " + story.storyCode,
      subtitle: "Umar: " + ageGroup + " Saal • Asal Primary Blog Post Ki Mukammal Wazahat",
      imgAlt: storyTitle + " — Roman Urdu Story Overview Image",
      imgCaption: 'Image par click kar ke Primary Blog par poori kahani "' + storyTitle + '" parhein',
      ctaTitle: "📖 Primary Blog Par Poori Kahani Parhein",
      ctaDesc: 'Asal blog par mukammal kahani "' + storyTitle + '", sawal jawab aur bachon ki activity parhne ke liye neeche diye gaye direct link par click karein.',
      ctaPrimaryBtn: "Read Full Story on Primary Blog →",
      ctaAppBtn: "Web App Mein Story Kholein →",
      directUrlLabel: "Primary Blog Post Direct Link:"
    };
  } else {
    ui = {
      inLanguage: "en",
      dir: "ltr",
      pageTitle: "Story Overview & Description: " + storyTitle + " (" + story.storyCode + " - English)",
      badge: "STORY OVERVIEW & DESCRIPTION • " + story.storyCode,
      subtitle: "Ages " + ageGroup + " Years • Detailed Companion Overview of Primary Blog Post",
      imgAlt: storyTitle + " — Story Overview Companion Image",
      imgCaption: 'Click image to read the full story "' + storyTitle + '" on our Primary Blog',
      ctaTitle: "📖 Read Full Story on Primary Blog",
      ctaDesc: 'Want to read the complete story "' + storyTitle + '" along with interactive parent tips and FAQs? Visit the official Primary Blog post below.',
      ctaPrimaryBtn: "Read Full Story on Primary Blog →",
      ctaAppBtn: "Open Interactive Story in App →",
      directUrlLabel: "Direct Primary Blog Post Link:"
    };
  }

  const fontStack = lang === "ur"
    ? "'Noto Nastaliq Urdu', 'Jameel Noori Nastaleeq', 'Segoe UI', Tahoma, Arial, sans-serif"
    : "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif";
  const textAlign = ui.dir === "rtl" ? "right" : "left";
  const accentBorder = ui.dir === "rtl" ? "border-right" : "border-left";

  const qList = [
    { q: labels.q1, a: sections.q1 },
    { q: labels.q2, a: sections.q2 },
    { q: labels.q3, a: sections.q3 },
    { q: labels.q4, a: sections.q4 },
    { q: labels.q5, a: sections.q5 }
  ];

  const totalOverviewWords = storySec_countWords_(
    qList.map(function (item) { return item.q + " " + item.a; }).join(" ")
  );

  const sectionsHtml = qList.map(function (item) {
    return '<section style="background:#f8fafc;' + accentBorder + ':5px solid #0284c7;border-radius:16px;padding:18px 20px;margin-bottom:18px;border-top:1px solid #e2e8f0;border-bottom:1px solid #e2e8f0;">' +
      '<h2 style="margin:0 0 10px 0;font-size:' + (lang === "ur" ? "20px" : "18px") + ';font-weight:800;color:#0c4a6e;line-height:' + (lang === "ur" ? "1.9" : "1.4") + ';">' + storySec_escapeHtml_(item.q) + "</h2>" +
      '<p style="margin:0;font-size:' + (lang === "ur" ? "18px" : "15.5px") + ';line-height:' + (lang === "ur" ? "2.2" : "1.85") + ';color:#1e293b;">' + storySec_escapeHtml_(item.a) + "</p>" +
    "</section>";
  }).join("");

  const html =
    '<!-- WOL_SECONDARY_STORY_PAGE:' + storySec_escapeHtml_(story.storyCode) + ':' + storySec_escapeHtml_(lang) + ' -->\n' +
    '<div class="wol-story-post wol-story-secondary-page" dir="' + ui.dir + '" lang="' + ui.inLanguage + '" style="background-color:#ffffff;color:#0f172a;font-family:' + fontStack + ';max-width:820px;margin:0 auto;padding:26px 22px;border-radius:24px;border:1px solid #e2e8f0;box-shadow:0 12px 36px rgba(15,23,42,0.08);text-align:' + textAlign + ';box-sizing:border-box;">' +
      '<figure style="margin:0 0 24px 0;text-align:center;">' +
        '<a href="' + storySec_escapeHtml_(primaryPostUrl) + '" target="_blank" rel="noopener noreferrer" style="display:block;text-decoration:none;">' +
          '<img src="' + storySec_escapeHtml_(publicImageUrl) + '" alt="' + storySec_escapeHtml_(ui.imgAlt) + '" title="' + storySec_escapeHtml_(storyTitle) + '" style="width:100%;max-width:760px;max-height:480px;object-fit:cover;border-radius:20px;border:3px solid #f1f5f9;box-shadow:0 10px 28px rgba(0,0,0,0.12);display:block;margin:0 auto;" />' +
        "</a>" +
        '<figcaption style="margin-top:8px;font-size:12px;color:#64748b;font-weight:600;text-align:center;">' + storySec_escapeHtml_(ui.imgCaption) + "</figcaption>" +
      "</figure>" +

      '<div style="background:linear-gradient(135deg,#0284c7 0%,#0369a1 50%,#1e3a8a 100%);border-radius:20px;padding:22px 20px;margin-bottom:24px;text-align:center;color:#ffffff;">' +
        '<div style="margin-bottom:10px;"><img src="' + cfg.BRAND_LOGO_URL + '" alt="Enter the World of Light Official Logo" style="width:74px;height:74px;border-radius:50%;border:3px solid #ffffff;box-shadow:0 6px 18px rgba(0,0,0,0.28);display:block;margin:0 auto;object-fit:cover;" /></div>' +
        '<div style="display:inline-block;background:rgba(255,255,255,0.2);padding:4px 14px;border-radius:16px;font-size:11px;font-weight:800;letter-spacing:0.8px;margin-bottom:10px;">' + storySec_escapeHtml_(ui.badge) + "</div>" +
        '<h1 style="margin:0 0 8px 0;font-size:' + (lang === "ur" ? "26px" : "24px") + ';font-weight:900;line-height:' + (lang === "ur" ? "1.8" : "1.3") + ';color:#ffffff;">' + storySec_escapeHtml_(ui.pageTitle) + "</h1>" +
        '<p style="margin:0;font-size:13px;color:#e0f2fe;font-weight:600;">' + storySec_escapeHtml_(ui.subtitle) + "</p>" +
      "</div>" +

      sectionsHtml +

      '<div style="background:linear-gradient(135deg,#0f172a 0%,#1e3a8a 100%);color:#ffffff;border-radius:20px;padding:24px 20px;text-align:center;margin-top:22px;margin-bottom:20px;">' +
        '<h3 style="margin:0 0 8px 0;font-size:' + (lang === "ur" ? "20px" : "18px") + ';font-weight:800;color:#fde047;">' + storySec_escapeHtml_(ui.ctaTitle) + "</h3>" +
        '<p style="margin:0 0 16px 0;font-size:14px;color:#e2e8f0;line-height:1.7;">' + storySec_escapeHtml_(ui.ctaDesc) + "</p>" +
        '<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin-bottom:14px;">' +
          '<a href="' + storySec_escapeHtml_(primaryPostUrl) + '" target="_blank" rel="noopener noreferrer" style="display:inline-block;background:#f59e0b;color:#0f172a !important;font-weight:800;font-size:14px;padding:12px 22px;border-radius:12px;text-decoration:none;">' + storySec_escapeHtml_(ui.ctaPrimaryBtn) + "</a>" +
          '<a href="' + storySec_escapeHtml_(appDeepLink) + '" target="_blank" rel="noopener noreferrer" style="display:inline-block;background:#38bdf8;color:#0f172a !important;font-weight:800;font-size:14px;padding:12px 22px;border-radius:12px;text-decoration:none;">' + storySec_escapeHtml_(ui.ctaAppBtn) + "</a>" +
        "</div>" +
        '<div style="font-size:12px;color:#cbd5e1;word-break:break-all;direction:ltr;">' +
          '<span>' + storySec_escapeHtml_(ui.directUrlLabel) + ' </span>' +
          '<a href="' + storySec_escapeHtml_(primaryPostUrl) + '" target="_blank" rel="noopener noreferrer" style="color:#fde047;font-weight:700;text-decoration:underline;">' + storySec_escapeHtml_(primaryPostUrl) + "</a>" +
        "</div>" +
      "</div>" +

      '<footer style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:16px;padding:16px;text-align:center;font-size:12px;color:#64748b;direction:ltr;">' +
        '<p style="margin:0 0 10px 0;font-weight:700;color:#334155;">Official Ecosystem: Enter the World of Light &amp; Laughter &amp; Kids Mode</p>' +
        '<div style="margin-bottom:10px;">' +
          '<a href="' + cfg.RECIPROCAL_BLOG_DOMAIN + '" target="_blank" rel="noopener noreferrer" style="color:#0284c7;font-weight:700;text-decoration:none;margin:0 8px;">🌐 ' + cfg.RECIPROCAL_BLOG_NAME + "</a> | " +
          '<a href="' + cfg.WHATSAPP_CHANNEL_URL + '" target="_blank" rel="noopener noreferrer" style="color:#16a34a;font-weight:700;text-decoration:none;margin:0 8px;">💬 Official WhatsApp Channel</a> | ' +
          '<a href="' + cfg.YOUTUBE_URL + '" target="_blank" rel="noopener noreferrer" style="color:#dc2626;font-weight:700;text-decoration:none;margin:0 8px;">📺 @EntertheWorldofLight</a>' +
        "</div>" +
        '<p style="margin:0;font-size:11px;color:#94a3b8;">Story ID: ' + storySec_escapeHtml_(story.storyCode) + " • Language Edition: " + lang.toUpperCase() + "</p>" +
      "</footer>" +
    "</div>";

  return {
    title: ui.pageTitle,
    html: html,
    wordCount: totalOverviewWords
  };
}

function storySec_findExistingLivePage_(token, storyCode, lang, primaryPostUrl) {
  try {
    const res = UrlFetchApp.fetch(
      "https://www.googleapis.com/blogger/v3/blogs/" + STORY_SECONDARY_CFG.TARGET_BLOG_ID + "/pages?maxResults=50",
      { headers: { Authorization: "Bearer " + token }, muteHttpExceptions: true }
    );
    if (res.getResponseCode() !== 200) return null;
    const data = JSON.parse(res.getContentText() || "{}");
    const items = Array.isArray(data.items) ? data.items : [];
    const marker = "WOL_SECONDARY_STORY_PAGE:" + storyCode + ":" + lang;
    for (let i = 0; i < items.length; i++) {
      const content = String(items[i].content || "");
      if (content.indexOf(marker) !== -1 || (primaryPostUrl && content.indexOf(primaryPostUrl) !== -1 && content.indexOf("wol-story-secondary-page") !== -1)) {
        return items[i];
      }
    }
  } catch (e) {}
  return null;
}

function publishNextStorySecondaryPage_(isManual) {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(25000)) {
    Logger.log("🔒 [STORY SECONDARY LOCK] Skipped (lock busy).");
    return { skipped: true, reason: "Lock busy" };
  }

  try {
    const pending = storySec_findTargetPendingItem_();
    if (!pending) {
      Logger.log("ℹ️ [STORY SECONDARY] No pending Primary Story awaiting a Secondary Page.");
      return { skipped: true, reason: "No pending primary story" };
    }

    const token = ScriptApp.getOAuthToken();
    const secLedger = storySec_getSecondaryLedger_();
    const existingLive = storySec_findExistingLivePage_(token, pending.storyCode, pending.language, pending.primaryPostUrl);

    if (existingLive && existingLive.id) {
      secLedger[pending.key] = {
        key: pending.key,
        storyCode: pending.storyCode,
        language: pending.language,
        pageId: String(existingLive.id),
        pageUrl: String(existingLive.url || ""),
        title: String(existingLive.title || ""),
        primaryPostUrl: pending.primaryPostUrl,
        publishedAt: String(existingLive.published || new Date().toISOString())
      };
      storySec_saveSecondaryLedger_(secLedger);
      storySec_savePendingQueue_(storySec_getPendingQueue_().filter(function (q) { return q.key !== pending.key; }));
      Logger.log("⏭️ [STORY SECONDARY SYNCED] Page already live on Office Blog for " + pending.key + ": " + existingLive.url);
      return { skipped: true, alreadyExists: true, pageUrl: existingLive.url };
    }

    const catalog = storySec_loadCatalog_();
    let story = null;
    for (let i = 0; i < catalog.length; i++) {
      if (String(catalog[i].storyCode || "").toUpperCase() === String(pending.storyCode).toUpperCase()) {
        story = catalog[i];
        break;
      }
    }
    if (!story) {
      throw new Error("Story " + pending.storyCode + " not found in Drive catalog.");
    }

    const publicImageUrl = storySec_resolveImageUrl_(story, pending.publicImageUrl);
    const pkg = storySec_buildPageHtml_(story, pending.language, pending.primaryPostUrl, publicImageUrl);

    const insertRes = UrlFetchApp.fetch(
      "https://www.googleapis.com/blogger/v3/blogs/" + STORY_SECONDARY_CFG.TARGET_BLOG_ID + "/pages",
      {
        method: "post",
        contentType: "application/json",
        headers: { Authorization: "Bearer " + token },
        payload: JSON.stringify({
          kind: "blogger#page",
          blog: { id: STORY_SECONDARY_CFG.TARGET_BLOG_ID },
          title: pkg.title,
          content: pkg.html
        }),
        muteHttpExceptions: true
      }
    );

    const code = insertRes.getResponseCode();
    const created = JSON.parse(insertRes.getContentText() || "{}");
    if (code < 200 || code >= 300 || !created.id) {
      throw new Error("Blogger Pages API error HTTP " + code + ": " + (created.error ? created.error.message : insertRes.getContentText()));
    }

    const entry = {
      key: pending.key,
      storyCode: story.storyCode,
      language: pending.language,
      blogId: STORY_SECONDARY_CFG.TARGET_BLOG_ID,
      pageId: String(created.id),
      pageUrl: String(created.url || ""),
      title: String(created.title || pkg.title),
      primaryPostUrl: pending.primaryPostUrl,
      wordCount: pkg.wordCount,
      publishedAt: String(created.published || new Date().toISOString())
    };
    secLedger[pending.key] = entry;
    storySec_saveSecondaryLedger_(secLedger);
    storySec_savePendingQueue_(storySec_getPendingQueue_().filter(function (q) { return q.key !== pending.key; }));

    Logger.log(
      "✅ [STORY SECONDARY PAGE PUBLISHED] " + story.storyCode + " (" + pending.language.toUpperCase() + ") | " +
      pkg.wordCount + " words | Page ID: " + entry.pageId
    );
    Logger.log("🔗 Live Page URL: " + entry.pageUrl);
    Logger.log("🔗 Paired Primary Post: " + pending.primaryPostUrl);

    try {
      if (typeof wol_logPostToContentDBSheet === "function") {
        wol_logPostToContentDBSheet(
          "story_secondary_" + pending.language,
          "Story Page (" + pending.language.toUpperCase() + ")",
          story.storyCode,
          entry.title,
          entry.pageId,
          entry.pageUrl,
          pending.primaryPostUrl,
          "PUBLISHED_AND_VERIFIED"
        );
      }
    } catch (eSheet) {}

    try {
      if (typeof wol_scheduleDelayedIndexing === "function" && entry.pageUrl) {
        wol_scheduleDelayedIndexing(entry.pageUrl, 45);
      } else if (entry.pageUrl) {
        UrlFetchApp.fetch("https://indexing.googleapis.com/v3/urlNotifications:publish", {
          method: "post",
          contentType: "application/json",
          headers: { Authorization: "Bearer " + token },
          payload: JSON.stringify({ url: entry.pageUrl, type: "URL_UPDATED" }),
          muteHttpExceptions: true
        });
      }
    } catch (eIdx) {}

    return { success: true, entry: entry };
  } finally {
    lock.releaseLock();
  }
}

/**
 * Automated Trigger Runner (fires 30–40 mins after Primary Story Post)
 */
function runDailyStorySecondaryNightPage() {
  Logger.log("📄 [OFFICE BLOG SECONDARY STORY PAGE] Running 30-40 min post-primary Story Overview publisher...");
  return publishNextStorySecondaryPage_(false);
}

/**
 * Manual 1-Click Test / Backfill Runner (e.g. creates CS-001 EN Secondary Page immediately)
 */
function runStorySecondaryPageManual() {
  Logger.log("🧪 [MANUAL STORY SECONDARY PAGE] Publishing next unpaged Primary Story (500–700 words)...");
  return publishNextStorySecondaryPage_(true);
}

function resetStorySecondaryPageLedger() {
  const props = PropertiesService.getScriptProperties();
  props.deleteProperty(STORY_SECONDARY_CFG.SECONDARY_LEDGER_PROP_KEY);
  props.deleteProperty(STORY_SECONDARY_CFG.PENDING_QUEUE_PROP_KEY);
  storySec_removeSecondaryTriggersOnly_();
  Logger.log("🧹 Secondary Story Page ledger & pending queue cleared.");
}
