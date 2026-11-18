import React, { useState, useEffect } from 'react';
import {
  X,
  Play,
  ThumbsUp,
  ExternalLink,
  Youtube,
  BookOpen,
  Instagram,
  Facebook,
  Pin,
  AtSign,
  Twitter,
  MessageCircle,
} from 'lucide-react';
import { ContentItem } from '../../types';
import { BRAND_LINKS } from '../../data/mockData';

interface VideoPlayerModalProps {
  item: ContentItem | null;
  onClose: () => void;
  onOpenRelated?: (item: ContentItem) => void;
}

function extractYouTubeId(item: ContentItem): string {
  if (item.videoId) return item.videoId;
  if (item.id && item.id.startsWith('yt-')) {
    return item.id.slice(3);
  }
  const candidateUrl = item.videoUrl || item.embedUrl || '';
  const match = candidateUrl.match(
    /(?:embed\/|watch\?v=|shorts\/|youtu\.be\/)([A-Za-z0-9_-]{6,})/
  );
  return match ? match[1] : '';
}

export const VideoPlayerModal: React.FC<VideoPlayerModalProps> = ({
  item,
  onClose,
}) => {
  const [likes, setLikes] = useState(1280);
  const [hasLiked, setHasLiked] = useState(false);

  // Reset like state whenever a different video/short is opened
  useEffect(() => {
    setLikes(1280);
    setHasLiked(false);
  }, [item?.id]);

  // Close modal on Escape key
  useEffect(() => {
    if (!item) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  const youtubeId = extractYouTubeId(item);
  const youtubeActionUrl =
    item.videoUrl ||
    (youtubeId
      ? item.isShort
        ? `https://www.youtube.com/shorts/${youtubeId}`
        : `https://www.youtube.com/watch?v=${youtubeId}`
      : 'https://www.youtube.com/@EntertheWorldofLight');

  const handleLike = () => {
    if (hasLiked) {
      setLikes((prev) => prev - 1);
      setHasLiked(false);
    } else {
      setLikes((prev) => prev + 1);
      setHasLiked(true);
    }
  };

  // Order WhatsApp Channel first alongside all social media links
  const socialLinks = [
    ...BRAND_LINKS.filter((l) => l.name === 'WhatsApp Channel'),
    ...BRAND_LINKS.filter((l) => l.name !== 'WhatsApp Channel'),
  ];

  const getSocialIcon = (name: string) => {
    switch (name) {
      case 'WhatsApp Channel':
        return <MessageCircle className="w-4 h-4 text-emerald-600" />;
      case 'YouTube':
        return <Youtube className="w-4 h-4 text-red-600" />;
      case 'Instagram':
        return <Instagram className="w-4 h-4 text-pink-600" />;
      case 'Facebook':
        return <Facebook className="w-4 h-4 text-blue-600" />;
      case 'X (Twitter)':
        return <Twitter className="w-4 h-4 text-slate-900" />;
      case 'Threads':
        return <AtSign className="w-4 h-4 text-slate-800" />;
      case 'Pinterest':
        return <Pin className="w-4 h-4 text-red-600" />;
      case 'Blog':
        return <BookOpen className="w-4 h-4 text-amber-600" />;
      default:
        return <ExternalLink className="w-4 h-4 text-slate-600" />;
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/75 backdrop-blur-md animate-in fade-in duration-200"
    >
      {/* Subtle Golden Ambient Background Glow behind Modal */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
        <div className="w-[460px] h-[460px] rounded-full bg-amber-400/20 blur-3xl" />
      </div>

      {/* White Popup Box with Gold Stroke & Glow */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl max-h-[92vh] bg-white text-slate-900 rounded-3xl flex flex-col overflow-hidden border-2 border-amber-400 shadow-[0_0_55px_rgba(245,158,11,0.45)] hover:shadow-[0_0_70px_rgba(245,158,11,0.58)] transition-shadow duration-300"
      >
        {/* Top Header */}
        <div className="flex items-center justify-between px-5 sm:px-6 py-3.5 border-b border-amber-200/80 bg-white shrink-0">
          <div className="flex items-center gap-2 text-xs sm:text-sm">
            <span className="px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-300 text-amber-800 font-extrabold">
              {item.category || 'Official Broadcast'}
            </span>
            <span aria-hidden="true" className="text-slate-300">·</span>
            <span className="text-slate-600 font-semibold">Enter the World of Light</span>
          </div>
          <button
            onClick={onClose}
            aria-label="Close video player"
            className="p-2 rounded-xl text-slate-500 hover:text-slate-900 hover:bg-amber-50 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Modal Body */}
        <div className="p-5 sm:p-6 bg-white overflow-y-auto space-y-5">
          {/* Centered Real YouTube Video / Short Player Stage */}
          <div className="w-full flex items-center justify-center rounded-2xl bg-gradient-to-br from-amber-50/70 via-slate-50 to-amber-50/50 p-3 sm:p-4 border border-amber-200/70">
            {youtubeId ? (
              <div
                className={`relative w-full overflow-hidden rounded-2xl border-2 border-amber-400 shadow-lg bg-black ${
                  item.isShort ? 'max-w-[280px] aspect-[9/16]' : 'max-w-2xl aspect-video'
                } mx-auto`}
              >
                <iframe
                  key={youtubeId}
                  src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
                  title={item.title}
                  className="absolute inset-0 w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            ) : (
              <div className="relative w-full max-w-2xl aspect-video rounded-2xl overflow-hidden border-2 border-amber-400 shadow-lg bg-slate-900 flex flex-col items-center justify-center text-white mx-auto">
                {(item.imageUrl || item.thumbnailUrl) && (
                  <img
                    src={item.imageUrl || item.thumbnailUrl}
                    alt={item.title}
                    className="absolute inset-0 w-full h-full object-cover opacity-50"
                  />
                )}
                <div className="relative z-10 flex flex-col items-center text-center px-4">
                  <a
                    href={youtubeActionUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-16 h-16 rounded-full bg-red-600 hover:bg-red-700 text-white flex items-center justify-center shadow-xl hover:scale-105 transition-transform mb-3"
                  >
                    <Play className="w-7 h-7 fill-current translate-x-0.5" />
                  </a>
                  <p className="text-sm font-bold text-white drop-shadow">
                    Watch on Official YouTube Channel
                  </p>
                  <p className="text-xs text-amber-200 mt-1">
                    {item.duration || 'HD Broadcast'}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Video Title, Views, Likes & YouTube Channel Button */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1 min-w-0">
              {item.titleUrdu && (
                <p className="font-urdu text-lg sm:text-xl text-amber-700 leading-normal font-bold">
                  {item.titleUrdu}
                </p>
              )}
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight leading-snug">
                {item.title}
              </h2>
              <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-500 font-medium">
                <span>{item.views || 'Official Upload'}</span>
                <span aria-hidden="true">·</span>
                <span>Published on World of Light</span>
              </div>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <button
                onClick={handleLike}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  hasLiked
                    ? 'bg-sky-600 text-white shadow-sm'
                    : 'bg-amber-50 text-slate-800 hover:bg-amber-100 border border-amber-300'
                }`}
              >
                <ThumbsUp className="w-4 h-4" />
                <span>{likes.toLocaleString()}</span>
              </button>

              <a
                href={youtubeActionUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-red-600 hover:bg-red-700 text-white transition-colors shadow-sm"
              >
                <span>YouTube Channel</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Bottom White Box with Gold Stroke: Centered Small WhatsApp Channel & Social Media Icons */}
          <div className="p-4 rounded-2xl bg-white border-2 border-amber-400 shadow-xs hover:shadow-[0_0_24px_rgba(245,158,11,0.28)] transition-all flex flex-col items-center justify-center gap-2.5">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-700">
              Follow &amp; Join Official Channels
            </span>
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={link.name}
                  aria-label={link.name}
                  className={`w-9 h-9 rounded-xl flex items-center justify-center border transition-all hover:scale-110 active:scale-95 ${
                    link.name === 'WhatsApp Channel'
                      ? 'bg-emerald-50 border-emerald-300 hover:bg-emerald-100 hover:border-emerald-400 shadow-2xs'
                      : 'bg-slate-50 border-amber-200 hover:bg-amber-50 hover:border-amber-400'
                  }`}
                >
                  {getSocialIcon(link.name)}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
