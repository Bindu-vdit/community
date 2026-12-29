import { useState } from 'react';
import { CheckCircle2, Lock, LogIn, LogOut, UserPlus } from 'lucide-react';
import type { LocalSession } from '../types';
import {
  loadLocalSession,
  registerLocalAccount,
  signInLocalAccount,
  signOutLocalAccount,
} from '../utils/localAuth';

interface LocalAuthPanelProps {
  onSessionChange?: (session: LocalSession | null) => void;
}

export function LocalAuthPanel({ onSessionChange }: LocalAuthPanelProps) {
  const [session, setSession] = useState<LocalSession | null>(() => loadLocalSession());
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setSubmitting(true);
    try {
      const nextSession =
        mode === 'register'
          ? await registerLocalAccount(displayName, email, password)
          : await signInLocalAccount(email, password);
      setSession(nextSession);
      onSessionChange?.(nextSession);
      setSuccess(
        mode === 'register'
          ? 'Local demo account created and signed in.'
          : 'Signed in to your local demo account.'
      );
      setPassword('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Authentication failed.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleSignOut = () => {
    signOutLocalAccount();
    setSession(null);
    onSessionChange?.(null);
    setSuccess('Signed out.');
    setError(null);
  };

  return (
    <section className="rounded-xl border border-slate-200 dark:border-[#1e2f57] bg-white dark:bg-[#091022]/90 backdrop-blur-md p-6 space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <Lock className="h-4.5 w-4.5 text-cyan-600 dark:text-cyan-400" aria-hidden="true" />
          <div>
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              Account Access
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Local Browser Demo Account — credentials are salted &amp; SHA-256 hashed locally; nothing leaves this device.
            </p>
          </div>
        </div>
        {session && (
          <button
            type="button"
            onClick={handleSignOut}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-[#243863] px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-[#13203f] cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
            Sign Out
          </button>
        )}
      </div>

      {session ? (
        <div className="rounded-lg border border-emerald-500/30 bg-emerald-50 dark:bg-emerald-950/30 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 text-sm text-emerald-900 dark:text-emerald-200">
            <CheckCircle2 className="h-4.5 w-4.5 text-emerald-500 shrink-0" aria-hidden="true" />
            <span>
              Signed in as <strong className="font-semibold">{session.displayName}</strong>{' '}
              <span className="font-mono text-xs opacity-80">({session.email})</span>
            </span>
          </div>
          <span className="text-[11px] font-mono tabular-nums text-emerald-700 dark:text-emerald-300">
            Since {new Date(session.signedInAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="inline-flex p-1 rounded-lg bg-slate-100 dark:bg-[#101c38]">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setError(null);
                setSuccess(null);
              }}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                mode === 'login'
                  ? 'bg-white dark:bg-[#081023] text-slate-900 dark:text-cyan-300 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('register');
                setError(null);
                setSuccess(null);
              }}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                mode === 'register'
                  ? 'bg-white dark:bg-[#081023] text-slate-900 dark:text-cyan-300 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              Create Local Account
            </button>
          </div>

          <form onSubmit={(e) => void handleSubmit(e)} className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
            {mode === 'register' && (
              <div className="space-y-1">
                <label htmlFor="auth-name" className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                  Full Name
                </label>
                <input
                  id="auth-name"
                  type="text"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-lg border border-slate-300 dark:border-[#243863] bg-slate-50 dark:bg-[#050a18] px-3 py-2 text-sm text-slate-900 dark:text-slate-100"
                />
              </div>
            )}
            <div className="space-y-1">
              <label htmlFor="auth-email" className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                Email
              </label>
              <input
                id="auth-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-lg border border-slate-300 dark:border-[#243863] bg-slate-50 dark:bg-[#050a18] px-3 py-2 text-sm text-slate-900 dark:text-slate-100"
              />
            </div>
            <div className="space-y-1">
              <label htmlFor="auth-password" className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                Password
              </label>
              <input
                id="auth-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Min 8 characters"
                className="w-full rounded-lg border border-slate-300 dark:border-[#243863] bg-slate-50 dark:bg-[#050a18] px-3 py-2 text-sm text-slate-900 dark:text-slate-100"
              />
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 disabled:opacity-50 px-4 py-2 text-sm font-semibold text-slate-950 transition-colors cursor-pointer whitespace-nowrap"
            >
              {mode === 'register' ? (
                <>
                  <UserPlus className="h-4 w-4" aria-hidden="true" />
                  Register
                </>
              ) : (
                <>
                  <LogIn className="h-4 w-4" aria-hidden="true" />
                  Sign In
                </>
              )}
            </button>
          </form>

          {error && (
            <p className="text-xs font-medium text-red-700 dark:text-red-400">{error}</p>
          )}
          {success && (
            <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">{success}</p>
          )}
        </div>
      )}
    </section>
  );
}
