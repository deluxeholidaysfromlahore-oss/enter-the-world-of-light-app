import fs from "fs";
import path from "path";
import {
  getStoryBackendCatalog,
  type BackendStoryCatalogEntry,
} from "./storyBackendSync.ts";

export type StoryPublishLanguage = "en" | "ur" | "rmu";

export const BLOGGER_TARGETS = {
  secondary_kids: {
    id: "3870971020533851761",
    name: "Enter the World of Light - Kids Mode (Secondary Blog)",
    domain: "https://entertheworldoflightinsights.blogspot.com",
  },
  primary_hub: {
    id: "5550406854147347257",
    name: "Enter the World of Light & Laughter (Primary Hub)",
    domain: "https://entertheworldoflightandlaughter.blogspot.com",
  },
} as const;

const ROOT_DIR = process.cwd();
const PUBLIC_STORAGE_DIR = path.join(ROOT_DIR, "public", "storage");
const PUBLIC_STORY_IMAGES_DIR = path.join(PUBLIC_STORAGE_DIR, "story_images");
const DRIVE_IMAGE_CACHE_FILE = path.join(
  PUBLIC_STORAGE_DIR,
  "story_drive_image_cache.json"
);
const STORY_BLOGGER_LEDGER_FILE = path.join(
  PUBLIC_STORAGE_DIR,
  "story_blogger_ledger.json"
);

const DEFAULT_DRIVE_FOLDER_ID = "1xF20AGja1DPmxS1NV1sXWOt84LLi3wN4";
const BRAND_LOGO_URL =
  "https://yt3.googleusercontent.com/yVGmLgoCPpJUTFfUEU1pBLiRcPabd1aoJb5xuO71qI1E7F_MX8ykyrIKLOF5Pv4BVR8v3yC-4Gk=s900-c-k-c0x00ffffff-no-rj";
const YOUTUBE_CHANNEL_URL = "https://www.youtube.com/@EntertheWorldofLight";
const WHATSAPP_CHANNEL_URL =
  "https://whatsapp.com/channel/0029VasZV4a60eBd8TwfTg1f";
const PUBLIC_APP_URL =
  "https://enter-the-world-of-light-app-wv97.vercel.app";

export interface DriveCachedStoryImage {
  storyCode: string;
  fileName: string;
  driveFileId: string;
  publicImageUrl: string;
  webViewLink: string;
  uploadedAt: string;
}

export interface StoryBloggerLedgerEntry {
  key: string; // `${storyCode}|${lang}|${blogId}`
  storyCode: string;
  language: StoryPublishLanguage;
  blogId: string;
  blogDomain: string;
  postId: string;
  postUrl: string;
  title: string;
  wordCount: number;
  publicImageUrl: string | null;
  labels: string[];
  publishedAt: string;
}

