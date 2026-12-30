import React, { useState, useMemo, useRef, useEffect, useCallback } from 'react';
import { Feather, Heart, Copy, Check, ArrowRight, BookOpen, Globe, ScrollText, ChevronLeft, ChevronRight } from 'lucide-react';
import { ContentItem } from '../../types';
import { DirectoryProfile } from '../../types/directory';
import { POETRY_ITEMS } from '../../data/mockData';
import { POETRY_PROFILES, ENGLISH_POETRY_PROFILES } from '../../data/directoryData';
import { CategoryDirectory } from '../common/CategoryDirectory';

interface PoetryScreenProps {
  onSelectPoetry: (item: ContentItem) => void;
  onFavorite?: (item: ContentItem) => void;
  favorites?: Record<string, boolean>;
}

const WHOLESOME_TOPICS: { id: string; label: string; labelUrdu: string }[] = [
  { id: 'All', label: 'All Topics', labelUrdu: 'تمام موضوعات' },
  { id: 'Kids & Fun', label: 'Kids & Fun', labelUrdu: 'بچوں کی نظمیں' },
  { id: 'Nature & Seasons', label: 'Nature & Seasons', labelUrdu: 'فطرت اور موسم' },
  { id: 'Animals & Birds', label: 'Animals & Birds', labelUrdu: 'جانور اور پرندے' },
  { id: 'Stars & Rain', label: 'Stars & Rain', labelUrdu: 'ستارے اور بارش' },
  { id: 'Motivation & Courage', label: 'Motivation & Courage', labelUrdu: 'حوصلہ اور ہمت' },
  { id: 'Honesty & Kindness', label: 'Honesty & Kindness', labelUrdu: 'سچائی اور اخلاق' },
  { id: 'Hamd & Gratitude', label: 'Hamd & Gratitude', labelUrdu: 'حمد و شکر' },
  { id: 'Wisdom & Life', label: 'Wisdom & Life', labelUrdu: 'حکمت اور زندگی' },
  { id: 'Dreams & Wonder', label: 'Dreams & Wonder', labelUrdu: 'خواب اور تخیل' },
  { id: 'Humor & Wit', label: 'Humor & Wit', labelUrdu: 'مزاح اور شگفتگی' },
  { id: 'Friendship & Peace', label: 'Friendship & Peace', labelUrdu: 'دوستی اور امن' },
];

function extractAllItems(profile: DirectoryProfile): ContentItem[] {
  const result: ContentItem[] = [];
  for (const cat of profile.categories) {
    if (cat.items) result.push(...cat.items);
    if (cat.subcategories) {
      for (const sub of cat.subcategories) {
        if (sub.items) result.push(...sub.items);
      }
    }
  }
  return result;
}

function itemMatchesTopic(item: ContentItem, topic: string): boolean {
  if (topic === 'All') return true;
  const q = topic.toLowerCase();
  const shortWords = q
    .split(/[&,\s]+/)
    .map((w) => w.trim())
    .filter((w) => w.length >= 3);

  const haystack = [
    ...(item.tags || []),
    item.category || '',
    item.subcategory || '',
    item.description || '',
  ]
    .join(' ')
    .toLowerCase();

  if (haystack.includes(q)) return true;
  return shortWords.some((w) => {
    const escaped = w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp(`\\b${escaped}\\b`).test(haystack);
  });
}

