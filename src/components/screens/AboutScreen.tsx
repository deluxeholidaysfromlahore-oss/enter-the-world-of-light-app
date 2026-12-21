import React, { useState } from 'react';
import {
  ArrowRight,
  Baby,
  BookOpen,
  Calendar,
  Check,
  Compass,
  Copy,
  Feather,
  Gamepad2,
  Heart,
  Mail,
  MessageCircle,
  PenTool,
  ShieldCheck,
  Sun,
  Youtube,
  ExternalLink,
} from 'lucide-react';
import { ScreenType } from '../../types';
import { BlogPromotionHub } from '../common/BlogPromotionHub';
import { FooterSocialLinks } from '../common/FooterSocialLinks';
import kidsModeFrameImg from '../../assets/images/about_kids_mode_frame_1797856209773.jpg';

interface AboutScreenProps {
  onNavigate: (screen: ScreenType) => void;
  onToggleKidsMode: () => void;
}

type StoryChapterId = 'why' | 'building' | 'promise';

interface PlatformModule {
  id: string;
  screen: ScreenType;
  isKids?: boolean;
  title: string;
  titleUrdu: string;
  summary: string;
  metric: string;
  icon: React.ElementType;
  iconStyle: string;
}

const PLATFORM_MODULES: PlatformModule[] = [
  {
    id: 'stories',
    screen: 'stories',
    title: 'Children’s Story Library',
    titleUrdu: 'بچوں کی کہانیاں',
    summary:
      'Original moral fables written in English, Urdu, and Roman Urdu — paired with bespoke illustrations and daily reading progress.',
    metric: '401 stories · 63 categories',
    icon: BookOpen,
    iconStyle: 'bg-sky-100 text-sky-700',
  },
  {
    id: 'poetry',
    screen: 'poetry',
    title: 'Classical Urdu Poetry',
    titleUrdu: 'کلاسیکی اردو شاعری',
    summary:
      'Timeless couplets and nazms from Iqbal, Ghalib, Faiz, and heritage poets presented with clean Nastaliq typography and meaning.',
    metric: 'Curated literary archive',
    icon: Feather,
    iconStyle: 'bg-amber-100 text-amber-800',
  },
  {
    id: 'learn',
    screen: 'learn',
    title: 'Bilingual Learn Studio',
    titleUrdu: 'تعلیمی اسٹوڈیو',
    summary:
      'Step-by-step Qaida phonics, English vocabulary, science wonders, and structured foundations built for curious young minds.',
    metric: 'English · Urdu lessons',
    icon: Compass,
    iconStyle: 'bg-indigo-100 text-indigo-700',
  },
  {
    id: 'play-practice',
    screen: 'practice',
    title: 'Practice Lab & Play Arcade',
    titleUrdu: 'مشق اور ذہنی کھیل',
    summary:
      'Handwriting tracing, speed math drills, quizzes, and brain challenges that turn everyday revision into joyful momentum.',
    metric: 'Interactive drills · XP',
    icon: PenTool,
    iconStyle: 'bg-emerald-100 text-emerald-700',
  },
  {
    id: 'daily',
    screen: 'daily',
    title: 'Daily Wisdom & 24h Spotlight',
    titleUrdu: 'آج کی حکمت اور کہانی',
    summary:
      'Every calendar day brings a fresh moral quote and rotates a new story across English, Urdu, and Roman Urdu automatically.',
    metric: 'Refreshes every 24 hours',
    icon: Calendar,
    iconStyle: 'bg-teal-100 text-teal-700',
  },
  {
    id: 'kids',
    screen: 'kids',
    isKids: true,
    title: 'Dedicated Kids Portal',
    titleUrdu: 'بچوں کے لیے محفوظ پورٹل',
    summary:
      'A calm, clutter-free space tailored for younger children to explore stories, nursery rhymes, alphabets, and games safely.',
    metric: 'Distraction-free mode',
    icon: Baby,
    iconStyle: 'bg-orange-100 text-orange-700',
  },
];

