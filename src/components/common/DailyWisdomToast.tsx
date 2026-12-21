import React from 'react';
import { Sparkles, X, CheckCircle2, ArrowRight, Sun } from 'lucide-react';
import { DailyWisdomSnapshot, dailyWisdomService } from '../../services/dailyWisdomService';

interface DailyWisdomToastProps {
  snapshot: DailyWisdomSnapshot;
  onNavigateToDaily: () => void;
  onDismiss?: () => void;
  onMarkRead?: () => void;
}

export const DailyWisdomToast: React.FC<DailyWisdomToastProps> = ({
  snapshot,
  onNavigateToDaily,
  onDismiss,
  onMarkRead,
}) => {
  if (!snapshot.shouldShowBanner) return null;

  const { wisdom } = snapshot;

  return (
    <aside
      role="status"
      aria-live="polite"
      aria-label="Daily Wisdom Notification"
      className="fixed bottom-24 lg:bottom-6 left-3 sm:left-5 z-40 w-[calc(100%-1.5rem)] max-w-md bg-white rounded-3xl shadow-2xl border-2 border-amber-300/90 overflow-hidden animate-in slide-in-from-bottom-4 duration-300"
    >
      {/* Top Amber-Sky Accent Header */}
      <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 px-4 py-2.5 text-white flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-7 h-7 rounded-xl bg-white/20 backdrop-blur-xs flex items-center justify-center shrink-0">
            <Sun className="w-4 h-4 text-amber-100" />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-black tracking-wide uppercase flex items-center gap-1.5">
              <span>Daily Wisdom</span>
              <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded-full font-bold normal-case">
                {wisdom.category}
              </span>
            </p>
            <p className="text-[10px] font-urdu text-amber-100 leading-tight font-bold">
              آج کی حکمت اور اخلاقی سبق
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            dailyWisdomService.dismissBanner();
            onDismiss?.();
          }}
          aria-label="Dismiss Daily Wisdom notification"
          className="p-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-white transition-colors cursor-pointer shrink-0"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Quote & Moral Teaching Body */}
      <div className="p-4 space-y-3">
        <div className="space-y-2">
          <p className="text-sm font-bold text-slate-900 leading-relaxed">
            &ldquo;{wisdom.quote}&rdquo;
          </p>
          <p className="font-urdu text-base text-amber-900 text-right leading-loose font-bold bg-amber-50/70 px-3 py-2 rounded-2xl border border-amber-200/70 dir-rtl">
            {wisdom.quoteUrdu}
          </p>
        </div>

        <div className="p-2.5 rounded-2xl bg-sky-50/80 border border-sky-200/70 flex items-start gap-2">
          <Sparkles className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
          <div className="text-xs text-slate-700 leading-snug">
            <span className="font-extrabold text-sky-900">Today&apos;s Lesson: </span>
            <span>{wisdom.moral}</span>
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 pt-1">
          <button
            type="button"
            onClick={() => {
              dailyWisdomService.markAsRead();
              onMarkRead?.();
            }}
            className="px-3 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-extrabold flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            <span>Mark Read</span>
          </button>

          <button
            type="button"
            onClick={() => {
              dailyWisdomService.markAsRead();
              onNavigateToDaily();
            }}
            className="flex-1 py-2 px-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold flex items-center justify-center gap-1.5 shadow-xs transition-colors cursor-pointer"
          >
            <span>Open Daily Feed</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </aside>
  );
};