function readJsonMap<T>(filePath: string): Record<string, T> {
  if (!fs.existsSync(filePath)) return {};
  try {
    const parsed = JSON.parse(fs.readFileSync(filePath, "utf-8"));
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function writeJsonMap<T>(filePath: string, data: Record<string, T>): void {
  if (!fs.existsSync(PUBLIC_STORAGE_DIR)) {
    fs.mkdirSync(PUBLIC_STORAGE_DIR, { recursive: true });
  }
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf-8");
}

export function getDriveImageCache(): Record<string, DriveCachedStoryImage> {
  return readJsonMap<DriveCachedStoryImage>(DRIVE_IMAGE_CACHE_FILE);
}

export function getStoryBloggerLedger(): Record<string, StoryBloggerLedgerEntry> {
  return readJsonMap<StoryBloggerLedgerEntry>(STORY_BLOGGER_LEDGER_FILE);
}

function escapeHtml(str: string): string {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function countPlainWordsFromHtml(html: string): number {
  const withoutScripts = html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&[a-z0-9#]+;/gi, " ");
  const tokens = withoutScripts.trim().split(/\s+/).filter(Boolean);
  return tokens.length;
}

function getMimeTypeForImage(fileName: string): string {
  const ext = path.extname(fileName).toLowerCase();
  if (ext === ".jpg" || ext === ".jpeg") return "image/jpeg";
  if (ext === ".webp") return "image/webp";
  return "image/png";
}

/**
 * Upload a synced story image to Google Drive, make it publicly readable,
 * and return its permanent CDN URL (lh3.googleusercontent.com/d/<FILE_ID>=w1200).
 */
export async function ensureStoryImageOnDrive(
  storyCode: string,
  bearerToken: string,
  folderId: string = DEFAULT_DRIVE_FOLDER_ID,
  forceReupload: boolean = false
): Promise<DriveCachedStoryImage> {
  const code = String(storyCode || "").trim().toUpperCase();
  const catalog = getStoryBackendCatalog();
  const story = catalog.stories.find((s) => s.storyCode === code);

  if (!story || !story.hasImage || !story.imageAssetFile) {
    throw new Error(`No synced image found on backend for story ${code}`);
  }

  const cache = getDriveImageCache();
  const existing = cache[code];
  if (existing && !forceReupload && existing.publicImageUrl && existing.fileName === story.imageAssetFile) {
    return existing;
  }

  const localPath = path.join(PUBLIC_STORY_IMAGES_DIR, story.imageAssetFile);
  if (!fs.existsSync(localPath)) {
    throw new Error(`Image file missing on backend disk: ${story.imageAssetFile}`);
  }

  const fileBytes = fs.readFileSync(localPath);
  const mimeType = getMimeTypeForImage(story.imageAssetFile);
  const metadata = {
    name: `${code}_${story.imageAssetFile}`,
    parents: [folderId],
    mimeType,
    description: `Story Illustration for ${code}: ${story.titles.en} | Enter the World of Light & Laughter`,
  };

  const boundary = "-------wolStoryImgBoundary314159";
  const delimiter = `\r\n--${boundary}\r\n`;
  const closeDelimiter = `\r\n--${boundary}--`;

  const multipartBody = Buffer.concat([
    Buffer.from(
      `${delimiter}Content-Type: application/json; charset=UTF-8\r\n\r\n${JSON.stringify(
        metadata
      )}\r\n`
    ),
    Buffer.from(
      `--${boundary}\r\nContent-Type: ${mimeType}\r\nContent-Transfer-Encoding: base64\r\n\r\n`
    ),
    Buffer.from(fileBytes.toString("base64")),
    Buffer.from(closeDelimiter),
  ]);

  const uploadRes = await fetch(
    "https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name,webViewLink",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${bearerToken}`,
        "Content-Type": `multipart/related; boundary=${boundary}`,
      },
      body: multipartBody,
    }
  );

  const uploadJson: any = await uploadRes.json().catch(() => ({}));
  if (!uploadRes.ok || !uploadJson.id) {
    throw new Error(
      uploadJson?.error?.message ||
        `Google Drive upload failed (HTTP ${uploadRes.status})`
    );
  }

  // Grant public read access so Google Blogger readers can load image anywhere
  const permRes = await fetch(
    `https://www.googleapis.com/drive/v3/files/${uploadJson.id}/permissions`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${bearerToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        role: "reader",
        type: "anyone",
      }),
    }
  );

  if (!permRes.ok) {
    const permErr: any = await permRes.json().catch(() => ({}));
    throw new Error(
      permErr?.error?.message ||
        `Uploaded to Drive (${uploadJson.id}), but failed to set public link permission`
    );
  }

  const record: DriveCachedStoryImage = {
    storyCode: code,
    fileName: story.imageAssetFile,
    driveFileId: uploadJson.id,
    publicImageUrl: `https://lh3.googleusercontent.com/d/${uploadJson.id}=w1200`,
    webViewLink:
      uploadJson.webViewLink ||
      `https://drive.google.com/file/d/${uploadJson.id}/view`,
    uploadedAt: new Date().toISOString(),
  };

  cache[code] = record;
  writeJsonMap(DRIVE_IMAGE_CACHE_FILE, cache);
  return record;
}

export interface GeneratedStoryBlogPackage {
  storyCode: string;
  language: StoryPublishLanguage;
  blogId: string;
  blogDomain: string;
  title: string;
  labels: string[];
  publicImageUrl: string;
  wordCount: number;
  meets2026Standard: boolean;
  html: string;
}

function buildLocalizedExpansionBlocks(
  story: BackendStoryCatalogEntry,
  lang: StoryPublishLanguage,
  siblingLinks: Array<{ lang: StoryPublishLanguage; label: string; url: string }>
) {
  const ageGroup = story.ageGroup || "6-10";
  const catEn = story.categoryNameEn || "Moral Stories";
  const catUr = story.categoryNameUr || "اخلاقی کہانیاں";
  const catRmu = story.categoryNameRmu || "Akhlaqi Kahaniyan";
  const appDeepLink = `${PUBLIC_APP_URL}/stories/${story.storyCode}?utm_source=blogger&utm_medium=story_${lang}&utm_campaign=kids_stories_2026`;

  if (lang === "en") {
    const title = `${story.titles.en} | Kids Moral Story & Parent Guide (${story.storyCode})`;
    const moralDeepDive =
      `Every memorable children's story leaves behind a quiet seed of character. In "${story.titles.en}", young readers aged ${ageGroup} explore the real-world meaning of "${story.morals.en}" inside the ${catEn} series. Rather than lecturing children with abstract rules, gentle storytelling lets them step into the shoes of the characters, notice how everyday choices affect others, and see why kindness, honesty, and courage always create lasting peace.`;
    const parentTips = [
      `Read "${story.titles.en}" aloud at a calm bedtime or afternoon family circle, pausing halfway to let your child guess what the character should do next.`,
      `Connect the core lesson ("${story.morals.en}") to one tiny habit your child can practice today at home, at school, or while playing with siblings and friends.`,
      `Pair this reading session with the interactive Kids Mode audio and animated YouTube Shorts on @EntertheWorldofLight so visual and listening memory reinforce each other.`,
    ];
    const faqs = [
      {
        q: `What is the main moral of "${story.titles.en}"?`,
        a: `The central takeaway for young learners is: ${story.morals.en}. It helps children aged ${ageGroup} turn positive values into daily actions.`,
      },
      {
        q: `How can parents discuss ${catEn} stories with children?`,
        a: `Ask your child which moment in the story felt most surprising, how the character felt after making the right choice, and how they would handle a similar moment tomorrow.`,
      },
      {
        q: `Can children read and listen to "${story.titles.en}" in Urdu and Roman Urdu too?`,
        a: `Yes! Enter the World of Light & Laughter provides this complete story in English, Urdu Nastaliq, and Roman Urdu inside our Kids Mode library along with matching YouTube Shorts.`,
      },
    ];
    const activity = `Home Reflection Activity: Ask your child to draw their favorite scene from "${story.titles.en}" and write one sentence describing "${story.morals.en}". Display the drawing on your family study board for the week to celebrate thoughtful reading.`;
    const altText = `${story.titles.en} — Children's Moral Story Illustration (${catEn})`;
    const caption = `Official Story Illustration for "${story.titles.en}" (${story.storyCode}) — Ages ${ageGroup}`;
    const storyParagraphs = story.stories.en
      .split(/\n+/)
      .filter((p) => p.trim().length > 0);
    const labels = [
      "Kids Stories",
      "English Moral Stories",
      "Kids Mode",
      "YouTube Shorts",
      catEn,
      story.storyCode,
    ];

    return {
      inLanguage: "en",
      dir: "ltr" as const,
      title,
      heroBadge: `KIDS MODE ENGLISH STORY • ${catEn.toUpperCase()}`,
      storyHeading: story.titles.en,
      storySubheading: `Category: ${catEn} • Recommended Age: ${ageGroup} Years • Code: ${story.storyCode}`,
      moralHeading: "🌟 Core Moral & Character Lesson",
      moralText: story.morals.en,
      moralDeepDive,
      guideHeading: "👨‍👩‍👧 Parent & Teacher Reading Guide",
      parentTips,
      faqHeading: "💬 Reflection Q&A for Kids & Parents",
      faqs,
      activityHeading: "🎨 5-Minute Home Activity",
      activity,
      altText,
      caption,
      storyParagraphs,
      ctaTitle: "Open Interactive Story & Kids Mode Video",
      ctaDesc:
        "Read with bilingual audio, Urdu Nastaliq script, interactive Kids Mode games, and matching YouTube Shorts.",
      ctaButton: "Read Interactive Story in Web App →",
      appDeepLink,
      labels,
      siblingLinks,
    };
  }

  if (lang === "ur") {
    const title = `${story.titles.ur} | بچوں کی سبق آموز اردو کہانی اور رہنمائی (${story.storyCode})`;
    const moralDeepDive =
      `بچوں کی بہترین تربیت نصیحت سے زیادہ دلچسپ اور بامقصد کہانیوں کے ذریعے ہوتی ہے۔ "${story.titles.ur}" (${catUr}) میں ${ageGroup} سال کے بچوں کے لیے نہایت خوبصورت انداز میں یہ سچائی واضح کی گئی ہے کہ "${story.morals.ur}"۔ جب بچے کسی کردار کے ساتھ خوشی، آزمائش اور صحیح فیصلے کا سفر طے کرتے ہیں تو سچائی، ہمدردی، صبر اور ذمہ داری جیسے اوصاف ان کی روزمرہ عادتوں کا حصہ بن جاتے ہیں۔`;
    const parentTips = [
      `سونے سے پہلے یا شام کے وقت بچوں کو "${story.titles.ur}" ٹھہر ٹھہر کر سنائیں اور کہانی کے درمیان رک کر پوچھیں کہ اب کردار کو کیا کرنا چاہیے۔`,
      `کہانی ختم ہونے کے بعد اس کے بنیادی سبق ("${story.morals.ur}") کو گھر یا اسکول کے کسی چھوٹے سے روزمرہ عمل سے جوڑیں تاکہ بچہ اسے عملی طور پر اپنائے۔`,
      `کڈز موڈ (Kids Mode) اور آفیشل یوٹیوب شارٹس (@EntertheWorldofLight) کے ساتھ اس کہانی کا اردو، انگریزی اور رومن اردو ورژن بھی دکھائیں تاکہ بچے کی ذخیرۂ الفاظ مضبوط ہو۔`,
    ];
    const faqs = [
      {
        q: `کہانی "${story.titles.ur}" کا بنیادی اخلاقی سبق کیا ہے؟`,
        a: `اس کہانی کا مرکزی پیغام یہ ہے: ${story.morals.ur}۔ یہ سبق بچوں میں مثبت سوچ، اچھے اخلاق اور دوسروں کا خیال رکھنے کا جذبہ پیدا کرتا ہے۔`,
      },
      {
        q: `والدین "${catUr}" کی کہانیاں بچوں کو کیسے بہتر انداز میں پڑھا سکتے ہیں؟`,
        a: `پڑھنے کے بعد بچوں سے پوچھیں کہ انہیں کہانی کا کون سا حصہ سب سے زیادہ پسند آیا اور اگر وہ کردار کی جگہ ہوتے تو کیا فیصلہ کرتے۔`,
      },
      {
        q: `کیا یہ کہانی انگریزی اور رومن اردو میں بھی دستیاب ہے؟`,
        a: `جی ہاں! Enter the World of Light & Laughter ایپ کے کڈز موڈ اور ہمارے بلاگ پر یہ مکمل کہانی اردو، انگریزی اور رومن اردو تینوں زبانوں میں موجود ہے۔`,
      },
    ];
    const activity = `گھر کی عملی سرگرمی: بچے سے کہیں کہ وہ "${story.titles.ur}" کا اپنا پسندیدہ منظر کاغذ پر بنائے اور نیچے ایک جملے میں اس کا سبق ("${story.morals.ur}") لکھے۔ اس سے بچے کی تخلیقی صلاحیت اور اخلاقی سمجھ دونوں نکھرتی ہیں۔`;
    const altText = `${story.titles.ur} — بچوں کی اردو اخلاقی کہانی کی تصویر (${catUr})`;
    const caption = `کہانی "${story.titles.ur}" (${story.storyCode}) کی خصوصی کردار تصویر — عمر ${ageGroup} سال`;
    const storyParagraphs = story.stories.ur
      .split(/\n+/)
      .filter((p) => p.trim().length > 0);
    const labels = [
      "Urdu Stories",
      "Bachon Ki Kahaniyan",
      "Kids Mode",
      "YouTube Shorts",
      catEn,
      story.storyCode,
    ];

    return {
      inLanguage: "ur",
      dir: "rtl" as const,
      title,
      heroBadge: `کڈز موڈ اردو کہانی • ${catUr}`,
      storyHeading: story.titles.ur,
      storySubheading: `زمرہ: ${catUr} • عمر: ${ageGroup} سال • کوڈ: ${story.storyCode}`,
      moralHeading: "🌟 کہانی کا اخلاقی سبق اور پیغام",
      moralText: story.morals.ur,
      moralDeepDive,
      guideHeading: "👨‍👩‍👧 والدین اور اساتذہ کے لیے رہنمائی",
      parentTips,
      faqHeading: "💬 بچوں اور والدین کے لیے سوال و جواب",
      faqs,
      activityHeading: "🎨 5 منٹ کی تخلیقی سرگرمی",
      activity,
      altText,
      caption,
      storyParagraphs,
      ctaTitle: "ایپ میں مکمل انٹرایکٹو کہانی اور کڈز موڈ ویڈیو دیکھیں",
      ctaDesc:
        "اردو، انگریزی اور رومن اردو آڈیو، بچوں کے تعلیمی گیمز اور یوٹیوب شارٹس کے ساتھ پڑھیں۔",
      ctaButton: "ویب ایپ میں کہانی کھولیں ←",
      appDeepLink,
      labels,
      siblingLinks,
    };
  }

  // Roman Urdu ('rmu')
  const title = `${story.titles.rmu} | Bachon Ki Sabaq Amoz Kahani & Parent Guide (${story.storyCode})`;
  const moralDeepDive =
    `Bachon ki achi tarbiyat sirf lambi naseehat se nahin balkay dilchasp aur bamqsad kahaniyon se hoti hai. "${story.titles.rmu}" (${catRmu}) mein ${ageGroup} saal ke bachon ke liye bohat asaan aur pyare andaaz mein yeh baat samjhayi gayi hai ke "${story.morals.rmu}". Jab bache kisi kirdar ke sath uske faislon aur unke nateejon ko dekhte hain, to sachai, himmat, sabar aur hamdardi jaisi khoobiyan unki rozmarra zindagi ka hissa ban jati hain.`;
  const parentTips = [
    `Raat ko sone se pehle ya shaam ke waqt "${story.titles.rmu}" aaram se parh kar sunayein aur beech mein ruk kar bache se poochein ke ab kirdar ko kya karna chahiye.`,
    `Kahani khatam hone ke baad uske asal sabaq ("${story.morals.rmu}") ko ghar ya school ki kisi choti si rozmarra aadat se jorein taake bacha usay khushi se apnaye.`,
    `Kids Mode aur official YouTube Shorts (@EntertheWorldofLight) par is kahani ka Urdu aur English version bhi dikhayein taake bache ki dono zabanon par pakar mazboot ho.`,
  ];
  const faqs = [
    {
      q: `"${story.titles.rmu}" kahani ka sab se bara sabaq kya hai?`,
      a: `Is kahani ka buniyadi paigham hai: ${story.morals.rmu}. Yeh sabaq ${ageGroup} saal ke bachon ko rozmarra zindagi mein behtar faisle karne mein madad deta hai.`,
    },
    {
      q: `Walidain ${catRmu} ki kahaniyon par bachon se kis tarah baat karein?`,
      a: `Bache se poochein ke kahani ka kaun sa hissa unhein sab se zyada pasand aaya, aur agar woh us kirdar ki jagah hote to kya karte.`,
    },
    {
      q: `Kya yeh kahani English aur Urdu script mein bhi parhi ja sakti hai?`,
      a: `Ji haan! Enter the World of Light & Laughter ke Kids Mode aur hamare blog par yeh poori kahani English, Urdu Nastaliq aur Roman Urdu teenon mein mojood hai.`,
    },
  ];
  const activity = `Ghar Ki Activity: Bache se kahein ke woh "${story.titles.rmu}" ka apna pasandeeda manzar paper par draw kare aur neeche ek line mein iska sabaq ("${story.morals.rmu}") likhe. Is se bache ki soch aur parhne ka shauq dono barhte hain.`;
  const altText = `${story.titles.rmu} — Bachon Ki Roman Urdu Moral Story Illustration (${catRmu})`;
  const caption = `"${story.titles.rmu}" (${story.storyCode}) Character Illustration — Umar ${ageGroup} Saal`;
  const storyParagraphs = story.stories.rmu
    .split(/\n+/)
    .filter((p) => p.trim().length > 0);
  const labels = [
    "Roman Urdu Stories",
    "Bachon Ki Kahaniyan",
    "Kids Mode",
    "YouTube Shorts",
    catEn,
    story.storyCode,
  ];

  return {
    inLanguage: "ur-Latn",
    dir: "ltr" as const,
    title,
    heroBadge: `KIDS MODE ROMAN URDU • ${catRmu.toUpperCase()}`,
    storyHeading: story.titles.rmu,
    storySubheading: `Category: ${catRmu} • Umar: ${ageGroup} Saal • Code: ${story.storyCode}`,
    moralHeading: "🌟 Kahani Ka Sabaq (Moral Lesson)",
    moralText: story.morals.rmu,
    moralDeepDive,
    guideHeading: "👨‍👩‍👧 Walidain Aur Teachers Ke Liye Guide",
    parentTips,
    faqHeading: "💬 Bachon Aur Walidain Ke Sawal Jawab (Q&A)",
    faqs,
    activityHeading: "🎨 5-Minute Ghar Ki Activity",
    activity,
    altText,
    caption,
    storyParagraphs,
    ctaTitle: "Web App Mein Interactive Kahani Aur Kids Mode Video Dekhein",
    ctaDesc:
      "English, Urdu Nastaliq aur Roman Urdu teeno mein parhein, Kids Mode games khelein aur YouTube Shorts dekhein.",
    ctaButton: "Web App Mein Story Kholein →",
    appDeepLink,
    labels,
    siblingLinks,
  };
}

/**
 * Generates a self-contained Google Blogger 2026 compliant HTML post (500+ words)
 * for a single language ('en' | 'ur' | 'rmu') with public Drive image thumbnail,
 * BlogPosting + FAQPage + BreadcrumbList Schema JSON-LD, Kids Mode & YouTube Shorts linking.
 */
export function buildSingleLanguageStoryBloggerPackage(
  story: BackendStoryCatalogEntry,
  lang: StoryPublishLanguage,
  blogId: string,
  publicImageUrlOverride?: string
): GeneratedStoryBlogPackage {
  const targetBlog =
    blogId === BLOGGER_TARGETS.secondary_kids.id
      ? BLOGGER_TARGETS.secondary_kids
      : BLOGGER_TARGETS.primary_hub;
  const reciprocalBlog =
    targetBlog.id === BLOGGER_TARGETS.primary_hub.id
      ? BLOGGER_TARGETS.secondary_kids
      : BLOGGER_TARGETS.primary_hub;

  const cache = getDriveImageCache();
  const ledger = getStoryBloggerLedger();

  const cachedImage = cache[story.storyCode];
  const publicImageUrl =
    publicImageUrlOverride ||
    cachedImage?.publicImageUrl ||
    `${PUBLIC_APP_URL}${story.backendImagePath || "/app-logo.png"}`;

  // Find already-published sibling language URLs so posts cross-link cleanly
  const siblingLangs: StoryPublishLanguage[] = ["en", "ur", "rmu"];
  const siblingLinks: Array<{
    lang: StoryPublishLanguage;
    label: string;
    url: string;
  }> = [];
  for (const sl of siblingLangs) {
    if (sl === lang) continue;
    const keySameBlog = `${story.storyCode}|${sl}|${targetBlog.id}`;
    const keyOtherBlog = `${story.storyCode}|${sl}|${reciprocalBlog.id}`;
    const found = ledger[keySameBlog] || ledger[keyOtherBlog];
    if (found?.postUrl) {
      siblingLinks.push({
        lang: sl,
        label:
          sl === "en"
            ? "Read in English"
            : sl === "ur"
            ? "اردو میں پڑھیں"
            : "Roman Urdu Mein Parhein",
        url: found.postUrl,
      });
    }
  }

  const loc = buildLocalizedExpansionBlocks(story, lang, siblingLinks);
  const nowIso = new Date().toISOString();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: loc.title,
        description: `${loc.moralText} — ${loc.storySubheading}`,
        image: [publicImageUrl],
        inLanguage: loc.inLanguage,
        datePublished: nowIso,
        dateModified: nowIso,
        author: {
          "@type": "Organization",
          name: "Enter the World of Light & Laughter",
          url: PUBLIC_APP_URL,
        },
        publisher: {
          "@type": "Organization",
          name: "Enter the World of Light & Laughter",
          url: targetBlog.domain,
          logo: {
            "@type": "ImageObject",
            url: BRAND_LOGO_URL,
          },
        },
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": loc.appDeepLink,
        },
        keywords: [
          ...story.seoKeywords.en,
          ...story.seoKeywords.ur_rmu,
        ]
          .slice(0, 15)
          .join(", "),
      },
      {
        "@type": "FAQPage",
        mainEntity: loc.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: f.a,
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: targetBlog.domain },
          {
            "@type": "ListItem",
            position: 2,
            name: "Stories Library",
            item: `${PUBLIC_APP_URL}/stories`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: story.categoryNameEn || "Moral Stories",
            item: `${PUBLIC_APP_URL}/stories/category/${story.categoryCode}`,
          },
          {
            "@type": "ListItem",
            position: 4,
            name: loc.storyHeading,
            item: loc.appDeepLink,
          },
        ],
      },
    ],
  };

  const fontStack =
    lang === "ur"
      ? "'Noto Nastaliq Urdu', 'Jameel Noori Nastaleeq', 'Segoe UI', Tahoma, Arial, sans-serif"
      : "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif";

  const textAlign = loc.dir === "rtl" ? "right" : "left";
  const borderAccentSide = loc.dir === "rtl" ? "border-right" : "border-left";

  const storyBodyHtml = loc.storyParagraphs
    .map(
      (p) =>
        `<p style="margin:0 0 16px 0;font-size:${
          lang === "ur" ? "19px" : "16px"
        };line-height:${
          lang === "ur" ? "2.25" : "1.85"
        };color:#1e293b;">${escapeHtml(p)}</p>`
    )
    .join("");

  const tipsHtml = loc.parentTips
    .map(
      (tip) =>
        `<li style="margin-bottom:10px;font-size:${
          lang === "ur" ? "17px" : "15px"
        };line-height:${lang === "ur" ? "2.1" : "1.75"};color:#334155;">${escapeHtml(
          tip
        )}</li>`
    )
    .join("");

  const faqsHtml = loc.faqs
    .map(
      (f) => `
      <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:14px;padding:16px 18px;margin-bottom:12px;">
        <h4 style="margin:0 0 6px 0;font-size:${
          lang === "ur" ? "18px" : "15px"
        };font-weight:800;color:#0f172a;line-height:${
        lang === "ur" ? "2.0" : "1.45"
      };">${escapeHtml(f.q)}</h4>
        <p style="margin:0;font-size:${
          lang === "ur" ? "16px" : "14px"
        };color:#475569;line-height:${
        lang === "ur" ? "2.05" : "1.7"
      };">${escapeHtml(f.a)}</p>
      </div>`
    )
    .join("");

  const siblingNavHtml =
    loc.siblingLinks.length > 0
      ? `<div style="background:#eef2ff;border:1px solid #c7d2fe;border-radius:14px;padding:12px 16px;margin-bottom:22px;text-align:center;">
          <span style="font-size:12px;font-weight:800;color:#3730a3;display:block;margin-bottom:8px;">🌐 Also Available In Other Languages:</span>
          ${loc.siblingLinks
            .map(
              (s) =>
                `<a href="${escapeHtml(
                  s.url
                )}" target="_blank" rel="noopener noreferrer" style="display:inline-block;background:#4f46e5;color:#ffffff !important;padding:6px 14px;border-radius:10px;font-size:12px;font-weight:700;text-decoration:none;margin:3px;">${escapeHtml(
                  s.label
                )}</a>`
            )
            .join("")}
        </div>`
      : "";

  const html = `
<script type="application/ld+json">
${JSON.stringify(jsonLd, null, 2)}
</script>
<div class="wol-story-post" dir="${loc.dir}" lang="${loc.inLanguage}" style="background-color:#ffffff;color:#0f172a;font-family:${fontStack};max-width:820px;margin:0 auto;padding:26px 22px;border-radius:24px;border:1px solid #e2e8f0;box-shadow:0 12px 36px rgba(15,23,42,0.08);text-align:${textAlign};box-sizing:border-box;">

  <!-- 1. FEATURED STORY IMAGE FIRST (Auto-Picked by Google Blogger as Post Thumbnail!) -->
  <figure style="margin:0 0 24px 0;text-align:center;">
    <a href="${escapeHtml(loc.appDeepLink)}" target="_blank" rel="noopener noreferrer" style="display:block;text-decoration:none;">
      <img src="${escapeHtml(publicImageUrl)}" alt="${escapeHtml(
    loc.altText
  )}" title="${escapeHtml(
    loc.storyHeading
  )}" style="width:100%;max-width:760px;max-height:480px;object-fit:cover;border-radius:20px;border:3px solid #f1f5f9;box-shadow:0 10px 28px rgba(0,0,0,0.12);display:block;margin:0 auto;" />
    </a>
    <figcaption style="margin-top:8px;font-size:12px;color:#64748b;font-weight:600;text-align:center;">${escapeHtml(
      loc.caption
    )}</figcaption>
  </figure>

  <!-- 2. BRAND & KIDS MODE + YOUTUBE SHORTS BANNER -->
  <div style="background:linear-gradient(135deg,#f59e0b 0%,#d97706 45%,#b45309 100%);border-radius:20px;padding:22px 20px;margin-bottom:24px;text-align:center;color:#ffffff;">
    <div style="margin-bottom:10px;">
      <img src="${BRAND_LOGO_URL}" alt="Enter the World of Light &amp; Laughter Official Logo" style="width:74px;height:74px;border-radius:50%;border:3px solid #ffffff;box-shadow:0 6px 18px rgba(0,0,0,0.28);display:block;margin:0 auto;object-fit:cover;" />
    </div>
    <div style="display:inline-block;background:rgba(255,255,255,0.22);padding:4px 14px;border-radius:16px;font-size:11px;font-weight:800;letter-spacing:0.8px;margin-bottom:10px;">
      ${escapeHtml(loc.heroBadge)}
    </div>
    <h1 style="margin:0 0 8px 0;font-size:${
      lang === "ur" ? "28px" : "25px"
    };font-weight:900;line-height:${lang === "ur" ? "1.8" : "1.3"};color:#ffffff;">
      ${escapeHtml(loc.storyHeading)}
    </h1>
    <p style="margin:0;font-size:13px;color:#fef3c7;font-weight:600;">
      ${escapeHtml(loc.storySubheading)}
    </p>
  </div>

  ${siblingNavHtml}

  <!-- 3. FULL STORY BODY -->
  <section style="background:#ffffff;border:1px solid #e2e8f0;border-radius:18px;padding:22px;margin-bottom:24px;">
    ${storyBodyHtml}
  </section>

  <!-- 4. MORAL & CHARACTER LESSON DEEP DIVE -->
  <section style="background:#fffbeb;${borderAccentSide}:5px solid #d97706;border-radius:16px;padding:20px 22px;margin-bottom:24px;">
    <h2 style="margin:0 0 8px 0;font-size:${
      lang === "ur" ? "21px" : "19px"
    };font-weight:800;color:#92400e;">${escapeHtml(loc.moralHeading)}</h2>
    <p style="margin:0 0 12px 0;font-size:${
      lang === "ur" ? "19px" : "16px"
    };font-weight:800;color:#78350f;line-height:${
    lang === "ur" ? "2.1" : "1.6"
  };">${escapeHtml(loc.moralText)}</p>
    <p style="margin:0;font-size:${
      lang === "ur" ? "17px" : "15px"
    };color:#451a03;line-height:${
    lang === "ur" ? "2.15" : "1.8"
  };">${escapeHtml(loc.moralDeepDive)}</p>
  </section>

  <!-- 5. PARENT & TEACHER READING GUIDE -->
  <section style="background:#f0f9ff;border:1px solid #bae6fd;border-radius:18px;padding:22px;margin-bottom:24px;">
    <h2 style="margin:0 0 12px 0;font-size:${
      lang === "ur" ? "21px" : "19px"
    };font-weight:800;color:#0c4a6e;">${escapeHtml(loc.guideHeading)}</h2>
    <ul style="margin:0;padding-${loc.dir === "rtl" ? "right" : "left"}:20px;">
      ${tipsHtml}
    </ul>
  </section>

  <!-- 6. REFLECTION Q&A + HOME ACTIVITY -->
  <section style="margin-bottom:24px;">
    <h2 style="margin:0 0 14px 0;font-size:${
      lang === "ur" ? "21px" : "19px"
    };font-weight:800;color:#0f172a;">${escapeHtml(loc.faqHeading)}</h2>
    ${faqsHtml}
    <div style="background:#ecfdf5;border:1px solid #a7f3d0;border-radius:16px;padding:18px 20px;margin-top:16px;">
      <h3 style="margin:0 0 6px 0;font-size:${
        lang === "ur" ? "19px" : "16px"
      };font-weight:800;color:#065f46;">${escapeHtml(loc.activityHeading)}</h3>
      <p style="margin:0;font-size:${
        lang === "ur" ? "17px" : "14px"
      };color:#064e3b;line-height:${
    lang === "ur" ? "2.1" : "1.75"
  };">${escapeHtml(loc.activity)}</p>
    </div>
  </section>

  <!-- 7. UNIFIED KIDS MODE + YOUTUBE SHORTS + APP CTA -->
  <div style="background:linear-gradient(135deg,#0f172a 0%,#1e3a8a 100%);color:#ffffff;border-radius:20px;padding:24px 20px;text-align:center;margin-bottom:20px;">
    <h3 style="margin:0 0 8px 0;font-size:${
      lang === "ur" ? "20px" : "18px"
    };font-weight:800;color:#fde047;">${escapeHtml(loc.ctaTitle)}</h3>
    <p style="margin:0 0 16px 0;font-size:14px;color:#e2e8f0;line-height:1.7;">${escapeHtml(
      loc.ctaDesc
    )}</p>
    <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:10px;">
      <a href="${escapeHtml(
        loc.appDeepLink
      )}" target="_blank" rel="noopener noreferrer" style="display:inline-block;background:#38bdf8;color:#0f172a !important;font-weight:800;font-size:14px;padding:12px 22px;border-radius:12px;text-decoration:none;">
        ${escapeHtml(loc.ctaButton)}
      </a>
      <a href="${YOUTUBE_CHANNEL_URL}/shorts" target="_blank" rel="noopener noreferrer" style="display:inline-block;background:#dc2626;color:#ffffff !important;font-weight:800;font-size:14px;padding:12px 22px;border-radius:12px;text-decoration:none;">
        ▶ Watch Kids Mode YouTube Shorts
      </a>
    </div>
  </div>

  <!-- 8. OFFICIAL ECOSYSTEM & RECIPROCAL FOOTER -->
  <footer style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:16px;padding:16px;text-align:center;font-size:12px;color:#64748b;direction:ltr;">
    <p style="margin:0 0 10px 0;font-weight:700;color:#334155;">Official Ecosystem: Enter the World of Light &amp; Laughter &amp; Kids Mode</p>
    <div style="margin-bottom:10px;">
      <a href="${escapeHtml(
        reciprocalBlog.domain
      )}" target="_blank" rel="noopener noreferrer" style="color:#0284c7;font-weight:700;text-decoration:none;margin:0 8px;">🌐 ${escapeHtml(
    reciprocalBlog.name
  )}</a> |
      <a href="${WHATSAPP_CHANNEL_URL}" target="_blank" rel="noopener noreferrer" style="color:#16a34a;font-weight:700;text-decoration:none;margin:0 8px;">💬 Official WhatsApp Channel</a> |
      <a href="${YOUTUBE_CHANNEL_URL}" target="_blank" rel="noopener noreferrer" style="color:#dc2626;font-weight:700;text-decoration:none;margin:0 8px;">📺 @EntertheWorldofLight</a>
    </div>
    <p style="margin:0;font-size:11px;color:#94a3b8;">Story ID: ${escapeHtml(
      story.storyCode
    )} • Language Edition: ${escapeHtml(lang.toUpperCase())}</p>
  </footer>
</div>`.trim();

  const wordCount = countPlainWordsFromHtml(html);

  return {
    storyCode: story.storyCode,
    language: lang,
    blogId: targetBlog.id,
    blogDomain: targetBlog.domain,
    title: loc.title,
    labels: loc.labels,
    publicImageUrl,
    wordCount,
    meets2026Standard: wordCount >= 500,
    html,
  };
}