const ROADMAP_STEPS = [
  {
    num: '01',
    phase: 'Completed',
    title: '401 Original Trilingual Stories & Art',
    detail:
      'Every story from CS-001 to CS-401 is authored in English, Urdu, and Roman Urdu across 63 moral and educational categories with matched illustrations.',
    active: false,
  },
  {
    num: '02',
    phase: 'Completed',
    title: 'Cloud Sync & Daily Rotation System',
    detail:
      'Firebase authentication and Firestore sync keep reading progress and favorites saved across devices, alongside our automated 24-hour Story Spotlight.',
    active: false,
  },
  {
    num: '03',
    phase: 'In Progress',
    title: 'Audio Narration, Printable Worksheets & Video Shorts',
    detail:
      'We are expanding voice-guided reading, downloadable Haroof-e-Tahajji tracing sheets, and short visual moral lessons synced with YouTube.',
    active: true,
  },
  {
    num: '04',
    phase: 'Upcoming',
    title: 'Deeper Family & Classroom Tools',
    detail:
      'Parent reading summaries, printable story booklets, and seamless one-click publishing across our twin Blogger archives.',
    active: false,
  },
];

const PROMISE_PILLARS = [
  {
    title: 'Purpose Over Noise',
    text: 'No clickbait, no chaotic pop-up clutter — every screen is built to protect a child’s attention and nurture curiosity.',
    icon: Sun,
  },
  {
    title: 'Bilingual Heritage Pride',
    text: 'Children deserve fluent English skills without losing touch with Urdu script, classical poetry, and family values.',
    icon: Heart,
  },
  {
    title: 'Original & Respectful Content',
    text: 'All 401 stories follow an originality review workflow with clear moral takeaways rooted in empathy, honesty, and courage.',
    icon: ShieldCheck,
  },
  {
    title: 'Always Learning, Always Improving',
    text: 'We build in public with real families, refining speed, mobile readability, and new audio/visual lessons every week.',
    icon: Gamepad2,
  },
];

const SUPPORT_EMAIL = 'EntertheWorldofLight@gmail.com';

