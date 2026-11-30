import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const CATEGORIES_PATH = path.join(ROOT_DIR, 'children-stories', 'categories', 'categories.json');
const TOPICS_INDEX_PATH = path.join(ROOT_DIR, 'children-stories', 'categories', 'topics-index.json');
const BATCHES_DIR = path.join(ROOT_DIR, 'children-stories', 'batches');

interface CategoryItem {
  category_code: string;
  category_order: number;
  category_name_en: string;
  category_name_ur: string;
  category_name_rmu: string;
  expected_story_count: number;
  story_code_range: string;
}

interface TopicIndexItem {
  category_code: string;
  story_code: string;
  story_number_in_category: number;
  en: string;
  ur: string;
  rmu: string;
}

interface LanguageBlock {
  lang_code?: string;
  dir?: string;
  title?: string;
  story?: string;
  moral?: string;
  word_count?: number;
}

interface BatchStoryItem {
  category_code: string;
  story_code: string;
  story_number_in_category?: number;
  topic?: string;
  languages?: {
    en?: LanguageBlock;
    ur?: LanguageBlock;
    rmu?: LanguageBlock;
  };
}

export function countStoryBodyWords(text: string): number {
  if (!text || typeof text !== 'string') return 0;
  return text.trim().split(/\s+/).filter(Boolean).length;
}

const TOTAL_CATEGORIES = 63;
const TOTAL_STORIES = 401;

const PHASE2_CATEGORY_COUNTS: Record<number, number> = {
  34: 6, 35: 6, 36: 6, 37: 7, 38: 12, 39: 6, 40: 6, 41: 8, 42: 8, 43: 6,
  44: 8, 45: 8, 46: 8, 47: 7, 48: 8, 49: 6, 50: 6, 51: 6, 52: 8, 53: 7,
  54: 8, 55: 7, 56: 8, 57: 7, 58: 6, 59: 6, 60: 7, 61: 6, 62: 6, 63: 6,
};

function expectedCategoryCount(categoryNumber: number): number {
  if (categoryNumber === 1 || categoryNumber === 2) return 10;
  if (categoryNumber >= 3 && categoryNumber <= 25) return 5;
  if (categoryNumber >= 26 && categoryNumber <= 33) return 7;
  return PHASE2_CATEGORY_COUNTS[categoryNumber] || 0;
}

export interface AuditOutput {
  passed: boolean;
  failures: string[];
  passes: string[];
  summary: {
    totalCategories: number;
    totalMasterTopics: number;
    batchFilesChecked: number;
    batchStoriesChecked: number;
    languageVersionsChecked: number;
  };
}

