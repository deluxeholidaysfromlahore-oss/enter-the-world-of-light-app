import React, { useState, useEffect } from 'react';
import {
  BookOpen,
  ExternalLink,
  Feather,
  Brain,
  PenTool,
  ArrowUpRight,
  Globe,
  Share2,
  Check,
  RefreshCw,
  AlertCircle,
} from 'lucide-react';

interface SeoTopicItem {
  id: string;
  name: string;
  nameUrdu: string;
  icon: React.ElementType;
  accentBg: string;
  description: string;
  query: string;
}

interface HubSummary {
  totalCategories: number;
  totalStories: number;
  totalWithImages: number;
  totalBloggerReady: number;
  totalSeoKeywords: number;
  totalTriads: number;
  publishedBlogPosts: number;
}

const SEO_TOPICS: SeoTopicItem[] = [
  {
    id: 'urdu-tracing',
    name: 'Urdu Tracing',
    nameUrdu: 'اردو ٹریسنگ',
    icon: PenTool,
    accentBg: 'bg-amber-500/20 text-amber-300',
    description: 'Printable dotted Haroof-e-Tahajji sheets, phonics guides, and handwriting practice.',
    query: 'Urdu+Tracing',
  },
  {
    id: 'classical-poetry',
    name: 'Classical Poetry',
    nameUrdu: 'کلاسیکی شاعری',
    icon: Feather,
    accentBg: 'bg-indigo-500/20 text-indigo-300',
    description: 'Commentary on Allama Iqbal, Mirza Ghalib, and timeless Urdu nazms.',
    query: 'Classical+Poetry',
  },
  {
    id: 'moral-stories',
    name: 'Moral Stories',
    nameUrdu: 'اخلاقی کہانیاں',
    icon: BookOpen,
    accentBg: 'bg-emerald-500/20 text-emerald-300',
    description: 'Value-driven bilingual bedtime tales on honesty, kindness, and courage.',
    query: 'Moral+Stories',
  },
  {
    id: 'mind-gym',
    name: 'Mind Gym',
    nameUrdu: 'ذہنی ورزش',
    icon: Brain,
    accentBg: 'bg-sky-500/20 text-sky-300',
    description: 'Speed math drills, logic puzzles, and sharp mental arithmetic workouts.',
    query: 'Mind+Gym',
  },
];

const PRIMARY_BLOG = {
  label: 'Primary Blog',
  name: 'Enter the World of Light & Laughter',
  nameUrdu: 'روشنی اور مسکراہٹوں کی دنیا',
  host: 'entertheworldoflightandlaughter.blogspot.com',
  url: 'https://entertheworldoflightandlaughter.blogspot.com',
  summary: 'Phonics guides, worksheets, story transcripts, and family lessons.',
};

const SECONDARY_BLOG = {
  label: 'Insights Blog',
  name: 'Light & Laughter Insights',
  nameUrdu: 'بصیرت و ادبی تجزیات',
  host: 'entertheworldoflightinsights.blogspot.com',
  url: 'https://entertheworldoflightinsights.blogspot.com',
  summary: 'Literary critique of Urdu poetry, curriculum essays, and mind gym research.',
};

interface BlogPromotionHubProps {
  compactInAbout?: boolean;
}

