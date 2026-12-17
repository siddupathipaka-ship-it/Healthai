import React, { useState } from 'react';
import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  updateProfile,
  type User,
} from 'firebase/auth';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  MailCheck,
  RefreshCw,
  ShieldCheck,
} from 'lucide-react';
import { auth, googleProvider } from '../firebase';
import type { HealthAiStrings } from '../data/translations';
import type { SupportedLanguage } from '../types';

type AuthMode = 'login' | 'signup' | 'forgot';

interface AuthViewProps {
  strings: HealthAiStrings;
  onOpenPrivacy: () => void;
}

function mapFirebaseAuthError(code: string, strings: HealthAiStrings): string {
  switch (code) {
    case 'auth/operation-not-allowed':
      return strings.auth.providerDisabledHelp;
    case 'auth/email-already-in-use':
      return 'An account with this email already exists. Try signing in instead.';
    case 'auth/invalid-email':
      return 'Please enter a valid email address.';
    case 'auth/weak-password':
      return 'Password should be at least 6 characters long.';
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Incorrect email or password. Please try again or reset your password.';
    case 'auth/too-many-requests':
      return 'Too many attempts. Please wait a few minutes before trying again.';
    case 'auth/popup-closed-by-user':
      return 'Google sign-in window was closed before completing.';
    default:
      return 'Authentication could not be completed. Please try again.';
  }
}

