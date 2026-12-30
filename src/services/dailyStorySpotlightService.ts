import { StoryLanguageCode } from '../types/stories';
import { getLocalDateKey } from './dailyWisdomService';

const STORAGE_KEY = 'ewll_daily_story_spotlight_v1';
const CACHE_KEY = 'ewll_daily_story_cache_v1';
const DAY_MS = 24 * 60 * 60 * 1000;
const STORY_ROTATION_EPOCH_DAY = Math.floor(Date.UTC(2026, 11, 21) / DAY_MS);

export function getLocalDayNumber(date: Date = new Date()): number {
  return Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / DAY_MS);
}

export interface DailyStorySpotlightItem {
  storyCode: string;
  storyIndex: number; // 0-based index out of totalStories
  totalStories: number;
  categoryCode: string;
  language: StoryLanguageCode;
  languageLabel: string;
  heading: string;
  categoryName: string;
  categoryDescription: string;
  imageUrl: string;
  isRtl: boolean;
  nextLabel: string;
}

export interface DailyStorySpotlightState {
  unlockedDate: string | null;
  dismissedDate: string | null;
  lastReadDate: string | null;
}

export interface DailyStorySpotlightSnapshot {
  story: DailyStorySpotlightItem;
  dateKey: string;
  shouldShowBanner: boolean;
}

const LANG_SEQUENCE: { code: StoryLanguageCode; label: string; short: string }[] = [
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'ur', label: 'اردو', short: 'UR' },
  { code: 'rmu', label: 'Roman Urdu', short: 'RMU' },
];

const LIGHTWEIGHT_DEFAULT_STORY: DailyStorySpotlightItem = {
  storyCode: 'CS-001',
  storyIndex: 0,
  totalStories: 401,
  categoryCode: 'C-001',
  language: 'en',
  languageLabel: 'English',
  heading: "The Honest Woodcutter's Choice",
  categoryName: 'Moral Stories',
  categoryDescription: 'Timeless tales teaching honesty, kindness, hard work, and wise choices.',
  imageUrl: '',
  isRtl: false,
  nextLabel: 'CS-002 · UR',
};

function buildLightweightPlaceholder(date: Date = new Date()): DailyStorySpotlightItem {
  const totalStories = 401;
  const dayNum = getLocalDayNumber(date);
  const storyIndex = (((dayNum - STORY_ROTATION_EPOCH_DAY) % totalStories) + totalStories) % totalStories;
  const langIndex = (((dayNum - STORY_ROTATION_EPOCH_DAY) % LANG_SEQUENCE.length) + LANG_SEQUENCE.length) % LANG_SEQUENCE.length;
  const lang = LANG_SEQUENCE[langIndex];
  const nextIndex = (storyIndex + 1) % totalStories;
  const nextLang = LANG_SEQUENCE[(langIndex + 1) % LANG_SEQUENCE.length];
  const pad = (n: number) => String(n + 1).padStart(3, '0');

  return {
    ...LIGHTWEIGHT_DEFAULT_STORY,
    storyCode: `CS-${pad(storyIndex)}`,
    storyIndex,
    totalStories,
    language: lang.code,
    languageLabel: lang.label,
    isRtl: lang.code === 'ur',
    nextLabel: `CS-${pad(nextIndex)} · ${nextLang.short}`,
  };
}

async function loadSequentialFallbackStory(date: Date = new Date()): Promise<DailyStorySpotlightItem> {
  const { CHILDREN_STORIES_MASTER, CHILDREN_STORY_CATEGORIES } = await import('../data/childrenStoriesData');
  const totalStories = CHILDREN_STORIES_MASTER.length || 1;
  const dayNum = getLocalDayNumber(date);
  const storyIndex = (((dayNum - STORY_ROTATION_EPOCH_DAY) % totalStories) + totalStories) % totalStories;
  const langIndex = (((dayNum - STORY_ROTATION_EPOCH_DAY) % LANG_SEQUENCE.length) + LANG_SEQUENCE.length) % LANG_SEQUENCE.length;
  const lang = LANG_SEQUENCE[langIndex];
  const record = CHILDREN_STORIES_MASTER[storyIndex];
  if (!record) return buildLightweightPlaceholder(date);

  const cat = CHILDREN_STORY_CATEGORIES.find((c) => c.category_code === record.category_code);
  const nextIndex = (storyIndex + 1) % totalStories;
  const nextLang = LANG_SEQUENCE[(langIndex + 1) % LANG_SEQUENCE.length];
  const nextRecord = CHILDREN_STORIES_MASTER[nextIndex];
  const heading =
    lang.code === 'ur'
      ? record.languages.ur.title || record.topic
      : lang.code === 'rmu'
      ? record.languages.rmu.title || record.topic
      : record.languages.en.title || record.topic;
  const categoryName =
    lang.code === 'ur'
      ? cat?.category_name_ur || cat?.category_name || record.category_code
      : lang.code === 'rmu'
      ? cat?.category_name_rmu || cat?.category_name || record.category_code
      : cat?.category_name || record.category_code;
  const categoryDescription =
    lang.code === 'ur'
      ? cat?.category_description_ur || cat?.category_description || ''
      : lang.code === 'rmu'
      ? cat?.category_description_rmu || cat?.category_description || ''
      : cat?.category_description || '';

  return {
    storyCode: record.story_code,
    storyIndex,
    totalStories,
    categoryCode: record.category_code,
    language: lang.code,
    languageLabel: lang.label,
    heading,
    categoryName,
    categoryDescription,
    imageUrl: '',
    isRtl: lang.code === 'ur',
    nextLabel: `${nextRecord?.story_code || 'CS-001'} · ${nextLang.short}`,
  };
}