export const PoetryScreen: React.FC<PoetryScreenProps> = ({
  onSelectPoetry,
  onFavorite,
  favorites = {},
}) => {
  const [activeTab, setActiveTab] = useState<'urdu' | 'english' | 'feed'>('urdu');
  const [selectedTopic, setSelectedTopic] = useState<string>('All');
  const [feedLanguage, setFeedLanguage] = useState<'both' | 'urdu' | 'english'>('both');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const topicsScrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const dragStateRef = useRef<{ isDown: boolean; startX: number; scrollLeft: number; moved: boolean }>({
    isDown: false,
    startX: 0,
    scrollLeft: 0,
    moved: false,
  });

  const updateScrollButtons = useCallback(() => {
    const el = topicsScrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 2);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 2);
  }, []);

  useEffect(() => {
    updateScrollButtons();
    const el = topicsScrollRef.current;
    if (!el) return;
    window.addEventListener('resize', updateScrollButtons);
    let ro: ResizeObserver | undefined;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(updateScrollButtons);
      ro.observe(el);
    }
    return () => {
      window.removeEventListener('resize', updateScrollButtons);
      ro?.disconnect();
    };
  }, [updateScrollButtons]);

  const scrollTopics = (direction: 'left' | 'right') => {
    const el = topicsScrollRef.current;
    if (!el) return;
    const distance = Math.max(220, Math.round(el.clientWidth * 0.65));
    el.scrollBy({
      left: direction === 'left' ? -distance : distance,
      behavior: 'smooth',
    });
  };

  const handleTopicsPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = topicsScrollRef.current;
    if (!el || e.pointerType !== 'mouse' || e.button !== 0) return;
    dragStateRef.current = {
      isDown: true,
      startX: e.clientX,
      scrollLeft: el.scrollLeft,
      moved: false,
    };
  };

  const handleTopicsPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = topicsScrollRef.current;
    if (!el || !dragStateRef.current.isDown) return;
    const dx = e.clientX - dragStateRef.current.startX;
    if (Math.abs(dx) > 4) {
      dragStateRef.current.moved = true;
    }
    el.scrollLeft = dragStateRef.current.scrollLeft - dx;
  };

  const handleTopicsPointerEnd = () => {
    dragStateRef.current.isDown = false;
  };

  // Filter Urdu / English poets by selected topic
  const filteredUrduProfiles = useMemo(() => {
    if (selectedTopic === 'All') return POETRY_PROFILES;
    return POETRY_PROFILES.filter((p) =>
      extractAllItems(p).some((item) => itemMatchesTopic(item, selectedTopic))
    );
  }, [selectedTopic]);

  const filteredEnglishProfiles = useMemo(() => {
    if (selectedTopic === 'All') return ENGLISH_POETRY_PROFILES;
    return ENGLISH_POETRY_PROFILES.filter((p) =>
      extractAllItems(p).some((item) => itemMatchesTopic(item, selectedTopic))
    );
  }, [selectedTopic]);

  // Unified enjoyable poetry feed combining existing verses + Urdu + English directories
  const unifiedFeedItems = useMemo(() => {
    const seen = new Set<string>();
    const combined: ContentItem[] = [];
    const pushUnique = (item: ContentItem) => {
      if (!item || seen.has(item.id)) return;
      seen.add(item.id);
      combined.push(item);
    };

    for (const p of POETRY_PROFILES) {
      for (const item of extractAllItems(p)) pushUnique(item);
    }
    for (const p of ENGLISH_POETRY_PROFILES) {
      for (const item of extractAllItems(p)) pushUnique(item);
    }
    for (const item of POETRY_ITEMS) {
      pushUnique(item);
    }
    return combined;
  }, []);

  const filteredFeed = useMemo(() => {
    return unifiedFeedItems.filter((item) => itemMatchesTopic(item, selectedTopic));
  }, [unifiedFeedItems, selectedTopic]);

  const handleQuickCopy = (e: React.MouseEvent, item: ContentItem) => {
    e.stopPropagation();
    const text = `${item.titleUrdu ? item.titleUrdu + '\n' : ''}${
      item.contentBodyUrdu || item.contentBody
    }\n— ${item.poetName || item.author}`;
    navigator.clipboard?.writeText(text);
    setCopiedId(item.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-7 pb-20">
      {/* Editorial Header */}
      <div className="relative overflow-hidden p-7 sm:p-12 rounded-3xl bg-gradient-to-br from-sky-800 via-sky-700 to-indigo-950 text-white shadow-xl border border-sky-600/30">
        {/* Soft atmospheric ambient halos matching main app theme */}
        <div className="absolute -right-24 -bottom-24 w-96 h-96 rounded-full bg-[radial-gradient(circle,rgba(251,191,36,0.20)_0%,transparent_70%)] pointer-events-none" />
        <div className="absolute -left-12 -top-12 w-80 h-80 rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.22)_0%,transparent_70%)] pointer-events-none" />

        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-amber-200 bg-white/15 px-4 py-1.5 rounded-full border border-white/25">
            <Feather className="w-4 h-4 text-amber-300" />
            <span>Chamber of Poetic Radiance</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-serif font-black tracking-tight text-white">
            Urdu & English Poetry
          </h1>
          <p className="font-urdu text-2xl sm:text-3xl text-amber-300 font-bold leading-relaxed">
            سخن شناسی، فکرو فلسفہ اور بچوں و بڑوں کی پسندیدہ نظمیں
          </p>
          <p className="text-sm sm:text-base text-slate-100 leading-relaxed max-w-2xl font-normal">
            Enjoy family-friendly public-domain classics in Urdu and English — nature, animals, stars, kindness, courage, humor, and timeless wisdom — with instant اردو / English switching right inside the app.
          </p>

          {/* Separate Urdu Poetry / English Poetry / Verses Feed Tabs */}
          <div className="pt-2 flex flex-wrap items-center gap-2.5">
            <button
              onClick={() => setActiveTab('urdu')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer flex items-center gap-2 min-h-[40px] ${
                activeTab === 'urdu'
                  ? 'bg-amber-400 hover:bg-amber-300 text-slate-950 shadow-md font-bold'
                  : 'bg-white/15 text-white hover:bg-white/25 border border-white/25'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Urdu Poetry ({filteredUrduProfiles.length})</span>
            </button>
            <button
              onClick={() => setActiveTab('english')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer flex items-center gap-2 min-h-[40px] ${
                activeTab === 'english'
                  ? 'bg-amber-400 hover:bg-amber-300 text-slate-950 shadow-md font-bold'
                  : 'bg-white/15 text-white hover:bg-white/25 border border-white/25'
              }`}
            >
              <Globe className="w-4 h-4" />
              <span>English Poetry ({filteredEnglishProfiles.length})</span>
            </button>
            <button
              onClick={() => setActiveTab('feed')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer flex items-center gap-2 min-h-[40px] ${
                activeTab === 'feed'
                  ? 'bg-amber-400 hover:bg-amber-300 text-slate-950 shadow-md font-bold'
                  : 'bg-white/15 text-white hover:bg-white/25 border border-white/25'
              }`}
            >
              <ScrollText className="w-4 h-4" />
              <span>All Poems Feed ({filteredFeed.length})</span>
            </button>
          </div>
        </div>
      </div>

      {/* Wholesome Kid-Safe Topic Selector Bar */}
      <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/90 shadow-xs space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
            Explore by Topic / موضوع منتخب کریں
          </div>
          {selectedTopic !== 'All' && (
            <button
              type="button"
              onClick={() => setSelectedTopic('All')}
              className="text-xs font-bold text-sky-600 hover:text-sky-800 hover:underline cursor-pointer"
            >
              Reset Topic Filter
            </button>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollTopics('left')}
            disabled={!canScrollLeft}
            aria-label="Scroll topics left"
            title="Scroll left"
            className={`shrink-0 w-9 h-9 rounded-xl border flex items-center justify-center transition-all ${
              canScrollLeft
                ? 'bg-sky-50 border-sky-200 text-sky-700 hover:bg-sky-600 hover:text-white hover:border-sky-600 cursor-pointer shadow-2xs'
                : 'bg-slate-50 border-slate-200/70 text-slate-300 cursor-not-allowed'
            }`}
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="relative flex-1 min-w-0">
            {canScrollLeft && (
              <div className="pointer-events-none absolute inset-y-0 left-0 w-6 bg-gradient-to-r from-white to-transparent z-10" />
            )}
            <div
              ref={topicsScrollRef}
              onScroll={updateScrollButtons}
              onPointerDown={handleTopicsPointerDown}
              onPointerMove={handleTopicsPointerMove}
              onPointerUp={handleTopicsPointerEnd}
              onPointerLeave={handleTopicsPointerEnd}
              onPointerCancel={handleTopicsPointerEnd}
              className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none select-none cursor-grab active:cursor-grabbing"
            >
              {WHOLESOME_TOPICS.map((topic) => {
                const isSelected = selectedTopic === topic.id;
                return (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={(e) => {
                      if (dragStateRef.current.moved) {
                        dragStateRef.current.moved = false;
                        return;
                      }
                      setSelectedTopic(topic.id);
                      e.currentTarget.scrollIntoView({
                        behavior: 'smooth',
                        inline: 'center',
                        block: 'nearest',
                      });
                    }}
                    className={`shrink-0 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all min-h-[38px] cursor-pointer border ${
                      isSelected
                        ? 'bg-sky-600 text-white border-sky-600 shadow-xs'
                        : 'bg-slate-50 text-slate-700 border-slate-200/80 hover:bg-sky-50 hover:text-sky-700 hover:border-sky-200'
                    }`}
                  >
                    {topic.label}
                  </button>
                );
              })}
            </div>
            {canScrollRight && (
              <div className="pointer-events-none absolute inset-y-0 right-0 w-6 bg-gradient-to-l from-white to-transparent z-10" />
            )}
          </div>

          <button
            type="button"
            onClick={() => scrollTopics('right')}
            disabled={!canScrollRight}
            aria-label="Scroll topics right"
            title="Scroll right"
            className={`shrink-0 w-9 h-9 rounded-xl border flex items-center justify-center transition-all ${
              canScrollRight
                ? 'bg-sky-50 border-sky-200 text-sky-700 hover:bg-sky-600 hover:text-white hover:border-sky-600 cursor-pointer shadow-2xs'
                : 'bg-slate-50 border-slate-200/70 text-slate-300 cursor-not-allowed'
            }`}
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Content Area based on Active Section */}
      {activeTab === 'urdu' ? (
        <CategoryDirectory
          profiles={filteredUrduProfiles}
          sectionKicker="URDU POETS INDEX"
          sectionTitle={
            selectedTopic === 'All'
              ? 'Classical & Modern Urdu Poets — switch anytime between اردو & English'
              : `Urdu Poets featuring "${selectedTopic}" poems`
          }
          sectionTitleUrdu="اردو شعراء کا اشاریہ و دیوان"
          onOpenReaderModal={onSelectPoetry}
          onFavorite={onFavorite}
          favorites={favorites}
          defaultLanguage="urdu"
          useActualCounts={true}
          directoryVariant="urdu"
        />
      ) : activeTab === 'english' ? (
        <CategoryDirectory
          profiles={filteredEnglishProfiles}
          sectionKicker="ENGLISH POETS INDEX"
          sectionTitle={
            selectedTopic === 'All'
              ? 'Kid-Safe Classic English Poets — switch anytime between English & اردو'
              : `English Poets featuring "${selectedTopic}" poems`
          }
          sectionTitleUrdu="انگریزی شعراء اور ان کا اردو ترجمہ"
          onOpenReaderModal={onSelectPoetry}
          onFavorite={onFavorite}
          favorites={favorites}
          defaultLanguage="english"
          useActualCounts={true}
          directoryVariant="english"
        />
      ) : (
        /* UNIFIED BILINGUAL POEMS FEED */
        <div className="space-y-6">
          {/* Feed Language Toggle Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-slate-200/90 shadow-xs">
            <div className="text-xs sm:text-sm font-bold text-slate-700">
              Showing <span className="text-sky-700 font-mono">{filteredFeed.length}</span>{' '}
              {selectedTopic === 'All' ? 'Urdu & English poems' : `poems in "${selectedTopic}"`}
            </div>

            <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-xl border border-slate-200/70 self-start sm:self-auto shrink-0">
              {(
                [
                  { id: 'urdu', label: 'اردو' },
                  { id: 'english', label: 'English' },
                  { id: 'both', label: 'Both' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setFeedLanguage(opt.id)}
                  className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                    feedLanguage === opt.id
                      ? 'bg-sky-600 text-white shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Poetry Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {filteredFeed.map((item) => {
              const showUrdu = Boolean(item.contentBodyUrdu) && (feedLanguage !== 'english' || !item.contentBody);
              const showEnglish = Boolean(item.contentBody) && (feedLanguage !== 'urdu' || !item.contentBodyUrdu);

              return (
                <div
                  key={item.id}
                  onClick={() => onSelectPoetry(item)}
                  className="group relative flex flex-col justify-between p-7 sm:p-8 bg-white rounded-3xl border border-slate-200 hover:border-sky-400 hover:shadow-xl transition-all cursor-pointer text-left overflow-hidden poetry-paper"
                >
                  {/* Top metadata */}
                  <div>
                    <div className="flex items-center justify-between text-xs sm:text-sm text-slate-600 mb-5 pb-3.5 border-b border-slate-100 gap-2">
                      <div className="flex items-center gap-2 font-medium min-w-0">
                        <span className="font-bold text-sky-700 shrink-0">
                          {item.subcategory || 'Poetry'}
                        </span>
                        <span aria-hidden="true" className="text-slate-300">·</span>
                        <span className="text-slate-800 font-semibold truncate">
                          {feedLanguage === 'urdu'
                            ? item.poetName || item.author
                            : item.author || item.poetName}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          onClick={(e) => handleQuickCopy(e, item)}
                          title="Copy poem"
                          className="p-2 text-slate-400 hover:text-slate-800 rounded-xl hover:bg-slate-100 transition-colors cursor-pointer"
                        >
                          {copiedId === item.id ? (
                            <span className="text-xs text-emerald-600 font-bold flex items-center gap-1">
                              <Check className="w-3.5 h-3.5" /> Copied
                            </span>
                          ) : (
                            <Copy className="w-4 h-4" />
                          )}
                        </button>

                        {onFavorite && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onFavorite(item);
                            }}
                            title="Save verse"
                            className="p-2 text-slate-400 hover:text-rose-500 rounded-xl hover:bg-slate-100 transition-colors cursor-pointer"
                          >
                            <Heart
                              className={`w-4 h-4 ${
                                favorites[item.id] ? 'fill-rose-500 text-rose-500' : ''
                              }`}
                            />
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Title Lockup */}
                    <div className="mb-4 space-y-1">
                      {item.titleUrdu && (feedLanguage !== 'english' || !item.title) && (
                        <h3 className="font-urdu text-2xl font-bold text-slate-900 text-right leading-normal break-words">
                          {item.titleUrdu}
                        </h3>
                      )}
                      {(feedLanguage !== 'urdu' || !item.titleUrdu) && (
                        <h4 className="text-lg font-extrabold text-slate-900 group-hover:text-sky-700 transition-colors break-words">
                          {item.title}
                        </h4>
                      )}
                    </div>

                    {/* Urdu Nastaliq Box */}
                    {showUrdu && (
                      <div className="p-6 rounded-2xl bg-sky-50/70 border border-sky-200 font-urdu text-xl sm:text-2xl text-slate-950 font-bold text-right leading-loose whitespace-pre-line dir-rtl mb-4 shadow-xs line-clamp-5 break-words">
                        {item.contentBodyUrdu}
                      </div>
                    )}

                    {/* English Box */}
                    {showEnglish && (
                      showUrdu ? (
                        <p className="text-sm text-slate-600 line-clamp-3 leading-relaxed italic pl-3 border-l-3 border-sky-400 break-words">
                          {item.contentBody}
                        </p>
                      ) : (
                        <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 font-serif text-base sm:text-lg text-slate-900 whitespace-pre-line leading-relaxed mb-4 line-clamp-6 break-words">
                          {item.contentBody}
                        </div>
                      )
                    )}
                  </div>

                  {/* Bottom Action Footer */}
                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs sm:text-sm text-slate-500 font-medium gap-2">
                    <div className="flex items-center gap-2 flex-wrap min-w-0">
                      {item.tags.slice(0, 2).map((tag) => (
                        <span key={tag} className="text-slate-400 font-medium truncate">
                          #{tag}
                        </span>
                      ))}
                    </div>

                    <span className="font-extrabold text-sky-700 group-hover:text-sky-800 inline-flex items-center gap-1.5 shrink-0">
                      <span>Full Reading</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
