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

type BatchModule = { default?: unknown } | StoryRecord[] | { stories?: StoryRecord[] };

const batchModules = import.meta.glob('../../children-stories/batches/batch-*.json', {
  eager: true,
}) as Record<string, BatchModule>;

function extractBatchStories(): Map<string, StoryRecord> {
  const map = new Map<string, StoryRecord>();
  for (const mod of Object.values(batchModules)) {
    const raw = (mod && typeof mod === 'object' && 'default' in mod ? mod.default : mod) as
      | StoryRecord[]
      | { stories?: StoryRecord[] }
      | undefined;

    const list: StoryRecord[] = Array.isArray(raw)
      ? raw
      : raw && Array.isArray(raw.stories)
      ? raw.stories
      : [];

    for (const item of list) {
      if (item && item.story_code) {
        map.set(item.story_code, item);
      }
    }
  }
  return map;
}

const rawCategories = categoriesMasterJson.categories as MasterCategoryFileItem[];
const descriptionsMap = (topicsIndexJson.descriptions || {}) as Record<
  string,
  TopicDescriptionMeta
>;
const indexTopics = (topicsIndexJson.topics || []) as TopicIndexItem[];
const importedBatchMap = extractBatchStories();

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

export const CHILDREN_STORIES_MASTER: StoryRecord[] = indexTopics.map((topic) => {
  const parentCat = categoryByCode.get(topic.category_code);
  const batchStory = importedBatchMap.get(topic.story_code);

  if (batchStory) {
    const enStory = batchStory.languages?.en?.story || '';
    const urStory = batchStory.languages?.ur?.story || '';
    const rmuStory = batchStory.languages?.rmu?.story || '';
    const allPopulated =
      enStory.trim().length > 0 &&
      urStory.trim().length > 0 &&
      rmuStory.trim().length > 0;

    return {
      ...batchStory,
      category_code: batchStory.category_code || topic.category_code,
      category_name: batchStory.category_name || parentCat?.category_name || '',
      story_code: batchStory.story_code || topic.story_code,
      story_number_in_category:
        batchStory.story_number_in_category || topic.story_number_in_category,
      topic: batchStory.topic || topic.en,
      age_group: batchStory.age_group || '6-10',
      reading_time_minutes: batchStory.reading_time_minutes || 3,
      languages: {
        en: {
          lang_code: batchStory.languages?.en?.lang_code || `${topic.story_code}-EN`,
          dir: 'ltr',
          title: batchStory.languages?.en?.title || topic.en,
          story: enStory,
          moral: batchStory.languages?.en?.moral || '',
          word_count: batchStory.languages?.en?.word_count ?? countWords(enStory),
        },
        ur: {
          lang_code: batchStory.languages?.ur?.lang_code || `${topic.story_code}-UR`,
          dir: 'rtl',
          title: batchStory.languages?.ur?.title || topic.ur,
          story: urStory,
          moral: batchStory.languages?.ur?.moral || '',
          word_count: batchStory.languages?.ur?.word_count ?? countWords(urStory),
        },
        rmu: {
          lang_code: batchStory.languages?.rmu?.lang_code || `${topic.story_code}-RMU`,
          dir: 'ltr',
          title: batchStory.languages?.rmu?.title || topic.rmu,
          story: rmuStory,
          moral: batchStory.languages?.rmu?.moral || '',
          word_count: batchStory.languages?.rmu?.word_count ?? countWords(rmuStory),
        },
      },
      seo_keywords: batchStory.seo_keywords || {
        en: [],
        ur_rmu: [],
      },
      content_status: allPopulated ? 'completed' : 'pending_story',
      originality_review: batchStory.originality_review || 'pending',
      external_similarity_check: batchStory.external_similarity_check || 'pending',
      version: batchStory.version || 1,
      created_at: batchStory.created_at || '2026-11-21',
    } satisfies StoryRecord;
  }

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

export function getStoriesByCategoryCode(categoryCode: string): StoryRecord[] {
  return CHILDREN_STORIES_MASTER.filter((s) => s.category_code === categoryCode);
}

export function getCategoryByCode(
  categoryCode: string
): StoryCategoryRecord | undefined {
  return CHILDREN_STORY_CATEGORIES.find((c) => c.category_code === categoryCode);
}
