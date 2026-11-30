import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ROOT_DIR = path.resolve(__dirname, '..');
const CATEGORIES_JSON_PATH = path.join(ROOT_DIR, 'children-stories', 'categories', 'categories.json');
const TOPICS_INDEX_PATH = path.join(ROOT_DIR, 'children-stories', 'categories', 'topics-index.json');
const BATCHES_DIR = path.join(ROOT_DIR, 'children-stories', 'batches');
const REPORTS_DIR = path.join(ROOT_DIR, 'children-stories', 'reports');
const SCANS_FILE_PATH = path.join(REPORTS_DIR, 'copyright-scans.json');

export interface StoryScanInput {
  story_code: string;
  category_code: string;
  topic: string;
  en_title?: string;
  en_story?: string;
  en_moral?: string;
  ur_title?: string;
  ur_story?: string;
  ur_moral?: string;
  rmu_title?: string;
  rmu_story?: string;
  rmu_moral?: string;
}

export interface StoredCopyrightScan {
  story_code: string;
  topic: string;
  category_code: string;
  status: 'safe' | 'flagged' | 'pending_content';
  safeTickSaved: boolean;
  scannedAt: string;
  scannedBy: string;
  checks: {
    franchiseAndTrademarkClean: boolean;
    franchiseHits: string[];
    internalDuplicateFree: boolean;
    overlapMatches: Array<{ storyCode: string; similarityPct: number }>;
    wordCounts: {
      en: number;
      ur: number;
      rmu: number;
    };
    wordCountValid: boolean;
    allLanguagesPopulated: boolean;
    externalSimilarityStatus: 'External Similarity Check Pending';
  };
  notes: string;
}

const PROTECTED_FRANCHISE_TERMS = [
  'disney',
  'pixar',
  'marvel',
  'mickey mouse',
  'minnie mouse',
  'donald duck',
  'elsa',
  'anna of arendelle',
  'olaf',
  'spider-man',
  'spiderman',
  'iron man',
  'batman',
  'superman',
  'avengers',
  'hogwarts',
  'harry potter',
  'hermione',
  'voldemort',
  'peppa pig',
  'cocomelon',
  'doraemon',
  'nobita',
  'chhota bheem',
  'motu patlu',
  'spongebob',
  'patrick star',
  'barbie',
  'lego',
  'pokemon',
  'pikachu',
  'nintendo',
  'mario',
  'dreamworks',
  'shrek',
  'minions',
  'paw patrol',
  'bluey',
  'nickelodeon',
  'cartoon network',
  'ben 10',
  'all rights reserved',
  'copyright ©',
  'penguin random house',
  'scholastic',
];

function ensureReportsDir() {
  if (!fs.existsSync(REPORTS_DIR)) {
    fs.mkdirSync(REPORTS_DIR, { recursive: true });
  }
}

