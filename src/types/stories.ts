export type StoryLanguageCode = 'en' | 'ur' | 'roman';

export interface StoryLanguageContent {
  title: string;
  story: string;
  moral: string;
  word_count: number;
}

export interface StoryImageAsset {
  image_id: string;
  story_id: string;
  image_path: string;
  image_source: string;
  license_status: 'original' | 'licensed' | 'pending';
  image_alt_text: string;
}

export interface StoryRecord {
  story_id: string;
  category_id: string;
  category_name: string;
  story_number: number;
  topic: string;
  age_group: string;
  reading_time_minutes: number;
  languages: {
    en: StoryLanguageContent;
    ur: StoryLanguageContent;
    roman: StoryLanguageContent;
  };
  content_status: 'pending_story' | 'draft' | 'completed';
  originality_review: 'pending' | 'passed' | 'flagged';
  external_similarity_check: 'pending' | 'verified';
  version: number;
  created_at: string;
  updated_at?: string;
  image?: StoryImageAsset;
}

export interface StoryCategoryRecord {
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
  story_count: number;
}

export interface StoryValidationResult {
  wordCounts: {
    en: number;
    ur: number;
    roman: number;
  };
  valid: boolean;
}

export interface CopyrightScanResult {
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

export function countWords(text: string): number {
  if (!text || !text.trim()) return 0;
  return text.trim().split(/\s+/).filter(Boolean).length;
}

export function validateStory(story: StoryRecord): StoryValidationResult {
  const wordCounts = {
    en: countWords(story.languages.en.story),
    ur: countWords(story.languages.ur.story),
    roman: countWords(story.languages.roman.story),
  };

  const valid = Object.values(wordCounts).every(
    (count) => count >= 180 && count <= 220
  );

  return { wordCounts, valid };
}