export function runStoryLibraryAudit(options?: {
  batchFilePath?: string;
  strictComplete?: boolean;
}): AuditOutput {
  const failures: string[] = [];
  const passes: string[] = [];

  if (!fs.existsSync(CATEGORIES_PATH)) {
    failures.push(`[FAIL] CATEGORIES_JSON: Missing file at ${CATEGORIES_PATH}`);
    return {
      passed: false,
      failures,
      passes,
      summary: {
        totalCategories: 0,
        totalMasterTopics: 0,
        batchFilesChecked: 0,
        batchStoriesChecked: 0,
        languageVersionsChecked: 0,
      },
    };
  }

  const rawCategoriesFile = JSON.parse(fs.readFileSync(CATEGORIES_PATH, 'utf-8'));
  const categories: CategoryItem[] = Array.isArray(rawCategoriesFile?.categories)
    ? rawCategoriesFile.categories
    : [];

  const indexTopics: TopicIndexItem[] = fs.existsSync(TOPICS_INDEX_PATH)
    ? JSON.parse(fs.readFileSync(TOPICS_INDEX_PATH, 'utf-8')).topics || []
    : [];

  const categoryRegex = /^C-\d{3}$/;
  const storyRegex = /^CS-\d{3}$/;
  const rangeRegex = /^(CS-\d{3})\.\.(CS-\d{3})$/;

  const seenCategoryCodes = new Set<string>();
  const seenMasterStoryCodes = new Set<string>();
  const masterStoryCategoryMap = new Map<string, string>();
  const categoryExpectedMap = new Map<string, { start: number; end: number; count: number }>();
  let totalExpectedFromCategories = 0;

  // CHECK 1, 2, 3 on categories.json (C-001..C-063)
  if (rawCategoriesFile.total_categories !== TOTAL_CATEGORIES || categories.length !== TOTAL_CATEGORIES) {
    failures.push(
      `[FAIL] CATEGORIES_TOTAL: ${TOTAL_CATEGORIES} categories honi chahiyein, ${categories.length} mili hain`
    );
  }
  if (rawCategoriesFile.total_stories !== TOTAL_STORIES) {
    failures.push(
      `[FAIL] CATEGORIES_TOTAL_STORIES: total_stories ${TOTAL_STORIES} honi chahiye, ${rawCategoriesFile.total_stories} mili hai`
    );
  }

  for (const cat of categories) {
    const code = String(cat.category_code || '');
    if (!categoryRegex.test(code)) {
      failures.push(
        `[FAIL] ${code || 'UNKNOWN_CAT'}: Category code format ghalat hai (expected ^C-\\d{3}$)`
      );
    } else {
      const catNum = Number(code.slice(2));
      if (catNum < 1 || catNum > TOTAL_CATEGORIES) {
        failures.push(`[FAIL] ${code}: Category code range C-001 se C-0${TOTAL_CATEGORIES} ke bahar hai`);
      }
      const expectedCount = expectedCategoryCount(catNum);
      if (cat.expected_story_count !== expectedCount) {
        failures.push(
          `[FAIL] ${code}: ${expectedCount} stories honi chahiyein, expected_story_count ${cat.expected_story_count} mila hai`
        );
      }

      const rangeMatch = rangeRegex.exec(String(cat.story_code_range || ''));
      if (!rangeMatch) {
        failures.push(
          `[FAIL] ${code}: story_code_range format ghalat hai ("${cat.story_code_range}")`
        );
      } else {
        const startNum = Number(rangeMatch[1].slice(3));
        const endNum = Number(rangeMatch[2].slice(3));
        const span = endNum - startNum + 1;
        if (span !== expectedCount) {
          failures.push(
            `[FAIL] ${code}: story_code_range (${cat.story_code_range}) mein ${span} codes hain, ${expectedCount} hone chahiyein`
          );
        }
        categoryExpectedMap.set(code, { start: startNum, end: endNum, count: expectedCount });
        for (let n = startNum; n <= endNum; n++) {
          const sCode = `CS-${String(n).padStart(3, '0')}`;
          if (seenMasterStoryCodes.has(sCode)) {
            failures.push(`[FAIL] ${sCode}: Duplicate story_code range overlap (${code})`);
          }
          seenMasterStoryCodes.add(sCode);
          masterStoryCategoryMap.set(sCode, code);
        }
      }
    }

    if (seenCategoryCodes.has(code)) {
      failures.push(`[FAIL] ${code}: Duplicate category_code mila hai`);
    }
    seenCategoryCodes.add(code);

    if (
      !cat.category_name_en?.trim() ||
      !cat.category_name_ur?.trim() ||
      !cat.category_name_rmu?.trim()
    ) {
      failures.push(`[FAIL] ${code}: category_name_en / ur / rmu mein se koi field khali hai`);
    }

    totalExpectedFromCategories += Number(cat.expected_story_count || 0);
  }

  if (totalExpectedFromCategories !== TOTAL_STORIES || seenMasterStoryCodes.size !== TOTAL_STORIES) {
    failures.push(
      `[FAIL] MASTER_STORIES_TOTAL: ${TOTAL_STORIES} unique story codes hone chahiyein, ${seenMasterStoryCodes.size} mile hain`
    );
  }

  // Also verify topics-index.json matches C-001..C-063 and CS-001..CS-401
  const seenTopicCodes = new Set<string>();
  for (const t of indexTopics) {
    if (!storyRegex.test(t.story_code) || masterStoryCategoryMap.get(t.story_code) !== t.category_code) {
      failures.push(
        `[FAIL] ${t.story_code}: topics-index category_code (${t.category_code}) categories.json se match nahi karta`
      );
    }
    if (seenTopicCodes.has(t.story_code)) {
      failures.push(`[FAIL] ${t.story_code}: Duplicate story_code topics-index.json mein mila hai`);
    }
    seenTopicCodes.add(t.story_code);
  }
  if (seenTopicCodes.size !== TOTAL_STORIES) {
    failures.push(
      `[FAIL] TOPICS_INDEX_TOTAL: ${TOTAL_STORIES} unique topics hone chahiyein, ${seenTopicCodes.size} mile hain`
    );
  }

  // Gather batch files to audit
  let batchFiles: string[] = [];
  if (options?.batchFilePath) {
    const resolved = path.isAbsolute(options.batchFilePath)
      ? options.batchFilePath
      : path.resolve(ROOT_DIR, options.batchFilePath);
    if (!fs.existsSync(resolved)) {
      failures.push(`[FAIL] BATCH_FILE: File not found -> ${resolved}`);
    } else {
      batchFiles = [resolved];
    }
  } else if (fs.existsSync(BATCHES_DIR)) {
    batchFiles = fs
      .readdirSync(BATCHES_DIR)
      .filter((f) => /^batch-.*\.json$/i.test(f))
      .sort()
      .map((f) => path.join(BATCHES_DIR, f));
  }

  const seenBatchStoryCodes = new Set<string>();
  const seenLangCodes = new Set<string>();
  const batchStoriesPerCategory = new Map<string, number>();
  let batchStoriesChecked = 0;
  let languageVersionsChecked = 0;

  for (const filePath of batchFiles) {
    const rawBatch = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
    const stories: BatchStoryItem[] = Array.isArray(rawBatch)
      ? rawBatch
      : Array.isArray(rawBatch?.stories)
      ? rawBatch.stories
      : [];

    for (const story of stories) {
      batchStoriesChecked++;
      const sCode = String(story.story_code || '');
      const cCode = String(story.category_code || '');

      if (!categoryRegex.test(cCode) || !seenCategoryCodes.has(cCode)) {
        failures.push(`[FAIL] ${sCode || 'UNKNOWN'}: Invalid ya unlinked category_code "${cCode}"`);
      }
      if (!storyRegex.test(sCode)) {
        failures.push(`[FAIL] ${sCode || 'UNKNOWN'}: Story code format ghalat hai`);
      }

      if (seenBatchStoryCodes.has(sCode)) {
        failures.push(`[FAIL] ${sCode}: Duplicate story_code batch files mein mila hai`);
      }
      seenBatchStoryCodes.add(sCode);

      const expectedParent = masterStoryCategoryMap.get(sCode);
      if (!expectedParent) {
        failures.push(`[FAIL] ${sCode}: Master categories.json range mein mojood nahi hai`);
      } else if (expectedParent !== cCode) {
        failures.push(
          `[FAIL] ${sCode}: Category link mismatch (expected ${expectedParent}, mila ${cCode})`
        );
      }
      batchStoriesPerCategory.set(cCode, (batchStoriesPerCategory.get(cCode) || 0) + 1);

      const langSpecs: Array<{
        key: 'en' | 'ur' | 'rmu';
        suffix: 'EN' | 'UR' | 'RMU';
        expectedDir: 'ltr' | 'rtl';
      }> = [
        { key: 'en', suffix: 'EN', expectedDir: 'ltr' },
        { key: 'ur', suffix: 'UR', expectedDir: 'rtl' },
        { key: 'rmu', suffix: 'RMU', expectedDir: 'ltr' },
      ];

      for (const spec of langSpecs) {
        languageVersionsChecked++;
        const langObj = story.languages?.[spec.key];
        const expectedLangCode = `${sCode}-${spec.suffix}`;

        if (!langObj) {
          failures.push(`[FAIL] ${expectedLangCode}: Language object (${spec.key}) missing hai`);
          continue;
        }

        if (langObj.lang_code !== expectedLangCode) {
          failures.push(
            `[FAIL] ${expectedLangCode}: lang_code mismatch (mila "${langObj.lang_code}")`
          );
        }

        if (seenLangCodes.has(langObj.lang_code || expectedLangCode)) {
          failures.push(`[FAIL] ${expectedLangCode}: Duplicate lang_code mila hai`);
        }
        seenLangCodes.add(langObj.lang_code || expectedLangCode);

        if (langObj.dir !== spec.expectedDir) {
          failures.push(
            `[FAIL] ${expectedLangCode}: dir ghalat hai (expected "${spec.expectedDir}", mila "${langObj.dir}")`
          );
        }

        const title = (langObj.title || '').trim();
        const storyBody = (langObj.story || '').trim();
        const moral = (langObj.moral || '').trim();

        if (!title || !storyBody || !moral) {
          failures.push(
            `[FAIL] ${expectedLangCode}: title, story ya moral mein se koi field khali hai`
          );
          continue;
        }

        const actualWords = countStoryBodyWords(storyBody);
        if (actualWords < 180 || actualWords > 220) {
          failures.push(
            `[FAIL] ${expectedLangCode}: Word count ${actualWords} hai (180–220 ke darmiyan hona chahiye)`
          );
        }

        if (typeof langObj.word_count === 'number' && langObj.word_count !== actualWords) {
          failures.push(
            `[FAIL] ${expectedLangCode}: Saved word_count (${langObj.word_count}) aur actual count (${actualWords}) match nahi karte`
          );
        }

        if (spec.key === 'ur' && (/[A-Za-z]/.test(title) || /[A-Za-z]/.test(storyBody))) {
          failures.push(
            `[FAIL] ${expectedLangCode}: Urdu title ya story mein English/ASCII characters mojud hain`
          );
        }
      }
    }
  }

  if (options?.strictComplete) {
    for (const cat of categories) {
      const catNum = Number(cat.category_code.slice(2));
      const expected = expectedCategoryCount(catNum);
      const got = batchStoriesPerCategory.get(cat.category_code) || 0;
      if (got !== expected) {
        failures.push(
          `[FAIL] ${cat.category_code}: ${expected} stories honi chahiyein, ${got} mili hain`
        );
      }
    }
  }

  if (failures.length === 0) {
    passes.push(
      `[PASS] Master verified: ${categories.length} Categories (C-001..C-0${TOTAL_CATEGORIES}) / ${seenMasterStoryCodes.size} Story Codes (CS-001..CS-${TOTAL_STORIES}) mein 0 ghaltiyan hain`
    );
    if (batchStoriesChecked > 0) {
      const pendingPhase2 = Math.max(0, seenMasterStoryCodes.size - batchStoriesChecked);
      const pendingSuffix =
        !options?.batchFilePath && pendingPhase2 > 0
          ? ` (${pendingPhase2} Phase 2 topics pending batch import)`
          : '';
      passes.push(
        `[PASS] Batch verified: ${batchStoriesChecked} Stories (${languageVersionsChecked} EN/UR/RMU versions) mein 0 ghaltiyan hain${pendingSuffix}`
      );
    } else {
      passes.push(
        `[PASS] Batch status: 0 batch-*.json files imported yet (waiting for Batch 01 JSON)`
      );
    }
  }

  return {
    passed: failures.length === 0,
    failures,
    passes,
    summary: {
      totalCategories: categories.length,
      totalMasterTopics: seenMasterStoryCodes.size,
      batchFilesChecked: batchFiles.length,
      batchStoriesChecked,
      languageVersionsChecked,
    },
  };
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  const batchArg = process.argv.find((a) => a.startsWith('--batch='));
  const strictComplete = process.argv.includes('--strict-complete');
  const result = runStoryLibraryAudit({
    batchFilePath: batchArg ? batchArg.split('=')[1] : undefined,
    strictComplete,
  });

  console.log('\n=== CHILDREN STORIES CODE & DATA AUDIT REPORT ===');
  console.log(JSON.stringify(result.summary, null, 2));
  for (const line of result.passes) {
    console.log(line);
  }
  for (const err of result.failures) {
    console.error(err);
  }
  console.log('=================================================\n');

  if (!result.passed) {
    process.exit(1);
  }
}
