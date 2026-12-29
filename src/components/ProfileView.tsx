import { useEffect, useState } from 'react';
import { CheckCircle2, PhoneCall, RotateCcw, ShieldCheck, User } from 'lucide-react';
import { LANGUAGE_OPTIONS } from '../data/securityData';
import type { ComplaintDraft, FeedbackEntry, LanguageCode, ScanHistoryItem, UserProfile } from '../types';
import { ReadinessRadialGauge } from './SecurityCharts';
import { LocalAuthPanel } from './LocalAuthPanel';

interface ProfileViewProps {
  profile: UserProfile;
  currentLang: LanguageCode;
  scans: ScanHistoryItem[];
  drafts: ComplaintDraft[];
  feedbackEntries: FeedbackEntry[];
  onSaveProfile: (next: UserProfile) => void;
  onResetProfile: () => void;
  onChangeLanguage: (lang: LanguageCode) => void;
}

const AVATAR_COLORS = [
  { id: '#1d4ed8', label: 'Royal Blue' },
  { id: '#0369a1', label: 'Steel Cyan' },
  { id: '#0f766e', label: 'Deep Teal' },
  { id: '#4338ca', label: 'Indigo' },
  { id: '#334155', label: 'Graphite' },
];

const HABIT_ITEMS: {
  key: keyof UserProfile['habits'];
  title: string;
  detail: string;
}[] = [
  {
    key: 'email2FA',
    title: 'Two-factor authentication on primary email',
    detail: 'Stops account takeover even if your email password leaks.',
  },
  {
    key: 'whatsappPin',
    title: 'WhatsApp two-step verification PIN enabled',
    detail: 'Blocks attackers from hijacking WhatsApp via forwarded OTPs.',
  },
  {
    key: 'upiScreenLock',
    title: 'App lock / biometric enabled on UPI & banking apps',
    detail: 'Adds a second barrier if your unlocked phone is lost or borrowed.',
  },
  {
    key: 'playProtect',
    title: 'Google Play Protect / device security scan active',
    detail: 'Continuously checks installed apps for harmful signatures.',
  },
  {
    key: 'simLockPin',
    title: 'SIM card lock PIN configured',
    detail: 'Protects your SIM from receiving banking OTPs in another device.',
  },
  {
    key: 'saved1930',
    title: 'Helpline 1930 saved in phone contacts',
    detail: 'Ensures fast access during the critical first hour of financial fraud.',
  },
  {
    key: 'uniquePasswords',
    title: 'Unique passwords for banking & social accounts',
    detail: 'Prevents one breached website from compromising your finances.',
  },
  {
    key: 'unknownAppsBlocked',
    title: 'Install unknown apps disabled for WhatsApp & browser',
    detail: 'Stops accidental installation of malicious .apk files.',
  },
];