type StorySpotlightListener = (snapshot: DailyStorySpotlightSnapshot) => void;

class DailyStorySpotlightService {
  private state: DailyStorySpotlightState;
  private cachedDateKey: string | null = null;
  private cachedStory: DailyStorySpotlightItem | null = null;
  private inFlightDateKey: string | null = null;
  private lastKnownDateKey: string;
  private listeners: Set<StorySpotlightListener> = new Set();

  constructor() {
    this.state = this.loadState();
    this.lastKnownDateKey = getLocalDateKey();
    this.loadCachedStory();
  }

  private loadState(): DailyStorySpotlightState {
    if (typeof window === 'undefined') {
      return { unlockedDate: null, dismissedDate: null, lastReadDate: null };
    }
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          unlockedDate: parsed.unlockedDate || null,
          dismissedDate: parsed.dismissedDate || null,
          lastReadDate: parsed.lastReadDate || null,
        };
      }
    } catch {
      // Ignore storage parse errors
    }
    return { unlockedDate: null, dismissedDate: null, lastReadDate: null };
  }

  private loadCachedStory(): void {
    if (typeof window === 'undefined') return;
    try {
      const raw = localStorage.getItem(CACHE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      const today = getLocalDateKey();
      if (parsed?.dateKey === today && parsed?.story?.storyCode) {
        this.cachedDateKey = today;
        this.cachedStory = parsed.story as DailyStorySpotlightItem;
      }
    } catch {
      // Ignore cache parse errors
    }
  }

  private saveCachedStory(dateKey: string, story: DailyStorySpotlightItem): void {
    this.cachedDateKey = dateKey;
    this.cachedStory = story;
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify({ dateKey, story }));
    } catch {
      // Ignore storage quota errors
    }
  }

  private saveState(): void {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
    } catch {
      // Ignore storage quota errors
    }
    this.notify();
  }

  private ensureTodayLoaded(date: Date = new Date()): void {
    if (typeof window === 'undefined') return;
    const today = getLocalDateKey(date);
    if (this.cachedDateKey === today && this.cachedStory) return;
    if (this.inFlightDateKey === today) return;

    this.inFlightDateKey = today;
    const dayNum = getLocalDayNumber(date);
    fetch(`/api/stories/spotlight-today?day=${dayNum}`)
      .then((res) =>
        res.ok && (res.headers.get('content-type') || '').includes('application/json')
          ? res.json()
          : null
      )
      .then(async (data) => {
        if (data?.success && data.story?.storyCode) {
          this.saveCachedStory(today, data.story as DailyStorySpotlightItem);
          this.notify();
          return;
        }
        const fallback = await loadSequentialFallbackStory(date);
        this.saveCachedStory(today, fallback);
        this.notify();
      })
      .catch(async () => {
        try {
          const fallback = await loadSequentialFallbackStory(date);
          this.saveCachedStory(today, fallback);
          this.notify();
        } catch {
          // Keep lightweight default story gracefully
        }
      })
      .finally(() => {
        if (this.inFlightDateKey === today) {
          this.inFlightDateKey = null;
        }
      });
  }

  private notify(): void {
    const snap = this.getSnapshot();
    this.listeners.forEach((cb) => {
      try {
        cb(snap);
      } catch (e) {
        console.warn('DailyStorySpotlight listener error:', e);
      }
    });
  }

  public getSnapshot(): DailyStorySpotlightSnapshot {
    const now = new Date();
    const today = getLocalDateKey(now);
    const shouldShowBanner =
      this.state.unlockedDate === today &&
      this.state.dismissedDate !== today &&
      this.state.lastReadDate !== today;

    // Fetch today's tiny <1KB spotlight payload only when actually unlocked/needed
    if (shouldShowBanner && this.cachedDateKey !== today) {
      this.ensureTodayLoaded(now);
    }

    const story =
      this.cachedDateKey === today && this.cachedStory
        ? this.cachedStory
        : buildLightweightPlaceholder(now);

    return {
      story,
      dateKey: today,
      shouldShowBanner,
    };
  }

  public subscribe(listener: StorySpotlightListener): () => void {
    this.listeners.add(listener);
    listener(this.getSnapshot());
    return () => this.listeners.delete(listener);
  }

  /**
   * Unlocks today's Story Spotlight popup right after the user closes Daily Wisdom.
   * Won't re-open if the user already dismissed or read today's Story Spotlight.
   */
  public triggerAfterWisdomDismiss(): void {
    const today = getLocalDateKey();
    if (this.state.dismissedDate === today || this.state.lastReadDate === today) {
      return;
    }
    this.state = {
      ...this.state,
      unlockedDate: today,
    };
    this.ensureTodayLoaded(new Date());
    this.saveState();
  }

  public dismissBanner(): void {
    const today = getLocalDateKey();
    this.state = {
      ...this.state,
      dismissedDate: today,
    };
    this.saveState();
  }

  public markAsRead(): void {
    const today = getLocalDateKey();
    this.state = {
      ...this.state,
      lastReadDate: today,
      dismissedDate: today,
    };
    this.saveState();
  }

  /**
   * Checks if the 24-hour local calendar day rolled over while the app stayed open.
   */
  public checkDayRollover(): void {
    const today = getLocalDateKey();
    if (today !== this.lastKnownDateKey) {
      this.lastKnownDateKey = today;
      this.cachedDateKey = null;
      this.cachedStory = null;
      this.notify();
    }
  }
}

export const dailyStorySpotlightService = new DailyStorySpotlightService();
