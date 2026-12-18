import fs from "fs";
import path from "path";

const ROOT_DIR = process.cwd();
const STORIES_DIR = path.join(ROOT_DIR, "children-stories");
const BATCHES_DIR = path.join(STORIES_DIR, "batches");
const CATEGORIES_PATH = path.join(STORIES_DIR, "categories", "categories.json");
const IMAGES_MANIFEST_PATH = path.join(STORIES_DIR, "images", "story-images-manifest.json");
const CLIENT_IMAGES_TS_PATH = path.join(ROOT_DIR, "src", "data", "storyCharacterImages.ts");
const SRC_IMAGES_DIR = path.join(ROOT_DIR, "src", "assets", "images");

const PUBLIC_STORAGE_DIR = path.join(ROOT_DIR, "public", "storage");
const PUBLIC_STORY_IMAGES_DIR = path.join(PUBLIC_STORAGE_DIR, "story_images");
const BACKEND_CATALOG_PATH = path.join(PUBLIC_STORAGE_DIR, "stories_blogger_catalog.json");

export interface BackendStoryCatalogEntry {
  storyCode: string;
  categoryCode: string;
  categoryNameEn: string;
  categoryNameUr: string;
  categoryNameRmu: string;
  storyNumberInCategory: number;
  ageGroup: string;
  readingTimeMinutes: number;
  titles: {
    en: string;
    ur: string;
    rmu: string;
  };
  stories: {
    en: string;
    ur: string;
    rmu: string;
  };
  morals: {
    en: string;
    ur: string;
    rmu: string;
  };
  wordCounts: {
    en: number;
    ur: number;
    rmu: number;
    combined: number;
  };
  hasImage: boolean;
  imageAssetFile: string | null;
  backendImagePath: string | null;
  seoKeywords: {
    en: string[];
    ur_rmu: string[];
  };
  bloggerReady: boolean;
  syncedAt: string;
}

export interface BackendStoriesCatalogSnapshot {
  version: string;
  updatedAt: string;
  summary: {
    totalCategories: number;
    totalStories: number;
    totalWithImages: number;
    pendingImages: number;
    newlySyncedImages: number;
    totalBloggerReady: number;
  };
  stories: BackendStoryCatalogEntry[];
}