export const BlogPromotionHub: React.FC<BlogPromotionHubProps> = ({
  compactInAbout = true,
}) => {
  const [selectedTopicId, setSelectedTopicId] = useState<string>('urdu-tracing');
  const [copiedLink, setCopiedLink] = useState<string | null>(null);
  const [summary, setSummary] = useState<HubSummary | null>(null);
  const [lastSyncedAt, setLastSyncedAt] = useState<string | null>(null);
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncMessage, setSyncMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const selectedTopic = SEO_TOPICS.find((t) => t.id === selectedTopicId) || SEO_TOPICS[0];

  useEffect(() => {
    let cancelled = false;
    fetch('/api/hub/status')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && data?.success && data.summary) {
          setSummary(data.summary);
          if (data.updatedAt) setLastSyncedAt(data.updatedAt);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  const handleCopy = (url: string, label: string) => {
    navigator.clipboard.writeText(url).then(() => {
      setCopiedLink(label);
      setTimeout(() => setCopiedLink(null), 2000);
    }).catch(() => {});
  };

  const handleOneClickSync = async () => {
    if (isSyncing) return;
    setIsSyncing(true);
    setSyncMessage(null);
    try {
      const res = await fetch('/api/hub/one-click-sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      });
      const data = await res.json();
      if (!res.ok || !data?.success) {
        throw new Error(data?.error || 'Sync failed');
      }
      if (data.summary) setSummary(data.summary);
      if (data.syncedAt) setLastSyncedAt(data.syncedAt);
      setSyncMessage({
        type: 'success',
        text: data.message || 'All stories, images & SEO links synced automatically.',
      });
    } catch (err: any) {
      setSyncMessage({
        type: 'error',
        text: err?.message || 'Could not complete sync right now. Please try again.',
      });
    } finally {
      setIsSyncing(false);
    }
  };

  const formatSyncTime = (iso: string | null) => {
    if (!iso) return null;
    try {
      return new Date(iso).toLocaleString(undefined, {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return null;
    }
  };

  return (
    <section
      aria-label="Official Blogger Publications Hub"
      className={compactInAbout ? 'w-full max-w-4xl mx-auto' : 'w-full max-w-4xl mx-auto px-4 sm:px-6'}
    >
      <div className="rounded-2xl bg-slate-900 text-white border border-slate-800 shadow-md overflow-hidden">
        {/* Compact Header + One-Click Backend Sync */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 py-3.5 sm:px-5 border-b border-slate-800">
          <div className="text-left min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-medium text-sky-300">
              <Globe className="w-3.5 h-3.5 shrink-0" />
              <span>Official Publications Network</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span dir="rtl" lang="ur" className="text-sky-200/90">
                بلاگ نیٹ ورک
              </span>
            </div>
            <h3 className="text-base sm:text-lg font-bold tracking-tight text-white mt-0.5">
              Twin Blogger Archives &amp; Auto-Sync
            </h3>
            {summary && (
              <p className="text-[11px] text-slate-400 mt-0.5 tabular-nums">
                {summary.totalStories} Stories · {summary.totalCategories} Categories ·{' '}
                {summary.totalSeoKeywords} SEO Keywords · {summary.totalTriads} Linked Hubs
                {formatSyncTime(lastSyncedAt) ? ` · Last synced ${formatSyncTime(lastSyncedAt)}` : ''}
              </p>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleOneClickSync}
              disabled={isSyncing}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 disabled:opacity-60 text-slate-950 font-bold text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 shrink-0 ${isSyncing ? 'animate-spin' : ''}`} />
              <span>{isSyncing ? 'Syncing...' : '1-Click Auto Sync'}</span>
            </button>
          </div>
        </div>

        {/* Live Feedback Banner */}
        {syncMessage && (
          <div
            className={`px-4 py-2 sm:px-5 text-xs font-medium flex items-center gap-2 border-b border-slate-800 ${
              syncMessage.type === 'success'
                ? 'bg-emerald-950/60 text-emerald-200'
                : 'bg-rose-950/60 text-rose-200'
            }`}
          >
            {syncMessage.type === 'success' ? (
              <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            ) : (
              <AlertCircle className="w-3.5 h-3.5 text-rose-400 shrink-0" />
            )}
            <span>{syncMessage.text}</span>
          </div>
        )}

        {/* Compact Two-Column Blog Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-800">
          {[
            { data: PRIMARY_BLOG, key: 'Primary', btnClass: 'bg-amber-500 hover:bg-amber-400 text-slate-950', labelClass: 'text-amber-300' },
            { data: SECONDARY_BLOG, key: 'Insights', btnClass: 'bg-indigo-600 hover:bg-indigo-500 text-white', labelClass: 'text-indigo-300' },
          ].map(({ data, key, btnClass, labelClass }) => (
            <div key={key} className="p-4 sm:px-5 flex flex-col justify-between gap-2.5 text-left">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className={`text-[11px] font-semibold ${labelClass}`}>
                    {data.label}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy(data.url, key)}
                    className="inline-flex items-center gap-1 text-[11px] text-slate-400 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {copiedLink === key ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-400" />
                        <span className="text-emerald-400">Copied</span>
                      </>
                    ) : (
                      <>
                        <Share2 className="w-3 h-3" />
                        <span>Copy link</span>
                      </>
                    )}
                  </button>
                </div>
                <h4 className="text-sm sm:text-[15px] font-bold text-white mt-1 leading-snug">
                  {data.name}
                </h4>
                <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">
                  {data.summary}
                </p>
              </div>

              <div className="flex items-center justify-between gap-2 pt-1">
                <span className="text-[11px] font-mono text-slate-500 truncate min-w-0">
                  {data.host}
                </span>
                <a
                  href={data.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${btnClass}`}
                >
                  <span>Visit</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Compact Interactive Topic Bar */}
        <div className="border-t border-slate-800 px-4 py-3 sm:px-5 bg-slate-950/60">
          <div className="flex flex-wrap items-center gap-1.5">
            {SEO_TOPICS.map((topic) => {
              const Icon = topic.icon;
              const isSelected = topic.id === selectedTopicId;
              return (
                <button
                  type="button"
                  key={topic.id}
                  onClick={() => setSelectedTopicId(topic.id)}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? 'bg-slate-800 text-white ring-1 ring-sky-400/60'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                  }`}
                >
                  <span className={`p-1 rounded ${topic.accentBg}`}>
                    <Icon className="w-3 h-3" />
                  </span>
                  <span>{topic.name}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-left">
            <div className="min-w-0 flex-1">
              <p className="text-xs text-slate-300 leading-relaxed">
                <span className="font-semibold text-white">{selectedTopic.name}</span>
                <span aria-hidden="true" className="mx-1.5 text-slate-600">·</span>
                <span dir="rtl" lang="ur" className="text-slate-300">
                  {selectedTopic.nameUrdu}
                </span>
                <span aria-hidden="true" className="mx-1.5 text-slate-600">—</span>
                <span className="text-slate-400">{selectedTopic.description}</span>
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <a
                href={`${PRIMARY_BLOG.url}/search?q=${selectedTopic.query}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-300 hover:text-amber-200 whitespace-nowrap"
              >
                <span>Primary</span>
                <ExternalLink className="w-3 h-3" />
              </a>
              <span aria-hidden="true" className="text-slate-700">|</span>
              <a
                href={`${SECONDARY_BLOG.url}/search?q=${selectedTopic.query}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-indigo-300 hover:text-indigo-200 whitespace-nowrap"
              >
                <span>Insights</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
