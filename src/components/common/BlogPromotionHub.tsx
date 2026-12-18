import React, { useState } from 'react';
import {
  BookOpen,
  ExternalLink,
  Sparkles,
  Feather,
  Brain,
  PenTool,
  ArrowUpRight,
  Globe,
  Share2,
  Check,
  TrendingUp,
  BookmarkCheck,
  Layers,
} from 'lucide-react';

interface SeoTopicChip {
  id: string;
  name: string;
  nameUrdu: string;
  icon: React.ElementType;
  color: string;
  bgColor: string;
  borderColor: string;
  textColor: string;
  description: string;
  seoKeywords: string[];
  primarySearchQuery: string;
  secondarySearchQuery: string;
}

const SEO_TOPICS: SeoTopicChip[] = [
  {
    id: 'urdu-tracing',
    name: 'Urdu Tracing',
    nameUrdu: 'اردو ٹریسنگ و حروف',
    icon: PenTool,
    color: 'from-amber-500 to-orange-500',
    bgColor: 'bg-amber-50 hover:bg-amber-100/80',
    borderColor: 'border-amber-200/90 hover:border-amber-400',
    textColor: 'text-amber-800',
    description:
      'Printable dotted tracing sheets, stroke-order rules, Haroof-e-Tahajji phonics, and handwriting mastery for toddlers and beginners.',
    seoKeywords: ['#UrduTracing', '#HaroofETahajji', '#UrduPhonics', '#PreschoolWorksheets'],
    primarySearchQuery: 'Urdu+Tracing',
    secondarySearchQuery: 'Urdu+Tracing',
  },
  {
    id: 'classical-poetry',
    name: 'Classical Poetry',
    nameUrdu: 'کلاسیکی اردو شاعری',
    icon: Feather,
    color: 'from-purple-500 to-indigo-600',
    bgColor: 'bg-purple-50 hover:bg-purple-100/80',
    borderColor: 'border-purple-200/90 hover:border-purple-400',
    textColor: 'text-purple-800',
    description:
      "Deep literary commentary on Allama Iqbal's Khudi, Mirza Ghalib's timeless couplets, and Faiz Ahmad Faiz's progressive nazms.",
    seoKeywords: ['#AllamaIqbal', '#MirzaGhalib', '#FaizAhmadFaiz', '#UrduPoetry', '#Khudi'],
    primarySearchQuery: 'Classical+Poetry',
    secondarySearchQuery: 'Classical+Poetry',
  },
  {
    id: 'moral-stories',
    name: 'Moral Stories',
    nameUrdu: 'اخلاقی کہانیاں و سبق آموز قصے',
    icon: BookOpen,
    color: 'from-emerald-500 to-teal-600',
    bgColor: 'bg-emerald-50 hover:bg-emerald-100/80',
    borderColor: 'border-emerald-200/90 hover:border-emerald-400',
    textColor: 'text-emerald-800',
    description:
      'Value-driven narratives on honesty, gratitude, perseverance, and character-building tales designed for bilingual families.',
    seoKeywords: ['#MoralStories', '#KidsCharacterBuilding', '#IslamicWisdom', '#BedtimeStories'],
    primarySearchQuery: 'Moral+Stories',
    secondarySearchQuery: 'Moral+Stories',
  },
  {
    id: 'mind-gym',
    name: 'Mind Gym',
    nameUrdu: 'ذہنی ورزش و اسپیڈ میتھ',
    icon: Brain,
    color: 'from-sky-500 to-blue-600',
    bgColor: 'bg-sky-50 hover:bg-sky-100/80',
    borderColor: 'border-sky-200/90 hover:border-sky-400',
    textColor: 'text-sky-800',
    description:
      'Speed math calculation shortcuts, mental arithmetic drills, logical thinking puzzles, and neuro-agility workouts for sharp minds.',
    seoKeywords: ['#MindGym', '#SpeedMath', '#MentalArithmetic', '#BrainPuzzles', '#CognitiveAgility'],
    primarySearchQuery: 'Mind+Gym',
    secondarySearchQuery: 'Mind+Gym',
  },
];

const PRIMARY_BLOG = {
  name: 'Enter the World of Light & Laughter',
  nameUrdu: 'روشنی اور مسکراہٹوں کی دنیا (مین بلاگ)',
  url: 'https://entertheworldoflightandlaughter.blogspot.com',
  badge: 'Primary Publication',
  badgeColor: 'bg-amber-500/10 text-amber-700 border-amber-300',
  summary:
    'Our flagship educational publication hosting step-by-step phonics guides, downloadable worksheets, moral video transcripts, and illustrated lessons.',
  stats: '150+ Curated Articles • 24/7 Educational Resources',
  tagline: 'Kids Learning, Phonics & Family Wisdom',
};