export function ProfileView({
  profile,
  currentLang,
  scans,
  drafts,
  feedbackEntries,
  onSaveProfile,
  onResetProfile,
  onChangeLanguage,
}: ProfileViewProps) {
  const [form, setForm] = useState<UserProfile>(profile);
  const [savedBanner, setSavedBanner] = useState(false);

  useEffect(() => {
    setForm(profile);
  }, [profile]);

  const completedCount = HABIT_ITEMS.filter((h) => form.habits[h.key]).length;
  const readinessScore = Math.round((completedCount / HABIT_ITEMS.length) * 100);
  const highRiskCaught = scans.filter((s) => s.risk === 'danger').length;

  const initials = (form.fullName || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join('');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveProfile(form);
    setSavedBanner(true);
    setTimeout(() => setSavedBanner(false), 2600);
  };

  const toggleHabit = (key: keyof UserProfile['habits']) => {
    const next: UserProfile = {
      ...form,
      habits: {
        ...form.habits,
        [key]: !form.habits[key],
      },
    };
    setForm(next);
    // Live real-time persistence when toggling checklist habits
    onSaveProfile(next);
  };

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
          My Profile
        </h1>
        <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-400 max-w-2xl">
          Manage your local Cyber Shield identity, emergency contact, preferred language, and real-time personal safety readiness score. Your details stay privately on this device.
        </p>
      </header>

      {/* Profile Header Card */}
      <section className="rounded-xl border border-slate-200 dark:border-[#1a2847] bg-white dark:bg-[#0b1325] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="flex items-center gap-4 min-w-0">
          <div
            className="h-16 w-16 rounded-xl flex items-center justify-center text-white text-xl font-semibold shrink-0"
            style={{ backgroundColor: form.avatarColor }}
            aria-hidden="true"
          >
            {initials || <User className="h-7 w-7" />}
          </div>
          <div className="min-w-0 space-y-1">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-50 truncate">
              {form.fullName.trim() || 'Cyber Shield User'}
            </h2>
            <div className="text-xs text-slate-500 dark:text-slate-400 flex flex-wrap items-center gap-x-2 gap-y-0.5">
              <span>{form.cityState.trim() || 'Location not set'}</span>
              <span aria-hidden="true">·</span>
              <span>
                {LANGUAGE_OPTIONS.find((l) => l.code === currentLang)?.nativeName || currentLang}
              </span>
              {form.updatedAt && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">
                    Updated {new Date(form.updatedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4 shrink-0">
          <div className="text-right">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Safety Readiness
            </div>
            <div className="mt-1 text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
              {completedCount}/{HABIT_ITEMS.length} checks complete
            </div>
          </div>
          <ReadinessRadialGauge score={readinessScore} />
        </div>
      </section>

      {/* Local Browser Demo Authentication */}
      <LocalAuthPanel
        onSessionChange={(session) => {
          if (session && !form.fullName.trim()) {
            const next = { ...form, fullName: session.displayName, email: form.email || session.email };
            setForm(next);
            onSaveProfile(next);
          }
        }}
      />

      {/* Activity Summary Row */}
      <section className="grid grid-cols-2 lg:grid-cols-4 border border-slate-200 dark:border-[#1a2847] rounded-xl bg-white dark:bg-[#0b1325] divide-y lg:divide-y-0 lg:divide-x divide-slate-200 dark:divide-[#1a2847] overflow-hidden">
        {[
          { label: 'Checks Run', value: scans.length },
          { label: 'High-Risk Flagged', value: highRiskCaught },
          { label: 'Complaint Drafts', value: drafts.length },
          { label: 'Feedback Submitted', value: feedbackEntries.length },
        ].map((metric) => (
          <div key={metric.label} className="p-5">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {metric.label}
            </div>
            <div className="mt-1.5 text-2xl font-semibold font-mono tabular-nums text-slate-900 dark:text-slate-50">
              {metric.value}
            </div>
          </div>
        ))}
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Profile Form */}
        <form
          onSubmit={handleSave}
          className="lg:col-span-6 rounded-xl border border-slate-200 dark:border-[#1a2847] bg-white dark:bg-[#0b1325] p-6 space-y-5"
        >
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              Personal Details & Preferences
            </h2>
            {savedBanner && (
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                Saved
              </span>
            )}
          </div>

          <div className="space-y-2">
            <span className="block text-xs font-medium text-slate-600 dark:text-slate-400">
              Avatar Color
            </span>
            <div className="flex items-center gap-2.5">
              {AVATAR_COLORS.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setForm((f) => ({ ...f, avatarColor: c.id }))}
                  aria-label={c.label}
                  className={`h-8 w-8 rounded-lg transition-transform cursor-pointer ${
                    form.avatarColor === c.id
                      ? 'ring-2 ring-offset-2 ring-blue-500 dark:ring-offset-[#0b1325] scale-105'
                      : 'opacity-80 hover:opacity-100'
                  }`}
                  style={{ backgroundColor: c.id }}
                />
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="prof-name" className="block text-sm font-medium text-slate-800 dark:text-slate-200">
                Full Name
              </label>
              <input
                id="prof-name"
                type="text"
                value={form.fullName}
                onChange={(e) => setForm((f) => ({ ...f, fullName: e.target.value }))}
                placeholder="Enter your name"
                className="w-full rounded-lg border border-slate-300 dark:border-[#24365c] bg-slate-50 dark:bg-[#060c1a] px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400"
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="prof-phone" className="block text-sm font-medium text-slate-800 dark:text-slate-200">
                Mobile Number
              </label>
              <input
                id="prof-phone"
                type="tel"
                value={form.phone}
                onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                placeholder="+91"
                className="w-full rounded-lg border border-slate-300 dark:border-[#24365c] bg-slate-50 dark:bg-[#060c1a] px-3.5 py-2.5 text-sm font-mono text-slate-900 dark:text-slate-100 placeholder:text-slate-400"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="prof-email" className="block text-sm font-medium text-slate-800 dark:text-slate-200">
                Email Address
              </label>
              <input
                id="prof-email"
                type="email"
                value={form.email}
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                placeholder="you@example.com"
                className="w-full rounded-lg border border-slate-300 dark:border-[#24365c] bg-slate-50 dark:bg-[#060c1a] px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400"
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="prof-city" className="block text-sm font-medium text-slate-800 dark:text-slate-200">
                City / State
              </label>
              <input
                id="prof-city"
                type="text"
                value={form.cityState}
                onChange={(e) => setForm((f) => ({ ...f, cityState: e.target.value }))}
                placeholder="e.g. Pune, Maharashtra"
                className="w-full rounded-lg border border-slate-300 dark:border-[#24365c] bg-slate-50 dark:bg-[#060c1a] px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="prof-lang" className="block text-sm font-medium text-slate-800 dark:text-slate-200">
              Preferred App Language
            </label>
            <select
              id="prof-lang"
              value={currentLang}
              onChange={(e) => onChangeLanguage(e.target.value as LanguageCode)}
              className="w-full rounded-lg border border-slate-300 dark:border-[#24365c] bg-slate-50 dark:bg-[#060c1a] px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100"
            >
              {LANGUAGE_OPTIONS.map((opt) => (
                <option key={opt.code} value={opt.code}>
                  {opt.nativeName} ({opt.name})
                </option>
              ))}
            </select>
          </div>

          <div className="pt-3 border-t border-slate-200 dark:border-[#1a2847] space-y-4">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Trusted Emergency Contact
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="prof-ec-name" className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                  Contact Name
                </label>
                <input
                  id="prof-ec-name"
                  type="text"
                  value={form.emergencyContactName}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, emergencyContactName: e.target.value }))
                  }
                  placeholder="Family member or friend"
                  className="w-full rounded-lg border border-slate-300 dark:border-[#24365c] bg-slate-50 dark:bg-[#060c1a] px-3.5 py-2 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400"
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="prof-ec-phone" className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                  Contact Phone
                </label>
                <input
                  id="prof-ec-phone"
                  type="tel"
                  value={form.emergencyContactPhone}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, emergencyContactPhone: e.target.value }))
                  }
                  placeholder="+91"
                  className="w-full rounded-lg border border-slate-300 dark:border-[#24365c] bg-slate-50 dark:bg-[#060c1a] px-3.5 py-2 text-sm font-mono text-slate-900 dark:text-slate-100 placeholder:text-slate-400"
                />
              </div>
            </div>

            {form.emergencyContactPhone.trim() && (
              <a
                href={`tel:${form.emergencyContactPhone.trim()}`}
                className="inline-flex items-center gap-2 text-xs font-medium text-blue-700 dark:text-blue-400 hover:underline"
              >
                <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
                Call {form.emergencyContactName || 'Emergency Contact'} ({form.emergencyContactPhone})
              </a>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="submit"
              className="rounded-lg bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 px-5 py-2.5 text-sm font-medium text-white transition-colors cursor-pointer"
            >
              Save Profile
            </button>
            <button
              type="button"
              onClick={onResetProfile}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-[#24365c] px-4 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-[#121e3a] cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Reset
            </button>
          </div>
        </form>

        {/* Security Readiness Checklist */}
        <section className="lg:col-span-6 rounded-xl border border-slate-200 dark:border-[#1a2847] bg-white dark:bg-[#0b1325] overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200 dark:border-[#1a2847] flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4.5 w-4.5 text-blue-700 dark:text-blue-400" aria-hidden="true" />
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                Personal Safety Readiness Checklist
              </h2>
            </div>
            <span className="font-mono text-xs tabular-nums font-semibold text-blue-700 dark:text-blue-400">
              {readinessScore}%
            </span>
          </div>
          <ul className="divide-y divide-slate-100 dark:divide-[#16223e]">
            {HABIT_ITEMS.map((item) => {
              const checked = form.habits[item.key];
              return (
                <li key={item.key}>
                  <label className="flex items-start gap-3.5 px-6 py-4 cursor-pointer hover:bg-slate-50 dark:hover:bg-[#101a33] transition-colors">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleHabit(item.key)}
                      className="mt-1 h-4 w-4 accent-blue-600 rounded shrink-0"
                    />
                    <div className="space-y-0.5">
                      <div
                        className={`text-sm font-medium ${
                          checked
                            ? 'text-slate-500 dark:text-slate-400 line-through'
                            : 'text-slate-900 dark:text-slate-100'
                        }`}
                      >
                        {item.title}
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </label>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </div>
  );
}
