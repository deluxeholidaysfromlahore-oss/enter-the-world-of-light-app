import React, { useEffect, useState } from 'react';
import { BookOpen, X, CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';
import {
  DailyStorySpotlightSnapshot,
  dailyStorySpotlightService,
} from '../../services/dailyStorySpotlightService';
import { StoryLanguageCode } from '../../types/stories';

interface DailyStoryToastProps {
  snapshot: DailyStorySpotlightSnapshot;
  onOpenStory: (storyCode: string, language: StoryLanguageCode) => void;
}

export const DailyStoryToast: React.FC<DailyStoryToastProps> = ({
  snapshot,
  onOpenStory,
}) => {
  const [imageError, setImageError] = useState(false);

  const { story } = snapshot;

  useEffect(() => {
    setImageError(false);
  }, [story.storyCode, story.imageUrl]);

  if (!snapshot.shouldShowBanner) return null;

  return (
    <aside
      role="status"
      aria-live="polite"
      aria-label="Daily Story Notification"
      className="fixed bottom-24 lg:bottom-6 left-3 sm:left-5 z-40 w-[calc(100%-1.5rem)] max-w-md bg-white rounded-3xl shadow-2xl border-2 border-sky-300/90 overflow-hidden animate-in slide-in-from-bottom-4 duration-300"
    >
      {/* Top Sky-Indigo Header matching Daily Wisdom Toast */}
      <div className="bg-gradient-to-r from-sky-600 via-blue-600 to-indigo-600 px-4 py-2.5 text-white flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-7 h-7 rounded-xl bg-white/20 backdrop-blur-xs flex items-center justify-center shrink-0">
            <BookOpen className="w-4 h-4 text-sky-50" />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-black tracking-wide uppercase flex items-center gap-1.5 whitespace-nowrap">
              <span>Daily Story</span>
              <span className="text-[11px] font-semibold normal-case text-sky-100 truncate">
                · {story.storyCode} · {story.languageLabel}
              </span>
            </p>
            <p className="text-[10px] font-urdu text-sky-100 leading-tight font-bold">
              آج کی منتخب کہانی
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => dailyStorySpotlightService.dismissBanner()}
          aria-label="Dismiss Daily Story notification"
          className="p-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-white transition-colors cursor-pointer shrink-0"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Story Heading + Circular Related Image Body */}
      <div className="p-4 space-y-3">
        <div className="flex items-center gap-3.5">
          {/* Circular Image related to today's heading */}
          <div className="relative w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-full shrink-0 overflow-hidden ring-2 ring-sky-200 shadow-md bg-gradient-to-br from-sky-100 via-blue-50 to-indigo-100 flex items-center justify-center">
            {story.imageUrl && !imageError ? (
              <img
                src={story.imageUrl}
                alt={story.heading}
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <BookOpen className="w-7 h-7 text-sky-600" aria-hidden="true" />
            )}
          </div>

          <div className="min-w-0 flex-1">
            {story.isRtl ? (
              <p
                dir="rtl"
                lang="ur"
                className="font-urdu text-lg sm:text-xl font-bold text-slate-900 text-right leading-loose"
              >
                {story.heading}
              </p>
            ) : (
              <p className="text-base sm:text-[17px] font-extrabold text-slate-900 leading-snug">
                {story.heading}
              </p>
            )}
            <p
              className={`text-xs text-slate-500 mt-1 font-medium tabular-nums ${
                story.isRtl ? 'text-right' : 'text-left'
              }`}
            >
              <span>{story.categoryName}</span>
              <span aria-hidden="true"> · </span>
              <span>
                #{story.storyIndex + 1}/{story.totalStories}
              </span>
            </p>
          </div>
        </div>

        {/* Category context + Next 24h sequence preview */}
        <div className="p-2.5 rounded-2xl bg-sky-50/80 border border-sky-200/70 flex items-start gap-2">
          <Sparkles className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
          <div className="min-w-0 flex-1 text-xs text-slate-700 leading-snug">
            {story.categoryDescription && (
              <p
                dir={story.isRtl ? 'rtl' : 'ltr'}
                className={story.isRtl ? 'font-urdu text-right leading-relaxed text-[13px]' : ''}
              >
                {story.categoryDescription}
              </p>
            )}
            <p className="text-[11px] font-semibold text-sky-800 mt-1">
              Next in 24h: {story.nextLabel}
            </p>
          </div>
        </div>

        {/* Action Buttons matching Daily Wisdom Toast */}
        <div className="flex items-center justify-between gap-2 pt-1">
          <button
            type="button"
            onClick={() => dailyStorySpotlightService.markAsRead()}
            className="px-3 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-extrabold flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            <span>Close</span>
          </button>

          <button
            type="button"
            onClick={() => {
              dailyStorySpotlightService.markAsRead();
              onOpenStory(story.storyCode, story.language);
            }}
            className="flex-1 py-2 px-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold flex items-center justify-center gap-1.5 shadow-xs transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>Open Story</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </aside>
  );
};
