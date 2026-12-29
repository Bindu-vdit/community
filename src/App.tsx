import { useCallback, useEffect, useState } from 'react';
import { Bell, Globe, Menu, Moon, PhoneCall, Shield, Sun, User, X } from 'lucide-react';
import { FeatureIcon } from './components/FeatureIcons';
import { NetworkBackdrop } from './components/NetworkBackdrop';
import { LANGUAGE_OPTIONS } from './data/securityData';
import { TRANSLATIONS } from './i18n/translations';
import type {
  ComplaintDraft,
  FeedbackEntry,
  IncidentStatus,
  LanguageCode,
  NavTab,
  RiskLevel,
  ScanHistoryItem,
  ThreatAlert,
  UserProfile,
} from './types';
import {
  appendScan,
  clearScans,
  deleteDraft,
  loadDrafts,
  loadFeedback,
  loadLanguage,
  loadProfile,
  loadScans,
  loadTheme,
  resetProfile,
  saveDraft,
  saveFeedback,
  saveLanguage,
  saveProfile,
  saveTheme,
  updateDraftStatus,
} from './utils/storage';
import { AdminDashboardView } from './components/AdminDashboardView';
import { AppAnalyzerView } from './components/AppAnalyzerView';
import { AwarenessView } from './components/AwarenessView';
import { ComplaintsView } from './components/ComplaintsView';
import { FeedbackView } from './components/FeedbackView';
import { HelplinesView } from './components/HelplinesView';
import { IpCheckerView } from './components/IpCheckerView';
import { LiveMonitorView } from './components/LiveMonitorView';
import { OtpSafetyView } from './components/OtpSafetyView';
import { OverviewView } from './components/OverviewView';
import { PasswordSafetyView } from './components/PasswordSafetyView';
import { PaymentSafetyView } from './components/PaymentSafetyView';
import { ProfileView } from './components/ProfileView';
import { UrlMessageAnalyzerView } from './components/UrlMessageAnalyzerView';
import { AboutNewsView } from './components/AboutNewsView';

const SAMPLE_EVENT_TEMPLATES: Omit<ThreatAlert, 'id' | 'timestamp' | 'read'>[] = [
  {
    title: 'Suspicious KYC phishing domain blocked (sample)',
    category: 'Phishing',
    sourceIp: '203.0.113.42',
    severity: 'high',
    detail: 'Simulated alert: Look-alike domain attempted to mimic a banking KYC login form.',
    simulated: true,
  },
  {
    title: 'Repeated login attempts from test IP (sample)',
    category: 'Login Anomaly',
    sourceIp: '198.51.100.18',
    severity: 'critical',
    detail: 'Simulated alert: 9 failed authentication attempts observed within 30 seconds.',
    simulated: true,
  },
  {
    title: 'Outbound traffic burst on test subnet (sample)',
    category: 'Network Spike',
    sourceIp: '192.0.2.77',
    severity: 'medium',
    detail: 'Simulated alert: Elevated request rate compared against baseline window.',
    simulated: true,
  },
  {
    title: 'Unverified APK signature match (sample)',
    category: 'Malware Pattern',
    sourceIp: '203.0.113.91',
    severity: 'high',
    detail: 'Simulated alert: Sample sideloaded installer requested Accessibility + SMS permissions.',
    simulated: true,
  },
  {
    title: 'Routine DNS resolution check (sample)',
    category: 'IP Activity',
    sourceIp: '8.8.8.8',
    severity: 'low',
    detail: 'Simulated event: Benign outbound lookup verified against public DNS resolver.',
    simulated: true,
  },
];

function createSampleAlert(index?: number): ThreatAlert {
  const tpl = SAMPLE_EVENT_TEMPLATES[index ?? Math.floor(Math.random() * SAMPLE_EVENT_TEMPLATES.length)];
  return {
    ...tpl,
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    timestamp: new Date().toISOString(),
    read: false,
  };
}

