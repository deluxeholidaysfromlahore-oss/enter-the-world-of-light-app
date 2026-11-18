import React, { useState, useEffect } from 'react';
import {
  Play,
  Pause,
  ExternalLink,
  Eye,
  RefreshCw,
  AlertCircle,
  Heart,
  MessageCircle,
  Share2,
  Volume2,
  VolumeX,
  ChevronUp,
  ChevronDown,
  Zap,
  Video,
  Youtube,
} from 'lucide-react';
import { ContentItem } from '../../types';
import { SectionHeader } from '../common/SectionHeader';
import { VIDEOS_ITEMS, SHORTS_ITEMS } from '../../data/mockData';
import { fetchYouTubeVideos } from '../../services/contentService';

interface VideosScreenProps {
  onSelectVideo: (item: ContentItem) => void;
}

export const VideosScreen: React.FC<VideosScreenProps> = ({ onSelectVideo }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [videoList, setVideoList] = useState<ContentItem[]>(VIDEOS_ITEMS);
  const [shortsList, setShortsList] = useState<ContentItem[]>(SHORTS_ITEMS);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isLive, setIsLive] = useState<boolean>(false);
  const [isShortsLive, setIsShortsLive] = useState<boolean>(false);
  const [channelId, setChannelId] = useState<string>('UCvCzFP5EPsV4Vp6l6GGuvyg');

  // Single YouTube Short Frame state (transferred to top of Videos tab)
  const [currentShortIndex, setCurrentShortIndex] = useState(0);
  const [isShortLiked, setIsShortLiked] = useState<Record<string, boolean>>({});
  const [shortLikesCount, setShortLikesCount] = useState<Record<string, number>>({
    'short-1': 2400,
    'short-2': 5120,
    'short-3': 1890,
    'short-4': 3450,
  });
  const [isShortMuted, setIsShortMuted] = useState(false);
  const [isShortPlaying, setIsShortPlaying] = useState(true);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const loadVideos = async () => {
    setIsLoading(true);
    try {
      const [videosRes, shortsRes] = await Promise.all([
        fetchYouTubeVideos(false),
        fetchYouTubeVideos(true),
      ]);

      const longFormVideos = (videosRes.items || []).filter((v) => !v.isShort);
      if (longFormVideos.length > 0) {
        setVideoList(longFormVideos);
        setIsLive(videosRes.source === 'live');
        setChannelId(videosRes.channelId);
      } else {
        setVideoList(VIDEOS_ITEMS);
        setIsLive(false);
      }

      if (shortsRes.items && shortsRes.items.length > 0) {
        setShortsList(shortsRes.items);
        setIsShortsLive(shortsRes.source === 'live');
      } else {
        setShortsList(SHORTS_ITEMS);
        setIsShortsLive(false);
      }
    } catch {
      setVideoList(VIDEOS_ITEMS);
      setShortsList(SHORTS_ITEMS);
      setIsLive(false);
      setIsShortsLive(false);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadVideos();
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2500);
  };

  const categories = [
    'All',
    'Latest',
    'Educational',
    'Kids',
    'Poetry',
    'Entertainment',
  ];

  const filteredVideos =
    selectedCategory === 'All'
      ? videoList
      : videoList.filter(
          (v) =>
            v.category?.toLowerCase() === selectedCategory.toLowerCase() ||
            (v.tags && v.tags.some((t) => t.toLowerCase() === selectedCategory.toLowerCase()))
        );

  const filteredShorts =
    selectedCategory === 'All'
      ? shortsList
      : shortsList.filter(
          (s) =>
            s.category?.toLowerCase() === selectedCategory.toLowerCase() ||
            (s.tags && s.tags.some((t) => t.toLowerCase() === selectedCategory.toLowerCase()))
        );

  const safeShortsList = filteredShorts.length > 0 ? filteredShorts : shortsList;
  const currentShort = safeShortsList[currentShortIndex] || safeShortsList[0] || SHORTS_ITEMS[0];

  const handleLikeShort = (id: string) => {
    setIsShortLiked((prev) => {
      const currentlyLiked = prev[id] || false;
      const count = shortLikesCount[id] || 1000;
      setShortLikesCount((lc) => ({
        ...lc,
        [id]: currentlyLiked ? count - 1 : count + 1,
      }));
      return { ...prev, [id]: !currentlyLiked };
    });
  };

  const handleNextShort = () => {
    if (currentShortIndex + 1 < safeShortsList.length) {
      setCurrentShortIndex((prev) => prev + 1);
    } else {
      setCurrentShortIndex(0);
    }
  };

  const handlePrevShort = () => {
    if (currentShortIndex > 0) {
      setCurrentShortIndex((prev) => prev - 1);
    } else {
      setCurrentShortIndex(safeShortsList.length - 1);
    }
  };

  return (
    <div className="space-y-8 pb-16">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <SectionHeader
            kicker="Visual Broadcasts"
            title="Video Gallery"
            titleUrdu="ویڈیو نگارخانہ"
            description="YouTube Shorts spotlight, original animated rhymes, astronomical documentaries, and Urdu philosophical discourses."
            className="mb-0"
          />
          {/* Live vs Curated Feed Status Pill */}
          <div className="mt-2.5 flex items-center gap-2 text-xs font-semibold">
            {isLive || isShortsLive ? (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Live Channel Feed Connected
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
                <span className="w-2 h-2 rounded-full bg-amber-500" />
                Curated Studio Catalogue (Fallback Active)
              </span>
            )}
            <button
              onClick={loadVideos}
              title="Refresh video & shorts feed"
              className="p-1 rounded-lg hover:bg-slate-100 text-slate-500 transition-colors cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>

        <a
          href={`https://www.youtube.com/channel/${channelId}`}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-xs font-semibold rounded-xl flex items-center gap-1.5 self-start sm:self-end transition-colors shrink-0 shadow-xs"
        >
          <span>YouTube Channel</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Category selector */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 bg-white p-3.5 rounded-2xl border border-slate-200/90 shadow-2xs">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => {
              setSelectedCategory(cat);
              setCurrentShortIndex(0);
            }}
            className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-xl whitespace-nowrap transition-colors min-h-[40px] cursor-pointer ${
              selectedCategory === cat
                ? 'bg-sky-600 text-white shadow-xs'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* TOP SECTION: White Showcase Box with Gold Stroke & Hover Glow */}
      <section className="bg-white rounded-3xl border-2 border-amber-400 p-6 sm:p-8 lg:p-10 shadow-md hover:border-amber-500 hover:shadow-[0_0_40px_rgba(245,158,11,0.38)] transition-all duration-300">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* LEFT SIDE: Heading, YouTube Short Title, Subscribe Button & WhatsApp Channel Link */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-5 text-left">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-600 text-white text-xs font-black uppercase tracking-wider shadow-2xs">
                <Zap className="w-3.5 h-3.5" />
                YouTube Shorts
              </span>
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200 text-xs font-bold">
                {currentShort.category || 'Shorts'}
              </span>
              <span className="text-xs font-mono font-semibold text-slate-400 ml-auto sm:ml-1">
                {currentShortIndex + 1} / {safeShortsList.length}
              </span>
            </div>

            {/* Heading */}
            <div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight leading-tight">
                Featured YouTube Short
              </h2>
              <p className="font-urdu text-lg sm:text-xl text-amber-700 font-bold mt-1">
                مختصر اور بصیرت افروز یوٹیوب شارٹ
              </p>
            </div>

            {/* YouTube Short Title & Description */}
            <div className="border-l-4 border-amber-400 pl-4 py-1 space-y-2 bg-amber-50/40 rounded-r-2xl pr-4">
              {currentShort.titleUrdu && (
                <p className="font-urdu text-lg sm:text-xl text-amber-800 font-bold leading-relaxed">
                  {currentShort.titleUrdu}
                </p>
              )}
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 leading-snug">
                {currentShort.title}
              </h3>
              {currentShort.description && (
                <p className="text-xs sm:text-sm text-slate-600 line-clamp-3 leading-relaxed">
                  {currentShort.description}
                </p>
              )}
              <div className="flex items-center gap-2 text-xs text-slate-500 font-semibold pt-1">
                <span>{currentShort.views || 'Official Short'}</span>
                <span aria-hidden="true">·</span>
                <span>{currentShort.duration || '0:59'}</span>
                <span aria-hidden="true">·</span>
                <span>@EntertheWorldofLight</span>
              </div>
            </div>

            {/* Subscribe Button & WhatsApp Channel Link */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="https://www.youtube.com/@EntertheWorldofLight?sub_confirmation=1"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-red-600 hover:bg-red-700 text-white text-xs sm:text-sm font-extrabold shadow-sm hover:shadow-md transition-all active:scale-95"
              >
                <Youtube className="w-4 h-4 shrink-0" />
                <span>Subscribe on YouTube</span>
              </a>

              <a
                href="https://whatsapp.com/channel/0029VasZV4a60eBd8TwfTg1f"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-extrabold shadow-sm hover:shadow-md transition-all active:scale-95"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>WhatsApp Channel</span>
              </a>

              <a
                href="https://www.youtube.com/@EntertheWorldofLight/shorts"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold transition-colors"
              >
                <span>All Shorts</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* RIGHT SIDE: Stroked 9:16 Vertical YouTube Short Frame */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center gap-4">
            <div className="relative flex items-center justify-center gap-3 w-full max-w-[340px]">
              {/* Main Vertical Short Card with Gold/Amber Stroke */}
              <div
                className={`relative w-full max-w-[290px] sm:max-w-[310px] aspect-[9/16] rounded-3xl overflow-hidden shadow-xl border-[3px] border-amber-400 ring-4 ring-amber-400/20 bg-gradient-to-tr ${
                  currentShort.gradient || 'from-sky-700 via-indigo-900 to-slate-950'
                } p-4 sm:p-5 flex flex-col justify-between text-white`}
              >
                {/* Real YouTube Video Embed or Thumbnail Backdrop */}
                {currentShort.videoId && isShortPlaying ? (
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${currentShort.videoId}?autoplay=1&mute=${isShortMuted ? 1 : 0}&loop=1&playlist=${currentShort.videoId}&controls=1&modestbranding=1&rel=0`}
                    title={currentShort.title}
                    className="absolute inset-0 w-full h-full border-0 z-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  (currentShort.imageUrl || currentShort.thumbnailUrl) && (
                    <img
                      src={currentShort.imageUrl || currentShort.thumbnailUrl}
                      alt={currentShort.title}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 w-full h-full object-cover opacity-70 z-0"
                    />
                  )
                )}

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/80 pointer-events-none z-5" />

                {/* Top Bar inside short */}
                <div className="flex items-center justify-between z-10 text-xs">
                  <span className="bg-black/60 backdrop-blur-md px-3 py-1 rounded-full font-bold">
                    {currentShort.category || 'Shorts'}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => setIsShortMuted(!isShortMuted)}
                      className="p-2 rounded-full bg-black/60 backdrop-blur-md hover:bg-black/80 transition-colors cursor-pointer"
                      title={isShortMuted ? 'Unmute' : 'Mute'}
                    >
                      {isShortMuted ? (
                        <VolumeX className="w-4 h-4 text-rose-300" />
                      ) : (
                        <Volume2 className="w-4 h-4 text-white" />
                      )}
                    </button>
                    <button
                      onClick={() => setIsShortPlaying(!isShortPlaying)}
                      className="p-2 rounded-full bg-black/60 backdrop-blur-md hover:bg-black/80 transition-colors cursor-pointer"
                      title={isShortPlaying ? 'Pause' : 'Play'}
                    >
                      {isShortPlaying ? (
                        <Pause className="w-4 h-4 text-white" />
                      ) : (
                        <Play className="w-4 h-4 text-white fill-current" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Toast Notification overlay inside Short */}
                {toastMessage && (
                  <div className="absolute top-14 left-1/2 -translate-x-1/2 z-30 bg-slate-900/95 text-white text-xs font-bold px-3.5 py-1.5 rounded-full border border-white/20 shadow-xl backdrop-blur-md whitespace-nowrap">
                    {toastMessage}
                  </div>
                )}

                {/* Center Info when paused or fallback */}
                {!isShortPlaying && (
                  <div className="my-auto text-center z-10 px-3">
                    <div
                      onClick={() => setIsShortPlaying(true)}
                      className="w-14 h-14 rounded-full bg-white/25 backdrop-blur-md flex items-center justify-center mx-auto mb-3 border border-white/40 cursor-pointer hover:scale-110 transition-transform"
                    >
                      <Play className="w-7 h-7 text-white fill-current translate-x-0.5" />
                    </div>
                    <p className="text-[11px] uppercase tracking-widest text-amber-300 font-bold mb-0.5">
                      Enter the World of Light
                    </p>
                    <p className="text-xs font-medium text-white/90">Paused · Tap to Play</p>
                  </div>
                )}

                {/* Bottom Overlay: Quick Meta + Right Action Buttons */}
                <div className="z-10 flex items-end justify-between gap-2 mt-auto">
                  <div className="flex-1 min-w-0 space-y-1">
                    <p className="text-xs font-bold text-white/95 line-clamp-2 drop-shadow-md">
                      {currentShort.title}
                    </p>
                    <p className="text-[11px] text-white/75 font-medium">
                      {currentShort.duration || '0:59'} · Official Short
                    </p>
                  </div>

                  {/* Right Vertical Action Buttons */}
                  <div className="flex flex-col items-center gap-2.5 shrink-0">
                    <button
                      onClick={() => handleLikeShort(currentShort.id)}
                      className="flex flex-col items-center gap-0.5 group cursor-pointer"
                    >
                      <div
                        className={`p-2.5 rounded-full backdrop-blur-md transition-all ${
                          isShortLiked[currentShort.id]
                            ? 'bg-rose-500 text-white shadow-lg shadow-rose-500/30'
                            : 'bg-black/55 hover:bg-black/75 text-white'
                        }`}
                      >
                        <Heart
                          className={`w-4 h-4 ${
                            isShortLiked[currentShort.id] ? 'fill-current' : ''
                          }`}
                        />
                      </div>
                      <span className="text-[11px] font-mono font-bold text-white/95">
                        {shortLikesCount[currentShort.id] || 2400}
                      </span>
                    </button>

                    <button
                      onClick={() => showToast('Comments community preview open!')}
                      className="flex flex-col items-center gap-0.5 cursor-pointer"
                    >
                      <div className="p-2.5 rounded-full bg-black/55 hover:bg-black/75 backdrop-blur-md text-white transition-colors">
                        <MessageCircle className="w-4 h-4" />
                      </div>
                      <span className="text-[11px] font-mono font-bold text-white/95">84</span>
                    </button>

                    <button
                      onClick={() => {
                        const shareUrl = currentShort.videoId
                          ? `https://www.youtube.com/shorts/${currentShort.videoId}`
                          : `https://www.youtube.com/@EntertheWorldofLight`;
                        navigator.clipboard?.writeText(
                          `Watch "${currentShort.title}" on Enter the World of Light: ${shareUrl}`
                        );
                        showToast('Link copied to clipboard! ✓');
                      }}
                      className="flex flex-col items-center gap-0.5 cursor-pointer"
                    >
                      <div className="p-2.5 rounded-full bg-black/55 hover:bg-black/75 backdrop-blur-md text-white transition-colors">
                        <Share2 className="w-4 h-4" />
                      </div>
                      <span className="text-[11px] font-semibold text-white/95">Share</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Up / Down Navigation Controls next to Frame */}
              <div className="hidden sm:flex flex-col gap-2 shrink-0">
                <button
                  onClick={handlePrevShort}
                  className="p-2.5 rounded-full bg-amber-50 hover:bg-amber-100 border border-amber-300 text-amber-800 shadow-xs transition-colors cursor-pointer"
                  title="Previous Short"
                >
                  <ChevronUp className="w-5 h-5" />
                </button>
                <button
                  onClick={handleNextShort}
                  className="p-2.5 rounded-full bg-amber-50 hover:bg-amber-100 border border-amber-300 text-amber-800 shadow-xs transition-colors cursor-pointer"
                  title="Next Short"
                >
                  <ChevronDown className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Mobile next/prev controls */}
            <div className="flex sm:hidden justify-center items-center gap-3">
              <button
                onClick={handlePrevShort}
                className="px-4 py-2 rounded-xl bg-amber-50 border border-amber-300 text-xs font-semibold text-amber-900 shadow-xs cursor-pointer"
              >
                Previous Short
              </button>
              <span className="text-xs font-mono font-bold text-slate-500">
                {currentShortIndex + 1} / {safeShortsList.length}
              </span>
              <button
                onClick={handleNextShort}
                className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-xs font-semibold text-white shadow-xs cursor-pointer"
              >
                Next Short
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* BOTTOM SECTION: Full Videos Section */}
      <section className="space-y-5 pt-4 border-t border-slate-200/80">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-600 text-white text-xs font-black uppercase tracking-wider">
              <Video className="w-3.5 h-3.5" />
              Videos
            </span>
            <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
              Full Video Broadcasts &amp; Educational Series
            </h3>
          </div>
          <span className="text-xs font-bold text-slate-500">
            {filteredVideos.length} video{filteredVideos.length === 1 ? '' : 's'}
          </span>
        </div>

        {/* Loading Skeleton */}
        {isLoading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-pulse">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="bg-white rounded-3xl border border-slate-200 overflow-hidden">
                <div className="aspect-video w-full bg-slate-200" />
                <div className="p-6 space-y-3">
                  <div className="h-5 bg-slate-200 rounded w-3/4" />
                  <div className="h-4 bg-slate-100 rounded w-full" />
                  <div className="h-4 bg-slate-100 rounded w-1/2" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Videos Grid */}
        {!isLoading && filteredVideos.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredVideos.map((vid) => (
              <div
                key={vid.id}
                onClick={() => onSelectVideo(vid)}
                className="group flex flex-col bg-white rounded-3xl border border-slate-200/90 hover:border-sky-400 hover:shadow-xl transition-all cursor-pointer overflow-hidden text-left"
              >
                {/* Thumbnail Canvas */}
                <div
                  className={`relative aspect-video w-full ${
                    vid.imageUrl || vid.thumbnailUrl
                      ? 'bg-slate-900'
                      : `bg-gradient-to-tr ${vid.gradient || 'from-sky-700 to-indigo-900'}`
                  } p-4 sm:p-5 flex flex-col justify-between text-white overflow-hidden`}
                >
                  {/* Real YouTube Thumbnail Image if present */}
                  {(vid.imageUrl || vid.thumbnailUrl) && (
                    <img
                      src={vid.imageUrl || vid.thumbnailUrl}
                      alt={vid.title}
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 opacity-90"
                      loading="lazy"
                    />
                  )}

                  <div className="flex items-center justify-between z-10 relative">
                    <span className="text-xs sm:text-sm font-bold bg-black/60 px-3 py-1 rounded-full backdrop-blur-xs">
                      {vid.category || 'Video'}
                    </span>
                    <span className="text-xs sm:text-sm font-mono font-bold bg-black/70 px-2.5 py-1 rounded backdrop-blur-xs">
                      {vid.duration || 'Video'}
                    </span>
                  </div>

                  {/* Center Play Icon Hover Effect */}
                  <div className="absolute inset-0 flex items-center justify-center z-10">
                    <div className="w-14 h-14 rounded-full bg-white/95 text-slate-900 flex items-center justify-center shadow-lg group-hover:scale-115 transition-transform">
                      <Play className="w-6 h-6 fill-current translate-x-0.5" />
                    </div>
                  </div>

                  <div className="z-10 relative">
                    {vid.titleUrdu && (
                      <p className="font-urdu text-base font-bold text-amber-200 text-right drop-shadow-md">
                        {vid.titleUrdu}
                      </p>
                    )}
                  </div>
                </div>

                {/* Video Details */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-extrabold text-slate-900 group-hover:text-sky-600 transition-colors line-clamp-2 leading-snug">
                      {vid.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 mt-2 line-clamp-2 leading-relaxed">
                      {vid.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-3.5 border-t border-slate-100 flex items-center justify-between text-xs sm:text-sm text-slate-500">
                    <div className="flex items-center gap-1.5 font-medium">
                      <Eye className="w-4 h-4 text-slate-400" />
                      <span>{vid.views || 'Official Upload'}</span>
                      <span aria-hidden="true">·</span>
                      <span>World of Light</span>
                    </div>
                    <span className="font-extrabold text-sky-600 group-hover:text-sky-700">Watch</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!isLoading && filteredVideos.length === 0 && (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 space-y-4">
            <AlertCircle className="w-12 h-12 text-slate-400 mx-auto" />
            <h3 className="text-lg font-bold text-slate-800">No videos found for this category</h3>
            <p className="text-sm text-slate-600 max-w-md mx-auto">
              Try switching to "All" to browse all uploaded broadcasts and educational videos.
            </p>
            <button
              onClick={() => setSelectedCategory('All')}
              className="px-6 py-2.5 bg-sky-600 text-white rounded-xl text-sm font-bold shadow-xs hover:bg-sky-700 transition-colors"
            >
              Show All Videos
            </button>
          </div>
        )}
      </section>
    </div>
  );
};
