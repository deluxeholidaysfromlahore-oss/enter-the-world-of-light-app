import categoriesMasterJson from '../../children-stories/categories/categories.json';
import topicsIndexJson from '../../children-stories/categories/topics-index.json';
import {
  StoryCategoryRecord,
  StoryRecord,
  countWords,
} from '../types/stories';

interface MasterCategoryFileItem {
  category_code: string;
  category_order: number;
  category_name_en: string;
  category_name_ur: string;
  category_name_rmu: string;
  expected_story_count: number;
  story_code_range: string;
  seo_title_en?: string;
  seo_title_ur?: string;
  seo_title_rmu?: string;
  seo_description_en?: string;
  seo_description_ur?: string;
  seo_description_rmu?: string;
  seo_keywords?: {
    en: string[];
    ur: string[];
    rmu: string[];
  };
}

interface TopicIndexItem {
  category_code: string;
  story_code: string;
  story_number_in_category: number;
  en: string;
  ur: string;
  rmu: string;
}

interface TopicDescriptionMeta {
  en: string;
  ur: string;
  rmu: string;
  folder_slug: string;
}

interface BackendCatalogFallbackEntry {
  storyCode?: string;
  categoryCode?: string;
  categoryNameEn?: string;
  storyNumberInCategory?: number;
  ageGroup?: string;
  readingTimeMinutes?: number;
  titles?: { en?: string; ur?: string; rmu?: string };
  stories?: { en?: string; ur?: string; rmu?: string };
  morals?: { en?: string; ur?: string; rmu?: string };
  wordCounts?: { en?: number; ur?: number; rmu?: number };
  seoKeywords?: { en?: string[]; ur_rmu?: string[] };
}

const rawCategories = categoriesMasterJson.categories as MasterCategoryFileItem[];
const descriptionsMap = (topicsIndexJson.descriptions || {}) as Record<
  string,
  TopicDescriptionMeta
>;
const indexTopics = (topicsIndexJson.topics || []) as TopicIndexItem[];

export const CHILDREN_STORY_CATEGORIES: StoryCategoryRecord[] = rawCategories.map(
  (cat) => {
    const meta = descriptionsMap[cat.category_code];
    return {
      category_code: cat.category_code,
      category_number: cat.category_order,
      category_name: cat.category_name_en,
      category_name_ur: cat.category_name_ur,
      category_name_rmu: cat.category_name_rmu,
      category_order: cat.category_order,
      category_description:
        meta?.en || `Stories in ${cat.category_name_en} (${cat.story_code_range}).`,
      category_description_ur:
        meta?.ur || `${cat.category_name_ur} کی منتخب کہانیاں۔`,
      category_description_rmu:
        meta?.rmu || `${cat.category_name_rmu} ki muntakhab kahaniyan.`,
      folder_slug: meta?.folder_slug || cat.category_code.toLowerCase(),
      expected_story_count: cat.expected_story_count,
      story_count: cat.expected_story_count,
      seo_title_en: cat.seo_title_en,
      seo_title_ur: cat.seo_title_ur,
      seo_title_rmu: cat.seo_title_rmu,
      seo_description_en: cat.seo_description_en,
      seo_description_ur: cat.seo_description_ur,
      seo_description_rmu: cat.seo_description_rmu,
      seo_keywords: cat.seo_keywords,
    };
  }
);

const categoryByCode = new Map<string, StoryCategoryRecord>(
  CHILDREN_STORY_CATEGORIES.map((c) => [c.category_code, c])
);

const topicByCode = new Map<string, TopicIndexItem>(
  indexTopics.map((t) => [t.story_code, t])
);

export const CHILDREN_STORIES_MASTER: StoryRecord[] = indexTopics.map((topic) => {
  const parentCat = categoryByCode.get(topic.category_code);
  return {
    category_code: topic.category_code,
    category_name: parentCat?.category_name || '',
    story_code: topic.story_code,
    story_number_in_category: topic.story_number_in_category,
    topic: topic.en,
    age_group: '6-10',
    reading_time_minutes: 3,
    languages: {
      en: {
        lang_code: `${topic.story_code}-EN`,
        dir: 'ltr',
        title: topic.en,
        story: '',
        moral: '',
        word_count: 0,
      },
      ur: {
        lang_code: `${topic.story_code}-UR`,
        dir: 'rtl',
        title: topic.ur,
        story: '',
        moral: '',
        word_count: 0,
      },
      rmu: {
        lang_code: `${topic.story_code}-RMU`,
        dir: 'ltr',
        title: topic.rmu,
        story: '',
        moral: '',
        word_count: 0,
      },
    },
    seo_keywords: {
      en: [],
      ur_rmu: [],
    },
    content_status: 'pending_story',
    originality_review: 'pending',
    external_similarity_check: 'pending',
    version: 1,
    created_at: '2026-11-21',
  } satisfies StoryRecord;
});