const SECONDARY_BLOG = {
  name: 'Light & Laughter Insights',
  nameUrdu: 'بصیرت و ادبی تجزیات (سیکنڈری بلاگ)',
  url: 'https://entertheworldoflightinsights.blogspot.com',
  badge: 'Insights & Literary Essays',
  badgeColor: 'bg-indigo-500/10 text-indigo-700 border-indigo-300',
  summary:
    'Dedicated analytical portal featuring deep literary critique of classical Urdu poetry, intellectual essays, curriculum philosophy, and speed math research.',
  stats: 'In-Depth Analytical Essays • Cognitive Research',
  tagline: 'Philosophy, Literary Critique & Mind Gym',
};

export const BlogPromotionHub: React.FC = () => {
  const [selectedTopicId, setSelectedTopicId] = useState<string>('urdu-tracing');
  const [copiedLink, setCopiedLink] = useState<string | null>(null);

  const selectedTopic = SEO_TOPICS.find((t) => t.id === selectedTopicId) || SEO_TOPICS[0];

  const handleCopy = (url: string, label: string) => {
    navigator.clipboard.writeText(url).then(() => {
      setCopiedLink(label);
      setTimeout(() => setCopiedLink(null), 2500);
    });
  };

  return (
    <section
      aria-label="Official Blogger Publications & SEO Hub"
      className="w-full max-w-5xl mx-auto px-4 sm:px-6 mt-8 mb-2"
    >
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 text-white shadow-xl border border-slate-800 p-4 sm:p-6">
        {/* Subtle decorative background glows */}
        <div className="absolute -top-20 -left-20 w-72 h-72 bg-[radial-gradient(circle,rgba(14,165,233,0.14)_0%,transparent_70%)] rounded-full pointer-events-none" />
        <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-[radial-gradient(circle,rgba(245,158,11,0.14)_0%,transparent_70%)] rounded-full pointer-events-none" />

        {/* Section Header */}
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-800/90">
          <div className="text-left min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-sky-300 text-[11px] font-semibold tracking-wide mb-1.5">
              <Globe className="w-3.5 h-3.5 shrink-0" />
              <span>Official Blogger Network</span>
              <span aria-hidden="true" className="text-slate-500">·</span>
              <span dir="rtl" lang="ur" className="text-sky-200/90">
                بلاگ نیٹ ورک
              </span>
            </div>
            <h2 className="text-lg sm:text-xl font-bold tracking-tight text-white [text-wrap:balance]">
              Official Publications &amp; Deep-Dive Archives
            </h2>
            <p className="text-xs sm:text-[13px] text-slate-300 mt-1 max-w-xl leading-relaxed">
              Explore our twin Blogger publications for printable tracing worksheets, classical Urdu poetry commentary, moral guides, and speed math drills.
            </p>
          </div>

          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 shrink-0">
            <a
              href={PRIMARY_BLOG.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-sm transition-colors whitespace-nowrap shrink-0"
            >
              <span>Visit Primary Blog</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href={SECONDARY_BLOG.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold text-xs transition-colors whitespace-nowrap shrink-0"
            >
              <span>Read Insights</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Two Featured Blog Showcase Cards */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
          {/* Primary Blog Card */}
          <div className="rounded-xl bg-slate-800/60 border border-amber-500/25 p-4 flex flex-col justify-between hover:border-amber-400/50 transition-colors group">
            <div className="text-left">
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-300">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span>{PRIMARY_BLOG.badge}</span>
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy(PRIMARY_BLOG.url, 'Primary')}
                  className="text-[11px] text-slate-300 hover:text-white inline-flex items-center gap-1 px-2 py-1 rounded-md bg-slate-900/70 hover:bg-slate-700 border border-slate-700/80 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  title="Copy link"
                >
                  {copiedLink === 'Primary' ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-400" />
                      <span className="text-emerald-400 font-semibold">Copied</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="w-3 h-3" />
                      <span>Share</span>
                    </>
                  )}
                </button>
              </div>

              <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-amber-300 transition-colors leading-snug">
                {PRIMARY_BLOG.name}
              </h3>
              <p className="text-left mt-0.5">
                <span dir="rtl" lang="ur" className="inline-block text-xs text-amber-200/85 font-medium leading-normal">
                  {PRIMARY_BLOG.nameUrdu}
                </span>
              </p>
              <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                {PRIMARY_BLOG.summary}
              </p>

              <div className="mt-3 pt-2.5 border-t border-slate-700/60 space-y-0.5 text-[11px]">
                <p className="font-mono text-amber-300/90 truncate">
                  entertheworldoflightandlaughter.blogspot.com
                </p>
                <p className="text-slate-400">
                  150+ Curated Articles · 24/7 Educational Resources
                </p>
              </div>
            </div>

            <div className="mt-3.5">
              <a
                href={PRIMARY_BLOG.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition-colors whitespace-nowrap"
              >
                <span>Open Primary Blog</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Secondary Blog Card */}
          <div className="rounded-xl bg-slate-800/60 border border-indigo-500/25 p-4 flex flex-col justify-between hover:border-indigo-400/50 transition-colors group">
            <div className="text-left">
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-indigo-300">
                  <Layers className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                  <span>{SECONDARY_BLOG.badge}</span>
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy(SECONDARY_BLOG.url, 'Secondary')}
                  className="text-[11px] text-slate-300 hover:text-white inline-flex items-center gap-1 px-2 py-1 rounded-md bg-slate-900/70 hover:bg-slate-700 border border-slate-700/80 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  title="Copy link"
                >
                  {copiedLink === 'Secondary' ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-400" />
                      <span className="text-emerald-400 font-semibold">Copied</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="w-3 h-3" />
                      <span>Share</span>
                    </>
                  )}
                </button>
              </div>

              <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-indigo-300 transition-colors leading-snug">
                {SECONDARY_BLOG.name}
              </h3>
              <p className="text-left mt-0.5">
                <span dir="rtl" lang="ur" className="inline-block text-xs text-indigo-200/85 font-medium leading-normal">
                  {SECONDARY_BLOG.nameUrdu}
                </span>
              </p>
              <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                {SECONDARY_BLOG.summary}
              </p>

              <div className="mt-3 pt-2.5 border-t border-slate-700/60 space-y-0.5 text-[11px]">
                <p className="font-mono text-indigo-300/90 truncate">
                  entertheworldoflightinsights.blogspot.com
                </p>
                <p className="text-slate-400">
                  In-Depth Analytical Essays · Cognitive Research
                </p>
              </div>
            </div>

            <div className="mt-3.5">
              <a
                href={SECONDARY_BLOG.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs transition-colors whitespace-nowrap"
              >
                <span>Open Insights Blog</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* SEO Topic Chips Section */}
        <div className="relative z-10 pt-4 border-t border-slate-800/80">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3 text-left">
            <div>
              <div className="flex items-center gap-1.5">
                <TrendingUp className="w-4 h-4 text-sky-400 shrink-0" />
                <h4 className="text-sm sm:text-base font-bold text-white">
                  Trending SEO Topic Hubs
                </h4>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Select a topic to view details and jump directly to curated archives on both publications.
              </p>
            </div>
            <span className="text-xs font-medium text-slate-400 shrink-0">
              4 Pillar Topics
            </span>
          </div>

          {/* Interactive Topic Tabs */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
            {SEO_TOPICS.map((topic) => {
              const Icon = topic.icon;
              const isSelected = topic.id === selectedTopicId;
              return (
                <button
                  type="button"
                  key={topic.id}
                  onClick={() => setSelectedTopicId(topic.id)}
                  className={`flex items-center gap-2.5 text-left p-2.5 rounded-xl border transition-colors cursor-pointer min-w-0 ${
                    isSelected
                      ? 'bg-slate-800/95 border-sky-400 shadow-sm'
                      : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 hover:bg-slate-800/50'
                  }`}
                >
                  <div
                    className={`p-1.5 rounded-lg bg-gradient-to-br ${topic.color} text-white shrink-0`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                  <div className="min-w-0 flex-1 text-left">
                    <span className="block font-bold text-xs text-white truncate leading-tight">
                      {topic.name}
                    </span>
                    <span dir="rtl" lang="ur" className="block text-[11px] text-slate-400 truncate text-left mt-0.5 leading-normal">
                      {topic.nameUrdu}
                    </span>
                  </div>
                  {isSelected && (
                    <BookmarkCheck className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Selected Topic Detailed Actions Box */}
          <div className="mt-3 rounded-xl bg-slate-950/75 border border-slate-800/90 p-3.5 flex flex-col md:flex-row md:items-center justify-between gap-3.5">
            <div className="min-w-0 flex-1 text-left">
              <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 mb-1">
                <span className="text-[11px] font-bold uppercase tracking-wider text-sky-400 shrink-0">
                  Topic in Focus:
                </span>
                <span className="font-bold text-white text-xs sm:text-sm">
                  {selectedTopic.name}
                </span>
                <span aria-hidden="true" className="text-slate-500 text-xs">·</span>
                <span dir="rtl" lang="ur" className="text-xs text-slate-300 font-medium">
                  {selectedTopic.nameUrdu}
                </span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {selectedTopic.description}
              </p>
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 mt-1.5 text-[11px] font-mono text-sky-300/80">
                {selectedTopic.seoKeywords.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>

            {/* Direct Jump Buttons to Both Blogs for this Topic */}
            <div className="flex flex-row md:flex-col gap-2 shrink-0">
              <a
                href={`${PRIMARY_BLOG.url}/search?q=${selectedTopic.primarySearchQuery}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 md:flex-none md:w-44 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition-colors whitespace-nowrap"
              >
                <span>Read on Primary Blog</span>
                <ExternalLink className="w-3 h-3 shrink-0" />
              </a>
              <a
                href={`${SECONDARY_BLOG.url}/search?q=${selectedTopic.secondarySearchQuery}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 md:flex-none md:w-44 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold text-xs transition-colors whitespace-nowrap"
              >
                <span>Read on Insights Blog</span>
                <ExternalLink className="w-3 h-3 shrink-0" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