export default function App() {
  const [lang, setLang] = useState<LanguageCode>(() => loadLanguage());
  const [theme, setTheme] = useState<'light' | 'dark'>(() => loadTheme());
  const [activeTab, setActiveTab] = useState<NavTab>('overview');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const [pendingUrl, setPendingUrl] = useState<string | undefined>(undefined);
  const [pendingIp, setPendingIp] = useState<string | undefined>(undefined);
  const [scans, setScans] = useState<ScanHistoryItem[]>(() => loadScans());
  const [drafts, setDrafts] = useState<ComplaintDraft[]>(() => loadDrafts());
  const [feedbackEntries, setFeedbackEntries] = useState<FeedbackEntry[]>(() => loadFeedback());
  const [profile, setProfile] = useState<UserProfile>(() => loadProfile());

  const [isStreaming, setIsStreaming] = useState(true);
  const [alerts, setAlerts] = useState<ThreatAlert[]>(() => [
    createSampleAlert(0),
    createSampleAlert(1),
    createSampleAlert(2),
  ]);

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    saveTheme(theme);
  }, [theme]);

  useEffect(() => {
    saveLanguage(lang);
    document.documentElement.lang = lang;
  }, [lang]);

  // Simulated real-time event stream for demo monitoring & notification drawer
  useEffect(() => {
    if (!isStreaming) return;
    const interval = window.setInterval(() => {
      setAlerts((prev) => [createSampleAlert(), ...prev].slice(0, 30));
    }, 11000);
    return () => window.clearInterval(interval);
  }, [isStreaming]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (mobileMenuOpen) setMobileMenuOpen(false);
        if (notifOpen) setNotifOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen, notifOpen]);

  const triggerSampleAlert = useCallback(() => {
    setAlerts((prev) => [createSampleAlert(), ...prev].slice(0, 30));
  }, []);

  const markAllAlertsRead = () => {
    setAlerts((prev) => prev.map((a) => ({ ...a, read: true })));
  };

  const unreadCount = alerts.filter((a) => !a.read).length;

  const navigate = (tab: NavTab) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
    setNotifOpen(false);
    if (tab !== 'url') setPendingUrl(undefined);
    if (tab !== 'ip') setPendingIp(undefined);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const inspectUrl = (url: string) => {
    setPendingUrl(url);
    setActiveTab('url');
    setMobileMenuOpen(false);
    setNotifOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const inspectIp = (ip: string) => {
    setPendingIp(ip);
    setActiveTab('ip');
    setMobileMenuOpen(false);
    setNotifOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const recordScan = (
    type: ScanHistoryItem['type'],
    target: string,
    score: number,
    risk: RiskLevel
  ) => {
    setScans(appendScan({ type, target, score, risk }));
    if (risk === 'danger') {
      const nextAlert: ThreatAlert = {
        id: `${Date.now()}-scan`,
        title: `High-risk ${type} flagged locally`,
        category: type === 'url' ? 'Phishing' : type === 'app' ? 'Malware Pattern' : 'User Report',
        sourceIp: 'Local Check',
        severity: 'high',
        timestamp: new Date().toISOString(),
        detail: `${target} scored ${score}/100 in your real-time analyzer.`,
        simulated: false,
        read: false,
      };
      setAlerts((prev) => [nextAlert, ...prev].slice(0, 30));
    }
  };

  const handleClearScans = () => {
    clearScans();
    setScans([]);
  };

  const handleSaveDraft = (draft: ComplaintDraft) => {
    const withDefaults: ComplaintDraft = {
      ...draft,
      status: draft.status || 'open',
      severity: draft.severity || 'High',
    };
    setDrafts(saveDraft(withDefaults));
    const reportAlert: ThreatAlert = {
      id: `${Date.now()}-draft`,
      title: `New incident report saved: ${draft.fraudTitle}`,
      category: 'User Report',
      sourceIp: 'Local Report',
      severity: 'medium',
      timestamp: new Date().toISOString(),
      detail: `Submitted by ${draft.fullName}. Available in Admin Center for triage.`,
      simulated: false,
      read: false,
    };
    setAlerts((prev) => [reportAlert, ...prev].slice(0, 30));
  };

  const handleUpdateDraftStatus = (id: string, status: IncidentStatus) => {
    setDrafts(updateDraftStatus(id, status));
  };

  const handleDeleteDraft = (id: string) => {
    setDrafts(deleteDraft(id));
  };

  const handleSubmitFeedback = (entry: FeedbackEntry) => {
    setFeedbackEntries(saveFeedback(entry));
  };

  const handleSaveProfile = (next: UserProfile) => {
    setProfile(saveProfile(next));
  };

  const handleResetProfile = () => {
    setProfile(resetProfile());
  };

  const profileInitials = (profile.fullName || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join('');

  const navGroups: {
    heading?: string;
    items: { id: NavTab; label: string }[];
  }[] = [
    {
      items: [
        { id: 'overview', label: t.nav.overview },
        { id: 'monitor', label: t.nav.monitor },
      ],
    },
    {
      heading: t.nav.analyzersGroup,
      items: [
        { id: 'url', label: t.nav.url },
        { id: 'ip', label: t.nav.ip },
        { id: 'app', label: t.nav.app },
        { id: 'payment', label: t.nav.payment },
        { id: 'password', label: t.nav.password },
        { id: 'otp', label: t.nav.otp },
      ],
    },
    {
      heading: t.nav.guidanceGroup,
      items: [
        { id: 'awareness', label: t.nav.awareness },
        { id: 'helplines', label: t.nav.helplines },
        { id: 'complaints', label: t.nav.complaints },
        { id: 'admin', label: t.nav.admin },
      ],
    },
    {
      heading: t.nav.communityGroup,
      items: [
        { id: 'about', label: t.nav.about },
        { id: 'feedback', label: t.nav.feedback },
        { id: 'profile', label: t.nav.profile },
      ],
    },
  ];

  const currentTabLabel =
    navGroups.flatMap((g) => g.items).find((i) => i.id === activeTab)?.label || t.nav.overview;

  const renderSidebarContent = () => (
    <div className="flex flex-col h-full">
      <div className="h-16 px-5 flex items-center justify-between border-b border-slate-200 dark:border-[#182542] shrink-0">
        <button
          type="button"
          onClick={() => navigate('overview')}
          className="inline-flex items-center gap-2.5 text-slate-900 dark:text-slate-50 font-semibold text-lg tracking-tight cursor-pointer whitespace-nowrap shrink-0"
        >
          <Shield className="h-5 w-5 text-blue-700 dark:text-blue-400" aria-hidden="true" />
          <span>{t.brand}</span>
        </button>
        <button
          type="button"
          onClick={() => setMobileMenuOpen(false)}
          className="lg:hidden p-1.5 rounded-md text-slate-500 hover:bg-slate-100 dark:hover:bg-[#111c36] cursor-pointer"
          aria-label={t.common.close}
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-5 space-y-6" aria-label="Main navigation">
        {navGroups.map((group, gi) => (
          <div key={gi} className="space-y-1">
            {group.heading && (
              <div className="px-3 pb-1.5 text-[11px] font-semibold text-slate-400 dark:text-slate-500">
                {group.heading}
              </div>
            )}
            {group.items.map(({ id, label }) => {
              const active = activeTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => navigate(id)}
                  aria-current={active ? 'page' : undefined}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-cyan-50 text-cyan-900 dark:bg-gradient-to-r dark:from-indigo-600/25 dark:to-cyan-500/15 dark:text-cyan-300'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-[#111c36] hover:text-slate-900 dark:hover:text-slate-100'
                  }`}
                >
                  <FeatureIcon
                    tab={id}
                    className={`h-5 w-5 shrink-0 ${
                      active ? 'text-cyan-700 dark:text-cyan-300' : 'text-slate-500 dark:text-slate-400'
                    }`}
                  />
                  <span className="truncate">{label}</span>
                </button>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Sidebar Profile Footer */}
      <div className="p-3 border-t border-slate-200 dark:border-[#182542] shrink-0">
        <button
          type="button"
          onClick={() => navigate('profile')}
          className="w-full flex items-center gap-3 rounded-lg p-2.5 text-left hover:bg-slate-100 dark:hover:bg-[#111c36] transition-colors cursor-pointer"
        >
          <div
            className="h-8 w-8 rounded-lg flex items-center justify-center text-white text-xs font-semibold shrink-0"
            style={{ backgroundColor: profile.avatarColor }}
            aria-hidden="true"
          >
            {profileInitials || <User className="h-4 w-4" />}
          </div>
          <div className="min-w-0">
            <div className="text-xs font-semibold text-slate-900 dark:text-slate-100 truncate">
              {profile.fullName.trim() || 'Set Up Profile'}
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
              {profile.cityState.trim() || 'Local Private Account'}
            </div>
          </div>
        </button>
      </div>
    </div>
  );

  return (
    <div className="relative min-h-screen flex bg-slate-50 dark:bg-transparent text-slate-900 dark:text-slate-100">
      <NetworkBackdrop active={theme === 'dark'} />

      {/* Desktop Sidebar */}
      <aside className="relative z-20 hidden lg:block w-64 shrink-0 border-r border-slate-200 dark:border-[#182542] bg-white dark:bg-[#070d1b]/94 backdrop-blur-md sticky top-0 h-screen no-print">
        {renderSidebarContent()}
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex no-print">
          <div
            className="fixed inset-0 bg-black/65"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-72 max-w-[85vw] bg-white dark:bg-[#070d1b] h-full border-r border-slate-200 dark:border-[#182542]">
            {renderSidebarContent()}
          </aside>
        </div>
      )}

      {/* Real-Time Notification Drawer */}
      {notifOpen && (
        <div className="fixed inset-0 z-50 flex justify-end no-print">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setNotifOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-96 max-w-[92vw] h-full bg-white dark:bg-[#070d1b] border-l border-slate-200 dark:border-[#1a2847] flex flex-col">
            <div className="h-16 px-5 border-b border-slate-200 dark:border-[#182542] flex items-center justify-between">
              <div>
                <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  Real-Time Alert Center
                </h2>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  {unreadCount} unread · demo stream {isStreaming ? 'on' : 'paused'}
                </p>
              </div>
              <div className="flex items-center gap-2">
                {unreadCount > 0 && (
                  <button
                    type="button"
                    onClick={markAllAlertsRead}
                    className="text-[11px] font-medium text-blue-700 dark:text-blue-400 hover:underline cursor-pointer"
                  >
                    Mark read
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setNotifOpen(false)}
                  className="p-1.5 rounded-md text-slate-500 hover:bg-slate-100 dark:hover:bg-[#111c36] cursor-pointer"
                  aria-label="Close notifications"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto divide-y divide-slate-100 dark:divide-[#16223e]">
              {alerts.map((alert) => {
                const sevCls =
                  alert.severity === 'critical'
                    ? 'text-red-700 dark:text-red-400'
                    : alert.severity === 'high'
                    ? 'text-orange-700 dark:text-orange-400'
                    : alert.severity === 'medium'
                    ? 'text-amber-700 dark:text-amber-400'
                    : 'text-emerald-700 dark:text-emerald-400';
                return (
                  <div
                    key={alert.id}
                    className={`p-4 space-y-1.5 ${
                      alert.read ? 'opacity-75' : 'bg-blue-50/40 dark:bg-blue-950/18'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[11px]">
                      <span className={`font-semibold uppercase ${sevCls}`}>
                        {alert.severity}
                      </span>
                      <span className="font-mono tabular-nums text-slate-500 dark:text-slate-400">
                        {new Date(alert.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                    <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                      {alert.title}
                    </div>
                    <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
                      {alert.detail}
                    </p>
                    <div className="pt-1 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                      <span>{alert.simulated ? 'Simulated sample' : 'Local check/report'}</span>
                      {/^\d/.test(alert.sourceIp) && (
                        <button
                          type="button"
                          onClick={() => inspectIp(alert.sourceIp)}
                          className="font-mono text-blue-700 dark:text-blue-400 hover:underline cursor-pointer"
                        >
                          Inspect {alert.sourceIp}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="p-4 border-t border-slate-200 dark:border-[#182542]">
              <button
                type="button"
                onClick={() => navigate('monitor')}
                className="w-full rounded-lg bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 py-2 text-xs font-semibold text-white cursor-pointer"
              >
                Open Live Threat Monitor
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Main Column */}
      <div className="relative z-10 flex-1 min-w-0 flex flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 h-16 border-b border-slate-200 dark:border-[#182542] bg-white/95 dark:bg-[#060b17]/88 backdrop-blur-md px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 no-print">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 -ml-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#111c36] cursor-pointer shrink-0"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
            <div className="flex items-center gap-2 text-sm min-w-0">
              <span className="hidden sm:inline text-slate-400 dark:text-slate-500 whitespace-nowrap">
                {t.brand}
              </span>
              <span className="hidden sm:inline text-slate-300 dark:text-slate-700" aria-hidden="true">
                /
              </span>
              <span className="font-semibold text-slate-900 dark:text-slate-100 truncate">
                {currentTabLabel}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <div className="relative inline-flex items-center">
              <Globe
                className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-slate-400"
                aria-hidden="true"
              />
              <label htmlFor="lang-select" className="sr-only">
                {t.common.language}
              </label>
              <select
                id="lang-select"
                value={lang}
                onChange={(e) => setLang(e.target.value as LanguageCode)}
                className="appearance-none rounded-lg border border-slate-200 dark:border-[#1e2f52] bg-slate-50 dark:bg-[#0c162b] pl-8 pr-3 py-1.5 text-xs font-medium text-slate-800 dark:text-slate-100 cursor-pointer"
              >
                {LANGUAGE_OPTIONS.map((option) => (
                  <option key={option.code} value={option.code}>
                    {option.nativeName}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={() => setNotifOpen(true)}
              className="relative p-2 rounded-lg border border-slate-200 dark:border-[#1e2f52] text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#111c36] transition-colors cursor-pointer shrink-0"
              aria-label={`Notifications (${unreadCount} unread)`}
            >
              <Bell className="h-4 w-4" aria-hidden="true" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[16px] h-4 px-1 rounded-full bg-blue-600 text-[10px] font-semibold font-mono text-white flex items-center justify-center leading-none">
                  {unreadCount > 9 ? '9+' : unreadCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
              className="p-2 rounded-lg border border-slate-200 dark:border-[#1e2f52] text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#111c36] transition-colors cursor-pointer shrink-0"
              aria-label={theme === 'dark' ? t.common.lightMode : t.common.darkMode}
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => navigate('profile')}
              className="h-8 w-8 rounded-lg flex items-center justify-center text-white text-xs font-semibold cursor-pointer shrink-0 hover:opacity-90 transition-opacity"
              style={{ backgroundColor: profile.avatarColor }}
              aria-label={t.nav.profile}
            >
              {profileInitials || <User className="h-4 w-4" aria-hidden="true" />}
            </button>

            <a
              href="tel:1930"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-red-700 hover:bg-red-800 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors whitespace-nowrap shrink-0"
            >
              <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="font-mono tabular-nums">{t.common.emergencyCall}</span>
            </a>
          </div>
        </header>

        {/* Main Viewport */}
        <main className="flex-1 w-full max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {activeTab === 'overview' && (
            <OverviewView
              t={t}
              scans={scans}
              alerts={alerts}
              onNavigate={navigate}
              onQuickUrlCheck={inspectUrl}
              onClearScans={handleClearScans}
            />
          )}
          {activeTab === 'monitor' && (
            <LiveMonitorView
              alerts={alerts}
              isStreaming={isStreaming}
              onToggleStreaming={() => setIsStreaming((v) => !v)}
              onTriggerSampleAlert={triggerSampleAlert}
              onInspectIp={inspectIp}
            />
          )}
          {activeTab === 'url' && (
            <UrlMessageAnalyzerView
              t={t}
              initialUrl={pendingUrl}
              onScanSaved={(type, target, score, risk) => recordScan(type, target, score, risk)}
            />
          )}
          {activeTab === 'ip' && (
            <IpCheckerView
              t={t}
              initialIp={pendingIp}
              onScanSaved={(target, score, risk) => recordScan('url', target, score, risk)}
            />
          )}
          {activeTab === 'app' && (
            <AppAnalyzerView
              t={t}
              onScanSaved={(target, score, risk) => recordScan('app', target, score, risk)}
            />
          )}
          {activeTab === 'payment' && (
            <PaymentSafetyView
              t={t}
              onScanSaved={(target, score, risk) => recordScan('payment', target, score, risk)}
            />
          )}
          {activeTab === 'password' && <PasswordSafetyView t={t} />}
          {activeTab === 'otp' && <OtpSafetyView t={t} />}
          {activeTab === 'awareness' && <AwarenessView t={t} />}
          {activeTab === 'about' && <AboutNewsView />}
          {activeTab === 'helplines' && <HelplinesView t={t} />}
          {activeTab === 'complaints' && (
            <ComplaintsView
              t={t}
              drafts={drafts}
              userProfile={profile}
              onSaveDraft={handleSaveDraft}
              onDeleteDraft={handleDeleteDraft}
            />
          )}
          {activeTab === 'admin' && (
            <AdminDashboardView
              profile={profile}
              drafts={drafts}
              scans={scans}
              feedbackEntries={feedbackEntries}
              alerts={alerts}
              onUpdateDraftStatus={handleUpdateDraftStatus}
              onDeleteDraft={handleDeleteDraft}
            />
          )}
          {activeTab === 'feedback' && (
            <FeedbackView
              t={t}
              currentLang={lang}
              entries={feedbackEntries}
              onSubmitFeedback={handleSubmitFeedback}
            />
          )}
          {activeTab === 'profile' && (
            <ProfileView
              profile={profile}
              currentLang={lang}
              scans={scans}
              drafts={drafts}
              feedbackEntries={feedbackEntries}
              onSaveProfile={handleSaveProfile}
              onResetProfile={handleResetProfile}
              onChangeLanguage={setLang}
            />
          )}
        </main>

        <footer className="border-t border-slate-200 dark:border-[#182542] bg-white dark:bg-[#060b17]/82 backdrop-blur-sm px-4 sm:px-6 lg:px-8 py-5 no-print">
          <div className="max-w-[1220px] mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span>
              {t.brand} · {t.tagline}
            </span>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => navigate('monitor')}
                className="hover:text-slate-900 dark:hover:text-slate-200 cursor-pointer"
              >
                {t.nav.monitor}
              </button>
              <button
                type="button"
                onClick={() => navigate('admin')}
                className="hover:text-slate-900 dark:hover:text-slate-200 cursor-pointer"
              >
                {t.nav.admin}
              </button>
              <button
                type="button"
                onClick={() => navigate('helplines')}
                className="hover:text-slate-900 dark:hover:text-slate-200 cursor-pointer"
              >
                {t.nav.helplines}
              </button>
              <button
                type="button"
                onClick={() => navigate('profile')}
                className="hover:text-slate-900 dark:hover:text-slate-200 cursor-pointer"
              >
                {t.nav.profile}
              </button>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
