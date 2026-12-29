import { useState } from 'react';
import { ArrowRight, Trash2 } from 'lucide-react';
import { FRAUD_REASONS, HELPLINES, LANGUAGE_OPTIONS } from '../data/securityData';
import type { Translations } from '../i18n/translations';
import type { NavTab, ScanHistoryItem, ThreatAlert } from '../types';
import { FeatureIcon } from './FeatureIcons';
import { HeroSlideshow } from './HeroSlideshow';
import { FraudCategoriesChart, RiskDistributionDonut, ScansByToolBar } from './SecurityCharts';

interface OverviewViewProps {
  t: Translations;
  scans: ScanHistoryItem[];
  alerts: ThreatAlert[];
  onNavigate: (tab: NavTab) => void;
  onQuickUrlCheck: (url: string) => void;
  onClearScans: () => void;
}

export function OverviewView({
  t,
  scans,
  alerts,
  onNavigate,
  onQuickUrlCheck,
  onClearScans,
}: OverviewViewProps) {
  const [quickUrl, setQuickUrl] = useState('');

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickUrl.trim()) return;
    onQuickUrlCheck(quickUrl.trim());
  };

  const toolItems: {
    id: NavTab;
    title: string;
    desc: string;
    group: string;
  }[] = [
    { id: 'monitor', title: t.nav.monitor, desc: 'Live simulated traffic stream, event alerts, and sample threat flow map.', group: 'Monitoring' },
    { id: 'url', title: t.nav.url, desc: 'Inspect suspicious website links, SMS texts, WhatsApp forwards, emails, and call scripts in one place.', group: 'Analyzer' },
    { id: 'ip', title: t.nav.ip, desc: 'Validate IPv4/IPv6 ranges with optional approximate public geolocation.', group: 'Analyzer' },
    { id: 'app', title: t.nav.app, desc: t.overview.appDesc, group: 'Analyzer' },
    { id: 'payment', title: t.nav.payment, desc: t.overview.paymentDesc, group: 'Safety Check' },
    { id: 'password', title: t.nav.password, desc: t.overview.passwordDesc, group: 'Security' },
    { id: 'otp', title: t.nav.otp, desc: t.overview.otpDesc, group: 'Guide & Quiz' },
    { id: 'awareness', title: t.nav.awareness, desc: t.overview.awarenessDesc, group: 'Library' },
    { id: 'about', title: t.nav.about, desc: 'Curated advisories, multi-topic security quiz, project overview, and contact.', group: 'Community' },
    { id: 'helplines', title: t.nav.helplines, desc: t.overview.helplinesDesc, group: 'Emergency' },
    { id: 'complaints', title: t.nav.complaints, desc: t.overview.complaintsDesc, group: 'Reporting' },
    { id: 'admin', title: t.nav.admin, desc: 'Triage incident reports, review severity graphs, and export CSV/JSON reports.', group: 'Management' },
    { id: 'feedback', title: t.nav.feedback, desc: t.overview.feedbackDesc, group: 'Community' },
    { id: 'profile', title: t.nav.profile, desc: 'Manage local identity, demo sign-in, emergency contact, and safety readiness.', group: 'Account' },
  ];

  const riskLabel = (risk: ScanHistoryItem['risk']) => {
    if (risk === 'danger') return { text: t.common.danger, cls: 'text-red-700 dark:text-red-400' };
    if (risk === 'caution') return { text: t.common.caution, cls: 'text-amber-700 dark:text-amber-400' };
    return { text: t.common.safe, cls: 'text-emerald-700 dark:text-emerald-400' };
  };

  const scrollToDashboard = () => {
    const el = document.getElementById('security-dashboard');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="space-y-10">
      {/* Automatic Featured Cybersecurity Slideshow */}
      <HeroSlideshow onNavigate={onNavigate} onExploreDashboard={scrollToDashboard} />

      {/* Instant Quick URL Verification Bar */}
      <section
        id="security-dashboard"
        className="rounded-xl border border-slate-200 dark:border-[#1e2f57] bg-white dark:bg-[#091022]/90 backdrop-blur-md p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
      >
        <div className="space-y-1">
          <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            {t.overview.quickCheckLabel}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {t.common.privacyNote} · Run instant rules or AI Deep Check on suspicious links.
          </p>
        </div>

        <form onSubmit={handleQuickSubmit} className="flex flex-col sm:flex-row gap-2.5 w-full lg:w-auto lg:min-w-[460px]">
          <label htmlFor="quick-url" className="sr-only">
            {t.overview.quickCheckLabel}
          </label>
          <input
            id="quick-url"
            type="text"
            value={quickUrl}
            onChange={(e) => setQuickUrl(e.target.value)}
            placeholder="https://example-bank-kyc.xyz/login"
            className="flex-1 min-w-0 rounded-lg border border-slate-300 dark:border-[#243863] bg-slate-50 dark:bg-[#050a18] px-3.5 py-2.5 text-sm font-mono text-slate-900 dark:text-slate-100 placeholder:text-slate-400"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 px-5 py-2.5 text-sm font-medium text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.overview.startUrlCheck}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </form>
      </section>

      {/* Full-Width Key Figures Row */}
      <section className="grid grid-cols-2 lg:grid-cols-4 border border-slate-200 dark:border-[#1a2847] rounded-xl bg-white dark:bg-[#0b1325] divide-y lg:divide-y-0 lg:divide-x divide-slate-200 dark:divide-[#1a2847] overflow-hidden">
        {[
          { label: t.overview.statsChecksRun, value: String(scans.length) },
          { label: t.overview.statsLanguages, value: String(LANGUAGE_OPTIONS.length) },
          { label: t.overview.statsHelplines, value: String(HELPLINES.length) },
          { label: t.overview.statsFraudGuides, value: String(FRAUD_REASONS.length) },
        ].map((stat) => (
          <div key={stat.label} className="p-5 sm:p-6">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {stat.label}
            </div>
            <div className="mt-2 text-3xl font-semibold tabular-nums font-mono text-slate-900 dark:text-slate-50">
              {stat.value}
            </div>
          </div>
        ))}
      </section>

      {/* Real-Time Security Graphs */}
      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
            Security Overview Charts
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Live graphs reflecting your inspection activity and verified fraud categories.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <RiskDistributionDonut scans={scans} />
          <ScansByToolBar scans={scans} />
          <FraudCategoriesChart />
        </div>
      </section>

      {/* Tools Grid */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
          <div>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
              {t.overview.toolsHeading}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              {t.overview.toolsSubheading}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {toolItems.map(({ id, title, desc, group }) => (
            <button
              key={id}
              type="button"
              onClick={() => onNavigate(id)}
              className="group text-left rounded-xl border border-slate-200 dark:border-[#1a2847] bg-white dark:bg-[#0b1325] p-5 hover:border-blue-500/70 dark:hover:border-blue-500/80 transition-colors cursor-pointer flex flex-col justify-between gap-4"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="h-11 w-11 rounded-xl bg-slate-100 dark:bg-[#0e1a33] border border-slate-200/80 dark:border-[#1f3159] flex items-center justify-center text-slate-700 dark:text-slate-200 group-hover:border-blue-500/50 transition-colors shrink-0">
                    <FeatureIcon tab={id} className="h-6 w-6" />
                  </div>
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {group}
                  </span>
                </div>
                <div>
                  <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100 group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors">
                    {title}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {desc}
                  </p>
                </div>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 dark:text-slate-300 group-hover:text-blue-700 dark:group-hover:text-blue-400">
                <span>Open</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </div>
            </button>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Recent Local Checks Table */}
        <section className="lg:col-span-8 rounded-xl border border-slate-200 dark:border-[#1e2f57] bg-white dark:bg-[#091022]/90 backdrop-blur-md overflow-hidden">
          <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-slate-200 dark:border-[#1a2847]">
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              {t.common.recentScans}
            </h2>
            {scans.length > 0 && (
              <button
                type="button"
                onClick={onClearScans}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-red-700 dark:text-slate-400 dark:hover:text-red-400 transition-colors cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                {t.common.clear}
              </button>
            )}
          </div>

          {scans.length === 0 ? (
            <div className="px-6 py-10 text-center">
              <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                {t.common.noScans}
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-[#1a2847] text-xs font-medium text-slate-500 dark:text-slate-400">
                    <th className="py-3 px-6">Type</th>
                    <th className="py-3 px-4">Inspected Item</th>
                    <th className="py-3 px-4">Result</th>
                    <th className="py-3 px-4 text-right">Score</th>
                    <th className="py-3 px-6 text-right">Time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-[#16223e]">
                  {scans.slice(0, 8).map((scan) => {
                    const rl = riskLabel(scan.risk);
                    return (
                      <tr
                        key={scan.id}
                        className="hover:bg-slate-50 dark:hover:bg-[#111c36]/60 transition-colors"
                      >
                        <td className="py-3 px-6 font-medium text-slate-700 dark:text-slate-300 capitalize whitespace-nowrap">
                          {scan.type}
                        </td>
                        <td className="py-3 px-4 font-mono text-xs text-slate-600 dark:text-slate-300 max-w-[260px] truncate">
                          {scan.target}
                        </td>
                        <td className={`py-3 px-4 text-xs font-semibold whitespace-nowrap ${rl.cls}`}>
                          {rl.text}
                        </td>
                        <td className="py-3 px-4 text-right font-mono tabular-nums text-slate-900 dark:text-slate-100">
                          {scan.score}
                        </td>
                        <td className="py-3 px-6 text-right font-mono tabular-nums text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap">
                          {new Date(scan.timestamp).toLocaleTimeString([], {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* Recent Security Activity Timeline */}
        <section className="lg:col-span-4 rounded-xl border border-slate-200 dark:border-[#1e2f57] bg-white dark:bg-[#091022]/90 backdrop-blur-md overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200 dark:border-[#1a2847] flex items-center justify-between gap-2">
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              Recent Activity
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('monitor')}
              className="text-xs font-medium text-cyan-700 dark:text-cyan-400 hover:underline cursor-pointer"
            >
              View all
            </button>
          </div>
          <ul className="divide-y divide-slate-100 dark:divide-[#16223e]">
            {alerts.slice(0, 5).map((alert) => {
              const sevColor =
                alert.severity === 'critical'
                  ? 'bg-red-500'
                  : alert.severity === 'high'
                  ? 'bg-orange-500'
                  : alert.severity === 'medium'
                  ? 'bg-amber-400'
                  : 'bg-cyan-400';
              return (
                <li key={alert.id} className="px-5 py-3.5 flex items-start gap-3">
                  <span className={`mt-1.5 h-2 w-2 rounded-full shrink-0 ${sevColor}`} aria-hidden="true" />
                  <div className="min-w-0 space-y-0.5">
                    <div className="text-xs font-medium text-slate-900 dark:text-slate-100 truncate">
                      {alert.title}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                      {alert.simulated ? 'Sample' : 'Local'} ·{' '}
                      {new Date(alert.timestamp).toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </div>
  );
}
