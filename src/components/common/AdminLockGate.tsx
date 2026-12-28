import React, { useEffect, useState } from 'react';
import { User } from 'firebase/auth';
import {
  ShieldAlert,
  Lock,
  LogIn,
  ArrowLeft,
  ShieldCheck,
  KeyRound,
  Delete,
  Loader2,
  CheckCircle2,
} from 'lucide-react';
import {
  ADMIN_PIN_LOCKOUT_MS,
  ADMIN_PIN_MAX_ATTEMPTS,
  ADMIN_PIN_REGEX,
  AdminPinConfig,
  getPersonalAdminPin,
  markInviteAccepted,
  savePersonalAdminPin,
  verifyAdminPin,
} from '../../services/adminSecurity';

interface AdminLockGateProps {
  currentUser: User | null;
  isAuthorizedAdmin: boolean;
  isOwnerAdmin: boolean;
  isCheckingAccess?: boolean;
  onOpenAuth: () => void;
  onNavigateHome: () => void;
  onUnlocked: () => void;
}

export const AdminLockGate: React.FC<AdminLockGateProps> = ({
  currentUser,
  isAuthorizedAdmin,
  isOwnerAdmin,
  isCheckingAccess = false,
  onOpenAuth,
  onNavigateHome,
  onUnlocked,
}) => {
  const [pinConfig, setPinConfig] = useState<AdminPinConfig | null>(null);
  const [isLoadingPin, setIsLoadingPin] = useState(false);
  const [pinLoadError, setPinLoadError] = useState<string | null>(null);

  // PIN verification state (memory-only, never persisted)
  const [pinInput, setPinInput] = useState('');
  const [confirmPinInput, setConfirmPinInput] = useState('');
  const [pinError, setPinError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [lockoutUntil, setLockoutUntil] = useState<number>(0);
  const [remainingSeconds, setRemainingSeconds] = useState(0);

  const loadPersonalPin = async (user: User) => {
    setIsLoadingPin(true);
    setPinLoadError(null);
    try {
      const cfg = await getPersonalAdminPin(user);
      setPinConfig(cfg);
    } catch {
      setPinLoadError('Could not load your security settings. Please try again.');
    } finally {
      setIsLoadingPin(false);
    }
  };

  // Load current admin's OWN personal salted PIN hash
  useEffect(() => {
    if (!isAuthorizedAdmin || !currentUser) {
      setPinConfig(null);
      setPinInput('');
      setConfirmPinInput('');
      setPinError(null);
      setPinLoadError(null);
      return;
    }

    loadPersonalPin(currentUser);
  }, [isAuthorizedAdmin, currentUser?.uid]);

  // Countdown timer during temporary brute-force cooldown
  useEffect(() => {
    if (lockoutUntil <= Date.now()) {
      setRemainingSeconds(0);
      return;
    }
    const tick = () => {
      const left = Math.max(0, Math.ceil((lockoutUntil - Date.now()) / 1000));
      setRemainingSeconds(left);
    };
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, [lockoutUntil]);

  const isLockedOut = remainingSeconds > 0;

  const handleDigitPress = (digit: string) => {
    if (isLockedOut || isSubmitting) return;
    setPinError(null);
    if (pinConfig) {
      if (pinInput.length < 4) setPinInput((prev) => prev + digit);
    } else if (pinInput.length < 4) {
      setPinInput((prev) => prev + digit);
    } else if (confirmPinInput.length < 4) {
      setConfirmPinInput((prev) => prev + digit);
    }
  };

  const handleBackspace = () => {
    if (isSubmitting) return;
    setPinError(null);
    if (!pinConfig && confirmPinInput.length > 0) {
      setConfirmPinInput((prev) => prev.slice(0, -1));
    } else {
      setPinInput((prev) => prev.slice(0, -1));
    }
  };

  const handleVerifySubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!pinConfig || !currentUser || isLockedOut || isSubmitting) return;
    if (!ADMIN_PIN_REGEX.test(pinInput)) {
      setPinError('Please enter your 4-digit login code.');
      return;
    }

    setIsSubmitting(true);
    setPinError(null);
    try {
      const ok = await verifyAdminPin(pinInput, pinConfig);
      if (ok) {
        setPinInput('');
        setFailedAttempts(0);
        setLockoutUntil(0);
        if (!isOwnerAdmin) {
          markInviteAccepted(currentUser, false).catch(() => {});
        }
        onUnlocked();
      } else {
        const nextAttempts = failedAttempts + 1;
        setFailedAttempts(nextAttempts);
        setPinInput('');
        if (nextAttempts >= ADMIN_PIN_MAX_ATTEMPTS) {
          setLockoutUntil(Date.now() + ADMIN_PIN_LOCKOUT_MS);
          setFailedAttempts(0);
          setPinError('Too many wrong attempts. Please wait 60 seconds and try again.');
        } else {
          const triesLeft = ADMIN_PIN_MAX_ATTEMPTS - nextAttempts;
          setPinError(`Galat 4-digit code. (${triesLeft} tries remaining)`);
        }
      }
    } catch {
      setPinError('Unable to verify login code right now.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSetupPinSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser || !isAuthorizedAdmin || isSubmitting) return;
    if (!ADMIN_PIN_REGEX.test(pinInput)) {
      setPinError('Code must be exactly 4 digits (0-9).');
      return;
    }
    if (pinInput !== confirmPinInput) {
      setPinError('Both 4-digit codes do not match.');
      return;
    }

    setIsSubmitting(true);
    setPinError(null);
    try {
      const saved = await savePersonalAdminPin(pinInput, currentUser);
      setPinConfig(saved);
      setPinInput('');
      setConfirmPinInput('');
      if (!isOwnerAdmin) {
        await markInviteAccepted(currentUser, true);
      }
      onUnlocked();
    } catch (err) {
      setPinError(err instanceof Error ? err.message : 'Failed to save your 4-digit code.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Loading access resolution
  if (isCheckingAccess || (isAuthorizedAdmin && isLoadingPin)) {
    return (
      <div className="max-w-md mx-auto my-14 p-8 bg-white border border-slate-200 rounded-3xl shadow-sm text-center space-y-4">
        <Loader2 className="w-8 h-8 text-sky-600 animate-spin mx-auto" />
        <p className="text-sm font-bold text-slate-700">Checking admin access...</p>
      </div>
    );
  }

  // STATE 1: Not signed in OR unauthorized email (zero owner-email disclosure)
  if (!currentUser || !isAuthorizedAdmin) {
    return (
      <div className="max-w-md mx-auto my-12 p-6 sm:p-8 bg-white border border-slate-200/90 rounded-3xl shadow-sm text-center space-y-6">
        <div className="w-16 h-16 bg-slate-900 text-amber-400 rounded-3xl mx-auto flex items-center justify-center shadow-md">
          <Lock className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-50 text-amber-900 border border-amber-200/80 rounded-lg text-xs font-bold uppercase tracking-wider">
            <ShieldAlert className="w-3.5 h-3.5 text-amber-600" />
            Restricted Area
          </span>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900">
            Authorized Access Only
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Yeh section public visitors ke liye band hai. Sirf authorized aur verified Gmail account se sign in karke access hasil kiya ja sakta hai.
          </p>
        </div>

        {currentUser && (
          <div className="p-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs text-slate-600 space-y-1">
            <p>
              Signed in account:{' '}
              <span className="font-mono font-bold text-slate-900">
                {currentUser.email || 'Unknown'}
              </span>
            </p>
            {!currentUser.emailVerified && currentUser.email ? (
              <p className="text-rose-600 font-semibold">
                Email verification is required before access can be granted.
              </p>
            ) : (
              <p className="text-rose-600 font-semibold">
                This account does not have admin permission.
              </p>
            )}
          </div>
        )}

        <div className="pt-1 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            type="button"
            onClick={onOpenAuth}
            className="w-full sm:w-auto px-5 py-3 bg-sky-600 hover:bg-sky-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
          >
            <LogIn className="w-4 h-4" />
            <span>Sign In with Google</span>
          </button>

          <button
            type="button"
            onClick={onNavigateHome}
            className="w-full sm:w-auto px-5 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </button>
        </div>

        <div className="pt-4 border-t border-slate-100 flex items-center justify-center gap-2 text-[11px] text-slate-500">
          <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>Protected by verified Google Sign-In &amp; personal 4-digit PIN</span>
        </div>
      </div>
    );
  }

  // Error fetching PIN doc
  if (pinLoadError) {
    return (
      <div className="max-w-md mx-auto my-12 p-6 sm:p-8 bg-white border border-slate-200 rounded-3xl shadow-sm text-center space-y-5">
        <div className="w-14 h-14 bg-rose-50 text-rose-600 rounded-2xl mx-auto flex items-center justify-center">
          <ShieldAlert className="w-7 h-7" />
        </div>
        <div className="space-y-1.5">
          <h2 className="text-lg font-black text-slate-900">Security Check Failed</h2>
          <p className="text-xs text-slate-600">{pinLoadError}</p>
        </div>
        <div className="flex items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => currentUser && loadPersonalPin(currentUser)}
            className="px-5 py-2.5 bg-sky-600 hover:bg-sky-700 text-white rounded-xl text-xs font-bold cursor-pointer"
          >
            Retry
          </button>
          <button
            type="button"
            onClick={onNavigateHome}
            className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-bold cursor-pointer"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  // STATE 2: Personal 4-digit PIN setup (EVERY authorized admin creates their OWN private PIN!)
  if (!pinConfig) {
    return (
      <div className="max-w-md mx-auto my-10 p-6 sm:p-8 bg-white border border-slate-200 rounded-3xl shadow-sm space-y-6">
        <div className="text-center space-y-2">
          <div className="w-14 h-14 bg-sky-600 text-white rounded-2xl mx-auto flex items-center justify-center shadow-sm">
            <KeyRound className="w-7 h-7" />
          </div>
          <h2 className="text-xl font-black text-slate-900">
            Create Your Own 4-Digit Code
          </h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            {isOwnerAdmin
              ? 'Apna private 4-digit login code set karein. Yeh kisi ke saath share karne ki zaroorat nahi — har admin apna alag PIN khud banata hai.'
              : 'Aapko Admin Panel access mil gaya hai! Ab apna private 4-digit login code khud set karein. Owner ko aapke accept karne ki ittila mil jayegi aur aapka code sirf aapka private rahega.'}
          </p>
        </div>

        <form onSubmit={handleSetupPinSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-700">
              Your New 4-Digit Code
            </label>
            <input
              type="password"
              inputMode="numeric"
              pattern="\d{4}"
              maxLength={4}
              autoComplete="new-password"
              autoFocus
              value={pinInput}
              onChange={(e) => {
                setPinError(null);
                setPinInput(e.target.value.replace(/\D/g, '').slice(0, 4));
              }}
              placeholder="••••"
              className="w-full px-4 py-3 text-center text-2xl tracking-[0.65em] font-black bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-700">
              Confirm 4-Digit Code
            </label>
            <input
              type="password"
              inputMode="numeric"
              pattern="\d{4}"
              maxLength={4}
              autoComplete="new-password"
              value={confirmPinInput}
              onChange={(e) => {
                setPinError(null);
                setConfirmPinInput(e.target.value.replace(/\D/g, '').slice(0, 4));
              }}
              placeholder="••••"
              className="w-full px-4 py-3 text-center text-2xl tracking-[0.65em] font-black bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>

          {pinError && (
            <p className="text-xs font-bold text-rose-600 text-center bg-rose-50 border border-rose-200 rounded-xl py-2 px-3">
              {pinError}
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting || pinInput.length !== 4 || confirmPinInput.length !== 4}
            className="w-full py-3 bg-sky-600 hover:bg-sky-700 disabled:bg-slate-300 text-white rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            {isSubmitting ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <CheckCircle2 className="w-4 h-4" />
            )}
            <span>{isOwnerAdmin ? 'Save My Code & Unlock' : 'Accept Access, Save My Code & Unlock'}</span>
          </button>

          <button
            type="button"
            onClick={onNavigateHome}
            className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold cursor-pointer"
          >
            Back to Home
          </button>
        </form>
      </div>
    );
  }

  // STATE 3: Personal 4-Digit PIN Verification Gate
  return (
    <div className="max-w-sm mx-auto my-10 p-6 sm:p-7 bg-white border border-slate-200 rounded-3xl shadow-sm space-y-5">
      <div className="text-center space-y-2">
        <div className="w-14 h-14 bg-slate-900 text-amber-400 rounded-2xl mx-auto flex items-center justify-center shadow-md">
          <KeyRound className="w-7 h-7" />
        </div>
        <h2 className="text-xl font-black text-slate-900">Enter Your 4-Digit Code</h2>
        <p className="text-xs text-slate-600">
          Admin Panel kholne ke liye apna personal 4-digit login code darj karein.
        </p>
      </div>

      <form onSubmit={handleVerifySubmit} className="space-y-4">
        <input
          type="password"
          inputMode="numeric"
          pattern="\d{4}"
          maxLength={4}
          autoComplete="off"
          autoFocus
          disabled={isLockedOut || isSubmitting}
          value={pinInput}
          onChange={(e) => {
            setPinError(null);
            setPinInput(e.target.value.replace(/\D/g, '').slice(0, 4));
          }}
          aria-label="Personal 4-digit admin login code"
          placeholder="••••"
          className="w-full px-4 py-3 text-center text-2xl tracking-[0.7em] font-black bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 disabled:opacity-60"
        />

        {/* Visual digit dots */}
        <div className="flex items-center justify-center gap-3" aria-hidden="true">
          {[0, 1, 2, 3].map((idx) => (
            <span
              key={idx}
              className={`w-3.5 h-3.5 rounded-full transition-colors ${
                idx < pinInput.length ? 'bg-sky-600' : 'bg-slate-200'
              }`}
            />
          ))}
        </div>

        {/* Touch-friendly keypad */}
        <div className="grid grid-cols-3 gap-2 pt-1">
          {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => (
            <button
              key={digit}
              type="button"
              disabled={isLockedOut || isSubmitting}
              onClick={() => handleDigitPress(digit)}
              className="py-2.5 bg-slate-50 hover:bg-slate-100 active:bg-slate-200 disabled:opacity-50 border border-slate-200 rounded-xl text-base font-black text-slate-900 transition-colors cursor-pointer"
            >
              {digit}
            </button>
          ))}
          <button
            type="button"
            disabled={isSubmitting}
            onClick={() => {
              setPinInput('');
              setPinError(null);
            }}
            className="py-2.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl text-xs font-bold text-slate-500 cursor-pointer"
          >
            Clear
          </button>
          <button
            type="button"
            disabled={isLockedOut || isSubmitting}
            onClick={() => handleDigitPress('0')}
            className="py-2.5 bg-slate-50 hover:bg-slate-100 active:bg-slate-200 disabled:opacity-50 border border-slate-200 rounded-xl text-base font-black text-slate-900 transition-colors cursor-pointer"
          >
            0
          </button>
          <button
            type="button"
            disabled={isSubmitting}
            onClick={handleBackspace}
            aria-label="Backspace"
            className="py-2.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl flex items-center justify-center text-slate-600 cursor-pointer"
          >
            <Delete className="w-4 h-4" />
          </button>
        </div>

        {(pinError || isLockedOut) && (
          <p className="text-xs font-bold text-rose-600 text-center bg-rose-50 border border-rose-200 rounded-xl py-2 px-3">
            {isLockedOut
              ? `Locked for ${remainingSeconds}s after repeated failed attempts.`
              : pinError}
          </p>
        )}

        <button
          type="submit"
          disabled={isLockedOut || isSubmitting || pinInput.length !== 4}
          className="w-full py-3 bg-slate-900 hover:bg-slate-800 disabled:bg-slate-300 text-white rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 transition-colors cursor-pointer"
        >
          {isSubmitting ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Lock className="w-4 h-4" />
          )}
          <span>Unlock Admin Panel</span>
        </button>

        <button
          type="button"
          onClick={onNavigateHome}
          className="w-full py-2 text-xs font-bold text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
        >
          Back to Home
        </button>
      </form>
    </div>
  );
};