const masterIndexByCode = new Map<string, number>(
  CHILDREN_STORIES_MASTER.map((s, idx) => [s.story_code, idx])
);

let bodiesLoaded = false;
let bodiesLoadPromise: Promise<StoryRecord[]> | null = null;
let loadListeners = new Set<() => void>();

function normalizeBatchStory(raw: StoryRecord): StoryRecord {
  const topic = topicByCode.get(raw.story_code);
  const parentCat = categoryByCode.get(raw.category_code || topic?.category_code || '');
  const enStory = raw.languages?.en?.story || '';
  const urStory = raw.languages?.ur?.story || '';
  const rmuStory = raw.languages?.rmu?.story || '';
  const allPopulated =
    enStory.trim().length > 0 &&
    urStory.trim().length > 0 &&
    rmuStory.trim().length > 0;

  return {
    ...raw,
    category_code: raw.category_code || topic?.category_code || '',
    category_name: raw.category_name || parentCat?.category_name || '',
    story_code: raw.story_code,
    story_number_in_category:
      raw.story_number_in_category || topic?.story_number_in_category || 1,
    topic: raw.topic || topic?.en || '',
    age_group: raw.age_group || '6-10',
    reading_time_minutes: raw.reading_time_minutes || 3,
    languages: {
      en: {
        lang_code: raw.languages?.en?.lang_code || `${raw.story_code}-EN`,
        dir: 'ltr',
        title: raw.languages?.en?.title || topic?.en || '',
        story: enStory,
        moral: raw.languages?.en?.moral || '',
        word_count: raw.languages?.en?.word_count ?? countWords(enStory),
      },
      ur: {
        lang_code: raw.languages?.ur?.lang_code || `${raw.story_code}-UR`,
        dir: 'rtl',
        title: raw.languages?.ur?.title || topic?.ur || '',
        story: urStory,
        moral: raw.languages?.ur?.moral || '',
        word_count: raw.languages?.ur?.word_count ?? countWords(urStory),
      },
      rmu: {
        lang_code: raw.languages?.rmu?.lang_code || `${raw.story_code}-RMU`,
        dir: 'ltr',
        title: raw.languages?.rmu?.title || topic?.rmu || '',
        story: rmuStory,
        moral: raw.languages?.rmu?.moral || '',
        word_count: raw.languages?.rmu?.word_count ?? countWords(rmuStory),
      },
    },
    seo_keywords: raw.seo_keywords || { en: [], ur_rmu: [] },
    content_status: allPopulated ? 'completed' : 'pending_story',
    originality_review: raw.originality_review || 'pending',
    external_similarity_check: raw.external_similarity_check || 'pending',
    version: raw.version || 1,
    created_at: raw.created_at || '2026-11-21',
  };
}

