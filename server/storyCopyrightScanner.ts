import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ROOT_DIR = path.resolve(__dirname, '..');
const CATEGORIES_JSON_PATH = path.join(ROOT_DIR, 'children-stories', 'categories', 'categories.json');
const REPORTS_DIR = path.join(ROOT_DIR, 'children-stories', 'reports');
const SCANS_FILE_PATH = path.join(REPORTS_DIR, 'copyright-scans.json');

export interface StoryScanInput {
  story_id: string;
  category_id: string;
  topic: string;
  en_title?: string;
  en_story?: string;
  en_moral?: string;
  ur_title?: string;
  ur_story?: string;
  ur_moral?: string;
  roman_title?: string;
  roman_story?: string;
  roman_moral?: string;
}

export interface StoredCopyrightScan {
  story_id: string;
  topic: string;
  category_id: string;
  status: 'safe' | 'flagged' | 'pending_content';
  safeTickSaved: boolean;
  scannedAt: string;
  scannedBy: string;
  checks: {
    franchiseAndTrademarkClean: boolean;
    franchiseHits: string[];
    internalDuplicateFree: boolean;
    overlapMatches: Array<{ storyId: string; similarityPct: number }>;
    wordCounts: {
      en: number;
      ur: number;
      roman: number;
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

export function loadMasterStoryInputs(): StoryScanInput[] {
  if (!fs.existsSync(CATEGORIES_JSON_PATH)) return [];
  try {
    const raw = JSON.parse(fs.readFileSync(CATEGORIES_JSON_PATH, 'utf-8'));
    const categories = Array.isArray(raw?.categories) ? raw.categories : [];
    const items: StoryScanInput[] = [];
    for (const cat of categories) {
      const topics = Array.isArray(cat.topics) ? cat.topics : [];
      for (const topic of topics) {
        const storyId = `${cat.story_prefix}-${String(topic.story_number).padStart(3, '0')}`;
        items.push({
          story_id: storyId,
          category_id: cat.category_id,
          topic: topic.en,
          en_title: topic.en || '',
          en_story: topic.story_en || '',
          en_moral: topic.moral_en || '',
          ur_title: topic.ur || '',
          ur_story: topic.story_ur || '',
          ur_moral: topic.moral_ur || '',
          roman_title: topic.roman || '',
          roman_story: topic.story_roman || '',
          roman_moral: topic.moral_roman || '',
        });
      }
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
    target.roman_title,
    target.roman_story,
    target.roman_moral,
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

  // 2. Internal cross-story similarity check on story bodies (only when story text exists)
  const targetBodyCombined = [target.en_story, target.roman_story]
    .filter(Boolean)
    .join(' ')
    .trim();

  const overlapMatches: Array<{ storyId: string; similarityPct: number }> = [];
  if (targetBodyCombined.length > 40) {
    const targetShingles = buildShingles(targetBodyCombined, 5);
    for (const other of allStories) {
      if (other.story_id === target.story_id) continue;
      const otherBody = [other.en_story, other.roman_story]
        .filter(Boolean)
        .join(' ')
        .trim();
      if (otherBody.length <= 40) continue;
      const otherShingles = buildShingles(otherBody, 5);
      const similarityPct = jaccardSimilarity(targetShingles, otherShingles);
      if (similarityPct >= 25) {
        overlapMatches.push({ storyId: other.story_id, similarityPct });
      }
    }
  }

  // 3. Word count checks (body only — excluding title and moral)
  const wordCounts = {
    en: countWords(target.en_story || ''),
    ur: countWords(target.ur_story || ''),
    roman: countWords(target.roman_story || ''),
  };

  const allLanguagesPopulated =
    wordCounts.en > 0 && wordCounts.ur > 0 && wordCounts.roman > 0;
  const wordCountValid =
    allLanguagesPopulated &&
    wordCounts.en >= 180 &&
    wordCounts.en <= 220 &&
    wordCounts.ur >= 180 &&
    wordCounts.ur <= 220 &&
    wordCounts.roman >= 180 &&
    wordCounts.roman <= 220;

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

  const safeTickSaved = autoSaveTick && isCopyrightClean;

  const notesParts: string[] = [];
  if (!franchiseAndTrademarkClean) {
    notesParts.push(`Protected term(s) detected: ${franchiseHits.join(', ')}`);
  } else {
    notesParts.push('Zero trademark/franchise terms detected');
  }
  if (!internalDuplicateFree) {
    notesParts.push(
      `Internal overlap found with ${overlapMatches.map((m) => `${m.storyId} (${m.similarityPct}%)`).join(', ')}`
    );
  } else {
    notesParts.push('Zero internal copy overlap');
  }
  if (!allLanguagesPopulated) {
    notesParts.push('Heading verified clean; full EN/UR/ROMAN story body pending submission');
  } else if (!wordCountValid) {
    notesParts.push(
      `Word count outside 180-220 target (EN:${wordCounts.en}, UR:${wordCounts.ur}, ROMAN:${wordCounts.roman})`
    );
  } else {
    notesParts.push('All 3 languages populated & within 180-220 word target');
  }

  return {
    story_id: target.story_id,
    topic: target.topic,
    category_id: target.category_id,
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
