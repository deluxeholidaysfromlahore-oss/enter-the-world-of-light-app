export type StoryLanguageCode = 'en' | 'ur' | 'rmu';

export interface StoryLanguageContent {
  lang_code: string; // e.g. "CS-001-EN" | "CS-001-UR" | "CS-001-RMU"
  dir: 'ltr' | 'rtl';
  title: string;
  story: string;
  moral: string;
  word_count: number;
}

export interface StoryImageAsset {
  image_id: string;
  story_code: string;
  image_path: string;
  image_source: string;
  license_status: 'original' | 'licensed' | 'pending';
  image_alt_text: string;
}

export interface StoryRecord {
  category_code: string; // C-001 .. C-063
  category_name: string;
  story_code: string; // CS-001 .. CS-401
  story_number_in_category: number;
  topic: string;
  age_group: string;
  reading_time_minutes: number;
  languages: {
    en: StoryLanguageContent;
    ur: StoryLanguageContent;
    rmu: StoryLanguageContent;
  };
  seo_keywords: {
    en: string[];
    ur_rmu: string[];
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
  category_code: string; // C-001 .. C-063
  category_number: number;
  category_name: string;
  category_name_ur: string;
  category_name_rmu: string;
  category_order: number;
  category_description: string;
  category_description_ur: string;
  category_description_rmu: string;
  folder_slug: string;
  expected_story_count: number;
  story_count: number;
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

export interface StoryValidationResult {
  wordCounts: {
    en: number;
    ur: number;
    rmu: number;
  };
  valid: boolean;
}

export interface CopyrightScanResult {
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

export function countWords(text: string): number {
  if (!text || !text.trim()) return 0;
  return text.trim().split(/\s+/).filter(Boolean).length;
}

export function validateStory(story: StoryRecord): StoryValidationResult {
  const wordCounts = {
    en: countWords(story.languages.en.story),
    ur: countWords(story.languages.ur.story),
    rmu: countWords(story.languages.rmu.story),
  };

  const valid = Object.values(wordCounts).every(
    (count) => count >= 180 && count <= 220
  );

  return { wordCounts, valid };
}