function normalizeFallbackEntry(entry: BackendCatalogFallbackEntry): StoryRecord | null {
  const code = entry.storyCode?.toUpperCase();
  if (!code) return null;
  const topic = topicByCode.get(code);
  const categoryCode = entry.categoryCode || topic?.category_code || '';
  const parentCat = categoryByCode.get(categoryCode);
  const enStory = entry.stories?.en || '';
  const urStory = entry.stories?.ur || '';
  const rmuStory = entry.stories?.rmu || '';
  const allPopulated =
    enStory.trim().length > 0 &&
    urStory.trim().length > 0 &&
    rmuStory.trim().length > 0;

  return {
    category_code: categoryCode,
    category_name: entry.categoryNameEn || parentCat?.category_name || '',
    story_code: code,
    story_number_in_category:
      entry.storyNumberInCategory || topic?.story_number_in_category || 1,
    topic: entry.titles?.en || topic?.en || '',
    age_group: entry.ageGroup || '6-10',
    reading_time_minutes: entry.readingTimeMinutes || 3,
    languages: {
      en: {
        lang_code: `${code}-EN`,
        dir: 'ltr',
        title: entry.titles?.en || topic?.en || '',
        story: enStory,
        moral: entry.morals?.en || '',
        word_count: entry.wordCounts?.en ?? countWords(enStory),
      },
      ur: {
        lang_code: `${code}-UR`,
        dir: 'rtl',
        title: entry.titles?.ur || topic?.ur || '',
        story: urStory,
        moral: entry.morals?.ur || '',
        word_count: entry.wordCounts?.ur ?? countWords(urStory),
      },
      rmu: {
        lang_code: `${code}-RMU`,
        dir: 'ltr',
        title: entry.titles?.rmu || topic?.rmu || '',
        story: rmuStory,
        moral: entry.morals?.rmu || '',
        word_count: entry.wordCounts?.rmu ?? countWords(rmuStory),
      },
    },
    seo_keywords: {
      en: entry.seoKeywords?.en || [],
      ur_rmu: entry.seoKeywords?.ur_rmu || [],
    },
    content_status: allPopulated ? 'completed' : 'pending_story',
    originality_review: 'pending',
    external_similarity_check: 'pending',
    version: 1,
    created_at: '2026-11-21',
  };
}

function hydrateMasterStories(incoming: StoryRecord[]): void {
  for (const item of incoming) {
    const idx = masterIndexByCode.get(item.story_code);
    if (idx !== undefined) {
      CHILDREN_STORIES_MASTER[idx] = item;
    }
  }
  bodiesLoaded = true;
  loadListeners.forEach((cb) => {
    try {
      cb();
    } catch {
      // Ignore listener errors
    }
  });
}

async function fetchWithRetry(url: string, retries = 1): Promise<Response> {
  let lastErr: unknown;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const res = await fetch(url);
      if (res.ok) return res;
      lastErr = new Error(`HTTP ${res.status}`);
    } catch (err) {
      lastErr = err;
    }
    if (attempt < retries) {
      await new Promise((resolve) => setTimeout(resolve, 300));
    }
  }
  throw lastErr;
}

export function areStoryBodiesLoaded(): boolean {
  return bodiesLoaded;
}

export function subscribeStoryBodies(cb: () => void): () => void {
  loadListeners.add(cb);
  return () => {
    loadListeners.delete(cb);
  };
}

/**
 * Loads all 401 full story texts in a single cached gzipped JSON request
 * instead of firing 81 parallel Vite ESM batch-*.json imports.
 */
export function loadAllStoryBodies(): Promise<StoryRecord[]> {
  if (bodiesLoaded) {
    return Promise.resolve(CHILDREN_STORIES_MASTER);
  }
  if (bodiesLoadPromise) {
    return bodiesLoadPromise;
  }

  bodiesLoadPromise = (async () => {
    try {
      const res = await fetchWithRetry('/api/stories/master-batches', 2);
      const data = await res.json();
      const rawList = Array.isArray(data?.stories) ? (data.stories as StoryRecord[]) : [];
      if (rawList.length > 0) {
        hydrateMasterStories(rawList.map(normalizeBatchStory));
        return CHILDREN_STORIES_MASTER;
      }
    } catch {
      // Fall back to static bundled catalog JSON if API endpoint is unavailable
    }

    try {
      const fallbackRes = await fetchWithRetry('/storage/stories_blogger_catalog.json', 1);
      const fallbackData = await fallbackRes.json();
      const rawEntries = Array.isArray(fallbackData?.stories)
        ? (fallbackData.stories as BackendCatalogFallbackEntry[])
        : [];
      const normalized = rawEntries
        .map(normalizeFallbackEntry)
        .filter((s): s is StoryRecord => s !== null);
      if (normalized.length > 0) {
        hydrateMasterStories(normalized);
        return CHILDREN_STORIES_MASTER;
      }
    } catch (err) {
      console.warn('[ChildrenStoriesData] Could not load full story bodies:', err);
    }

    bodiesLoadPromise = null;
    return CHILDREN_STORIES_MASTER;
  })();

  return bodiesLoadPromise;
}

export function getStoriesByCategoryCode(categoryCode: string): StoryRecord[] {
  return CHILDREN_STORIES_MASTER.filter((s) => s.category_code === categoryCode);
}

export function getCategoryByCode(
  categoryCode: string
): StoryCategoryRecord | undefined {
  return CHILDREN_STORY_CATEGORIES.find((c) => c.category_code === categoryCode);
}
