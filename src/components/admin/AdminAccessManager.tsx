import React, { useEffect, useState } from 'react';
import { User } from 'firebase/auth';
import {
  ShieldCheck,
  UserPlus,
  Trash2,
  KeyRound,
  ChevronDown,
  ChevronUp,
  Lock,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Clock,
  Copy,
  RotateCcw,
  Bell,
} from 'lucide-react';
import {
  ADMIN_PIN_REGEX,
  AdminInviteRecord,
  OWNER_ADMIN_EMAIL,
  addAdminInvite,
  getPersonalAdminPin,
  listAdminInvites,
  markInviteOwnerNotified,
  removeAdminInvite,
  resetInvitedAdminPin,
  savePersonalAdminPin,
  verifyAdminPin,
} from '../../services/adminSecurity';

interface AdminAccessManagerProps {
  currentUser: User | null;
  isOwnerAdmin: boolean;
  onLockAdmin?: () => void;
  onInvitesChanged?: (invites: AdminInviteRecord[]) => void;
}

function formatShortDate(iso?: string): string {
  if (!iso) return '';
  try {
    return new Date(iso).toLocaleString(undefined, {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return iso.slice(0, 10);
  }
}

export const AdminAccessManager: React.FC<AdminAccessManagerProps> = ({
  currentUser,
  isOwnerAdmin,
  onLockAdmin,
  onInvitesChanged,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [invites, setInvites] = useState<AdminInviteRecord[]>([]);
  const [isLoadingInvites, setIsLoadingInvites] = useState(false);
  const [newEmail, setNewEmail] = useState('');
  const [newLabel, setNewLabel] = useState('');
  const [isSavingInvite, setIsSavingInvite] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState<string | null>(null);

  // Change OWN personal 4-digit PIN form state
  const [currentPin, setCurrentPin] = useState('');
  const [newPin, setNewPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [isChangingPin, setIsChangingPin] = useState(false);

  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const syncInvites = (list: AdminInviteRecord[]) => {
    setInvites(list);
    if (onInvitesChanged) onInvitesChanged(list);
  };

  const loadInvites = async () => {
    if (!isOwnerAdmin) return;
    setIsLoadingInvites(true);
    try {
      const list = await listAdminInvites();
      syncInvites(list);
    } catch {
      setFeedback({ type: 'err', text: 'Could not load allowed Gmail list.' });
    } finally {
      setIsLoadingInvites(false);
    }
  };

  // Load invite statuses on mount for owner so acceptance alerts show immediately without clicking
  useEffect(() => {
    if (isOwnerAdmin) {
      loadInvites();
    }
  }, [isOwnerAdmin]);

  const unseenAccepted = invites.filter((i) => i.status === 'accepted' && i.ownerNotified === false);

  const handleMarkAllRead = async () => {
    if (!currentUser || !isOwnerAdmin || unseenAccepted.length === 0) return;
    try {
      await Promise.all(
        unseenAccepted.map((item) => markInviteOwnerNotified(item.email, currentUser))
      );
      syncInvites(
        invites.map((item) =>
          item.status === 'accepted' ? { ...item, ownerNotified: true } : item
        )
      );
    } catch {
      setFeedback({ type: 'err', text: 'Could not mark notifications as read.' });
    }
  };

  const handleAddInvite = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser || !isOwnerAdmin || isSavingInvite) return;
    setFeedback(null);
    setIsSavingInvite(true);
    try {
      const created = await addAdminInvite(newEmail, newLabel, currentUser);
      const next = [...invites.filter((item) => item.email !== created.email), created].sort(
        (a, b) => a.email.localeCompare(b.email)
      );
      syncInvites(next);
      setNewEmail('');
      setNewLabel('');
      setFeedback({
        type: 'ok',
        text: `${created.email} ko access mil gaya (Pending). Jab wo login karke apna 4-digit PIN set karein ge to yahan aur Notification Bell mein alert aa jayega.`,
      });
    } catch (err) {
      setFeedback({
        type: 'err',
        text: err instanceof Error ? err.message : 'Failed to grant access.',
      });
    } finally {
      setIsSavingInvite(false);
    }
  };

  const handleRemoveInvite = async (email: string) => {
    if (!currentUser || !isOwnerAdmin) return;
    setFeedback(null);
    try {
      await removeAdminInvite(email, currentUser);
      syncInvites(invites.filter((item) => item.email !== email));
      setFeedback({ type: 'ok', text: `Access removed for ${email}.` });
    } catch (err) {
      setFeedback({
        type: 'err',
        text: err instanceof Error ? err.message : 'Failed to remove access.',
      });
    }
  };

  const handleResetPin = async (invite: AdminInviteRecord) => {
    if (!currentUser || !isOwnerAdmin || !invite.acceptedUid) return;
    setFeedback(null);
    try {
      await resetInvitedAdminPin(invite.acceptedUid, currentUser);
      setFeedback({
        type: 'ok',
        text: `${invite.email} ka personal PIN reset ho gaya. Agli dafa login par wo apna naya 4-digit PIN khud banayein ge.`,
      });
    } catch (err) {
      setFeedback({
        type: 'err',
        text: err instanceof Error ? err.message : 'Failed to reset PIN.',
      });
    }
  };

  const handleCopyInviteMessage = (email: string) => {
    const appUrl =
      typeof window !== 'undefined' && window.location.origin.includes('vercel.app')
        ? window.location.origin
        : 'https://enter-the-world-of-light-app-wv97.vercel.app';
    const message = `Salam! Aapko Admin Panel access de diya gaya hai (${email}).\n1) Is link ko open karein: ${appUrl}/admin\n2) Apni isi Gmail se Google Sign-In karein\n3) Apna personal 4-digit login code khud set karein (kisi se share karne ki zaroorat nahi).`;
    try {
      navigator.clipboard.writeText(message);
      setCopiedEmail(email);
      setTimeout(() => setCopiedEmail(null), 2500);
    } catch {
      setFeedback({ type: 'err', text: 'Could not copy message automatically.' });
    }
  };

  const handleChangeOwnPin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser || isChangingPin) return;
    setFeedback(null);
    if (!ADMIN_PIN_REGEX.test(currentPin) || !ADMIN_PIN_REGEX.test(newPin)) {
      setFeedback({ type: 'err', text: 'Please enter valid 4-digit numbers.' });
      return;
    }
    if (newPin !== confirmPin) {
      setFeedback({ type: 'err', text: 'New 4-digit code and confirmation do not match.' });
      return;
    }

    setIsChangingPin(true);
    try {
      const existing = await getPersonalAdminPin(currentUser);
      if (existing) {
        const matches = await verifyAdminPin(currentPin, existing);
        if (!matches) {
          setFeedback({ type: 'err', text: 'Current 4-digit code is incorrect.' });
          return;
        }
      }
      await savePersonalAdminPin(newPin, currentUser);
      setCurrentPin('');
      setNewPin('');
      setConfirmPin('');
      setFeedback({ type: 'ok', text: 'Your personal 4-digit login code has been updated.' });
    } catch (err) {
      setFeedback({
        type: 'err',
        text: err instanceof Error ? err.message : 'Failed to update 4-digit code.',
      });
    } finally {
      setIsChangingPin(false);
    }
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden">
      {/* Instant Unread Acceptance Banner for Owner */}
      {isOwnerAdmin && unseenAccepted.length > 0 && (
        <div className="px-4 py-2.5 bg-emerald-50 border-b border-emerald-200 flex flex-wrap items-center justify-between gap-2 text-xs text-emerald-900">
          <div className="flex items-center gap-2 font-bold">
            <Bell className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>
              {unseenAccepted.map((u) => u.email).join(', ')} ne Admin access accept karke apna personal 4-digit PIN set kar liya hai!
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsOpen(true)}
              className="px-2.5 py-1 bg-white border border-emerald-300 text-emerald-800 rounded-lg font-bold hover:bg-emerald-100 cursor-pointer"
            >
              View List
            </button>
            <button
              type="button"
              onClick={handleMarkAllRead}
              className="px-2.5 py-1 bg-emerald-600 text-white rounded-lg font-bold hover:bg-emerald-700 cursor-pointer"
            >
              Mark Read
            </button>
          </div>
        </div>
      )}

      <div className="px-4 py-3 flex flex-wrap items-center justify-between gap-3 bg-slate-50/80">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="p-2 rounded-xl bg-emerald-100 text-emerald-700 shrink-0">
            <ShieldCheck className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <h3 className="text-xs sm:text-sm font-black text-slate-900 flex items-center gap-2">
              <span>Admin Security &amp; Access Control</span>
              {isOwnerAdmin && unseenAccepted.length > 0 && (
                <span className="px-2 py-0.5 text-[10px] font-black bg-emerald-600 text-white rounded-full">
                  {unseenAccepted.length} New
                </span>
              )}
            </h3>
            <p className="text-[11px] text-slate-500 truncate">
              {isOwnerAdmin
                ? 'Owner Mode — Har admin apna alag private 4-digit PIN khud banata hai'
                : 'Authorized Admin — Change your own private 4-digit PIN anytime'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="px-3 py-1.5 bg-white hover:bg-slate-100 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <KeyRound className="w-3.5 h-3.5 text-sky-600" />
            <span>
              {isOwnerAdmin
                ? isOpen
                  ? 'Hide Access & PIN'
                  : 'Manage Access & PIN'
                : isOpen
                ? 'Hide My PIN'
                : 'Change My PIN'}
            </span>
            {isOpen ? (
              <ChevronUp className="w-3.5 h-3.5" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" />
            )}
          </button>
          {onLockAdmin && (
            <button
              type="button"
              onClick={onLockAdmin}
              className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Lock className="w-3.5 h-3.5 text-amber-400" />
              <span>Lock Now</span>
            </button>
          )}
        </div>
      </div>

      {isOpen && (
        <div className="p-4 sm:p-5 border-t border-slate-200 space-y-5">
          {feedback && (
            <div
              className={`px-3.5 py-2.5 rounded-xl border text-xs font-bold flex items-center gap-2 ${
                feedback.type === 'ok'
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                  : 'bg-rose-50 border-rose-200 text-rose-700'
              }`}
            >
              {feedback.type === 'ok' ? (
                <CheckCircle2 className="w-4 h-4 shrink-0" />
              ) : (
                <AlertCircle className="w-4 h-4 shrink-0" />
              )}
              <span>{feedback.text}</span>
            </div>
          )}

          <div className={`grid grid-cols-1 ${isOwnerAdmin ? 'lg:grid-cols-2' : ''} gap-5`}>
            {/* Allowed Admin Gmails (Owner only) */}
            {isOwnerAdmin && (
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-xs font-black uppercase tracking-wider text-slate-500">
                    Allowed Admin Gmails &amp; Status
                  </h4>
                  <button
                    type="button"
                    onClick={loadInvites}
                    className="text-[11px] font-bold text-sky-700 hover:text-sky-900 flex items-center gap-1 cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Refresh</span>
                  </button>
                </div>

                <div className="p-3 bg-sky-50 border border-sky-200 rounded-xl flex items-center justify-between gap-2 text-xs">
                  <div className="min-w-0">
                    <p className="font-mono font-bold text-slate-900 truncate">{OWNER_ADMIN_EMAIL}</p>
                    <p className="text-[11px] text-sky-800 font-semibold">
                      Primary Owner • Separate private 4-digit PIN
                    </p>
                  </div>
                </div>

                {isLoadingInvites ? (
                  <div className="flex items-center gap-2 text-xs text-slate-500 py-2">
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Loading invited accounts...</span>
                  </div>
                ) : invites.length === 0 ? (
                  <p className="text-xs text-slate-500 py-1">
                    Abhi sirf aapki owner Gmail ko access hai. Kisi aur ko access dene ke liye neche Gmail add karein — unko aapka PIN dene ki zaroorat nahi, wo apna PIN khud banayein ge.
                  </p>
                ) : (
                  <ul className="space-y-2">
                    {invites.map((invite) => {
                      const isAccepted = invite.status === 'accepted';
                      return (
                        <li
                          key={invite.email}
                          className={`p-3 border rounded-xl space-y-2 text-xs ${
                            isAccepted
                              ? 'bg-emerald-50/50 border-emerald-200'
                              : 'bg-amber-50/40 border-amber-200'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0 space-y-0.5">
                              <div className="flex flex-wrap items-center gap-1.5">
                                <p className="font-mono font-bold text-slate-900 truncate">
                                  {invite.email}
                                </p>
                                {isAccepted ? (
                                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-black bg-emerald-100 text-emerald-800">
                                    <CheckCircle2 className="w-3 h-3" />
                                    Accepted
                                  </span>
                                ) : (
                                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-black bg-amber-100 text-amber-800">
                                    <Clock className="w-3 h-3" />
                                    Pending
                                  </span>
                                )}
                              </div>
                              {invite.label && (
                                <p className="text-[11px] font-semibold text-slate-600">
                                  {invite.label}
                                </p>
                              )}
                              <p className="text-[11px] text-slate-500">
                                {isAccepted
                                  ? `Accepted ${formatShortDate(invite.acceptedAt)} • Personal PIN Set`
                                  : `Invited ${formatShortDate(invite.createdAt)} • Waiting for first sign-in & PIN setup`}
                              </p>
                            </div>

                            <button
                              type="button"
                              onClick={() => handleRemoveInvite(invite.email)}
                              className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer shrink-0"
                              title={`Remove access for ${invite.email}`}
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>

                          <div className="flex flex-wrap items-center gap-2 pt-0.5">
                            <button
                              type="button"
                              onClick={() => handleCopyInviteMessage(invite.email)}
                              className="px-2.5 py-1 bg-white hover:bg-slate-50 border border-slate-200 rounded-lg text-[11px] font-bold text-slate-700 flex items-center gap-1 cursor-pointer"
                            >
                              <Copy className="w-3 h-3 text-sky-600" />
                              <span>
                                {copiedEmail === invite.email ? 'Copied!' : 'Copy Invite Msg'}
                              </span>
                            </button>
                            {isAccepted && invite.acceptedUid && (
                              <button
                                type="button"
                                onClick={() => handleResetPin(invite)}
                                className="px-2.5 py-1 bg-white hover:bg-amber-50 border border-amber-200 rounded-lg text-[11px] font-bold text-amber-800 flex items-center gap-1 cursor-pointer"
                                title="Forces them to create a fresh personal PIN on next login"
                              >
                                <KeyRound className="w-3 h-3" />
                                <span>Reset Their PIN</span>
                              </button>
                            )}
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                )}

                <form onSubmit={handleAddInvite} className="space-y-2 pt-1">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <input
                      type="email"
                      required
                      value={newEmail}
                      onChange={(e) => setNewEmail(e.target.value)}
                      placeholder="example@gmail.com"
                      className="px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500"
                    />
                    <input
                      type="text"
                      maxLength={80}
                      value={newLabel}
                      onChange={(e) => setNewLabel(e.target.value)}
                      placeholder="Name / Note (optional)"
                      className="px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={isSavingInvite || !newEmail.trim()}
                    className="w-full sm:w-auto px-4 py-2 bg-sky-600 hover:bg-sky-700 disabled:bg-slate-300 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    {isSavingInvite ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <UserPlus className="w-3.5 h-3.5" />
                    )}
                    <span>Grant Admin Access</span>
                  </button>
                  <p className="text-[11px] text-slate-500 leading-relaxed">
                    In-app alerts (green banner + Header Bell icon) automatically show jab koi invite accept kare. Optional Gmail email alert ke liye server env mein <span className="font-mono">ADMIN_NOTIFY_WEBHOOK_URL</span> add karein.
                  </p>
                </form>
              </div>
            )}

            {/* Change MY OWN Personal 4-Digit Login PIN */}
            <div className="space-y-3">
              <h4 className="text-xs font-black uppercase tracking-wider text-slate-500">
                Change My Personal 4-Digit Code
              </h4>
              <form
                onSubmit={handleChangeOwnPin}
                className="space-y-2.5 p-3.5 bg-slate-50 border border-slate-200 rounded-xl"
              >
                <p className="text-[11px] text-slate-600">
                  Yeh sirf aapke apne account ({currentUser?.email}) ka private code hai — kisi aur admin ka code is se change nahi hota.
                </p>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Current 4-Digit Code
                  </label>
                  <input
                    type="password"
                    inputMode="numeric"
                    maxLength={4}
                    autoComplete="off"
                    value={currentPin}
                    onChange={(e) => setCurrentPin(e.target.value.replace(/\D/g, '').slice(0, 4))}
                    placeholder="••••"
                    className="w-full px-3 py-2 text-sm tracking-[0.5em] font-black bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">
                      New 4-Digit Code
                    </label>
                    <input
                      type="password"
                      inputMode="numeric"
                      maxLength={4}
                      autoComplete="new-password"
                      value={newPin}
                      onChange={(e) => setNewPin(e.target.value.replace(/\D/g, '').slice(0, 4))}
                      placeholder="••••"
                      className="w-full px-3 py-2 text-sm tracking-[0.5em] font-black bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">
                      Confirm New Code
                    </label>
                    <input
                      type="password"
                      inputMode="numeric"
                      maxLength={4}
                      autoComplete="new-password"
                      value={confirmPin}
                      onChange={(e) => setConfirmPin(e.target.value.replace(/\D/g, '').slice(0, 4))}
                      placeholder="••••"
                      className="w-full px-3 py-2 text-sm tracking-[0.5em] font-black bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={
                    isChangingPin ||
                    currentPin.length !== 4 ||
                    newPin.length !== 4 ||
                    confirmPin.length !== 4
                  }
                  className="w-full py-2 bg-slate-900 hover:bg-slate-800 disabled:bg-slate-300 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  {isChangingPin ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <KeyRound className="w-3.5 h-3.5 text-amber-400" />
                  )}
                  <span>Update My 4-Digit Code</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