/**
 * Dual-checks Blogger API & local ledger to prevent duplicates, uploads image
 * to Google Drive if needed, and publishes directly to Blogger API v3.
 */
export async function publishStoryToBloggerLive(params: {
  storyCode: string;
  language: StoryPublishLanguage;
  blogId: string;
  bearerToken: string;
  forceRepublish?: boolean;
}): Promise<{
  success: boolean;
  alreadyPublished?: boolean;
  entry: StoryBloggerLedgerEntry;
  driveImage: DriveCachedStoryImage;
}> {
  const code = String(params.storyCode || "").trim().toUpperCase();
  const lang = params.language;
  const blogId = params.blogId || BLOGGER_TARGETS.primary_hub.id;
  const ledgerKey = `${code}|${lang}|${blogId}`;

  const catalog = getStoryBackendCatalog();
  const story = catalog.stories.find((s) => s.storyCode === code);
  if (!story) {
    throw new Error(`Story ${code} not found in backend catalog`);
  }

  const ledger = getStoryBloggerLedger();
  if (ledger[ledgerKey] && !params.forceRepublish) {
    const cache = getDriveImageCache();
    return {
      success: true,
      alreadyPublished: true,
      entry: ledger[ledgerKey],
      driveImage: cache[code] || {
        storyCode: code,
        fileName: story.imageAssetFile || "",
        driveFileId: "",
        publicImageUrl: ledger[ledgerKey].publicImageUrl || "",
        webViewLink: "",
        uploadedAt: ledger[ledgerKey].publishedAt,
      },
    };
  }

  // Step 1: Ensure public Drive image exists first (strict fail-closed if image is present locally)
  const driveImage = await ensureStoryImageOnDrive(code, params.bearerToken);

  // Step 2: Build 500+ words HTML package using the public Drive CDN URL
  const pkg = buildSingleLanguageStoryBloggerPackage(
    story,
    lang,
    blogId,
    driveImage.publicImageUrl
  );

  // Step 3: Live Blogger API duplicate check (match both storyCode & language label/title)
  if (!params.forceRepublish) {
    try {
      const searchUrl = `https://www.googleapis.com/blogger/v3/blogs/${encodeURIComponent(
        blogId
      )}/posts/search?q=${encodeURIComponent(code)}`;
      const searchRes = await fetch(searchUrl, {
        headers: { Authorization: `Bearer ${params.bearerToken}` },
      });
      if (searchRes.ok) {
        const searchData: any = await searchRes.json();
        const items: any[] = Array.isArray(searchData.items)
          ? searchData.items
          : [];
        const langTag =
          lang === "en"
            ? "English Moral Stories"
            : lang === "ur"
            ? "Urdu Stories"
            : "Roman Urdu Stories";
        const match = items.find(
          (it) =>
            String(it.title || "").includes(code) &&
            (Array.isArray(it.labels) ? it.labels.includes(langTag) : false)
        );
        if (match?.id && match?.url) {
          const syncedEntry: StoryBloggerLedgerEntry = {
            key: ledgerKey,
            storyCode: code,
            language: lang,
            blogId,
            blogDomain: pkg.blogDomain,
            postId: String(match.id),
            postUrl: String(match.url),
            title: String(match.title || pkg.title),
            wordCount: pkg.wordCount,
            publicImageUrl: driveImage.publicImageUrl,
            labels: pkg.labels,
            publishedAt: String(match.published || new Date().toISOString()),
          };
          ledger[ledgerKey] = syncedEntry;
          writeJsonMap(STORY_BLOGGER_LEDGER_FILE, ledger);
          return {
            success: true,
            alreadyPublished: true,
            entry: syncedEntry,
            driveImage,
          };
        }
      }
    } catch {
      // Non-fatal if search fails; continue only if local ledger had no record
    }
  }

  // Step 4: Live Publish via Blogger REST API v3
  const insertRes = await fetch(
    `https://www.googleapis.com/blogger/v3/blogs/${encodeURIComponent(
      blogId
    )}/posts`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${params.bearerToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        kind: "blogger#post",
        blog: { id: blogId },
        title: pkg.title,
        content: pkg.html,
        labels: pkg.labels,
      }),
    }
  );

  const created: any = await insertRes.json().catch(() => ({}));
  if (!insertRes.ok || !created.id) {
    throw new Error(
      created?.error?.message ||
        `Blogger API rejected publish request (HTTP ${insertRes.status})`
    );
  }

  const entry: StoryBloggerLedgerEntry = {
    key: ledgerKey,
    storyCode: code,
    language: lang,
    blogId,
    blogDomain: pkg.blogDomain,
    postId: String(created.id),
    postUrl: String(created.url || ""),
    title: String(created.title || pkg.title),
    wordCount: pkg.wordCount,
    publicImageUrl: driveImage.publicImageUrl,
    labels: pkg.labels,
    publishedAt: String(created.published || new Date().toISOString()),
  };

  ledger[ledgerKey] = entry;
  writeJsonMap(STORY_BLOGGER_LEDGER_FILE, ledger);

  return {
    success: true,
    alreadyPublished: false,
    entry,
    driveImage,
  };
}

