import React, { useState, useEffect } from 'react';
import {
  Play,
  ExternalLink,
  RefreshCw,
  X,
  AlertCircle,
} from 'lucide-react';
import { SectionHeader } from '../common/SectionHeader';

export const ShortsScreen: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [promoVideos, setPromoVideos] = useState<any[]>([]);
  const [activePromoModal, setActivePromoModal] = useState<any | null>(null);

  const loadPromoShorts = async () => {
    setIsLoading(true);
    const fetchJsonSafe = async (url: string) => {
      try {
        const res = await fetch(url);
        const contentType = res.headers.get('content-type') || '';
        if (!res.ok || !contentType.includes('application/json')) return null;
        return await res.json();
      } catch {
        return null;
      }
    };

    try {
      const apiData = await fetchJsonSafe('/api/promo-video/pipeline');
      const apiItems = Array.isArray(apiData?.items) ? apiData.items : [];
      if (apiItems.length > 0) {
        setPromoVideos(apiItems);
        return;
      }

      const staticData = await fetchJsonSafe('/storage/promo_videos/promo_pipeline_manifest.json');
      const staticItems = Array.isArray(staticData)
        ? staticData
        : Array.isArray(staticData?.items)
          ? staticData.items
          : [];
      if (staticItems.length > 0) {
        setPromoVideos(staticItems);
      }
    } catch {
      // Ignore promo pipeline fetch errors gracefully
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadPromoShorts();
  }, []);

  useEffect(() => {
    if (!activePromoModal) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActivePromoModal(null);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [activePromoModal]);

  const categories = [
    'All',
    ...Array.from(new Set(promoVideos.map((p) => p.category).filter(Boolean))),
  ];

  const filteredPromoVideos =
    activeCategory === 'All'
      ? promoVideos
      : promoVideos.filter(
          (p) => p.category?.toLowerCase() === activeCategory.toLowerCase()
        );

  return (
    <div className="space-y-6 pb-16">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <SectionHeader
            kicker="Bite-Sized Radiance"
            title="Shorts Chamber"
            titleUrdu="مختصر و پر اثر ویڈیوز"
            description="Official App Promotion Shorts (1080x1920 MP4) showcasing Kids Mode, Literature, Poetry, and Interactive Learning."
            className="mb-0"
          />
          <div className="mt-2.5 flex items-center gap-2 text-xs font-semibold">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-50 text-sky-800 border border-sky-200">
              <span className="w-2 h-2 rounded-full bg-sky-500 animate-pulse" />
              App Promotion Shorts Pipeline Active
            </span>
            <button
              onClick={loadPromoShorts}
              title="Refresh promo shorts"
              className="p-1 rounded-lg hover:bg-slate-100 text-slate-500 transition-colors cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>

        <a
          href="https://www.youtube.com/@EntertheWorldofLight/shorts"
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-xs font-semibold rounded-xl flex items-center gap-1.5 self-start sm:self-end transition-colors shrink-0 shadow-xs"
        >
          <span>YouTube Shorts</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Category selector */}
      {categories.length > 1 && (
        <div className="flex items-center gap-2 overflow-x-auto pb-1 bg-white p-3.5 rounded-2xl border border-slate-200/90 shadow-2xs">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-xl whitespace-nowrap transition-colors min-h-[40px] cursor-pointer ${
                activeCategory === cat
                  ? 'bg-sky-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      {/* Loading Skeleton */}
      {isLoading && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 animate-pulse">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
              <div className="aspect-[9/16] w-full bg-slate-200" />
              <div className="p-3 space-y-2">
                <div className="h-3.5 bg-slate-200 rounded w-3/4" />
                <div className="h-3 bg-slate-100 rounded w-1/2" />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Dedicated App Promotion Shorts Section */}
      {!isLoading && filteredPromoVideos.length > 0 && (
        <div className="bg-gradient-to-r from-sky-500/10 via-indigo-500/10 to-purple-500/10 p-5 sm:p-6 rounded-3xl border-2 border-sky-300 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-sky-600 text-white rounded-full text-xs font-black uppercase tracking-wider mb-1">
                <span>🚀 App Promotion Shorts</span>
              </div>
              <h3 className="text-lg sm:text-xl font-black text-slate-900">
                Official App Feature Broadcasts (1080x1920 MP4)
              </h3>
              <p className="text-xs text-slate-600 font-bold">
                Promoting Kids Mode, Literature, Poetry, and Interactive Learning features.
              </p>
            </div>
            <span className="text-xs font-black px-3 py-1 bg-sky-100 text-sky-900 rounded-xl self-start sm:self-center shrink-0">
              {filteredPromoVideos.length} Promo{filteredPromoVideos.length === 1 ? '' : 's'} Ready
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {filteredPromoVideos.map((pvid) => (
              <div
                key={pvid.contentId}
                onClick={() => setActivePromoModal(pvid)}
                className="group bg-white rounded-2xl border-2 border-sky-200 hover:border-sky-500 overflow-hidden shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
              >
                <div className="relative aspect-[9/16] bg-slate-900 overflow-hidden">
                  <img
                    src={pvid.thumbnailUrl}
                    alt={pvid.topic}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/25 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-12 h-12 rounded-full bg-sky-500 text-white flex items-center justify-center shadow-lg">
                      <Play className="w-6 h-6 fill-current translate-x-0.5" />
                    </div>
                  </div>
                  <div className="absolute top-2 left-2 bg-black/60 backdrop-blur-xs text-white text-[10px] font-black px-2 py-0.5 rounded-md">
                    {pvid.durationSeconds}s
                  </div>
                </div>

                <div className="p-3 space-y-1">
                  <h4 className="text-xs font-black text-slate-900 line-clamp-1">{pvid.topic}</h4>
                  <p className="text-[10px] font-bold text-sky-700">{pvid.category}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Empty State */}
      {!isLoading && filteredPromoVideos.length === 0 && (
        <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 space-y-4">
          <AlertCircle className="w-12 h-12 text-slate-400 mx-auto" />
          <h3 className="text-lg font-bold text-slate-800">No promotional shorts available</h3>
          <p className="text-sm text-slate-600 max-w-md mx-auto">
            Try switching back to "All" or refreshing to check for newly generated Shorts.
          </p>
          {activeCategory !== 'All' && (
            <button
              onClick={() => setActiveCategory('All')}
              className="px-6 py-2.5 bg-sky-600 text-white rounded-xl text-sm font-bold shadow-xs hover:bg-sky-700 transition-colors cursor-pointer"
            >
              Show All Shorts
            </button>
          )}
        </div>
      )}

      {/* Modal: Direct App Promo Video Player */}
      {activePromoModal && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setActivePromoModal(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/85 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md max-h-[95vh] bg-slate-900 text-white rounded-3xl shadow-2xl flex flex-col overflow-hidden border border-slate-700"
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-800 bg-slate-950">
              <span className="text-xs font-black text-sky-400 line-clamp-1 pr-2">
                🚀 {activePromoModal.topic}
              </span>
              <button
                onClick={() => setActivePromoModal(null)}
                aria-label="Close promo video player"
                className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="relative aspect-[9/16] w-full bg-black flex items-center justify-center overflow-hidden">
              <video
                key={activePromoModal.contentId}
                src={activePromoModal.videoUrl}
                preload="metadata"
                controls
                autoPlay
                playsInline
                className="w-full h-full object-contain"
              />
            </div>

            <div className="p-4 bg-slate-950 flex items-center justify-between gap-3 text-xs">
              <span className="text-slate-400 font-medium">1080x1920 HD • Sound on 🔊</span>
              <a
                href={activePromoModal.videoUrl}
                download={activePromoModal.videoUrl?.split('/').pop() || 'promo-short.mp4'}
                className="px-4 py-2 bg-sky-600 hover:bg-sky-500 text-white font-bold rounded-xl shadow-xs"
              >
                Download MP4
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
