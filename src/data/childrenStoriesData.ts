import categoriesMasterJson from '../../children-stories/categories/categories.json';
import {
  StoryCategoryRecord,
  StoryRecord,
  countWords,
} from '../types/stories';

interface MasterTopicRaw {
  story_number: number;
  en: string;
  ur: string;
  roman: string;
  story_en?: string;
  moral_en?: string;
  story_ur?: string;
  moral_ur?: string;
  story_roman?: string;
  moral_roman?: string;
}

interface MasterCategoryRaw {
  category_id: string;
  category_number: number;
  category_name: string;
  category_name_ur: string;
  category_name_roman: string;
  category_order: number;
  category_description: string;
  category_description_ur: string;
  category_description_roman: string;
  folder_slug: string;
  story_prefix: string;
  topics: MasterTopicRaw[];
}

const rawCategories = categoriesMasterJson.categories as MasterCategoryRaw[];

export const CHILDREN_STORY_CATEGORIES: StoryCategoryRecord[] = rawCategories.map(
  (cat) => ({
    category_id: cat.category_id,
    category_number: cat.category_number,
    category_name: cat.category_name,
    category_name_ur: cat.category_name_ur,
    category_name_roman: cat.category_name_roman,
    category_order: cat.category_order,
    category_description: cat.category_description,
    category_description_ur: cat.category_description_ur,
    category_description_roman: cat.category_description_roman,
    folder_slug: cat.folder_slug,
    story_count: cat.topics.length,
  })
);

function padThree(num: number): string {
  return String(num).padStart(3, '0');
}

export const CHILDREN_STORIES_MASTER: StoryRecord[] = rawCategories.flatMap(
  (cat) =>
    cat.topics.map((topic) => {
      const storyId = `${cat.story_prefix}-${padThree(topic.story_number)}`;
      const enStory = topic.story_en || '';
      const urStory = topic.story_ur || '';
      const romanStory = topic.story_roman || '';

      const enCount = countWords(enStory);
      const urCount = countWords(urStory);
      const romanCount = countWords(romanStory);

      const allPopulated =
        enStory.trim().length > 0 &&
        urStory.trim().length > 0 &&
        romanStory.trim().length > 0;

      return {
        story_id: storyId,
        category_id: cat.category_id,
        category_name: cat.category_name,
        story_number: topic.story_number,
        topic: topic.en,
        age_group: '6-10',
        reading_time_minutes: 3,
        languages: {
          en: {
            title: topic.en,
            story: enStory,
            moral: topic.moral_en || '',
            word_count: enCount,
          },
          ur: {
            title: topic.ur,
            story: urStory,
            moral: topic.moral_ur || '',
            word_count: urCount,
          },
          roman: {
            title: topic.roman,
            story: romanStory,
            moral: topic.moral_roman || '',
            word_count: romanCount,
          },
        },
        content_status: allPopulated ? 'completed' : 'pending_story',
        originality_review: 'pending',
        external_similarity_check: 'pending',
        version: 1,
        created_at: '2026-11-17',
      } satisfies StoryRecord;
    })
);

export function getStoriesByCategoryId(categoryId: string): StoryRecord[] {
  return CHILDREN_STORIES_MASTER.filter((s) => s.category_id === categoryId);
}

export function getCategoryById(
  categoryId: string
): StoryCategoryRecord | undefined {
  return CHILDREN_STORY_CATEGORIES.find((c) => c.category_id === categoryId);
}