export function resetStoryBloggerLedger(): void {
  writeJsonMap(STORY_BLOGGER_LEDGER_FILE, {});
}

export async function syncStoryLedgerFromBloggerLive(
  bearerToken: string
): Promise<Record<string, StoryBloggerLedgerEntry>> {
  const ledger = getStoryBloggerLedger();
  const targets = [BLOGGER_TARGETS.primary_hub, BLOGGER_TARGETS.secondary_kids];
  let updated = false;

  for (const blog of targets) {
    try {
      let pageToken = "";
      let page = 0;
      do {
        page++;
        const url =
          `https://www.googleapis.com/blogger/v3/blogs/${encodeURIComponent(blog.id)}/posts?maxResults=100` +
          `&fields=nextPageToken,items(id,url,title,labels,published)` +
          (pageToken ? `&pageToken=${encodeURIComponent(pageToken)}` : "");
        const res = await fetch(url, {
          headers: { Authorization: `Bearer ${bearerToken}` },
        });
        if (!res.ok) break;
        const data: any = await res.json().catch(() => ({}));
        const items: any[] = Array.isArray(data.items) ? data.items : [];

        for (const it of items) {
          const title = String(it.title || "");
          const labels: string[] = Array.isArray(it.labels) ? it.labels : [];
          const codeMatch = (title + " " + labels.join(" ")).match(/\b(CS-\d+)\b/i);
          if (!codeMatch || !it.id || !it.url) continue;

          const code = codeMatch[1].toUpperCase();
          let lang: StoryPublishLanguage | null = null;
          if (labels.includes("English Moral Stories")) lang = "en";
          else if (labels.includes("Urdu Stories")) lang = "ur";
          else if (labels.includes("Roman Urdu Stories")) lang = "rmu";
          else if (/Parent Guide/i.test(title)) lang = "en";
          else if (/اردو کہانی/i.test(title)) lang = "ur";
          else if (/Bachon Ki Sabaq Amoz/i.test(title)) lang = "rmu";

          if (!lang) continue;
          const key = `${code}|${lang}|${blog.id}`;
          if (!ledger[key]) {
            ledger[key] = {
              key,
              storyCode: code,
              language: lang,
              blogId: blog.id,
              blogDomain: blog.domain,
              postId: String(it.id),
              postUrl: String(it.url),
              title,
              wordCount: 550,
              publicImageUrl: null,
              labels,
              publishedAt: String(it.published || new Date().toISOString()),
            };
            updated = true;
          }
        }

        pageToken = data.nextPageToken || "";
      } while (pageToken && page < 5);
    } catch {
      // Non-fatal if one blog fetch fails
    }
  }

  if (updated) {
    writeJsonMap(STORY_BLOGGER_LEDGER_FILE, ledger);
  }
  return ledger;
}