function parseClientStoryImageMap(): Map<string, string> {
  const result = new Map<string, string>();
  if (!fs.existsSync(CLIENT_IMAGES_TS_PATH)) return result;

  try {
    const content = fs.readFileSync(CLIENT_IMAGES_TS_PATH, "utf-8");
    const varToFile = new Map<string, string>();
    const importRegex = /import\s+([a-zA-Z0-9_]+)\s+from\s+['"]\.\.\/assets\/images\/([^'"]+)['"]\s*;/g;
    let m: RegExpExecArray | null;
    while ((m = importRegex.exec(content)) !== null) {
      varToFile.set(m[1], m[2]);
    }

    const mapRegex = /['"](CS-\d+)['"]\s*:\s*([a-zA-Z0-9_]+|['"][^'"]+['"])/g;
    while ((m = mapRegex.exec(content)) !== null) {
      const code = m[1].toUpperCase();
      const rhs = m[2];
      if (rhs.startsWith("'") || rhs.startsWith('"')) {
        const clean = rhs.slice(1, -1);
        result.set(code, path.basename(clean));
      } else {
        const file = varToFile.get(rhs);
        if (file) result.set(code, file);
      }
    }
  } catch (err) {
    console.error("[StoryBackendSync] Failed parsing storyCharacterImages.ts:", err);
  }
  return result;
}

function countWords(text: string): number {
  const trimmed = String(text || "").trim();
  return trimmed ? trimmed.split(/\s+/).length : 0;
}

export function syncStoriesToBackend(): BackendStoriesCatalogSnapshot {
  if (!fs.existsSync(PUBLIC_STORAGE_DIR)) {
    fs.mkdirSync(PUBLIC_STORAGE_DIR, { recursive: true });
  }
  if (!fs.existsSync(PUBLIC_STORY_IMAGES_DIR)) {
    fs.mkdirSync(PUBLIC_STORY_IMAGES_DIR, { recursive: true });
  }

  // 1. Load Categories
  const categoryMap = new Map<string, any>();
  if (fs.existsSync(CATEGORIES_PATH)) {
    try {
      const catJson = JSON.parse(fs.readFileSync(CATEGORIES_PATH, "utf-8"));
      for (const c of catJson.categories || []) {
        if (c?.category_code) categoryMap.set(c.category_code, c);
      }
    } catch (err) {
      console.error("[StoryBackendSync] Failed reading categories.json:", err);
    }
  }

  // 2. Load All Story Batches
  const storyMap = new Map<string, any>();
  if (fs.existsSync(BATCHES_DIR)) {
    const batchFiles = fs
      .readdirSync(BATCHES_DIR)
      .filter((f) => /^batch-.*\.json$/i.test(f))
      .sort();

    for (const file of batchFiles) {
      try {
        const raw = JSON.parse(fs.readFileSync(path.join(BATCHES_DIR, file), "utf-8"));
        const list = Array.isArray(raw) ? raw : raw.stories || [];
        for (const st of list) {
          if (st?.story_code) {
            storyMap.set(String(st.story_code).toUpperCase(), st);
          }
        }
      } catch (err) {
        console.error(`[StoryBackendSync] Failed reading ${file}:`, err);
      }
    }
  }

  // 3. Load Manifest + Live Client Image Registry
  let manifestData: any = null;
  const manifestImageMap = new Map<string, string>();
  if (fs.existsSync(IMAGES_MANIFEST_PATH)) {
    try {
      manifestData = JSON.parse(fs.readFileSync(IMAGES_MANIFEST_PATH, "utf-8"));
      for (const item of manifestData.stories || []) {
        if (item?.story_code && item?.asset_file && item?.status === "live") {
          manifestImageMap.set(String(item.story_code).toUpperCase(), item.asset_file);
        }
      }
    } catch (err) {
      console.error("[StoryBackendSync] Failed reading story-images-manifest.json:", err);
    }
  }

  const clientImageMap = parseClientStoryImageMap();
  let newlySyncedImages = 0;
  let manifestUpdated = false;

  // Merge manifestImageMap + clientImageMap (live storyCharacterImages.ts wins on replacements)
  const mergedImageMap = new Map<string, string>(manifestImageMap);
  for (const [code, fileName] of clientImageMap.entries()) {
    if (mergedImageMap.get(code) !== fileName) {
      mergedImageMap.set(code, fileName);
      if (manifestData && Array.isArray(manifestData.stories)) {
        const entry = manifestData.stories.find(
          (s: any) => String(s.story_code).toUpperCase() === code
        );
        if (entry) {
          entry.status = "live";
          entry.asset_file = fileName;
          manifestUpdated = true;
        }
      }
    }
  }

  // Copy/Sync active image files to public/storage/story_images/ and remove old superseded files
  const activeFileNames = new Set<string>();
  for (const [, fileName] of mergedImageMap.entries()) {
    activeFileNames.add(fileName);
    const srcFile = path.join(SRC_IMAGES_DIR, fileName);
    const destFile = path.join(PUBLIC_STORY_IMAGES_DIR, fileName);
    if (fs.existsSync(srcFile)) {
      let needsCopy = !fs.existsSync(destFile);
      if (!needsCopy) {
        const srcStat = fs.statSync(srcFile);
        const destStat = fs.statSync(destFile);
        if (srcStat.size !== destStat.size) needsCopy = true;
      }
      if (needsCopy) {
        fs.copyFileSync(srcFile, destFile);
        newlySyncedImages++;
      }
    }
  }

  try {
    const existingPublicFiles = fs.readdirSync(PUBLIC_STORY_IMAGES_DIR);
    for (const oldFile of existingPublicFiles) {
      if (!activeFileNames.has(oldFile)) {
        fs.unlinkSync(path.join(PUBLIC_STORY_IMAGES_DIR, oldFile));
      }
    }
  } catch (err) {
    console.warn("[StoryBackendSync] Old file cleanup note:", err);
  }

  if (manifestUpdated && manifestData) {
    try {
      const liveStories = (manifestData.stories || []).filter(
        (s: any) => s.status === "live" && s.asset_file
      );
      manifestData.updated_at = new Date().toISOString();
      if (manifestData.summary) {
        manifestData.summary.total_generated = liveStories.length;
        manifestData.summary.live_on_app = liveStories.length;
        manifestData.summary.pending = Math.max(
          0,
          (manifestData.summary.total_stories || storyMap.size) - liveStories.length
        );
      }
      fs.writeFileSync(IMAGES_MANIFEST_PATH, JSON.stringify(manifestData, null, 2), "utf-8");
    } catch (err) {
      console.error("[StoryBackendSync] Could not update manifest:", err);
    }
  }

  // 4. Build Consolidated Backend Catalog JSON
  const nowIso = new Date().toISOString();
  const sortedCodes = Array.from(storyMap.keys()).sort();
  const entries: BackendStoryCatalogEntry[] = [];

  for (const code of sortedCodes) {
    const st = storyMap.get(code);
    const cat = categoryMap.get(st.category_code);

    const enObj = st.languages?.en || {};
    const urObj = st.languages?.ur || {};
    const rmuObj = st.languages?.rmu || {};

    const wcEn = Number(enObj.word_count) || countWords(enObj.story);
    const wcUr = Number(urObj.word_count) || countWords(urObj.story);
    const wcRmu = Number(rmuObj.word_count) || countWords(rmuObj.story);
    const combinedWc = wcEn + wcUr + wcRmu;

    const imageFile = mergedImageMap.get(code) || null;
    const hasPublicImage = Boolean(
      imageFile && fs.existsSync(path.join(PUBLIC_STORY_IMAGES_DIR, imageFile))
    );

    entries.push({
      storyCode: code,
      categoryCode: st.category_code || "",
      categoryNameEn: cat?.category_name_en || st.category_name || "",
      categoryNameUr: cat?.category_name_ur || "",
      categoryNameRmu: cat?.category_name_rmu || "",
      storyNumberInCategory: Number(st.story_number_in_category) || 1,
      ageGroup: String(st.age_group || "6-10"),
      readingTimeMinutes: Number(st.reading_time_minutes) || 3,
      titles: {
        en: enObj.title || st.topic || "",
        ur: urObj.title || "",
        rmu: rmuObj.title || "",
      },
      stories: {
        en: enObj.story || "",
        ur: urObj.story || "",
        rmu: rmuObj.story || "",
      },
      morals: {
        en: enObj.moral || "",
        ur: urObj.moral || "",
        rmu: rmuObj.moral || "",
      },
      wordCounts: {
        en: wcEn,
        ur: wcUr,
        rmu: wcRmu,
        combined: combinedWc,
      },
      hasImage: hasPublicImage,
      imageAssetFile: hasPublicImage ? imageFile : null,
      backendImagePath: hasPublicImage ? `/storage/story_images/${imageFile}` : null,
      seoKeywords: {
        en: Array.isArray(st.seo_keywords?.en) ? st.seo_keywords.en : [],
        ur_rmu: Array.isArray(st.seo_keywords?.ur_rmu) ? st.seo_keywords.ur_rmu : [],
      },
      bloggerReady: hasPublicImage && combinedWc >= 500,
      syncedAt: nowIso,
    });
  }

  const totalWithImages = entries.filter((e) => e.hasImage).length;
  const totalBloggerReady = entries.filter((e) => e.bloggerReady).length;

  const snapshot: BackendStoriesCatalogSnapshot = {
    version: "1.0.0",
    updatedAt: nowIso,
    summary: {
      totalCategories: categoryMap.size,
      totalStories: entries.length,
      totalWithImages,
      pendingImages: Math.max(0, entries.length - totalWithImages),
      newlySyncedImages,
      totalBloggerReady,
    },
    stories: entries,
  };

  let shouldWriteCatalog = newlySyncedImages > 0 || manifestUpdated || !fs.existsSync(BACKEND_CATALOG_PATH);
  if (!shouldWriteCatalog) {
    try {
      const prev = JSON.parse(fs.readFileSync(BACKEND_CATALOG_PATH, "utf-8"));
      const prevMap = new Map<string, string>();
      for (const ps of prev?.stories || []) {
        if (ps?.storyCode) prevMap.set(String(ps.storyCode).toUpperCase(), String(ps.imageAssetFile || ""));
      }
      const hasImageReplacement = entries.some(
        (e) => prevMap.get(e.storyCode) !== String(e.imageAssetFile || "")
      );
      if (
        prev?.summary?.totalStories !== entries.length ||
        prev?.summary?.totalWithImages !== totalWithImages ||
        prev?.summary?.totalCategories !== categoryMap.size ||
        hasImageReplacement
      ) {
        shouldWriteCatalog = true;
      }
    } catch {
      shouldWriteCatalog = true;
    }
  }

  if (shouldWriteCatalog) {
    fs.writeFileSync(BACKEND_CATALOG_PATH, JSON.stringify(snapshot, null, 2), "utf-8");
  }
  return snapshot;
}

export function getStoryBackendCatalog(): BackendStoriesCatalogSnapshot {
  if (fs.existsSync(BACKEND_CATALOG_PATH)) {
    try {
      return JSON.parse(fs.readFileSync(BACKEND_CATALOG_PATH, "utf-8"));
    } catch {
      // fall through to fresh sync
    }
  }
  return syncStoriesToBackend();
}

export function getStoryBackendImagePath(storyCode: string): string | null {
  const code = String(storyCode || "").toUpperCase();
  if (!code) return null;
  const catalog = getStoryBackendCatalog();
  const match = catalog.stories.find((s) => s.storyCode === code);
  return match?.backendImagePath || null;
}
