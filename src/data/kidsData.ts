import {
  KidsLearnCategory,
  KidsStoryItem,
  KidsPracticeItem,
  KidsGrowItem,
  KidsDailyQuestItem,
} from '../types/kids';
import { ALL_KIDS_LEARN_CATEGORIES } from './kidsExpandedLearn';
import { ALL_KIDS_STORIES } from './kidsStories';
import { ALL_KIDS_PRACTICE_ITEMS } from './kidsPracticeData';

// Re-export full rich educational collections
export const KIDS_LEARN_CATEGORIES: KidsLearnCategory[] = ALL_KIDS_LEARN_CATEGORIES;
export const KIDS_PRACTICE_ITEMS: KidsPracticeItem[] = ALL_KIDS_PRACTICE_ITEMS;
export const KIDS_STORIES_DATA: KidsStoryItem[] = ALL_KIDS_STORIES;

export { KIDS_GROW_DATA, KIDS_DAILY_QUESTS } from './kidsCoreData';