/**
 * Syncs ready story images (public Drive CDN links) and writes/updates
 * `stories_blogger_catalog_ready.json` inside Google Drive folder `1xF20AGja1DPmxS1NV1sXWOt84LLi3wN4`
 * so Google Apps Script can run 100% autonomously 24/7 with zero dependency on preview URLs.
 */
export async function syncReadyStoriesCatalogToDrive(
  bearerToken: string,
  maxNewImagesPerRun: number = 25,
  folderId: string = DEFAULT_DRIVE_FOLDER_ID
): Promise<{
  success: boolean;
  driveCatalogFileId: string;
  totalReadyStories: number;
  totalDriveImagesCached: number;
  newlyUploadedImages: number;
  pendingImagesUpload: number;
  updatedAt: string;
}> {
  const catalog = getStoryBackendCatalog();
  const readyStories = catalog.stories.filter((s) => s.bloggerReady);
  const cache = getDriveImageCache();

  let newlyUploadedImages = 0;
  for (const st of readyStories) {
    if (cache[st.storyCode]?.publicImageUrl && cache[st.storyCode]?.fileName === st.imageAssetFile) continue;
    if (newlyUploadedImages >= maxNewImagesPerRun) break;
    try {
      await ensureStoryImageOnDrive(st.storyCode, bearerToken, folderId, false);
      newlyUploadedImages++;
    } catch (err) {
      console.warn(`[DriveCatalogSync] Image upload skipped for ${st.storyCode}:`, err);
    }
  }

  const refreshedCache = getDriveImageCache();
  const exportedStories = readyStories.map((st) => ({
    storyCode: st.storyCode,
    categoryCode: st.categoryCode,
    categoryNameEn: st.categoryNameEn,
    categoryNameUr: st.categoryNameUr,
    categoryNameRmu: st.categoryNameRmu,
    ageGroup: st.ageGroup,
    titles: st.titles,
    stories: st.stories,
    morals: st.morals,
    seoKeywords: st.seoKeywords,
    publicImageUrl: refreshedCache[st.storyCode]?.publicImageUrl || null,
    driveFileId: refreshedCache[st.storyCode]?.driveFileId || null,
  }));

  const readyWithDriveImage = exportedStories.filter((s) => Boolean(s.publicImageUrl));
  const nowIso = new Date().toISOString();
  const jsonPayload = JSON.stringify(
    {
      version: "2.0.0",
      updatedAt: nowIso,
      totalReadyStories: readyWithDriveImage.length,
      stories: readyWithDriveImage,
    },
    null,
    2
  );

  // Check if stories_blogger_catalog_ready.json already exists in folder
  const searchQuery = encodeURIComponent(
    `name = 'stories_blogger_catalog_ready.json' and '${folderId}' in parents and trashed = false`
  );
  const findRes = await fetch(
    `https://www.googleapis.com/drive/v3/files?q=${searchQuery}&fields=files(id,name)`,
    {
      headers: { Authorization: `Bearer ${bearerToken}` },
    }
  );
  const findData: any = await findRes.json().catch(() => ({}));
  const existingFileId: string | null = findData?.files?.[0]?.id || null;

  const boundary = "-------wolCatalogBoundary987654";
  const metadata = existingFileId
    ? { name: "stories_blogger_catalog_ready.json", mimeType: "application/json" }
    : {
        name: "stories_blogger_catalog_ready.json",
        parents: [folderId],
        mimeType: "application/json",
      };

  const multipartBody = [
    `--${boundary}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${JSON.stringify(metadata)}\r\n`,
    `--${boundary}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${jsonPayload}\r\n`,
    `--${boundary}--`,
  ].join("");

  const uploadEndpoint = existingFileId
    ? `https://www.googleapis.com/upload/drive/v3/files/${existingFileId}?uploadType=multipart&fields=id,name`
    : `https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name`;

  const saveRes = await fetch(uploadEndpoint, {
    method: existingFileId ? "PATCH" : "POST",
    headers: {
      Authorization: `Bearer ${bearerToken}`,
      "Content-Type": `multipart/related; boundary=${boundary}`,
    },
    body: multipartBody,
  });

  const savedJson: any = await saveRes.json().catch(() => ({}));
  if (!saveRes.ok || !savedJson.id) {
    throw new Error(
      savedJson?.error?.message || `Failed to save Drive catalog JSON (HTTP ${saveRes.status})`
    );
  }

  return {
    success: true,
    driveCatalogFileId: String(savedJson.id),
    totalReadyStories: readyWithDriveImage.length,
    totalDriveImagesCached: Object.keys(refreshedCache).length,
    newlyUploadedImages,
    pendingImagesUpload: Math.max(0, readyStories.length - readyWithDriveImage.length),
    updatedAt: nowIso,
  };
}