export const AuthView: React.FC<AuthViewProps> = ({ strings, onOpenPrivacy }) => {
  const [mode, setMode] = useState<AuthMode>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const handleGoogleSignIn = async () => {
    setError(null);
    setNotice(null);
    setLoading(true);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      const code = (err as { code?: string })?.code || '';
      setError(mapFirebaseAuthError(code, strings));
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setNotice(null);

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    if (mode === 'forgot') {
      setLoading(true);
      try {
        await sendPasswordResetEmail(auth, trimmedEmail);
        setNotice(strings.auth.resetSentMessage);
      } catch (err) {
        const code = (err as { code?: string })?.code || '';
        setError(mapFirebaseAuthError(code, strings));
      } finally {
        setLoading(false);
      }
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    if (mode === 'signup' && !name.trim()) {
      setError('Please enter your full name.');
      return;
    }

    setLoading(true);
    try {
      if (mode === 'signup') {
        const cred = await createUserWithEmailAndPassword(auth, trimmedEmail, password);
        await updateProfile(cred.user, { displayName: name.trim().slice(0, 120) });
        await sendEmailVerification(cred.user);
      } else {
        await signInWithEmailAndPassword(auth, trimmedEmail, password);
      }
    } catch (err) {
      const code = (err as { code?: string })?.code || '';
      setError(mapFirebaseAuthError(code, strings));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto flex min-h-[calc(100dvh-4rem)] max-w-md flex-col justify-center px-4 py-8">
      <div className="rounded-2xl border border-emerald-200 bg-white p-6 sm:p-8 shadow-xs">
        <div className="text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-600 text-white">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <h1 className="mt-4 font-display text-2xl font-bold text-slate-900">
            {strings.auth.welcomeTitle}
          </h1>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
            {strings.auth.welcomeSubtitle}
          </p>
        </div>

        {/* Mode Switcher */}
        <div className="mt-6 grid grid-cols-2 gap-1 rounded-xl border border-slate-200 bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setError(null);
              setNotice(null);
            }}
            className={`min-h-[40px] rounded-lg text-sm font-medium transition-colors ${
              mode === 'login' ? 'bg-white text-emerald-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {strings.auth.loginTab}
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('signup');
              setError(null);
              setNotice(null);
            }}
            className={`min-h-[40px] rounded-lg text-sm font-medium transition-colors ${
              mode === 'signup' ? 'bg-white text-emerald-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {strings.auth.signupTab}
          </button>
        </div>

        {mode !== 'forgot' && (
          <>
            <button
              type="button"
              disabled={loading}
              onClick={handleGoogleSignIn}
              className="mt-5 flex min-h-[46px] w-full items-center justify-center gap-2.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-emerald-50/50 disabled:opacity-50"
            >
              <svg className="h-4.5 w-4.5" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="#4285F4"
                  d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                />
              </svg>
              <span>{strings.auth.googleButton}</span>
            </button>

            <div className="my-5 flex items-center gap-3 text-xs text-slate-400">
              <div className="h-px flex-1 bg-slate-200" />
              <span>{strings.auth.orDivider}</span>
              <div className="h-px flex-1 bg-slate-200" />
            </div>
          </>
        )}

        {error && (
          <div className="mb-4 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3 text-xs leading-relaxed text-red-800">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
            <span>{error}</span>
          </div>
        )}

        {notice && (
          <div className="mb-4 flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs leading-relaxed text-emerald-900">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
            <span>{notice}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'signup' && (
            <label className="block">
              <span className="text-xs font-medium text-slate-700">{strings.auth.nameLabel}</span>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={strings.auth.namePlaceholder}
                className="mt-1 h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-slate-900 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20 focus:outline-none"
              />
            </label>
          )}

          <label className="block">
            <span className="text-xs font-medium text-slate-700">{strings.auth.emailLabel}</span>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={strings.auth.emailPlaceholder}
              className="mt-1 h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-slate-900 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20 focus:outline-none"
            />
          </label>

          {mode !== 'forgot' && (
            <label className="block">
              <span className="text-xs font-medium text-slate-700">{strings.auth.passwordLabel}</span>
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={strings.auth.passwordPlaceholder}
                className="mt-1 h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-slate-900 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20 focus:outline-none"
              />
            </label>
          )}

          <button
            type="submit"
            disabled={loading}
            className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-700 disabled:bg-slate-300"
          >
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            <span>
              {mode === 'login'
                ? strings.auth.loginButton
                : mode === 'signup'
                  ? strings.auth.signupButton
                  : strings.auth.forgotButton}
            </span>
          </button>
        </form>

        <div className="mt-4 flex items-center justify-between text-xs">
          {mode === 'login' ? (
            <button
              type="button"
              onClick={() => {
                setMode('forgot');
                setError(null);
                setNotice(null);
              }}
              className="font-medium text-emerald-700 hover:underline"
            >
              {strings.auth.forgotLink}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setError(null);
                setNotice(null);
              }}
              className="font-medium text-emerald-700 hover:underline"
            >
              {strings.auth.backToLogin}
            </button>
          )}

          <button
            type="button"
            onClick={onOpenPrivacy}
            className="text-slate-500 hover:text-slate-800 hover:underline"
          >
            {strings.common.privacyLink}
          </button>
        </div>
      </div>
    </div>
  );
};

interface EmailVerificationGateProps {
  user: User;
  strings: HealthAiStrings;
  onRefreshVerified: () => Promise<void>;
  onLogout: () => Promise<void>;
}

export const EmailVerificationGate: React.FC<EmailVerificationGateProps> = ({
  user,
  strings,
  onRefreshVerified,
  onLogout,
}) => {
  const [sending, setSending] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [sentNotice, setSentNotice] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleResend = async () => {
    setSending(true);
    setError(null);
    try {
      await sendEmailVerification(user);
      setSentNotice(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not send email.');
    } finally {
      setSending(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    setError(null);
    try {
      await onRefreshVerified();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not refresh status.');
    } finally {
      setRefreshing(false);
    }
  };

  return (
    <div className="mx-auto flex min-h-[calc(100dvh-5rem)] max-w-md flex-col justify-center px-4 py-8">
      <div className="rounded-2xl border border-emerald-200 bg-white p-6 sm:p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
          <MailCheck className="h-6 w-6" />
        </div>
        <h2 className="mt-4 font-display text-xl font-bold text-slate-900">
          {strings.auth.verifyTitle}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">{strings.auth.verifyBody}</p>
        <p className="mt-2 font-mono-tabular text-xs font-medium text-slate-500">{user.email}</p>

        {sentNotice && (
          <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-900">
            {strings.auth.verifySentNotice}
          </div>
        )}
        {error && (
          <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-800">
            {error}
          </div>
        )}

        <div className="mt-6 space-y-2.5">
          <button
            type="button"
            disabled={refreshing}
            onClick={handleRefresh}
            className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-60"
          >
            <RefreshCw className={`h-4 w-4 ${refreshing ? 'animate-spin' : ''}`} />
            <span>{strings.auth.refreshVerifyButton}</span>
          </button>

          <button
            type="button"
            disabled={sending}
            onClick={handleResend}
            className="flex min-h-[44px] w-full items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            {strings.auth.resendVerifyButton}
          </button>

          <button
            type="button"
            onClick={onLogout}
            className="w-full py-2 text-xs font-medium text-slate-500 hover:text-slate-800"
          >
            {strings.auth.logoutButton}
          </button>
        </div>
      </div>
    </div>
  );
};

interface ConsentGateProps {
  strings: HealthAiStrings;
  language: SupportedLanguage;
  onAcceptConsent: () => Promise<void>;
  onOpenPrivacy: () => void;
  onLogout: () => Promise<void>;
}

export const ConsentGate: React.FC<ConsentGateProps> = ({
  strings,
  onAcceptConsent,
  onOpenPrivacy,
  onLogout,
}) => {
  const [checked, setChecked] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleConfirm = async () => {
    if (!checked || submitting) return;
    setSubmitting(true);
    setError(null);
    try {
      await onAcceptConsent();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to save consent.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto flex min-h-[calc(100dvh-5rem)] max-w-xl flex-col justify-center px-4 py-8">
      <div className="rounded-2xl border border-emerald-200 bg-white p-6 sm:p-8">
        <h2 className="font-display text-2xl font-bold text-slate-900">
          {strings.auth.consentTitle}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          {strings.auth.consentSubtitle}
        </p>

        <ul className="mt-5 space-y-3 rounded-xl border border-emerald-100 bg-emerald-50/60 p-4 text-sm leading-relaxed text-slate-700">
          {strings.auth.consentBullets.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <label className="mt-5 flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 p-3.5 hover:bg-slate-50">
          <input
            type="checkbox"
            checked={checked}
            onChange={(e) => setChecked(e.target.checked)}
            className="mt-0.5 h-5 w-5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
          />
          <span className="text-sm font-medium text-slate-800">{strings.auth.consentCheckbox}</span>
        </label>

        {error && (
          <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-800">
            {error}
          </div>
        )}

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            disabled={!checked || submitting}
            onClick={handleConfirm}
            className="flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
            <span>{strings.auth.consentSubmit}</span>
          </button>

          <button
            type="button"
            onClick={onOpenPrivacy}
            className="min-h-[44px] px-3 text-xs font-medium text-emerald-700 hover:underline"
          >
            {strings.common.privacyLink}
          </button>

          <button
            type="button"
            onClick={onLogout}
            className="min-h-[44px] px-3 text-xs font-medium text-slate-500 hover:text-slate-800"
          >
            {strings.auth.logoutButton}
          </button>
        </div>
      </div>
    </div>
  );
};
