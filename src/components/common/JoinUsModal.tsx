import React, { useState } from 'react';
import {
  X,
  Mail,
  Lock,
  User,
  Phone,
  ArrowRight,
  AlertCircle,
  Loader2,
  Eye,
  EyeOff,
  CheckCircle2,
  ShieldCheck,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import {
  loginWithEmail,
  registerManualAccount,
  sendPasswordReset,
} from '../../services/firebase';

interface JoinUsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

type FieldErrors = Partial<
  Record<
    | 'firstName'
    | 'surname'
    | 'email'
    | 'confirmEmail'
    | 'contactNumber'
    | 'password'
    | 'confirmPassword',
    string
  >
>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const NAME_RE = /^[A-Za-z\u0600-\u06FF' -]{2,80}$/;

function validateSignupFields(values: {
  firstName: string;
  surname: string;
  email: string;
  confirmEmail: string;
  contactNumber: string;
  password: string;
  confirmPassword: string;
}): FieldErrors {
  const errs: FieldErrors = {};
  const first = values.firstName.trim();
  const last = values.surname.trim();
  const email = values.email.trim().toLowerCase();
  const confirmEmail = values.confirmEmail.trim().toLowerCase();
  const phone = values.contactNumber.trim();
  const digits = phone.replace(/\D/g, '');

  if (!first) {
    errs.firstName = 'First name is required.';
  } else if (first.length < 2 || !NAME_RE.test(first)) {
    errs.firstName = 'Enter a valid first name (letters only, min 2 chars).';
  }

  if (!last) {
    errs.surname = 'Last name is required.';
  } else if (last.length < 2 || !NAME_RE.test(last)) {
    errs.surname = 'Enter a valid last name (letters only, min 2 chars).';
  }

  if (!email) {
    errs.email = 'Email address is required.';
  } else if (!EMAIL_RE.test(email)) {
    errs.email = 'Enter a valid email address (e.g. name@example.com).';
  }

  if (!confirmEmail) {
    errs.confirmEmail = 'Please confirm your email address.';
  } else if (!EMAIL_RE.test(confirmEmail)) {
    errs.confirmEmail = 'Enter a valid confirmation email address.';
  } else if (email && confirmEmail !== email) {
    errs.confirmEmail = 'Email mismatch — every letter must match exactly.';
  }

  if (!phone) {
    errs.contactNumber = 'Contact number is required.';
  } else if (!/^[0-9+()\-\s]+$/.test(phone) || digits.length < 10 || digits.length > 15) {
    errs.contactNumber = 'Enter a valid contact number (10 to 15 digits).';
  }

  if (!values.password) {
    errs.password = 'Password is required.';
  } else if (values.password.length < 6) {
    errs.password = 'Password must be at least 6 characters long.';
  }

  if (!values.confirmPassword) {
    errs.confirmPassword = 'Please confirm your password.';
  } else if (values.password !== values.confirmPassword) {
    errs.confirmPassword = 'Password mismatch — both passwords must match exactly.';
  }

  return errs;
}

function validateLoginFields(values: { email: string; password: string }): FieldErrors {
  const errs: FieldErrors = {};
  const email = values.email.trim().toLowerCase();
  if (!email) {
    errs.email = 'Email address is required.';
  } else if (!EMAIL_RE.test(email)) {
    errs.email = 'Enter a valid email address.';
  }
  if (!values.password) {
    errs.password = 'Password is required.';
  }
  return errs;
}

function mapAuthError(err: any): string {
  const code = String(err?.code || err?.message || '');
  if (
    code.includes('auth/invalid-credential') ||
    code.includes('auth/wrong-password') ||
    code.includes('auth/user-not-found')
  ) {
    return 'Incorrect email or password. Please check every letter and try again.';
  }
  if (code.includes('auth/email-already-in-use')) {
    return 'This email is already registered. Please switch to Login.';
  }
  if (code.includes('auth/invalid-email')) {
    return 'The email address format is invalid.';
  }
  if (code.includes('auth/weak-password')) {
    return 'Password is too weak. Use at least 6 characters.';
  }
  if (code.includes('auth/too-many-requests')) {
    return 'Too many failed attempts. Please wait a minute and try again.';
  }
  if (code.includes('auth/operation-not-allowed')) {
    return 'Manual Email/Password sign-up needs to be enabled in Firebase Authentication settings.';
  }
  if (code.includes('auth/network-request-failed')) {
    return 'Network error. Please check your internet connection.';
  }
  return err?.message || 'Unable to complete your request. Please try again.';
}

export const JoinUsModal: React.FC<JoinUsModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
}) => {
  const [tab, setTab] = useState<'signup' | 'login'>('signup');
  const [firstName, setFirstName] = useState('');
  const [surname, setSurname] = useState('');
  const [email, setEmail] = useState('');
  const [confirmEmail, setConfirmEmail] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [resetLoading, setResetLoading] = useState(false);

  if (!isOpen) return null;

  const markAndValidate = (field: string, nextValues?: Partial<{
    firstName: string;
    surname: string;
    email: string;
    confirmEmail: string;
    contactNumber: string;
    password: string;
    confirmPassword: string;
  }>) => {
    const merged = {
      firstName,
      surname,
      email,
      confirmEmail,
      contactNumber,
      password,
      confirmPassword,
      ...nextValues,
    };
    setTouched((prev) => ({ ...prev, [field]: true }));
    if (tab === 'signup') {
      const errs = validateSignupFields(merged);
      setFieldErrors(errs);
    } else {
      const errs = validateLoginFields(merged);
      setFieldErrors(errs);
    }
  };

  const switchTab = (next: 'signup' | 'login') => {
    setTab(next);
    setFieldErrors({});
    setTouched({});
    setErrorMsg(null);
    setSuccessMsg(null);
  };

  const handleForgotPassword = async () => {
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !EMAIL_RE.test(cleanEmail)) {
      setTouched((prev) => ({ ...prev, email: true }));
      setFieldErrors((prev) => ({
        ...prev,
        email: 'Enter your registered email address first to receive a reset link.',
      }));
      return;
    }
    try {
      setResetLoading(true);
      setErrorMsg(null);
      setSuccessMsg(null);
      await sendPasswordReset(cleanEmail);
      setSuccessMsg('Password reset link sent! Please check your inbox and spam folder.');
    } catch (err: any) {
      setErrorMsg(mapAuthError(err));
    } finally {
      setResetLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (tab === 'signup') {
      const allTouched = {
        firstName: true,
        surname: true,
        email: true,
        confirmEmail: true,
        contactNumber: true,
        password: true,
        confirmPassword: true,
      };
      setTouched(allTouched);
      const errs = validateSignupFields({
        firstName,
        surname,
        email,
        confirmEmail,
        contactNumber,
        password,
        confirmPassword,
      });
      setFieldErrors(errs);
      if (Object.keys(errs).length > 0) {
        setErrorMsg('Please fill in all required boxes correctly before submitting.');
        return;
      }

      try {
        setLoading(true);
        await registerManualAccount({
          firstName: firstName.trim(),
          surname: surname.trim(),
          email: email.trim().toLowerCase(),
          contactNumber: contactNumber.trim(),
          password,
        });
        setSuccessMsg('Account created successfully! Welcome to the community.');
        window.setTimeout(() => {
          onSuccess();
          onClose();
        }, 700);
      } catch (err: any) {
        setErrorMsg(mapAuthError(err));
      } finally {
        setLoading(false);
      }
    } else {
      setTouched({ email: true, password: true });
      const errs = validateLoginFields({ email, password });
      setFieldErrors(errs);
      if (Object.keys(errs).length > 0) {
        setErrorMsg('Please enter both your registered email address and password.');
        return;
      }

      try {
        setLoading(true);
        await loginWithEmail(email.trim().toLowerCase(), password);
        onSuccess();
        onClose();
      } catch (err: any) {
        setErrorMsg(mapAuthError(err));
      } finally {
        setLoading(false);
      }
    }
  };

  const inputClass = (hasErr: boolean) =>
    `w-full pl-9 pr-4 py-2 bg-slate-50 border rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 transition-colors ${
      hasErr
        ? 'border-rose-400 bg-rose-50/40 focus:ring-rose-500/20 focus:border-rose-500'
        : 'border-slate-200 focus:ring-sky-500/20 focus:border-sky-500'
    }`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="join-us-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-200"
    >
      <div className="relative w-full max-w-md max-h-[92vh] overflow-y-auto bg-white rounded-3xl shadow-2xl border border-slate-200/80 p-6 sm:p-7">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close Join Us dialog"
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 rounded-xl hover:bg-slate-100 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-5">
          <BrandLogo size="md" showText={false} className="mx-auto mb-2.5" />
          <h2
            id="join-us-modal-title"
            className="text-xl font-bold text-slate-900 tracking-tight"
          >
            {tab === 'signup' ? 'Join Us' : 'Welcome Back!'}
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Enter the World of Light &amp; Laughter
          </p>
        </div>

        {/* Tab switch */}
        <div className="flex p-1 bg-slate-100 rounded-xl mb-4">
          <button
            type="button"
            onClick={() => switchTab('signup')}
            className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
              tab === 'signup'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            Create Account
          </button>
          <button
            type="button"
            onClick={() => switchTab('login')}
            className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
              tab === 'login'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            Login
          </button>
        </div>

        {/* Mandatory Notice for Sign Up */}
        {tab === 'signup' && (
          <div className="mb-3.5 px-3 py-2 bg-sky-50 border border-sky-200/80 rounded-xl flex items-center gap-2 text-[11px] font-medium text-sky-900">
            <ShieldCheck className="w-4 h-4 text-sky-600 shrink-0" />
            <span>
              All fields marked with <strong className="text-rose-600">*</strong> are mandatory. Your details stay private and encrypted.
            </span>
          </div>
        )}

        {errorMsg && (
          <div
            role="alert"
            className="mb-3.5 p-3 bg-rose-50 border border-rose-200 rounded-xl text-rose-700 text-xs flex items-start gap-2"
          >
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        {successMsg && (
          <div className="mb-3.5 p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-700 text-xs flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{successMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="space-y-3">
          {tab === 'signup' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  First Name <span className="text-rose-500">*</span>
                </label>
                <div className="relative flex items-center">
                  <User className="absolute left-3 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    required
                    autoComplete="given-name"
                    value={firstName}
                    onChange={(e) => {
                      const val = e.target.value;
                      setFirstName(val);
                      if (touched.firstName) markAndValidate('firstName', { firstName: val });
                    }}
                    onBlur={() => markAndValidate('firstName')}
                    placeholder="First Name"
                    className={inputClass(Boolean(touched.firstName && fieldErrors.firstName))}
                  />
                </div>
                {touched.firstName && fieldErrors.firstName && (
                  <p className="mt-1 text-[11px] font-medium text-rose-600">{fieldErrors.firstName}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Last Name <span className="text-rose-500">*</span>
                </label>
                <div className="relative flex items-center">
                  <User className="absolute left-3 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    required
                    autoComplete="family-name"
                    value={surname}
                    onChange={(e) => {
                      const val = e.target.value;
                      setSurname(val);
                      if (touched.surname) markAndValidate('surname', { surname: val });
                    }}
                    onBlur={() => markAndValidate('surname')}
                    placeholder="Last Name"
                    className={inputClass(Boolean(touched.surname && fieldErrors.surname))}
                  />
                </div>
                {touched.surname && fieldErrors.surname && (
                  <p className="mt-1 text-[11px] font-medium text-rose-600">{fieldErrors.surname}</p>
                )}
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Email Address <span className="text-rose-500">*</span>
            </label>
            <div className="relative flex items-center">
              <Mail className="absolute left-3 w-4 h-4 text-slate-400" />
              <input
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  const val = e.target.value;
                  setEmail(val);
                  if (touched.email || touched.confirmEmail) {
                    markAndValidate('email', { email: val });
                  }
                }}
                onBlur={() => markAndValidate('email')}
                placeholder="name@example.com"
                className={inputClass(Boolean(touched.email && fieldErrors.email))}
              />
            </div>
            {touched.email && fieldErrors.email && (
              <p className="mt-1 text-[11px] font-medium text-rose-600">{fieldErrors.email}</p>
            )}
          </div>

          {tab === 'signup' && (
            <>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Confirm Email Address <span className="text-rose-500">*</span>
                </label>
                <div className="relative flex items-center">
                  <Mail className="absolute left-3 w-4 h-4 text-slate-400" />
                  <input
                    type="email"
                    required
                    autoComplete="off"
                    value={confirmEmail}
                    onPaste={(e) => e.preventDefault()}
                    onChange={(e) => {
                      const val = e.target.value;
                      setConfirmEmail(val);
                      markAndValidate('confirmEmail', { confirmEmail: val });
                    }}
                    onBlur={() => markAndValidate('confirmEmail')}
                    placeholder="Re-type your email address"
                    className={inputClass(Boolean(touched.confirmEmail && fieldErrors.confirmEmail))}
                  />
                </div>
                {touched.confirmEmail && fieldErrors.confirmEmail && (
                  <p className="mt-1 text-[11px] font-medium text-rose-600">{fieldErrors.confirmEmail}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Contact Number <span className="text-rose-500">*</span>
                </label>
                <div className="relative flex items-center">
                  <Phone className="absolute left-3 w-4 h-4 text-slate-400" />
                  <input
                    type="tel"
                    required
                    autoComplete="tel"
                    value={contactNumber}
                    onChange={(e) => {
                      const val = e.target.value;
                      setContactNumber(val);
                      if (touched.contactNumber) markAndValidate('contactNumber', { contactNumber: val });
                    }}
                    onBlur={() => markAndValidate('contactNumber')}
                    placeholder="e.g. +92 300 1234567"
                    className={inputClass(Boolean(touched.contactNumber && fieldErrors.contactNumber))}
                  />
                </div>
                {touched.contactNumber && fieldErrors.contactNumber && (
                  <p className="mt-1 text-[11px] font-medium text-rose-600">{fieldErrors.contactNumber}</p>
                )}
              </div>
            </>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Password <span className="text-rose-500">*</span>
            </label>
            <div className="relative flex items-center">
              <Lock className="absolute left-3 w-4 h-4 text-slate-400" />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                autoComplete={tab === 'signup' ? 'new-password' : 'current-password'}
                value={password}
                onChange={(e) => {
                  const val = e.target.value;
                  setPassword(val);
                  if (touched.password || touched.confirmPassword) {
                    markAndValidate('password', { password: val });
                  }
                }}
                onBlur={() => markAndValidate('password')}
                placeholder={tab === 'signup' ? 'Minimum 6 characters' : '••••••••'}
                className={`${inputClass(Boolean(touched.password && fieldErrors.password))} pr-10`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-2.5 p-1 text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {touched.password && fieldErrors.password && (
              <p className="mt-1 text-[11px] font-medium text-rose-600">{fieldErrors.password}</p>
            )}
          </div>

          {tab === 'signup' && (
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Confirm Password <span className="text-rose-500">*</span>
              </label>
              <div className="relative flex items-center">
                <Lock className="absolute left-3 w-4 h-4 text-slate-400" />
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  required
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(e) => {
                    const val = e.target.value;
                    setConfirmPassword(val);
                    markAndValidate('confirmPassword', { confirmPassword: val });
                  }}
                  onBlur={() => markAndValidate('confirmPassword')}
                  placeholder="Re-type your password"
                  className={`${inputClass(Boolean(touched.confirmPassword && fieldErrors.confirmPassword))} pr-10`}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((v) => !v)}
                  aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
                  className="absolute right-2.5 p-1 text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {touched.confirmPassword && fieldErrors.confirmPassword && (
                <p className="mt-1 text-[11px] font-medium text-rose-600">{fieldErrors.confirmPassword}</p>
              )}
            </div>
          )}

          {tab === 'login' && (
            <div className="flex justify-end">
              <button
                type="button"
                disabled={resetLoading}
                onClick={handleForgotPassword}
                className="text-xs font-semibold text-sky-600 hover:text-sky-700 cursor-pointer disabled:opacity-60"
              >
                {resetLoading ? 'Sending reset link...' : 'Forgot Password?'}
              </button>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 px-4 bg-sky-600 hover:bg-sky-700 active:scale-[0.98] text-white font-semibold text-xs sm:text-sm rounded-xl transition-all shadow-md shadow-sky-600/20 flex items-center justify-center gap-2 mt-2 disabled:opacity-70 cursor-pointer"
          >
            {loading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <>
                <span>{tab === 'signup' ? 'Create My Account' : 'Login to Account'}</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        <div className="mt-4 pt-3 border-t border-slate-100 text-center">
          <button
            type="button"
            onClick={onClose}
            className="text-xs text-slate-500 hover:text-sky-600 font-medium transition-colors cursor-pointer"
          >
            Maybe Later — Continue Exploring →
          </button>
        </div>
      </div>
    </div>
  );
};
