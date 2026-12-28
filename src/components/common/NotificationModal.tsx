import React, { useEffect, useState } from 'react';
import { X, Flame, Sparkles, BookOpen, Bell, CheckCircle2, Sun, ShieldCheck } from 'lucide-react';
import { dailyWisdomService, DailyWisdomSnapshot } from '../../services/dailyWisdomService';
import { AdminInviteRecord } from '../../services/adminSecurity';

interface NotificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateToDaily: () => void;
  acceptedInvites?: AdminInviteRecord[];
  onOpenAdmin?: () => void;
}

export const NotificationModal: React.FC<NotificationModalProps> = ({
  isOpen,
  onClose,
  onNavigateToDaily,
  acceptedInvites = [],
  onOpenAdmin,
}) => {
  const [wisdomSnap, setWisdomSnap] = useState<DailyWisdomSnapshot>(() =>
    dailyWisdomService.getSnapshot()
  );

  useEffect(() => {
    const unsub = dailyWisdomService.subscribe((snap) => {
      setWisdomSnap(snap);
    });
    return () => unsub();
  }, []);

  if (!isOpen) return null;

  const { wisdom, unread: isWisdomUnread } = wisdomSnap;

  const notifications = [
    {
      id: '1',
      title: "Today's Couplet of Light Released!",
      subtitle: 'Allama Iqbal on self-discovery & confidence',
      time: 'Today',
      unread: false,
      icon: Sparkles,
      iconBg: 'bg-amber-100 text-amber-700',
    },
    {
      id: '2',
      title: 'Streak Alert: Keep Your Learning Flame Alive!',
      subtitle: 'Read a story or complete a lesson in ReaderModal to grow your Reading Journey.',
      time: '2h ago',
      unread: true,
      icon: Flame,
      iconBg: 'bg-orange-100 text-orange-600',
    },
    {
      id: '3',
      title: 'New Story Added: The Brave Firefly',
      subtitle: 'A sweet moral bedtime story for young readers & families.',
      time: 'Yesterday',
      unread: false,
      icon: BookOpen,
      iconBg: 'bg-sky-100 text-sky-600',
    },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-start justify-end p-3 sm:p-6 sm:pt-20 bg-slate-950/40 backdrop-blur-xs animate-in fade-in duration-150"
    >
      <div className="relative w-full max-w-sm bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-200">
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 bg-slate-50">
          <div className="flex items-center gap-2">
            <Bell className="w-4 h-4 text-sky-600" />
            <h3 className="text-sm font-bold text-slate-900">Notifications</h3>
            {isWisdomUnread && (
              <span className="text-[10px] font-black bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full border border-amber-200">
                1 New Wisdom
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            aria-label="Close notifications"
            className="p-1 rounded-lg text-slate-400 hover:text-slate-600 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-3 space-y-2.5 max-h-[70vh] overflow-y-auto">
          {/* Owner-only Admin Invite Accepted Notifications */}
          {acceptedInvites.length > 0 && (
            <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 text-xs font-black text-emerald-900">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Admin Access Accepted ({acceptedInvites.length})</span>
                </div>
                <span className="text-[10px] font-black bg-emerald-600 text-white px-2 py-0.5 rounded-full">
                  New
                </span>
              </div>
              <ul className="space-y-1.5 text-[11px] text-emerald-950">
                {acceptedInvites.map((inv) => (
                  <li key={inv.email} className="leading-snug">
                    <span className="font-mono font-bold">{inv.email}</span>
                    {inv.label ? ` (${inv.label})` : ''} ne access accept karke apna personal 4-digit PIN set kar liya hai.
                  </li>
                ))}
              </ul>
              {onOpenAdmin && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenAdmin();
                  }}
                  className="w-full py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold cursor-pointer"
                >
                  Open Admin Panel
                </button>
              )}
            </div>
          )}

          {/* Pinned Today's Daily Wisdom Notification Card */}
          <div className="p-3.5 rounded-2xl bg-gradient-to-br from-amber-50 via-white to-orange-50/70 border border-amber-200/90 space-y-2 shadow-2xs">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-xs font-black text-amber-900">
                <Sun className="w-4 h-4 text-amber-600 shrink-0" />
                <span>Daily Wisdom · {wisdom.category}</span>
              </div>
              {isWisdomUnread ? (
                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-sky-700 bg-sky-100 px-2 py-0.5 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-600" />
                  New Today
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700">
                  <CheckCircle2 className="w-3 h-3" /> Read
                </span>
              )}
            </div>

            <p className="text-xs font-bold text-slate-900 leading-relaxed">
              &ldquo;{wisdom.quote}&rdquo;
            </p>
            <p className="font-urdu text-sm text-amber-950 text-right leading-loose font-bold dir-rtl">
              {wisdom.quoteUrdu}
            </p>
            <p className="text-[11px] text-slate-600 leading-snug">
              <strong className="text-slate-800">Moral:</strong> {wisdom.moral}
            </p>

            <div className="flex items-center justify-between gap-2 pt-1">
              <span className="text-[10px] font-semibold text-slate-500">
                — {wisdom.source}
              </span>
              {isWisdomUnread && (
                <button
                  type="button"
                  onClick={() => dailyWisdomService.markAsRead()}
                  className="text-[11px] font-extrabold text-emerald-700 hover:text-emerald-800 bg-emerald-50 hover:bg-emerald-100 px-2.5 py-1 rounded-lg border border-emerald-200 transition-colors cursor-pointer"
                >
                  Mark Read ✓
                </button>
              )}
            </div>
          </div>

          <div className="divide-y divide-slate-100">
            {notifications.map((n) => {
              const Icon = n.icon;
              return (
                <div
                  key={n.id}
                  onClick={() => {
                    dailyWisdomService.markAsRead();
                    onNavigateToDaily();
                    onClose();
                  }}
                  className="p-3 hover:bg-slate-50 rounded-2xl cursor-pointer transition-colors flex items-start gap-3"
                >
                  <div className={`p-2 rounded-xl shrink-0 ${n.iconBg}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline justify-between gap-1">
                      <p className="text-xs font-semibold text-slate-900 truncate">
                        {n.title}
                      </p>
                      <span className="text-[10px] text-slate-400 shrink-0">
                        {n.time}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5 line-clamp-2">
                      {n.subtitle}
                    </p>
                  </div>
                  {n.unread && (
                    <span className="w-2 h-2 rounded-full bg-sky-600 shrink-0 mt-1.5" />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="p-3 bg-slate-50 border-t border-slate-100 text-center">
          <button
            onClick={() => {
              dailyWisdomService.markAsRead();
              onNavigateToDaily();
              onClose();
            }}
            className="w-full py-2 px-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-semibold transition-colors cursor-pointer"
          >
            View Daily Learning Feed
          </button>
        </div>
      </div>
    </div>
  );
};
