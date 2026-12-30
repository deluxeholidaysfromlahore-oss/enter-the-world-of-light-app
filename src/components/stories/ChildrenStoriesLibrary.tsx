import React, { useState, useMemo, useEffect, useRef, UIEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Heart,
  Search,
  ShieldCheck,
  AlertTriangle,
  Loader2,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import { ContentItem } from '../../types';
import {
  StoryCategoryRecord,
  StoryLanguageCode,
  StoryRecord,
  CopyrightScanResult,
} from '../../types/stories';
import {
  CHILDREN_STORY_CATEGORIES,
  CHILDREN_STORIES_MASTER,
  areStoryBodiesLoaded,
  loadAllStoryBodies,
  subscribeStoryBodies,
} from '../../data/childrenStoriesData';
import {
  readingProgressService,
  ReadingProgressItem,
} from '../../services/readingProgressService';
import {
  buildStorySearchIndex,
  expandStorySearchQuery,
  matchesStoryExpandedSearch,
  scoreCategoryExpandedSearch,
  scoreStoryExpandedSearch,
} from '../../utils/storySearch';
import { STORY_CHARACTER_IMAGES } from '../../data/storyCharacterImages';
import { STORY_CATEGORY_ICONS } from '../../data/storyCategoryIcons';
import { getCurrentUserIdToken } from '../../services/firebase';

interface ChildrenStoriesLibraryProps {
  onFavorite?: (item: ContentItem) => void;
  favorites?: Record<string, boolean>;
  isAdmin?: boolean;
  ownerEmail?: string;
  initialCategoryCode?: string | null;
  initialStoryCode?: string | null;
  initialLanguage?: StoryLanguageCode | null;
  onRouteChange?: (categoryCode: string | null, storyCode: string | null) => void;
  embeddedInKidsMode?: boolean;
  onStoryReadReward?: () => void;
}

const LANGUAGE_OPTIONS: Array<{
  code: StoryLanguageCode;
  shortLabel: string;
  nativeLabel: string;
}> = [
  { code: 'en', shortLabel: 'EN', nativeLabel: 'EN · English' },
  { code: 'ur', shortLabel: 'URDU', nativeLabel: 'اردو' },
  { code: 'rmu', shortLabel: 'ROMAN', nativeLabel: 'ROMAN Urdu' },
];

export const ChildrenStoriesLibrary: React.FC<ChildrenStoriesLibraryProps> = ({
  onFavorite,
  favorites = {},
  isAdmin = false,
  ownerEmail,
  initialCategoryCode = null,
  initialStoryCode = null,
  initialLanguage = null,
  onRouteChange,
  embeddedInKidsMode = false,
  onStoryReadReward,
}) => {
  // Navigation state: Category Grid (C-001..C-063) -> Category Headings -> Story Detail (CS-001..CS-401)
  const resolvedInitialStory = initialStoryCode
    ? CHILDREN_STORIES_MASTER.find(
        (s) => s.story_code.toUpperCase() === initialStoryCode.toUpperCase()
      ) || null
    : null;
  const resolvedInitialCategory = resolvedInitialStory
    ? resolvedInitialStory.category_code
    : initialCategoryCode
    ? CHILDREN_STORY_CATEGORIES.find(
        (c) => c.category_code.toUpperCase() === initialCategoryCode.toUpperCase()
      )?.category_code || null
    : null;

  const [selectedCategoryCode, setSelectedCategoryCode] = useState<string | null>(
    resolvedInitialCategory
  );
  const [selectedStoryCode, setSelectedStoryCode] = useState<string | null>(
    resolvedInitialStory?.story_code || null
  );

  // Selected reading/browsing language (en | ur | rmu)
  const [selectedLanguage, setSelectedLanguage] = useState<StoryLanguageCode>(
    initialLanguage || 'en'
  );

  // Search filter
  const [searchQuery, setSearchQuery] = useState('');

  // Reader UI controls
  const [fontSize, setFontSize] = useState<'normal' | 'large' | 'huge'>('normal');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [readingProgressMap, setReadingProgressMap] = useState<
    Record<string, ReadingProgressItem>
  >(() => readingProgressService.getAllItems());
  const [liveScrollProgress, setLiveScrollProgress] = useState<number>(0);
  const [celebrateMsg, setCelebrateMsg] = useState<string | null>(null);
  const storyBodyRef = useRef<HTMLDivElement>(null);

  // Owner-only Copyright & Copy-Claim Scanner state (never shown to public)
  const [scanMap, setScanMap] = useState<Record<string, CopyrightScanResult>>({});
  const [isScanning, setIsScanning] = useState(false);
  const [scanFeedback, setScanFeedback] = useState<string | null>(null);
  const [storiesVersion, setStoriesVersion] = useState<number>(() =>
    areStoryBodiesLoaded() ? 1 : 0
  );
  const [isLoadingStoryBodies, setIsLoadingStoryBodies] = useState<boolean>(
    () => !areStoryBodiesLoaded()
  );

  useEffect(() => {
    if (areStoryBodiesLoaded()) {
      setIsLoadingStoryBodies(false);
      return;
    }
    let cancelled = false;
    const unsub = subscribeStoryBodies(() => {
      if (!cancelled) {
        setStoriesVersion((v) => v + 1);
        setIsLoadingStoryBodies(false);
      }
    });
    loadAllStoryBodies()
      .then(() => {
        if (!cancelled) {
          setStoriesVersion((v) => v + 1);
          setIsLoadingStoryBodies(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setIsLoadingStoryBodies(false);
        }
      });
    return () => {
      cancelled = true;
      unsub();
    };
  }, []);

  const getOwnerAuthHeaders = async (): Promise<Record<string, string>> => {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };
    const token = await getCurrentUserIdToken();
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
    return headers;
  };

  // Subscribe to reading progress updates
  useEffect(() => {
    const unsub = readingProgressService.subscribe((items) => {
      setReadingProgressMap(items);
    });
    return () => {
      unsub();
    };
  }, []);

  // Load saved copyright scan records only for verified owner
  useEffect(() => {
    if (!isAdmin) return;
    let cancelled = false;
    getOwnerAuthHeaders()
      .then((headers) => fetch('/api/stories/copyright-status', { headers }))
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && data?.success && data.scans) {
          setScanMap(data.scans);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [isAdmin, ownerEmail]);

  // Sync external deep-link route changes (e.g. popstate / search modal / daily story popup / tab reset)
  useEffect(() => {
    if (initialLanguage) {
      setSelectedLanguage(initialLanguage);
    }
    if (initialStoryCode) {
      const found = CHILDREN_STORIES_MASTER.find(
        (s) => s.story_code.toUpperCase() === initialStoryCode.toUpperCase()
      );
      if (found) {
        setSelectedCategoryCode(found.category_code);
        setSelectedStoryCode(found.story_code);
        return;
      }
    }
    if (initialCategoryCode) {
      const foundCat = CHILDREN_STORY_CATEGORIES.find(
        (c) => c.category_code.toUpperCase() === initialCategoryCode.toUpperCase()
      );
      if (foundCat) {
        setSelectedCategoryCode(foundCat.category_code);
        setSelectedStoryCode(null);
        return;
      }
    }
    if (initialStoryCode === null && initialCategoryCode === null) {
      setSelectedCategoryCode(null);
      setSelectedStoryCode(null);
    }
  }, [initialCategoryCode, initialStoryCode, initialLanguage]);

  const storiesByCategory = useMemo(() => {
    const map = new Map<string, StoryRecord[]>();
    for (const story of CHILDREN_STORIES_MASTER) {
      const arr = map.get(story.category_code);
      if (arr) {
        arr.push(story);
      } else {
        map.set(story.category_code, [story]);
      }
    }
    return map;
  }, [storiesVersion]);

  const expandedSearch = useMemo(
    () => expandStorySearchQuery(searchQuery),
    [searchQuery]
  );

  // Build heavy concatenated lowercase full-text search indexes only when searching
  const indexedStories = useMemo(() => {
    if (!expandedSearch.normalizedQuery) return [];
    return CHILDREN_STORIES_MASTER.map((s) => buildStorySearchIndex(s));
  }, [expandedSearch.normalizedQuery, storiesVersion]);

  const indexedByCategory = useMemo(() => {
    const map = new Map<string, typeof indexedStories>();
    for (const item of indexedStories) {
      const arr = map.get(item.story.category_code);
      if (arr) {
        arr.push(item);
      } else {
        map.set(item.story.category_code, [item]);
      }
    }
    return map;
  }, [indexedStories]);

  const selectedCategory: StoryCategoryRecord | null = useMemo(() => {
    if (!selectedCategoryCode) return null;
    return (
      CHILDREN_STORY_CATEGORIES.find(
        (c) => c.category_code === selectedCategoryCode
      ) || null
    );
  }, [selectedCategoryCode]);

  const categoryStories: StoryRecord[] = useMemo(() => {
    if (!selectedCategoryCode) return [];
    if (!expandedSearch.normalizedQuery) {
      return [...(storiesByCategory.get(selectedCategoryCode) || [])].sort(
        (a, b) => a.story_number_in_category - b.story_number_in_category
      );
    }
    const list = indexedByCategory.get(selectedCategoryCode) || [];
    return list
      .filter((indexed) => matchesStoryExpandedSearch(indexed, expandedSearch))
      .map((indexed) => indexed.story)
      .sort((a, b) => a.story_number_in_category - b.story_number_in_category);
  }, [selectedCategoryCode, storiesByCategory, indexedByCategory, expandedSearch]);

  const selectedStory: StoryRecord | null = useMemo(() => {
    if (!selectedStoryCode) return null;
    return (
      CHILDREN_STORIES_MASTER.find((s) => s.story_code === selectedStoryCode) ||
      null
    );
  }, [selectedStoryCode, storiesVersion]);

  const toContentItem = (story: StoryRecord): ContentItem => ({
    id: story.story_code,
    title: story.languages.en.title,
    titleUrdu: story.languages.ur.title,
    category: story.category_name,
    description: story.languages.en.story || story.topic,
    descriptionUrdu: story.languages.ur.story || story.languages.ur.title,
    author: 'Children Story Library',
    readTime: `${story.reading_time_minutes} min read`,
    tags: [story.category_name, story.story_code],
    gradient: 'from-sky-600 to-indigo-800',
    contentBody: story.languages.en.story,
    contentBodyUrdu: story.languages.ur.story,
  });

  // Reset scroll progress when opening or switching stories/languages
  useEffect(() => {
    setCelebrateMsg(null);
    if (!selectedStory) {
      setLiveScrollProgress(0);
      return;
    }
    const existing = readingProgressMap[selectedStory.story_code];
    setLiveScrollProgress(existing?.isRead ? 100 : existing?.scrollProgress || 0);

    if (storyBodyRef.current) {
      storyBodyRef.current.scrollTop = 0;
    }
    const timer = setTimeout(() => {
      const el = storyBodyRef.current;
      const hasBody =
        selectedStory.languages[selectedLanguage].story.trim().length > 0;
      if (el && hasBody && el.scrollHeight <= el.clientHeight + 16) {
        setLiveScrollProgress(100);
        readingProgressService.updateScrollProgress(
          toContentItem(selectedStory),
          100
        );
      }
    }, 80);
    return () => clearTimeout(timer);
  }, [selectedStoryCode, selectedLanguage]);

  const handleStoryBodyScroll = (e: UIEvent<HTMLDivElement>) => {
    if (!selectedStory) return;
    const hasBody =
      selectedStory.languages[selectedLanguage].story.trim().length > 0;
    if (!hasBody) return;

    const target = e.currentTarget;
    const maxScroll = target.scrollHeight - target.clientHeight;
    const pct =
      maxScroll <= 0
        ? 100
        : Math.min(100, Math.max(0, Math.round((target.scrollTop / maxScroll) * 100)));
    setLiveScrollProgress(pct);
    readingProgressService.updateScrollProgress(toContentItem(selectedStory), pct);
  };

  const handleToggleReadStatus = async (story: StoryRecord) => {
    const isCurrentlyRead = Boolean(readingProgressMap[story.story_code]?.isRead);
    const nextRead = !isCurrentlyRead;
    const result = await readingProgressService.setReadStatus(
      toContentItem(story),
      nextRead,
      liveScrollProgress
    );
    if (result.isRead) {
      setLiveScrollProgress(100);
      if (result.xpAwarded > 0) {
        onStoryReadReward?.();
      }
      setCelebrateMsg(
        result.xpAwarded > 0
          ? `Story completed! +${result.xpAwarded} XP earned`
          : 'Story marked as Read ✓'
      );
      setTimeout(() => setCelebrateMsg(null), 3000);
    }
  };

  // Previous / Next story inside current category
  const { prevStory, nextStory } = useMemo(() => {
    if (!selectedStory) return { prevStory: null, nextStory: null };
    const list = CHILDREN_STORIES_MASTER.filter(
      (s) => s.category_code === selectedStory.category_code
    ).sort((a, b) => a.story_number_in_category - b.story_number_in_category);
    const idx = list.findIndex((s) => s.story_code === selectedStory.story_code);
    return {
      prevStory: idx > 0 ? list[idx - 1] : null,
      nextStory: idx >= 0 && idx < list.length - 1 ? list[idx + 1] : null,
    };
  }, [selectedStory, storiesVersion]);

  // Filtered categories & quick-matched headings when searching (with semantic synonym clusters & relevance ranking)
  const filteredCategories = useMemo(() => {
    if (!expandedSearch.normalizedQuery) {
      return CHILDREN_STORY_CATEGORIES.filter((cat) => {
        const list = storiesByCategory.get(cat.category_code);
        return Boolean(list && list.length > 0);
      });
    }
    return CHILDREN_STORY_CATEGORIES
      .map((cat) => {
        const catIndexed = indexedByCategory.get(cat.category_code) || [];
        if (catIndexed.length === 0) return null;
        const score = scoreCategoryExpandedSearch(cat, catIndexed, expandedSearch);
        return score > 0 ? { cat, score } : null;
      })
      .filter((entry): entry is { cat: StoryCategoryRecord; score: number } => Boolean(entry))
      .sort((a, b) => b.score - a.score || a.cat.category_order - b.cat.category_order)
      .map((entry) => entry.cat);
  }, [storiesByCategory, indexedByCategory, expandedSearch]);

  const allMatchedStoriesFromSearch = useMemo(() => {
    if (!expandedSearch.normalizedQuery || expandedSearch.normalizedQuery.length < 2) {
      return [];
    }
    return indexedStories
      .map((indexed) => ({
        story: indexed.story,
        score: scoreStoryExpandedSearch(indexed, expandedSearch),
      }))
      .filter((entry) => entry.score > 0)
      .sort((a, b) => b.score - a.score)
      .map((entry) => entry.story);
  }, [indexedStories, expandedSearch]);

  const matchedStoriesFromSearch = useMemo(
    () => allMatchedStoriesFromSearch.slice(0, 24),
    [allMatchedStoriesFromSearch]
  );

  // Helpers for displaying category name & description in selected language
  const getCategoryTitle = (cat: StoryCategoryRecord, lang: StoryLanguageCode) => {
    if (lang === 'ur') return cat.category_name_ur;
    if (lang === 'rmu') return cat.category_name_rmu;
    return cat.category_name;
  };

  const getCategoryDescription = (
    cat: StoryCategoryRecord,
    lang: StoryLanguageCode
  ) => {
    if (lang === 'ur') return cat.category_description_ur;
    if (lang === 'rmu') return cat.category_description_rmu;
    return cat.category_description;
  };

  const pushStoryHistoryUrl = (categoryCode: string | null, storyCode: string | null) => {
    if (embeddedInKidsMode) {
      onRouteChange?.(categoryCode, storyCode);
      return;
    }
    try {
      const targetUrl = storyCode
        ? `/stories/${storyCode}`
        : categoryCode
        ? `/stories/category/${categoryCode}`
        : '/stories';
      if (window.location.pathname !== targetUrl) {
        window.history.pushState(null, '', targetUrl);
      }
    } catch {}
    onRouteChange?.(categoryCode, storyCode);
  };

  const handleOpenCategory = (categoryCode: string) => {
    setSelectedCategoryCode(categoryCode);
    setSelectedStoryCode(null);
    pushStoryHistoryUrl(categoryCode, null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenStory = (story: StoryRecord) => {
    setSelectedCategoryCode(story.category_code);
    setSelectedStoryCode(story.story_code);
    pushStoryHistoryUrl(story.category_code, story.story_code);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToCategories = () => {
    setSelectedCategoryCode(null);
    setSelectedStoryCode(null);
    setScanFeedback(null);
    pushStoryHistoryUrl(null, null);
  };

  const handleBackToHeadings = () => {
    setSelectedStoryCode(null);
    setScanFeedback(null);
    pushStoryHistoryUrl(selectedCategoryCode, null);
  };

  const handleCopyStory = (story: StoryRecord) => {
    const langBlock = story.languages[selectedLanguage];
    const moralPrefix =
      selectedLanguage === 'ur'
        ? 'سبق'
        : selectedLanguage === 'rmu'
        ? 'Sabaq'
        : 'Moral of the Story';

    const text = [
      langBlock.title,
      '',
      langBlock.story || '(Story content pending)',
      langBlock.moral ? `\n${moralPrefix}: ${langBlock.moral}` : '',
    ]
      .filter((line) => line !== undefined)
      .join('\n');

    navigator.clipboard?.writeText(text);
    setCopiedCode(story.story_code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  // Owner-only scan trigger
  const handleRunCopyrightScan = async (
    scope: 'story' | 'category' | 'all',
    storyCode?: string,
    categoryCode?: string
  ) => {
    if (!isAdmin) return;
    setIsScanning(true);
    setScanFeedback(null);
    try {
      const targetStory = storyCode
        ? CHILDREN_STORIES_MASTER.find((s) => s.story_code === storyCode)
        : undefined;

      const headers = await getOwnerAuthHeaders();
      const res = await fetch('/api/stories/copyright-scan', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          scope,
          storyCode,
          categoryCode,
          autoSaveTick: true,
          customStory: targetStory
            ? {
                story_code: targetStory.story_code,
                category_code: targetStory.category_code,
                topic: targetStory.topic,
                en_title: targetStory.languages.en.title,
                en_story: targetStory.languages.en.story,
                en_moral: targetStory.languages.en.moral,
                ur_title: targetStory.languages.ur.title,
                ur_story: targetStory.languages.ur.story,
                ur_moral: targetStory.languages.ur.moral,
                rmu_title: targetStory.languages.rmu.title,
                rmu_story: targetStory.languages.rmu.story,
                rmu_moral: targetStory.languages.rmu.moral,
              }
            : undefined,
        }),
      });
      const data = await res.json();
      if (res.ok && data?.success && data.scans) {
        setScanMap(data.scans);
        setScanFeedback(
          `Scanned ${data.scannedCount} record(s) · ${data.safeTickedCount} Safe Tick(s) saved${
            data.flaggedCount > 0 ? ` · ${data.flaggedCount} flagged` : ''
          }`
        );
      } else {
        setScanFeedback(data?.error || 'Scan could not complete');
      }
    } catch {
      setScanFeedback('Network error while scanning');
    } finally {
      setIsScanning(false);
    }
  };

  const handleToggleSafeTick = async (storyCode: string, nextValue: boolean) => {
    if (!isAdmin) return;
    try {
      const headers = await getOwnerAuthHeaders();
      const res = await fetch('/api/stories/copyright-save-tick', {
        method: 'POST',
        headers,
        body: JSON.stringify({ storyCode, safeTickSaved: nextValue }),
      });
      const data = await res.json();
      if (res.ok && data?.success && data.scans) {
        setScanMap(data.scans);
      }
    } catch {
      // ignore
    }
  };

  const safeTickedTotal = useMemo(
    () => Object.values(scanMap).filter((s) => s.safeTickSaved).length,
    [scanMap]
  );

  const totalReadStories = useMemo(
    () =>
      CHILDREN_STORIES_MASTER.filter((s) =>
        Boolean(readingProgressMap[s.story_code]?.isRead)
      ).length,
    [readingProgressMap]
  );

  // Reusable Language Switcher Bar (EN | اردو | ROMAN)
  const renderLanguageBar = (compact = false) => (
    <div
      role="tablist"
      aria-label="Story Language Switcher"
      className={`inline-flex items-center gap-1 p-1 bg-slate-100 rounded-xl border border-slate-200/80 ${
        compact ? '' : 'w-full sm:w-auto'
      }`}
    >
      {LANGUAGE_OPTIONS.map((lang) => {
        const isActive = selectedLanguage === lang.code;
        return (
          <button
            key={lang.code}
            role="tab"
            aria-selected={isActive}
            onClick={() => setSelectedLanguage(lang.code)}
            className={`flex-1 sm:flex-initial px-4 py-2 min-h-[40px] rounded-lg text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
              isActive
                ? 'bg-sky-600 text-white shadow-xs'
                : 'text-slate-700 hover:bg-white/70 hover:text-slate-900'
            }`}
          >
            <span
              className={
                lang.code === 'ur' ? 'font-urdu text-base leading-none py-0.5' : ''
              }
            >
              {lang.nativeLabel}
            </span>
          </button>
        );
      })}
    </div>
  );

  // ============================================================================
  // LEVEL 3: STORY DETAIL / READING VIEW (Language-Specific + Reading Progress)
  // ============================================================================
  if (selectedStory && selectedCategory) {
    const langContent = selectedStory.languages[selectedLanguage];
    const isUrdu = langContent.dir === 'rtl' || selectedLanguage === 'ur';
    const isFav = Boolean(favorites[selectedStory.story_code]);
    const hasStoryBody = langContent.story.trim().length > 0;
    const scanResult = scanMap[selectedStory.story_code];
    const storyProgress = readingProgressMap[selectedStory.story_code];
    const isRead = Boolean(storyProgress?.isRead);
    const displayProgress = isRead ? 100 : liveScrollProgress;

    const bodySizeClass =
      fontSize === 'huge'
        ? isUrdu
          ? 'text-2xl sm:text-3xl leading-[2.5]'
          : 'text-lg sm:text-xl leading-relaxed'
        : fontSize === 'large'
        ? isUrdu
          ? 'text-xl sm:text-2xl leading-[2.4]'
          : 'text-base sm:text-lg leading-relaxed'
        : isUrdu
        ? 'text-lg sm:text-xl leading-[2.3]'
        : 'text-[15px] sm:text-base leading-relaxed';

    const pendingMessages: Record<
      StoryLanguageCode,
      { heading: string; body: string; moralLabel: string }
    > = {
      en: {
        heading: 'English Story Ready for Publishing',
        body: 'This topic heading is registered under strict code ' +
          langContent.lang_code +
          '. Once the 180–220 word English JSON batch is imported, the full story and moral lesson will display right here.',
        moralLabel: 'Moral of the Story',
      },
      ur: {
        heading: 'اردو کہانی شامل کرنے کے لیے تیار ہے',
        body:
          'یہ عنوان کوڈ ' +
          langContent.lang_code +
          ' کے تحت محفوظ کر دیا گیا ہے۔ جیسے ہی ۱۸۰ سے ۲۲۰ الفاظ پر مشتمل اردو کہانی کا بیچ شامل ہوگا، مکمل کہانی اور سبق یہاں ظاہر ہو جائیں گے۔',
        moralLabel: 'سبق',
      },
      rmu: {
        heading: 'Roman Urdu Kahani Shamil Hone Ke Liye Tayyar Hai',
        body:
          'Yeh unwan code ' +
          langContent.lang_code +
          ' ke tehat mehfooz kar diya gaya hai. Jaise hi 180 se 220 alfaaz ka Roman Urdu JSON batch import hoga, mukammal kahani aur sabaq yahan nazar aayenge.',
        moralLabel: 'Sabaq',
      },
    };

    return (
      <div className="space-y-6">
        {/* Top Navigation + Language Switcher (EN | اردو | ROMAN) */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={handleBackToHeadings}
              className="px-3.5 py-2 min-h-[42px] rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs sm:text-sm font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>
                Back to {selectedCategory.category_code} · {selectedCategory.category_name}
              </span>
            </button>
            <div className="hidden md:flex items-center gap-2 text-xs text-slate-500 truncate">
              <span className="font-mono font-bold text-slate-800">
                {selectedStory.story_code}
              </span>
              <span aria-hidden="true">·</span>
              <span>{selectedStory.reading_time_minutes} min read</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between sm:justify-end gap-3">
            {renderLanguageBar(true)}
          </div>
        </div>

        {/* Reading Canvas */}
        <article className="bg-white rounded-3xl border border-slate-200/90 shadow-xs overflow-hidden">
          {/* Live Reading Progress Bar */}
          <div
            role="progressbar"
            aria-valuenow={displayProgress}
            aria-valuemin={0}
            aria-valuemax={100}
            className="h-1.5 bg-slate-100 w-full"
          >
            <div
              className={`h-full transition-all duration-200 ${
                isRead ? 'bg-emerald-500' : 'bg-sky-600'
              }`}
              style={{ width: `${displayProgress}%` }}
            />
          </div>

          {/* Story Toolbar */}
          <div className="px-5 sm:px-8 py-4 border-b border-slate-100 bg-slate-50/60 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs text-slate-600 font-medium">
              <span className="font-bold text-sky-700">
                {getCategoryTitle(selectedCategory, selectedLanguage)}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">
                {langContent.lang_code}
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                {selectedStory.reading_time_minutes} min read
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums font-semibold text-slate-700">
                {isRead ? '✓ Read' : `${displayProgress}% read`}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {/* Mark as Read / Completed Button */}
              {hasStoryBody && (
                <button
                  onClick={() => handleToggleReadStatus(selectedStory)}
                  className={`px-3 py-2 min-h-[40px] rounded-xl border text-xs font-bold flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors ${
                    isRead
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <CheckCircle2
                    className={`w-4 h-4 ${
                      isRead ? 'text-emerald-600' : 'text-slate-400'
                    }`}
                  />
                  <span>{isRead ? 'Read ✓' : 'Mark Read'}</span>
                </button>
              )}

              {/* Font Size Switcher */}
              <div className="flex items-center bg-white border border-slate-200 rounded-xl p-0.5">
                {(['normal', 'large', 'huge'] as const).map((sz, i) => (
                  <button
                    key={sz}
                    onClick={() => setFontSize(sz)}
                    title={`Text size: ${sz}`}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                      fontSize === sz
                        ? 'bg-sky-600 text-white'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {i === 0 ? 'A-' : i === 1 ? 'A' : 'A+'}
                  </button>
                ))}
              </div>

              {onFavorite && (
                <button
                  onClick={() => onFavorite(toContentItem(selectedStory))}
                  className={`p-2.5 min-h-[40px] min-w-[40px] rounded-xl border transition-colors cursor-pointer flex items-center justify-center ${
                    isFav
                      ? 'bg-rose-50 border-rose-200 text-rose-600'
                      : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                  title={isFav ? 'Remove from Favorites' : 'Save to Favorites'}
                >
                  <Heart className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} />
                </button>
              )}

              <button
                onClick={() => handleCopyStory(selectedStory)}
                className="px-3 py-2 min-h-[40px] rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-bold flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors"
              >
                {copiedCode === selectedStory.story_code ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-600" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span className="hidden sm:inline">Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {celebrateMsg && (
            <div className="px-6 py-2 bg-emerald-50 border-b border-emerald-200 text-emerald-800 text-xs font-bold flex items-center justify-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{celebrateMsg}</span>
            </div>
          )}

          {/* Story Content Body (Strictly matches selected language & direction) */}
          <div
            ref={storyBodyRef}
            onScroll={handleStoryBodyScroll}
            dir={langContent.dir}
            className={`px-5 sm:px-10 py-6 sm:py-8 max-w-3xl mx-auto ${
              isUrdu ? 'text-right' : 'text-left'
            }`}
          >
            <p className="text-xs font-mono font-semibold text-slate-400 mb-2" dir="ltr">
              {selectedStory.category_code} · {selectedStory.story_code} ·{' '}
              {langContent.lang_code}
            </p>

            <h1
              className={`font-extrabold text-slate-900 mb-5 ${
                isUrdu
                  ? 'font-urdu text-3xl sm:text-4xl leading-[2.2]'
                  : 'text-2xl sm:text-3xl leading-snug'
              }`}
            >
              {langContent.title}
            </h1>

            {STORY_CHARACTER_IMAGES[selectedStory.story_code] && (
              <figure className="mb-6 mx-auto max-w-[360px] sm:max-w-[420px] overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-100 shadow-sm">
                <img
                  src={STORY_CHARACTER_IMAGES[selectedStory.story_code]}
                  alt={langContent.title}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full aspect-[4/3] object-cover block"
                />
              </figure>
            )}

            <div className="border-t border-slate-100 pt-5">
              {hasStoryBody ? (
                <div className="space-y-6">
                  <div
                    className={`whitespace-pre-line text-slate-800 ${
                      isUrdu ? 'font-urdu' : ''
                    } ${bodySizeClass}`}
                  >
                    {langContent.story}
                  </div>

                  {langContent.moral && (
                    <div className="mt-8 pt-6 border-t border-slate-200/80 bg-amber-50/60 rounded-2xl p-5 sm:p-6">
                      <p
                        className={`text-xs font-extrabold uppercase tracking-wider text-amber-800 mb-1.5 ${
                          isUrdu ? 'font-urdu text-base tracking-normal' : ''
                        }`}
                      >
                        {pendingMessages[selectedLanguage].moralLabel}
                      </p>
                      <p
                        className={`font-semibold text-slate-900 ${
                          isUrdu
                            ? 'font-urdu text-xl leading-[2.2]'
                            : 'text-base sm:text-lg'
                        }`}
                      >
                        {langContent.moral}
                      </p>
                    </div>
                  )}
                </div>
              ) : isLoadingStoryBodies ? (
                <div className="rounded-2xl border border-sky-100 bg-sky-50/60 p-6 sm:p-8 flex items-center justify-center gap-3 text-sky-700">
                  <Loader2 className="w-5 h-5 animate-spin shrink-0" />
                  <span className="text-sm font-semibold">
                    {isUrdu ? 'کہانی لوڈ ہو رہی ہے...' : 'Loading story text...'}
                  </span>
                </div>
              ) : (
                <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-6 sm:p-8 space-y-3">
                  <div className="flex items-center gap-2.5 text-sky-700 font-bold text-sm sm:text-base">
                    <BookOpen className="w-5 h-5 shrink-0" />
                    <span className={isUrdu ? 'font-urdu text-xl' : ''}>
                      {pendingMessages[selectedLanguage].heading}
                    </span>
                  </div>
                  <p
                    className={`text-slate-600 ${
                      isUrdu
                        ? 'font-urdu text-lg sm:text-xl leading-[2.2]'
                        : 'text-sm sm:text-base leading-relaxed'
                    }`}
                  >
                    {pendingMessages[selectedLanguage].body}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Previous / Next Story Footer */}
          <div className="px-5 sm:px-8 py-4 border-t border-slate-100 bg-slate-50/70 flex items-center justify-between gap-3">
            <button
              disabled={!prevStory}
              onClick={() => prevStory && handleOpenStory(prevStory)}
              className={`px-4 py-2.5 min-h-[42px] rounded-xl text-xs sm:text-sm font-bold flex items-center gap-1.5 whitespace-nowrap transition-colors ${
                prevStory
                  ? 'bg-white border border-slate-200 text-slate-800 hover:bg-slate-100 cursor-pointer'
                  : 'bg-slate-100 text-slate-400 cursor-not-allowed'
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous Story</span>
            </button>

            <button
              disabled={!nextStory}
              onClick={() => nextStory && handleOpenStory(nextStory)}
              className={`px-4 py-2.5 min-h-[42px] rounded-xl text-xs sm:text-sm font-bold flex items-center gap-1.5 whitespace-nowrap transition-colors ${
                nextStory
                  ? 'bg-sky-600 text-white hover:bg-sky-700 cursor-pointer shadow-xs'
                  : 'bg-slate-100 text-slate-400 cursor-not-allowed'
              }`}
            >
              <span>Next Story</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </article>

        {/* OWNER-ONLY COPYRIGHT & COPY-CLAIM SCANNER (HIDDEN FROM PUBLIC) */}
        {isAdmin && (
          <section className="bg-slate-900 text-slate-100 rounded-3xl border border-slate-800 p-5 sm:p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Owner Private Verification · Hidden From Public</span>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-white">
                  Copyright &amp; Copy-Claim Scanner ({selectedStory.story_code})
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() =>
                    handleRunCopyrightScan(
                      'story',
                      selectedStory.story_code,
                      selectedStory.category_code
                    )
                  }
                  disabled={isScanning}
                  className="px-4 py-2 min-h-[40px] rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs sm:text-sm font-extrabold flex items-center gap-2 whitespace-nowrap cursor-pointer disabled:opacity-60 transition-colors"
                >
                  {isScanning ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <ShieldCheck className="w-4 h-4" />
                  )}
                  <span>Scan Copyright &amp; Copy-Claim</span>
                </button>

                {scanResult && (
                  <button
                    onClick={() =>
                      handleToggleSafeTick(
                        selectedStory.story_code,
                        !scanResult.safeTickSaved
                      )
                    }
                    className={`px-3.5 py-2 min-h-[40px] rounded-xl text-xs font-bold flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors ${
                      scanResult.safeTickSaved
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>
                      {scanResult.safeTickSaved ? 'Safe Tick Saved ✓' : 'Save Safe Tick'}
                    </span>
                  </button>
                )}
              </div>
            </div>

            {scanFeedback && (
              <p className="text-xs text-sky-300 font-medium">{scanFeedback}</p>
            )}

            {scanResult ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2 border-t border-slate-800 text-xs">
                <div className="bg-slate-800/70 rounded-xl p-3 space-y-1">
                  <span className="text-slate-400 block">Trademark / Franchise</span>
                  <span
                    className={`font-bold flex items-center gap-1.5 ${
                      scanResult.checks.franchiseAndTrademarkClean
                        ? 'text-emerald-400'
                        : 'text-rose-400'
                    }`}
                  >
                    {scanResult.checks.franchiseAndTrademarkClean ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Clean (0 Hits)
                      </>
                    ) : (
                      <>
                        <AlertTriangle className="w-3.5 h-3.5" />
                        {scanResult.checks.franchiseHits.join(', ')}
                      </>
                    )}
                  </span>
                </div>

                <div className="bg-slate-800/70 rounded-xl p-3 space-y-1">
                  <span className="text-slate-400 block">Internal Copy Overlap</span>
                  <span
                    className={`font-bold flex items-center gap-1.5 ${
                      scanResult.checks.internalDuplicateFree
                        ? 'text-emerald-400'
                        : 'text-amber-400'
                    }`}
                  >
                    {scanResult.checks.internalDuplicateFree
                      ? 'Unique (0% Overlap)'
                      : `${scanResult.checks.overlapMatches.length} Match(es)`}
                  </span>
                </div>

                <div className="bg-slate-800/70 rounded-xl p-3 space-y-1">
                  <span className="text-slate-400 block">Word Count (180–220)</span>
                  <span className="font-mono font-bold text-slate-200 tabular-nums">
                    EN:{scanResult.checks.wordCounts.en} · UR:
                    {scanResult.checks.wordCounts.ur} · RMU:
                    {scanResult.checks.wordCounts.rmu}
                  </span>
                </div>

                <div className="bg-slate-800/70 rounded-xl p-3 space-y-1">
                  <span className="text-slate-400 block">External Web Check</span>
                  <span className="font-semibold text-amber-300">
                    {scanResult.checks.externalSimilarityStatus}
                  </span>
                </div>
              </div>
            ) : (
              <p className="text-xs text-slate-400">
                Not scanned yet. Click &ldquo;Scan Copyright &amp; Copy-Claim&rdquo; to check
                trademark safety, internal duplicate overlap, word counts, and save your Safe
                Tick.
              </p>
            )}
          </section>
        )}
      </div>
    );
  }

  // ============================================================================
  // LEVEL 2: CATEGORY DETAIL VIEW (Top Language Switcher + Headings List)
  // ============================================================================
  if (selectedCategory) {
    const isUrdu = selectedLanguage === 'ur';

    return (
      <div className="space-y-6">
        {/* Top Bar: Back + Language Selector */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={handleBackToCategories}
              className="px-3.5 py-2 min-h-[42px] rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs sm:text-sm font-bold flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>All {CHILDREN_STORY_CATEGORIES.length} Categories</span>
            </button>
            <span className="text-xs font-mono font-bold text-slate-500">
              {selectedCategory.category_code} · {categoryStories.length} Stories
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {renderLanguageBar()}
            {isAdmin && (
              <button
                onClick={() =>
                  handleRunCopyrightScan(
                    'category',
                    undefined,
                    selectedCategory.category_code
                  )
                }
                disabled={isScanning}
                className="px-3.5 py-2 min-h-[40px] rounded-xl bg-slate-900 hover:bg-slate-800 text-amber-300 text-xs font-bold flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors"
              >
                {isScanning ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <ShieldCheck className="w-3.5 h-3.5" />
                )}
                <span>Scan Category</span>
              </button>
            )}
          </div>
        </div>

        {/* Owner-Only Scan Feedback */}
        {isAdmin && scanFeedback && (
          <div className="bg-slate-900 text-emerald-300 text-xs font-semibold px-4 py-3 rounded-xl flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{scanFeedback}</span>
          </div>
        )}

        {/* Category Header Card (Reflects Selected Language) */}
        <div
          dir={isUrdu ? 'rtl' : 'ltr'}
          className={`bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 ${
            isUrdu ? 'text-right' : 'text-left'
          }`}
        >
          <p
            className="text-xs font-bold uppercase tracking-wider text-sky-700 mb-1"
            dir="ltr"
          >
            {selectedCategory.category_code} ·{' '}
            {selectedLanguage === 'en'
              ? 'English'
              : selectedLanguage === 'ur'
              ? 'اردو'
              : 'Roman Urdu'}
          </p>
          <h2
            className={`font-extrabold text-slate-900 ${
              isUrdu
                ? 'font-urdu text-2xl sm:text-3xl leading-[2.2]'
                : 'text-2xl sm:text-3xl'
            }`}
          >
            {getCategoryTitle(selectedCategory, selectedLanguage)}
          </h2>
          <p
            className={`text-slate-600 mt-2 max-w-2xl ${
              isUrdu
                ? 'font-urdu text-lg sm:text-xl leading-[2.2]'
                : 'text-sm sm:text-base'
            }`}
          >
            {getCategoryDescription(selectedCategory, selectedLanguage)}
          </p>
        </div>

        {/* Headings Grid / List in the Selected Language */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {categoryStories.map((story) => {
            const langBlock = story.languages[selectedLanguage];
            const hasBody = langBlock.story.trim().length > 0;
            const scan = scanMap[story.story_code];
            const progress = readingProgressMap[story.story_code];
            const isRead = Boolean(progress?.isRead);

            return (
              <button
                key={story.story_code}
                onClick={() => handleOpenStory(story)}
                dir={langBlock.dir}
                className={`group bg-white rounded-2xl border border-slate-200/90 hover:border-sky-400 hover:shadow-md p-5 transition-all cursor-pointer flex items-center justify-between gap-4 ${
                  isUrdu ? 'text-right' : 'text-left'
                }`}
              >
                {STORY_CHARACTER_IMAGES[story.story_code] && (
                  <img
                    src={STORY_CHARACTER_IMAGES[story.story_code]}
                    alt={langBlock.title}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-20 h-16 rounded-xl object-cover border border-slate-200 shrink-0 shadow-xs"
                  />
                )}
                <div className="min-w-0 flex-1 space-y-1.5">
                  <div
                    dir="ltr"
                    className={`flex flex-wrap items-center gap-2 text-xs text-slate-500 ${
                      isUrdu ? 'justify-end' : 'justify-start'
                    }`}
                  >
                    <span className="font-mono font-bold text-sky-700 tabular-nums">
                      {story.story_code}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{langBlock.lang_code}</span>
                    <span aria-hidden="true">·</span>
                    <span>{hasBody ? 'Ready to Read' : 'Pending Story JSON'}</span>

                    {isRead && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 text-emerald-700 font-bold">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Read ✓
                        </span>
                      </>
                    )}

                    {/* Owner-only Safe Tick Indicator */}
                    {isAdmin && scan?.safeTickSaved && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 text-emerald-700 font-bold">
                          <ShieldCheck className="w-3.5 h-3.5" />
                          Safe ✓
                        </span>
                      </>
                    )}
                    {isAdmin &&
                      scan &&
                      !scan.safeTickSaved &&
                      scan.status === 'flagged' && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1 text-rose-600 font-bold">
                            <AlertTriangle className="w-3.5 h-3.5" />
                            Flagged
                          </span>
                        </>
                      )}
                  </div>

                  <h3
                    className={`font-bold text-slate-900 group-hover:text-sky-700 transition-colors ${
                      isUrdu
                        ? 'font-urdu text-xl sm:text-2xl leading-[2.2]'
                        : 'text-base sm:text-lg leading-snug'
                    }`}
                  >
                    {langBlock.title}
                  </h3>
                </div>

                <span
                  aria-hidden="true"
                  className="w-10 h-10 rounded-xl bg-slate-100 group-hover:bg-sky-50 text-slate-600 group-hover:text-sky-700 flex items-center justify-center shrink-0 transition-colors"
                >
                  {isUrdu ? (
                    <ArrowLeft className="w-4 h-4" />
                  ) : (
                    <ArrowRight className="w-4 h-4" />
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // ============================================================================
  // LEVEL 1: ALL 63 CATEGORIES DIRECTORY VIEW (C-001 .. C-063)
  // ============================================================================
  const isUrdu = selectedLanguage === 'ur';

  return (
    <div className="space-y-6">
      {/* Owner-Only Private Copyright & Copy-Claim Bar (Invisible to Public) */}
      {isAdmin && (
        <div className="bg-slate-900 text-white rounded-2xl border border-slate-800 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4" />
              <span>Owner Private Controls (Hidden From Public)</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 tabular-nums">
              Backend Copyright &amp; Copy-Claim Verification:{' '}
              <span className="font-bold text-emerald-400">
                {safeTickedTotal} / {CHILDREN_STORIES_MASTER.length}
              </span>{' '}
              Safe Ticks Saved
            </p>
            {scanFeedback && (
              <p className="text-xs text-sky-300 font-medium">{scanFeedback}</p>
            )}
          </div>

          <button
            onClick={() => handleRunCopyrightScan('all')}
            disabled={isScanning}
            className="px-4 py-2.5 min-h-[42px] rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs sm:text-sm font-extrabold flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60 transition-colors"
          >
            {isScanning ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <ShieldCheck className="w-4 h-4" />
            )}
            <span>Scan All {CHILDREN_STORY_CATEGORIES.length} Categories</span>
          </button>
        </div>
      )}

      {/* Search & Language Switcher Toolbar */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-4 space-y-3">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search animal, pakistan, science, ramzan, dosti, C-001..C-063, CS-001..CS-401..."
              className="w-full pl-10 pr-4 py-2.5 min-h-[42px] bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-hidden focus:ring-2 focus:ring-sky-500"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between sm:justify-end gap-2.5">
            {renderLanguageBar(true)}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 text-xs font-semibold text-slate-500 tabular-nums">
          <span>
            {filteredCategories.length} Categories (C-001–C-063) ·{' '}
            {CHILDREN_STORIES_MASTER.length} Stories (CS-001–CS-401)
          </span>
          {expandedSearch.matchedClusters.length > 0 ? (
            <span className="text-sky-700 font-semibold">
              Smart Topic Match:{' '}
              {expandedSearch.matchedClusters.map((c) => c.label_en).join(' · ')}
            </span>
          ) : (
            <span>
              Reading Progress: {totalReadStories} / {CHILDREN_STORIES_MASTER.length}{' '}
              Read
            </span>
          )}
        </div>
      </div>

      {/* Direct Topic Search Matches (when searching) */}
      {matchedStoriesFromSearch.length > 0 && (
        <div className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 space-y-3">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Matching Story Headings ({allMatchedStoriesFromSearch.length}
            {allMatchedStoriesFromSearch.length > matchedStoriesFromSearch.length
              ? ` · showing top ${matchedStoriesFromSearch.length}`
              : ''}
            )
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {matchedStoriesFromSearch.map((story) => {
              const langBlock = story.languages[selectedLanguage];
              return (
                <button
                  key={story.story_code}
                  onClick={() => handleOpenStory(story)}
                  dir={langBlock.dir}
                  className={`p-3 rounded-xl bg-slate-50 hover:bg-sky-50 border border-slate-200/80 hover:border-sky-300 transition-colors cursor-pointer flex items-center gap-3 ${
                    langBlock.dir === 'rtl' ? 'text-right' : 'text-left'
                  }`}
                >
                  {STORY_CHARACTER_IMAGES[story.story_code] && (
                    <img
                      src={STORY_CHARACTER_IMAGES[story.story_code]}
                      alt={langBlock.title}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-14 h-11 rounded-lg object-cover border border-slate-200 shrink-0"
                    />
                  )}
                  <div className="min-w-0 flex-1">
                    <span
                      className="block text-[11px] font-mono text-sky-700 font-bold"
                      dir="ltr"
                    >
                      {story.category_code} · {story.story_code} · {langBlock.lang_code}
                    </span>
                    <span
                      className={`block font-bold text-slate-900 mt-0.5 ${
                        langBlock.dir === 'rtl'
                          ? 'font-urdu text-lg leading-[2.1]'
                          : 'text-sm'
                      }`}
                    >
                      {langBlock.title}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* 63 Categories Grid */}
      {filteredCategories.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200/90 p-10 text-center space-y-2">
          <p className="text-base font-bold text-slate-800">
            No matching categories found
          </p>
          <p className="text-sm text-slate-500">
            Try clearing your search query to browse all{' '}
            {CHILDREN_STORY_CATEGORIES.length} story categories.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {filteredCategories.map((cat) => {
            const catTitle = getCategoryTitle(cat, selectedLanguage);
            const catDesc = getCategoryDescription(cat, selectedLanguage);
            const catStories = storiesByCategory.get(cat.category_code) || [];
            const catReadCount = catStories.filter((s) =>
              Boolean(readingProgressMap[s.story_code]?.isRead)
            ).length;
            const catSafeCount = isAdmin
              ? catStories.filter((s) => scanMap[s.story_code]?.safeTickSaved)
                  .length
              : 0;
            const customCatIcon = STORY_CATEGORY_ICONS[cat.category_code];
            const thumbStory = customCatIcon
              ? null
              : catStories.find((s) =>
                  Boolean(STORY_CHARACTER_IMAGES[s.story_code])
                );
            const catThumbUrl =
              customCatIcon ||
              (thumbStory
                ? STORY_CHARACTER_IMAGES[thumbStory.story_code]
                : null);

            return (
              <button
                key={cat.category_code}
                onClick={() => handleOpenCategory(cat.category_code)}
                dir={isUrdu ? 'rtl' : 'ltr'}
                className={`group bg-white rounded-2xl border border-slate-200/90 hover:border-sky-400 hover:shadow-lg p-5 sm:p-6 transition-all cursor-pointer flex flex-col justify-between gap-4 ${
                  isUrdu ? 'text-right' : 'text-left'
                }`}
              >
                <div className="space-y-3">
                  <div
                    dir="ltr"
                    className={`flex items-center justify-between gap-2 text-xs text-slate-500 ${
                      isUrdu ? 'flex-row-reverse' : ''
                    }`}
                  >
                    <span className="font-mono font-bold text-sky-700 tabular-nums">
                      {cat.category_code}
                    </span>
                    <span className="font-semibold text-slate-500 tabular-nums">
                      {cat.story_count} Stories
                    </span>
                  </div>

                  <div className="flex items-start gap-3.5 sm:gap-4">
                    {catThumbUrl && (
                      <div className="w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-2xl overflow-hidden shrink-0 border border-slate-200/80 bg-slate-100 shadow-xs">
                        <img
                          src={catThumbUrl}
                          alt={catTitle}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    )}

                    <div className="min-w-0 flex-1 space-y-1">
                      <h3
                        className={`font-extrabold text-slate-900 group-hover:text-sky-700 transition-colors ${
                          isUrdu
                            ? 'font-urdu text-xl sm:text-2xl leading-[2.0]'
                            : 'text-base sm:text-lg leading-snug'
                        }`}
                      >
                        {catTitle}
                      </h3>

                      <p
                        className={`text-slate-600 line-clamp-2 ${
                          isUrdu
                            ? 'font-urdu text-base leading-[1.9]'
                            : 'text-xs sm:text-sm leading-relaxed'
                        }`}
                      >
                        {catDesc}
                      </p>
                    </div>
                  </div>
                </div>

                <div
                  dir="ltr"
                  className={`pt-3 border-t border-slate-100 flex items-center justify-between text-xs ${
                    isUrdu ? 'flex-row-reverse' : ''
                  }`}
                >
                  {isAdmin && catSafeCount > 0 ? (
                    <span className="inline-flex items-center gap-1 font-bold text-emerald-700 tabular-nums">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      {catSafeCount}/{cat.story_count} Safe ✓
                    </span>
                  ) : catReadCount > 0 ? (
                    <span className="inline-flex items-center gap-1 font-bold text-emerald-700 tabular-nums">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {catReadCount}/{cat.story_count} Read
                    </span>
                  ) : (
                    <span className="text-slate-400 font-medium">
                      EN · اردو · ROMAN
                    </span>
                  )}

                  <span className="font-bold text-sky-600 group-hover:text-sky-700 inline-flex items-center gap-1 whitespace-nowrap">
                    <span>Open Category</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