export function countWords(text: string): number {
  if (!text || !text.trim()) return 0;
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function buildShingles(text: string, size = 5): Set<string> {
  const normalized = text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .split(/\s+/)
    .filter(Boolean);

  const shingles = new Set<string>();
  if (normalized.length < size) {
    if (normalized.length > 0) shingles.add(normalized.join(' '));
    return shingles;
  }
  for (let i = 0; i <= normalized.length - size; i++) {
    shingles.add(normalized.slice(i, i + size).join(' '));
  }
  return shingles;
}

function jaccardSimilarity(a: Set<string>, b: Set<string>): number {
  if (a.size === 0 || b.size === 0) return 0;
  let intersection = 0;
  for (const item of a) {
    if (b.has(item)) intersection++;
  }
  const union = a.size + b.size - intersection;
  return union === 0 ? 0 : Math.round((intersection / union) * 100);
}

function loadBatchStoriesMap(): Map<string, any> {
  const map = new Map<string, any>();
  if (!fs.existsSync(BATCHES_DIR)) return map;
  const files = fs
    .readdirSync(BATCHES_DIR)
    .filter((f) => /^batch-.*\.json$/i.test(f))
    .sort();
  for (const file of files) {
    try {
      const raw = JSON.parse(fs.readFileSync(path.join(BATCHES_DIR, file), 'utf-8'));
      const list = Array.isArray(raw) ? raw : Array.isArray(raw?.stories) ? raw.stories : [];
      for (const item of list) {
        if (item?.story_code) {
          map.set(item.story_code, item);
        }
      }
    } catch {
      // ignore invalid batch file during scan load
    }
  }
  return map;
}

export function loadMasterStoryInputs(): StoryScanInput[] {
  if (!fs.existsSync(CATEGORIES_JSON_PATH)) return [];
  try {
    const catRaw = JSON.parse(fs.readFileSync(CATEGORIES_JSON_PATH, 'utf-8'));
    const categories = Array.isArray(catRaw?.categories) ? catRaw.categories : [];
    const validCategoryCodes = new Set<string>(
      categories.map((c: any) => String(c.category_code || '')).filter(Boolean)
    );

    const batchMap = loadBatchStoriesMap();
    const items: StoryScanInput[] = [];
    const seenCodes = new Set<string>();

    if (fs.existsSync(TOPICS_INDEX_PATH)) {
      const idxRaw = JSON.parse(fs.readFileSync(TOPICS_INDEX_PATH, 'utf-8'));
      const topics = Array.isArray(idxRaw?.topics) ? idxRaw.topics : [];
      for (const topic of topics) {
        const storyCode = String(topic.story_code || '');
        const categoryCode = String(topic.category_code || '');
        if (!storyCode || (validCategoryCodes.size > 0 && !validCategoryCodes.has(categoryCode))) {
          continue;
        }
        seenCodes.add(storyCode);
        const batch = batchMap.get(storyCode);
        items.push({
          story_code: storyCode,
          category_code: categoryCode,
          topic: String(batch?.topic || topic.en || ''),
          en_title: batch?.languages?.en?.title || topic.en || '',
          en_story: batch?.languages?.en?.story || '',
          en_moral: batch?.languages?.en?.moral || '',
          ur_title: batch?.languages?.ur?.title || topic.ur || '',
          ur_story: batch?.languages?.ur?.story || '',
          ur_moral: batch?.languages?.ur?.moral || '',
          rmu_title: batch?.languages?.rmu?.title || topic.rmu || '',
          rmu_story: batch?.languages?.rmu?.story || '',
          rmu_moral: batch?.languages?.rmu?.moral || '',
        });
      }
    }

    // Fallback: include any batch-only story records not listed in topics-index.json
    for (const [storyCode, batch] of batchMap.entries()) {
      if (seenCodes.has(storyCode)) continue;
      items.push({
        story_code: storyCode,
        category_code: String(batch?.category_code || ''),
        topic: String(batch?.topic || batch?.languages?.en?.title || ''),
        en_title: batch?.languages?.en?.title || '',
        en_story: batch?.languages?.en?.story || '',
        en_moral: batch?.languages?.en?.moral || '',
        ur_title: batch?.languages?.ur?.title || '',
        ur_story: batch?.languages?.ur?.story || '',
        ur_moral: batch?.languages?.ur?.moral || '',
        rmu_title: batch?.languages?.rmu?.title || '',
        rmu_story: batch?.languages?.rmu?.story || '',
        rmu_moral: batch?.languages?.rmu?.moral || '',
      });
    }

    return items;
  } catch {
    return [];
  }
}

export function readSavedScans(): Record<string, StoredCopyrightScan> {
  ensureReportsDir();
  if (!fs.existsSync(SCANS_FILE_PATH)) {
    return {};
  }
  try {
    const raw = JSON.parse(fs.readFileSync(SCANS_FILE_PATH, 'utf-8'));
    return raw && typeof raw === 'object' && raw.scans ? raw.scans : {};
  } catch {
    return {};
  }
}

export function writeSavedScans(scans: Record<string, StoredCopyrightScan>) {
  ensureReportsDir();
  const payload = {
    updatedAt: new Date().toISOString(),
    totalScanned: Object.keys(scans).length,
    totalSafeTicked: Object.values(scans).filter((s) => s.safeTickSaved).length,
    scans,
  };
  fs.writeFileSync(SCANS_FILE_PATH, JSON.stringify(payload, null, 2), 'utf-8');
}

export function scanSingleStory(
  target: StoryScanInput,
  allStories: StoryScanInput[],
  scannedBy: string,
  autoSaveTick = true
): StoredCopyrightScan {
  const combinedText = [
    target.topic,
    target.en_title,
    target.en_story,
    target.en_moral,
    target.ur_title,
    target.ur_story,
    target.ur_moral,
    target.rmu_title,
    target.rmu_story,
    target.rmu_moral,
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();

  // 1. Protected franchise / trademark / publisher marker scan
  const franchiseHits: string[] = [];
  for (const term of PROTECTED_FRANCHISE_TERMS) {
    const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`\\b${escaped}\\b`, 'i');
    if (regex.test(combinedText)) {
      franchiseHits.push(term);
    }
  }

  // 2. Internal cross-story similarity check on story bodies
  const targetBodyCombined = [target.en_story, target.rmu_story]
    .filter(Boolean)
    .join(' ')
    .trim();

  const overlapMatches: Array<{ storyCode: string; similarityPct: number }> = [];
  const targetNormalizedTitle = (target.en_title || '').trim().toLowerCase();
  if (targetBodyCombined.length > 40) {
    const targetShingles = buildShingles(targetBodyCombined, 5);
    for (const other of allStories) {
      if (other.story_code === target.story_code) continue;
      const otherBody = [other.en_story, other.rmu_story]
        .filter(Boolean)
        .join(' ')
        .trim();
      if (otherBody.length <= 40) continue;
      const otherNormalizedTitle = (other.en_title || '').trim().toLowerCase();
      if (targetNormalizedTitle && otherNormalizedTitle && targetNormalizedTitle === otherNormalizedTitle) {
        overlapMatches.push({ storyCode: other.story_code, similarityPct: 100 });
        continue;
      }
      const otherShingles = buildShingles(otherBody, 5);
      const similarityPct = jaccardSimilarity(targetShingles, otherShingles);
      if (similarityPct >= 25) {
        overlapMatches.push({ storyCode: other.story_code, similarityPct });
      }
    }
  }

  // 3. Word count checks (body only — excluding title and moral)
  const wordCounts = {
    en: countWords(target.en_story || ''),
    ur: countWords(target.ur_story || ''),
    rmu: countWords(target.rmu_story || ''),
  };

  const allLanguagesPopulated =
    wordCounts.en > 0 && wordCounts.ur > 0 && wordCounts.rmu > 0;
  const wordCountValid =
    allLanguagesPopulated &&
    wordCounts.en >= 180 &&
    wordCounts.en <= 220 &&
    wordCounts.ur >= 180 &&
    wordCounts.ur <= 220 &&
    wordCounts.rmu >= 180 &&
    wordCounts.rmu <= 220;

  const franchiseAndTrademarkClean = franchiseHits.length === 0;
  const internalDuplicateFree = overlapMatches.length === 0;
  const isCopyrightClean = franchiseAndTrademarkClean && internalDuplicateFree;

  let status: StoredCopyrightScan['status'] = 'pending_content';
  if (!isCopyrightClean) {
    status = 'flagged';
  } else if (allLanguagesPopulated) {
    status = 'safe';
  } else {
    status = 'pending_content';
  }

  const safeTickSaved = autoSaveTick && status === 'safe';

  const notesParts: string[] = [];
  if (!franchiseAndTrademarkClean) {
    notesParts.push(`Protected term(s) detected: ${franchiseHits.join(', ')}`);
  } else {
    notesParts.push('Zero trademark/franchise terms detected');
  }
  if (!internalDuplicateFree) {
    notesParts.push(
      `Internal overlap found with ${overlapMatches.map((m) => `${m.storyCode} (${m.similarityPct}%)`).join(', ')}`
    );
  } else {
    notesParts.push('Zero internal copy overlap');
  }
  if (!allLanguagesPopulated) {
    notesParts.push('Heading verified clean; full EN/UR/RMU story body pending batch import');
  } else if (!wordCountValid) {
    notesParts.push(
      `Word count outside 180-220 target (EN:${wordCounts.en}, UR:${wordCounts.ur}, RMU:${wordCounts.rmu})`
    );
  } else {
    notesParts.push('All 3 languages populated & within 180-220 word target');
  }

  return {
    story_code: target.story_code,
    topic: target.topic,
    category_code: target.category_code,
    status,
    safeTickSaved,
    scannedAt: new Date().toISOString(),
    scannedBy,
    checks: {
      franchiseAndTrademarkClean,
      franchiseHits,
      internalDuplicateFree,
      overlapMatches,
      wordCounts,
      wordCountValid,
      allLanguagesPopulated,
      externalSimilarityStatus: 'External Similarity Check Pending',
    },
    notes: notesParts.join(' · '),
  };
}
