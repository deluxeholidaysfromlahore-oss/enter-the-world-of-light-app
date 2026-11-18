import React, { useState, useMemo, useEffect, useRef } from 'react';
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
  Type,
  ChevronLeft,
  ChevronRight,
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
} from '../../data/childrenStoriesData';

interface ChildrenStoriesLibraryProps {
  onFavorite?: (item: ContentItem) => void;
  favorites?: Record<string, boolean>;
  isAdmin?: boolean;
  ownerEmail?: string;
}

const LANGUAGE_OPTIONS: Array<{
  code: StoryLanguageCode;
  label: string;
  nativeLabel: string;
}> = [
  { code: 'en', label: 'English', nativeLabel: 'English' },
  { code: 'ur', label: 'Urdu', nativeLabel: 'اردو' },
  { code: 'roman', label: 'Roman Urdu', nativeLabel: 'Roman Urdu' },
];

export const ChildrenStoriesLibrary: React.FC<ChildrenStoriesLibraryProps> = ({
  onFavorite,
  favorites = {},
  isAdmin = false,
  ownerEmail,
}) => {
  // Navigation state: Category Grid -> Category Headings -> Story Detail
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
  const [selectedStoryId, setSelectedStoryId] = useState<string | null>(null);

  // Selected reading/browsing language (EN | Urdu | Roman Urdu)
  const [selectedLanguage, setSelectedLanguage] = useState<StoryLanguageCode>('en');

  // Search filter
  const [searchQuery, setSearchQuery] = useState('');

  // Reader UI controls
  const [fontSize, setFontSize] = useState<'normal' | 'large' | 'huge'>('normal');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [readingProgress, setReadingProgress] = useState<number>(0);
  const storyBodyRef = useRef<HTMLDivElement>(null);

  // Owner-only Copyright & Copy-Claim Scanner state (never shown to public)
  const [scanMap, setScanMap] = useState<Record<string, CopyrightScanResult>>({});
  const [isScanning, setIsScanning] = useState(false);
  const [scanFeedback, setScanFeedback] = useState<string | null>(null);

  const ownerHeaders = useMemo(() => {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };
    if (ownerEmail) {
      headers['x-owner-email'] = ownerEmail;
    }
    if (isAdmin) {
      headers['x-admin-unlocked'] = 'true';
    }
    return headers;
  }, [isAdmin, ownerEmail]);

  // Load saved copyright scan records only for owner
  useEffect(() => {
    if (!isAdmin) return;
    let cancelled = false;
    fetch('/api/stories/copyright-status', { headers: ownerHeaders })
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
  }, [isAdmin, ownerHeaders]);

  // Reset scroll progress when opening or switching stories/languages
  useEffect(() => {
    setReadingProgress(0);
    const timer = setTimeout(() => {
      if (storyBodyRef.current) {
        const el = storyBodyRef.current;
        if (el.scrollHeight <= el.clientHeight + 20) {
          setReadingProgress(100);
        }
      }
    }, 60);
    return () => clearTimeout(timer);
  }, [selectedStoryId, selectedLanguage]);

  const selectedCategory: StoryCategoryRecord | null = useMemo(() => {
    if (!selectedCategoryId) return null;
    return (
      CHILDREN_STORY_CATEGORIES.find((c) => c.category_id === selectedCategoryId) ||
      null
    );
  }, [selectedCategoryId]);

  const categoryStories: StoryRecord[] = useMemo(() => {
    if (!selectedCategoryId) return [];
    return CHILDREN_STORIES_MASTER.filter(
      (s) => s.category_id === selectedCategoryId
    ).sort((a, b) => a.story_number - b.story_number);
  }, [selectedCategoryId]);

  const selectedStory: StoryRecord | null = useMemo(() => {
    if (!selectedStoryId) return null;
    return (
      CHILDREN_STORIES_MASTER.find((s) => s.story_id === selectedStoryId) || null
    );
  }, [selectedStoryId]);

  // Previous / Next story inside current category
  const { prevStory, nextStory } = useMemo(() => {
    if (!selectedStory) return { prevStory: null, nextStory: null };
    const list = CHILDREN_STORIES_MASTER.filter(
      (s) => s.category_id === selectedStory.category_id
    ).sort((a, b) => a.story_number - b.story_number);
    const idx = list.findIndex((s) => s.story_id === selectedStory.story_id);
    return {
      prevStory: idx > 0 ? list[idx - 1] : null,
      nextStory: idx >= 0 && idx < list.length - 1 ? list[idx + 1] : null,
    };
  }, [selectedStory]);

  // Filtered categories & quick-matched headings when searching
  const filteredCategories = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return CHILDREN_STORY_CATEGORIES;
    return CHILDREN_STORY_CATEGORIES.filter((cat) => {
      const catMatch =
        cat.category_name.toLowerCase().includes(q) ||
        cat.category_name_ur.toLowerCase().includes(q) ||
        cat.category_name_roman.toLowerCase().includes(q) ||
        cat.category_id.toLowerCase().includes(q);
      if (catMatch) return true;
      return CHILDREN_STORIES_MASTER.some(
        (s) =>
          s.category_id === cat.category_id &&
          (s.languages.en.title.toLowerCase().includes(q) ||
            s.languages.ur.title.toLowerCase().includes(q) ||
            s.languages.roman.title.toLowerCase().includes(q) ||
            s.story_id.toLowerCase().includes(q))
      );
    });
  }, [searchQuery]);

  const matchedStoriesFromSearch = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q || q.length < 2) return [];
    return CHILDREN_STORIES_MASTER.filter(
      (s) =>
        s.languages.en.title.toLowerCase().includes(q) ||
        s.languages.ur.title.toLowerCase().includes(q) ||
        s.languages.roman.title.toLowerCase().includes(q) ||
        s.story_id.toLowerCase().includes(q)
    ).slice(0, 12);
  }, [searchQuery]);

  // Helpers for displaying category name & description in selected language
  const getCategoryTitle = (cat: StoryCategoryRecord, lang: StoryLanguageCode) => {
    if (lang === 'ur') return cat.category_name_ur;
    if (lang === 'roman') return cat.category_name_roman;
    return cat.category_name;
  };

  const getCategoryDescription = (
    cat: StoryCategoryRecord,
    lang: StoryLanguageCode
  ) => {
    if (lang === 'ur') return cat.category_description_ur;
    if (lang === 'roman') return cat.category_description_roman;
    return cat.category_description;
  };

  const handleOpenCategory = (categoryId: string) => {
    setSelectedCategoryId(categoryId);
    setSelectedStoryId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenStory = (story: StoryRecord) => {
    setSelectedCategoryId(story.category_id);
    setSelectedStoryId(story.story_id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToCategories = () => {
    setSelectedCategoryId(null);
    setSelectedStoryId(null);
    setScanFeedback(null);
  };

  const handleBackToHeadings = () => {
    setSelectedStoryId(null);
    setScanFeedback(null);
  };

  const toContentItem = (story: StoryRecord): ContentItem => ({
    id: story.story_id,
    title: story.languages.en.title,
    titleUrdu: story.languages.ur.title,
    category: story.category_name,
    description: story.languages.en.story || story.topic,
    descriptionUrdu: story.languages.ur.story || story.languages.ur.title,
    author: 'Children Story Library',
    readTime: `${story.reading_time_minutes} min read`,
    tags: [story.category_name, `Ages ${story.age_group}`],
    gradient: 'from-sky-600 to-indigo-800',
    contentBody: story.languages.en.story,
    contentBodyUrdu: story.languages.ur.story,
  });

  const handleCopyStory = (story: StoryRecord) => {
    const langBlock = story.languages[selectedLanguage];
    const moralPrefix =
      selectedLanguage === 'ur'
        ? 'سبق'
        : selectedLanguage === 'roman'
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
    setCopiedId(story.story_id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Owner-only scan trigger
  const handleRunCopyrightScan = async (
    scope: 'story' | 'category' | 'all',
    storyId?: string,
    categoryId?: string
  ) => {
    if (!isAdmin) return;
    setIsScanning(true);
    setScanFeedback(null);
    try {
      const targetStory = storyId
        ? CHILDREN_STORIES_MASTER.find((s) => s.story_id === storyId)
        : undefined;

      const res = await fetch('/api/stories/copyright-scan', {
        method: 'POST',
        headers: ownerHeaders,
        body: JSON.stringify({
          scope,
          storyId,
          categoryId,
          autoSaveTick: true,
          customStory: targetStory
            ? {
                story_id: targetStory.story_id,
                category_id: targetStory.category_id,
                topic: targetStory.topic,
                en_title: targetStory.languages.en.title,
                en_story: targetStory.languages.en.story,
                en_moral: targetStory.languages.en.moral,
                ur_title: targetStory.languages.ur.title,
                ur_story: targetStory.languages.ur.story,
                ur_moral: targetStory.languages.ur.moral,
                roman_title: targetStory.languages.roman.title,
                roman_story: targetStory.languages.roman.story,
                roman_moral: targetStory.languages.roman.moral,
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

  const handleToggleSafeTick = async (storyId: string, nextValue: boolean) => {
    if (!isAdmin) return;
    try {
      const res = await fetch('/api/stories/copyright-save-tick', {
        method: 'POST',
        headers: ownerHeaders,
        body: JSON.stringify({ storyId, safeTickSaved: nextValue }),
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

  // Reusable Language Switcher Bar (English | اردو | Roman Urdu)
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
            <span className={lang.code === 'ur' ? 'font-urdu text-base leading-none py-0.5' : ''}>
              {lang.nativeLabel}
            </span>
          </button>
        );
      })}
    </div>
  );

  // ============================================================================
  // LEVEL 3: STORY DETAIL / READING VIEW (Language-Specific)
  // ============================================================================
  if (selectedStory && selectedCategory) {
    const langContent = selectedStory.languages[selectedLanguage];
    const isUrdu = selectedLanguage === 'ur';
    const isFav = Boolean(favorites[selectedStory.story_id]);
    const hasStoryBody = langContent.story.trim().length > 0;
    const scanResult = scanMap[selectedStory.story_id];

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
        body: 'This topic heading is registered in the Children’s Story Library. Once the original 180–220 word English story text is added, it will appear right here with its moral lesson.',
        moralLabel: 'Moral of the Story',
      },
      ur: {
        heading: 'اردو کہانی شامل کرنے کے لیے تیار ہے',
        body: 'یہ عنوان چلڈرن اسٹوری لائبریری میں محفوظ کر دیا گیا ہے۔ جیسے ہی ۱۸۰ سے ۲۲۰ الفاظ پر مشتمل اصل اردو کہانی شامل کی جائے گی، مکمل کہانی اور سبق یہاں ظاہر ہو جائیں گے۔',
        moralLabel: 'سبق',
      },
      roman: {
        heading: 'Roman Urdu Kahani Shamil Hone Ke Liye Tayyar Hai',
        body: 'Yeh unwan Children’s Story Library mein mehfooz kar diya gaya hai. Jaise hi 180 se 220 alfaaz par mushtamil asal Roman Urdu kahani shamil ki jayegi, mukammal kahani aur sabaq yahan nazar aayenge.',
        moralLabel: 'Sabaq',
      },
    };

    return (
      <div className="space-y-6">
        {/* Top Navigation + Language Switcher */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={handleBackToHeadings}
              className="px-3.5 py-2 min-h-[40px] rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs sm:text-sm font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to {selectedCategory.category_name}</span>
            </button>
            <div className="hidden sm:flex items-center gap-2 text-xs text-slate-500 truncate">
              <span className="font-mono font-semibold text-slate-700">
                {selectedStory.story_id}
              </span>
              <span aria-hidden="true">·</span>
              <span>Ages {selectedStory.age_group}</span>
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
          {/* Progress Bar */}
          <div className="h-1 bg-slate-100 w-full">
            <div
              className="h-full bg-sky-600 transition-all duration-200"
              style={{ width: `${readingProgress}%` }}
            />
          </div>

          {/* Story Toolbar */}
          <div className="px-5 sm:px-8 py-4 border-b border-slate-100 bg-slate-50/60 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs text-slate-600 font-medium">
              <span className="font-bold text-sky-700">
                {getCategoryTitle(selectedCategory, selectedLanguage)}
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                Story {String(selectedStory.story_number).padStart(2, '0')}
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                {selectedStory.reading_time_minutes} min read
              </span>
            </div>

            <div className="flex items-center gap-2">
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
                {copiedId === selectedStory.story_id ? (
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

          {/* Story Content Body (Strictly matches selected language & direction) */}
          <div
            ref={storyBodyRef}
            dir={isUrdu ? 'rtl' : 'ltr'}
            className={`px-6 sm:px-10 py-8 sm:py-10 max-w-3xl mx-auto ${
              isUrdu ? 'text-right' : 'text-left'
            }`}
          >
            <p className="text-xs font-mono font-semibold text-slate-400 mb-2" dir="ltr">
              {selectedStory.story_id} · {selectedLanguage.toUpperCase()} · AGES{' '}
              {selectedStory.age_group}
            </p>

            <h1
              className={`font-extrabold text-slate-900 mb-6 ${
                isUrdu
                  ? 'font-urdu text-3xl sm:text-4xl leading-[2.2]'
                  : 'text-2xl sm:text-3xl leading-snug'
              }`}
            >
              {langContent.title}
            </h1>

            <div className="border-t border-slate-100 pt-6">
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
                          isUrdu ? 'font-urdu text-xl leading-[2.2]' : 'text-base sm:text-lg'
                        }`}
                      >
                        {langContent.moral}
                      </p>
                    </div>
                  )}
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
              className={`px-4 py-2.5 min-h-[40px] rounded-xl text-xs sm:text-sm font-bold flex items-center gap-1.5 whitespace-nowrap transition-colors ${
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
              className={`px-4 py-2.5 min-h-[40px] rounded-xl text-xs sm:text-sm font-bold flex items-center gap-1.5 whitespace-nowrap transition-colors ${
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
                  Copyright &amp; Copy-Claim Scanner ({selectedStory.story_id})
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() =>
                    handleRunCopyrightScan(
                      'story',
                      selectedStory.story_id,
                      selectedStory.category_id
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
                        selectedStory.story_id,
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
                    {scanResult.checks.wordCounts.ur} · RM:
                    {scanResult.checks.wordCounts.roman}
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
              className="px-3.5 py-2 min-h-[40px] rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs sm:text-sm font-bold flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>All 33 Categories</span>
            </button>
            <span className="text-xs font-mono font-bold text-slate-400">
              {selectedCategory.category_id} · {categoryStories.length} Headings
            </span>
          </div>

          {/* Language Switcher at the TOP inside the Category */}
          <div className="flex flex-wrap items-center gap-3">
            {renderLanguageBar()}
            {isAdmin && (
              <button
                onClick={() =>
                  handleRunCopyrightScan('category', undefined, selectedCategory.category_id)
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
          <p className="text-xs font-bold uppercase tracking-wider text-sky-700 mb-1" dir="ltr">
            Category {String(selectedCategory.category_number).padStart(2, '0')} ·{' '}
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
              isUrdu ? 'font-urdu text-lg sm:text-xl leading-[2.2]' : 'text-sm sm:text-base'
            }`}
          >
            {getCategoryDescription(selectedCategory, selectedLanguage)}
          </p>
        </div>

        {/* Headings Grid / List in the Selected Language */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {categoryStories.map((story) => {
            const headingTitle = story.languages[selectedLanguage].title;
            const hasBody = story.languages[selectedLanguage].story.trim().length > 0;
            const scan = scanMap[story.story_id];

            return (
              <button
                key={story.story_id}
                onClick={() => handleOpenStory(story)}
                dir={isUrdu ? 'rtl' : 'ltr'}
                className={`group bg-white rounded-2xl border border-slate-200/90 hover:border-sky-400 hover:shadow-md p-5 transition-all cursor-pointer flex items-center justify-between gap-4 ${
                  isUrdu ? 'text-right' : 'text-left'
                }`}
              >
                <div className="min-w-0 flex-1 space-y-1.5">
                  <div
                    dir="ltr"
                    className={`flex items-center gap-2 text-xs text-slate-500 ${
                      isUrdu ? 'justify-end' : 'justify-start'
                    }`}
                  >
                    <span className="font-mono font-bold text-sky-700 tabular-nums">
                      {String(story.story_number).padStart(2, '0')}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono">{story.story_id}</span>
                    <span aria-hidden="true">·</span>
                    <span>{hasBody ? 'Ready to Read' : 'Heading Added'}</span>

                    {/* Owner-only Safe Tick Indicator */}
                    {isAdmin && scan?.safeTickSaved && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 text-emerald-700 font-bold">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Safe ✓
                        </span>
                      </>
                    )}
                    {isAdmin && scan && !scan.safeTickSaved && scan.status === 'flagged' && (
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
                    {headingTitle}
                  </h3>
                </div>

                <span
                  aria-hidden="true"
                  className="w-9 h-9 rounded-xl bg-slate-100 group-hover:bg-sky-50 text-slate-600 group-hover:text-sky-700 flex items-center justify-center shrink-0 transition-colors"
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
  // LEVEL 1: ALL 33 CATEGORIES DIRECTORY VIEW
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
            className="px-4 py-2.5 min-h-[40px] rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs sm:text-sm font-extrabold flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60 transition-colors"
          >
            {isScanning ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <ShieldCheck className="w-4 h-4" />
            )}
            <span>Scan All 33 Categories</span>
          </button>
        </div>
      )}

      {/* Search & Language Filter Toolbar */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search 33 categories or 191 story headings (English, Urdu, Roman)..."
            className="w-full pl-10 pr-4 py-2.5 min-h-[42px] bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-hidden focus:ring-2 focus:ring-sky-500"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between sm:justify-end gap-3">
          <span className="text-xs font-semibold text-slate-500 tabular-nums whitespace-nowrap">
            {filteredCategories.length} Categories · {CHILDREN_STORIES_MASTER.length} Topics
          </span>
          {renderLanguageBar(true)}
        </div>
      </div>

      {/* Direct Topic Search Matches (when searching) */}
      {matchedStoriesFromSearch.length > 0 && (
        <div className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 space-y-3">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Matching Story Headings ({matchedStoriesFromSearch.length})
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {matchedStoriesFromSearch.map((story) => (
              <button
                key={story.story_id}
                onClick={() => handleOpenStory(story)}
                dir={isUrdu ? 'rtl' : 'ltr'}
                className={`p-3 rounded-xl bg-slate-50 hover:bg-sky-50 border border-slate-200/80 hover:border-sky-300 transition-colors cursor-pointer ${
                  isUrdu ? 'text-right' : 'text-left'
                }`}
              >
                <span className="block text-[11px] font-mono text-sky-700 font-bold" dir="ltr">
                  {story.story_id} · {story.category_name}
                </span>
                <span
                  className={`block font-bold text-slate-900 mt-0.5 ${
                    isUrdu ? 'font-urdu text-lg leading-[2.1]' : 'text-sm'
                  }`}
                >
                  {story.languages[selectedLanguage].title}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 33 Categories Grid */}
      {filteredCategories.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200/90 p-10 text-center space-y-2">
          <p className="text-base font-bold text-slate-800">No matching categories found</p>
          <p className="text-sm text-slate-500">
            Try clearing your search query to browse all 33 story categories.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {filteredCategories.map((cat) => {
            const catTitle = getCategoryTitle(cat, selectedLanguage);
            const catDesc = getCategoryDescription(cat, selectedLanguage);
            const catSafeCount = isAdmin
              ? CHILDREN_STORIES_MASTER.filter(
                  (s) =>
                    s.category_id === cat.category_id &&
                    scanMap[s.story_id]?.safeTickSaved
                ).length
              : 0;

            return (
              <button
                key={cat.category_id}
                onClick={() => handleOpenCategory(cat.category_id)}
                dir={isUrdu ? 'rtl' : 'ltr'}
                className={`group bg-white rounded-2xl border border-slate-200/90 hover:border-sky-400 hover:shadow-lg p-5 sm:p-6 transition-all cursor-pointer flex flex-col justify-between gap-4 ${
                  isUrdu ? 'text-right' : 'text-left'
                }`}
              >
                <div className="space-y-2">
                  <div
                    dir="ltr"
                    className={`flex items-center justify-between gap-2 text-xs text-slate-500 ${
                      isUrdu ? 'flex-row-reverse' : ''
                    }`}
                  >
                    <span className="font-mono font-bold text-sky-700 tabular-nums">
                      {String(cat.category_number).padStart(2, '0')} · {cat.category_id}
                    </span>
                    <span className="font-semibold text-slate-500 tabular-nums">
                      {cat.story_count} Headings
                    </span>
                  </div>

                  <h3
                    className={`font-extrabold text-slate-900 group-hover:text-sky-700 transition-colors ${
                      isUrdu
                        ? 'font-urdu text-xl sm:text-2xl leading-[2.2]'
                        : 'text-lg leading-snug'
                    }`}
                  >
                    {catTitle}
                  </h3>

                  <p
                    className={`text-slate-600 line-clamp-2 ${
                      isUrdu
                        ? 'font-urdu text-base leading-[2.1]'
                        : 'text-xs sm:text-sm leading-relaxed'
                    }`}
                  >
                    {catDesc}
                  </p>
                </div>

                <div
                  dir="ltr"
                  className={`pt-3 border-t border-slate-100 flex items-center justify-between text-xs ${
                    isUrdu ? 'flex-row-reverse' : ''
                  }`}
                >
                  {isAdmin && catSafeCount > 0 ? (
                    <span className="inline-flex items-center gap-1 font-bold text-emerald-700 tabular-nums">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {catSafeCount}/{cat.story_count} Safe ✓
                    </span>
                  ) : (
                    <span className="text-slate-400 font-medium">EN · اردو · Roman</span>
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