export const AboutScreen: React.FC<AboutScreenProps> = ({
  onNavigate,
  onToggleKidsMode,
}) => {
  const [chapter, setChapter] = useState<StoryChapterId>('why');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [frameImageFailed, setFrameImageFailed] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard
      .writeText(SUPPORT_EMAIL)
      .then(() => {
        setCopiedEmail(true);
        setTimeout(() => setCopiedEmail(false), 2200);
      })
      .catch(() => {});
  };

  return (
    <div className="space-y-10 pb-12 max-w-6xl mx-auto">
      {/* Editorial Storytelling Hero */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-sky-50 via-white to-amber-50/80 border border-slate-200/90 shadow-sm p-6 sm:p-10 lg:p-12">
        {/* Subtle geometric ambient accents */}
        <div
          aria-hidden="true"
          className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[radial-gradient(circle,rgba(14,165,233,0.14)_0%,transparent_70%)] pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-[radial-gradient(circle,rgba(245,158,11,0.14)_0%,transparent_70%)] pointer-events-none"
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-5 text-left">
            <p className="text-xs font-semibold text-sky-700 tracking-wide">
              Our Story · Mission &amp; Craft ·{' '}
              <span dir="rtl" lang="ur" className="text-amber-700 font-bold">
                روشنی اور مسکراہٹوں کی دنیا
              </span>
            </p>

            <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-slate-900 tracking-tight leading-[1.15] [text-wrap:balance]">
              Built to bring light, values, and joyful bilingual learning into every home.
            </h1>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
              <strong>Enter the World of Light &amp; Laughter</strong> started with a simple question:
              why do families have to choose between fun digital apps and meaningful cultural education?
              We built one warm, trustworthy home where children read moral stories in English, Urdu,
              and Roman Urdu, explore classical poetry, sharpen their minds, and grow with confidence.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('stories')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-bold shadow-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Explore 401 Stories</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={onToggleKidsMode}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-amber-50 text-slate-900 border border-slate-300 hover:border-amber-400 text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
              >
                <Baby className="w-4 h-4 text-amber-600" />
                <span>Open Kids Mode</span>
              </button>
            </div>
          </div>

          {/* Right Interactive Kids Mode Showcase Frame */}
          <div className="lg:col-span-4">
            <button
              type="button"
              onClick={onToggleKidsMode}
              className="group w-full text-left rounded-2xl bg-white p-2.5 border-2 border-amber-300/90 shadow-md hover:shadow-lg hover:border-sky-400 transition-all cursor-pointer"
              aria-label="Open Kids Mode"
            >
              <div className="relative overflow-hidden rounded-xl aspect-[4/3] bg-gradient-to-br from-sky-100 via-white to-amber-100 border border-amber-200/70">
                {frameImageFailed ? (
                  <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-amber-800 p-4 text-center">
                    <Baby className="w-10 h-10 text-amber-600" />
                    <span className="text-sm font-bold">Kids Light World</span>
                  </div>
                ) : (
                  <img
                    src={kidsModeFrameImg}
                    alt="Children happily reading bilingual Urdu and English stories inside Kids Mode"
                    referrerPolicy="no-referrer"
                    onError={() => setFrameImageFailed(true)}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                )}
              </div>

              <div className="px-1.5 pt-3 pb-1 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-extrabold text-slate-900 group-hover:text-sky-700 transition-colors">
                    Kids Mode · Light World
                  </span>
                  <ArrowRight className="w-4 h-4 text-amber-600 group-hover:translate-x-0.5 transition-transform shrink-0" />
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  A safe, ad-free corner where little learners read bilingual stories, play phonics games, and explore bright moral tales.
                </p>
                <p
                  dir="rtl"
                  lang="ur"
                  className="font-urdu text-sm text-amber-800 font-semibold text-right pt-0.5"
                >
                  بچوں کے لیے محفوظ، رنگین اور تعلیمی دنیا
                </p>
              </div>
            </button>
          </div>
        </div>

        {/* Clean Unboxed Proof Numbers Row */}
        <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-6 mt-10 pt-8 border-t border-slate-200/80">
          {[
            { value: '401', label: 'Original stories', sub: 'CS-001 to CS-401' },
            { value: '63', label: 'Curated categories', sub: 'Moral, science & life skills' },
            { value: '3', label: 'Languages side-by-side', sub: 'English · Urdu · Roman Urdu' },
            { value: '2', label: 'Twin Blogger journals', sub: 'Deep-dive guides & essays' },
          ].map((stat) => (
            <div key={stat.label} className="text-left">
              <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 tabular-nums tracking-tight">
                {stat.value}
              </p>
              <p className="text-xs sm:text-sm font-semibold text-slate-800 mt-0.5">
                {stat.label}
              </p>
              <p className="text-xs text-slate-500">{stat.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive 3-Chapter Narrative Switcher */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="text-left">
            <p className="text-xs font-semibold text-sky-700">Inside Our Work</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mt-0.5">
              Why we exist &amp; what we are building
            </h2>
          </div>

          {/* Segmented Chapter Control */}
          <div
            role="tablist"
            aria-label="About chapters"
            className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-xl border border-slate-200/80 self-start sm:self-auto"
          >
            {(
              [
                { id: 'why', label: 'Why We Built It' },
                { id: 'building', label: "What We're Building" },
                { id: 'promise', label: 'Our Promise' },
              ] as const
            ).map((tab) => {
              const active = chapter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setChapter(tab.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Chapter 1: Why We Built It */}
        {chapter === 'why' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                index: '01. The Gap',
                title: 'Too much noise, too little warmth',
                body: 'Most online kids content relies on fast flashing loops and scattered ads. Parents wanted a calmer digital companion that respects attention, language, and manners.',
                urdu: 'معیاری اور بامقصد مواد کی کمی',
              },
              {
                index: '02. The Bridge',
                title: 'Connecting Urdu heritage with modern learning',
                body: 'We pair English fluency and Roman Urdu accessibility with authentic Urdu script, classical poets like Iqbal and Ghalib, and everyday moral dilemmas children understand.',
                urdu: 'اردو، انگریزی اور رومن اردو کا سنگم',
              },
              {
                index: '03. The Goal',
                title: 'A daily habit families look forward to',
                body: 'Through Daily Wisdom, a 24-hour rotating Story Spotlight, and bite-sized reading goals, five quiet minutes together each day turns into lifelong curiosity and kindness.',
                urdu: 'ہر روز نئی سیکھ اور اچھی عادت',
              },
            ].map((item) => (
              <article
                key={item.index}
                className="flex flex-col justify-between p-6 rounded-2xl bg-white border border-slate-200/90 hover:border-sky-300 transition-colors text-left"
              >
                <div className="space-y-3">
                  <p className="text-xs font-semibold text-sky-700">{item.index}</p>
                  <h3 className="text-lg font-bold text-slate-900 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.body}</p>
                </div>
                <p
                  dir="rtl"
                  lang="ur"
                  className="font-urdu text-base text-amber-800 pt-4 mt-4 border-t border-slate-100 text-right font-semibold"
                >
                  {item.urdu}
                </p>
              </article>
            ))}
          </div>
        )}

        {/* Chapter 2: What We're Building (Live Interactive Module Grid) */}
        {chapter === 'building' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {PLATFORM_MODULES.map((mod) => {
              const Icon = mod.icon;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => (mod.isKids ? onToggleKidsMode() : onNavigate(mod.screen))}
                  className="group text-left p-5 rounded-2xl bg-white border border-slate-200/90 hover:border-sky-400 hover:shadow-md transition-all flex flex-col justify-between gap-4 cursor-pointer"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${mod.iconStyle}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <span
                        dir="rtl"
                        lang="ur"
                        className="font-urdu text-sm text-slate-500 font-semibold leading-normal"
                      >
                        {mod.titleUrdu}
                      </span>
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-slate-900 group-hover:text-sky-700 transition-colors">
                        {mod.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                        {mod.summary}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-xs">
                    <span className="text-slate-500 font-medium">{mod.metric}</span>
                    <span className="inline-flex items-center gap-1 font-bold text-sky-700 group-hover:translate-x-0.5 transition-transform">
                      <span>Open</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* Chapter 3: Our Promise */}
        {chapter === 'promise' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {PROMISE_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="p-6 rounded-2xl bg-white border border-slate-200/90 flex items-start gap-4 text-left"
                >
                  <div className="w-10 h-10 rounded-xl bg-slate-900 text-amber-300 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-base font-bold text-slate-900">{pillar.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{pillar.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Editorial Roadmap Timeline */}
      <section className="rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 text-left">
          <div>
            <p className="text-xs font-semibold text-amber-700">Live Progress</p>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mt-0.5">
              Where we are &amp; what comes next
            </h2>
          </div>
          <p className="text-xs text-slate-500">
            Updated continuously as new modules ship
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {ROADMAP_STEPS.map((step) => (
            <div
              key={step.num}
              className={`p-5 rounded-2xl border text-left flex flex-col justify-between gap-3 ${
                step.active
                  ? 'bg-sky-50/70 border-sky-300'
                  : 'bg-slate-50/70 border-slate-200/80'
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono font-bold text-slate-900 tabular-nums">
                    {step.num}
                  </span>
                  <span
                    className={`font-semibold ${
                      step.active ? 'text-sky-700' : step.phase === 'Completed' ? 'text-emerald-700' : 'text-slate-500'
                    }`}
                  >
                    {step.phase}
                  </span>
                </div>
                <h3 className="text-sm font-bold text-slate-900 leading-snug">
                  {step.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">{step.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Official Publications & 1-Click Sync Hub (Lives exclusively inside About Us) */}
      <div className="space-y-3">
        <div className="max-w-4xl mx-auto text-left px-1">
          <p className="text-xs font-semibold text-slate-500">
            Connected Ecosystem · One-Click Backend Sync
          </p>
        </div>
        <BlogPromotionHub compactInAbout={true} />
      </div>

      {/* Join Us Community Section (Above Footer) */}
      <section className="max-w-4xl mx-auto rounded-3xl bg-white border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-6">
        <div className="text-center space-y-1.5">
          <p className="text-xs font-semibold text-sky-700">
            Community · <span dir="rtl" lang="ur" className="text-amber-700">ہم سے جڑیں</span>
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Join Us
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 max-w-xl mx-auto">
            Follow daily stories, moral lessons, new videos, and printable guides across our official channels.
          </p>
        </div>

        {/* Three Primary Channel Boxes */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* WhatsApp Channel */}
          <a
            href="https://whatsapp.com/channel/0029VasZV4a60eBd8TwfTg1f"
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-2xl bg-emerald-50/70 hover:bg-emerald-50 border border-emerald-200 hover:border-emerald-400 p-5 flex flex-col justify-between gap-4 transition-all text-left"
          >
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-xs">
                <MessageCircle className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 group-hover:text-emerald-800 transition-colors">
                WhatsApp Channel
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Get daily moral stories, fresh quotes, and new app updates straight on WhatsApp.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700">
              <span>Join Channel</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </span>
          </a>

          {/* YouTube Channel */}
          <a
            href="https://www.youtube.com/@EntertheWorldofLight"
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-2xl bg-red-50/70 hover:bg-red-50 border border-red-200 hover:border-red-400 p-5 flex flex-col justify-between gap-4 transition-all text-left"
          >
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-red-600 text-white flex items-center justify-center shadow-xs">
                <Youtube className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 group-hover:text-red-700 transition-colors">
                YouTube Channel
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Watch animated story lessons, phonics shorts, and classical Urdu poetry videos.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-red-700">
              <span>Subscribe</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </span>
          </a>

          {/* Blogger Publication */}
          <a
            href="https://entertheworldoflightandlaughter.blogspot.com"
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-2xl bg-orange-50/70 hover:bg-orange-50 border border-orange-200 hover:border-orange-400 p-5 flex flex-col justify-between gap-4 transition-all text-left"
          >
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-[#FF5722] text-white flex items-center justify-center shadow-xs">
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden="true">
                  <path d="M21.976 24H2.026C.9 24 0 23.1 0 21.976V2.026C0 .9.9 0 2.025 0H22.05C23.1 0 24 .9 24 2.025v19.95C24 23.1 23.1 24 21.976 24zM18.6 10.65h-1.275c-.525 0-.675-.375-.675-.675V8.775c0-2.7-2.25-4.95-4.95-4.95H9.15c-2.7 0-4.95 2.25-4.95 4.95v6.45c0 2.7 2.25 4.95 4.95 4.95h5.7c2.7 0 4.95-2.25 4.95-4.95v-3.375c0-.675-.525-1.2-1.2-1.2zM8.925 8.1h3.375c.6 0 1.05.45 1.05 1.05s-.45 1.05-1.05 1.05H8.925c-.6 0-1.05-.45-1.05-1.05s.45-1.05 1.05-1.05zm6.15 7.8H8.925c-.6 0-1.05-.45-1.05-1.05s.45-1.05 1.05-1.05h6.15c.6 0 1.05.45 1.05 1.05s-.45 1.05-1.05 1.05z" />
                </svg>
              </div>
              <h3 className="text-base font-bold text-slate-900 group-hover:text-orange-700 transition-colors">
                Official Blogger
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Read full illustrated articles, printable Urdu worksheets, and parent guides.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FF5722]">
              <span>Visit Blog</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </span>
          </a>
        </div>

        {/* Remaining Social Media Icons (Exact Footer Colors & Style) */}
        <div className="pt-5 border-t border-slate-100 flex flex-col items-center gap-3">
          <p className="text-xs font-medium text-slate-500">
            Also connect with us on social media
          </p>
          <FooterSocialLinks centered={true} excludeIds={['blogger']} />
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 transition-colors cursor-pointer pt-1"
          >
            {copiedEmail ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span className="text-emerald-700 font-semibold">Email copied: {SUPPORT_EMAIL}</span>
              </>
            ) : (
              <>
                <Mail className="w-3.5 h-3.5 text-slate-500" />
                <span>{SUPPORT_EMAIL}</span>
                <Copy className="w-3 h-3 text-slate-400" />
              </>
            )}
          </button>
        </div>
      </section>
    </div>
  );
};
