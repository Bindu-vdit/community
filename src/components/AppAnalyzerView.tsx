import { useEffect, useState } from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';
import { APP_PERMISSIONS } from '../data/securityData';
import { analyzeApp } from '../utils/analyzers';
import type { Translations } from '../i18n/translations';
import type { AppAnalysisResult, AppSource } from '../types';
import { FindingStatusLabel, RiskBanner } from './RiskBanner';
import { AppPermissionChart } from './SecurityCharts';

interface AppAnalyzerViewProps {
  t: Translations;
  onScanSaved: (target: string, score: number, risk: AppAnalysisResult['risk']) => void;
}

const SOURCE_OPTIONS: { id: AppSource; label: string }[] = [
  { id: 'official_store', label: 'Google Play / Official App Store' },
  { id: 'third_party_store', label: 'Third-Party APK Store' },
  { id: 'direct_apk_web', label: 'Direct APK Download from Website' },
  { id: 'whatsapp_telegram', label: 'Sent via WhatsApp / Telegram' },
  { id: 'sms_link', label: 'Link Received in SMS' },
  { id: 'unknown', label: 'Unknown Source' },
];

export function AppAnalyzerView({ t, onScanSaved }: AppAnalyzerViewProps) {
  const [appName, setAppName] = useState('');
  const [packageName, setPackageName] = useState('');
  const [source, setSource] = useState<AppSource>('official_store');
  const [selectedPerms, setSelectedPerms] = useState<string[]>([]);
  const [result, setResult] = useState<AppAnalysisResult | null>(null);

  // Real-time live evaluation whenever inputs or permissions change
  useEffect(() => {
    const hasInput = appName.trim() || packageName.trim() || selectedPerms.length > 0 || source !== 'official_store';
    if (!hasInput) {
      setResult(null);
      return;
    }
    setResult(analyzeApp(appName, packageName, source, selectedPerms));
  }, [appName, packageName, source, selectedPerms]);

  const togglePerm = (id: string) => {
    setSelectedPerms((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );
  };

  const runAnalysis = (name: string, pkg: string, src: AppSource, perms: string[]) => {
    const res = analyzeApp(name, pkg, src, perms);
    setResult(res);
    onScanSaved(res.appName, res.score, res.risk);
  };

  const applyPreset = (preset: 'loan' | 'wedding' | 'calc') => {
    if (preset === 'loan') {
      const name = 'QuickCash Instant Loan';
      const pkg = 'com.quickcash.fastloan.update';
      const src: AppSource = 'direct_apk_web';
      const perms = ['READ_CONTACTS', 'READ_CALL_LOG', 'READ_MEDIA_IMAGES', 'READ_SMS', 'ACCESS_FINE_LOCATION', 'INTERNET'];
      setAppName(name);
      setPackageName(pkg);
      setSource(src);
      setSelectedPerms(perms);
      runAnalysis(name, pkg, src, perms);
    } else if (preset === 'wedding') {
      const name = 'Wedding Invitation Card.apk';
      const pkg = 'com.invite.viewer.mod';
      const src: AppSource = 'whatsapp_telegram';
      const perms = ['RECEIVE_SMS', 'READ_SMS', 'BIND_ACCESSIBILITY_SERVICE', 'SYSTEM_ALERT_WINDOW', 'REQUEST_INSTALL_PACKAGES', 'INTERNET'];
      setAppName(name);
      setPackageName(pkg);
      setSource(src);
      setSelectedPerms(perms);
      runAnalysis(name, pkg, src, perms);
    } else {
      const name = 'Simple Calculator';
      const pkg = 'com.example.calculator';
      const src: AppSource = 'official_store';
      const perms = ['POST_NOTIFICATIONS'];
      setAppName(name);
      setPackageName(pkg);
      setSource(src);
      setSelectedPerms(perms);
      runAnalysis(name, pkg, src, perms);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runAnalysis(appName, packageName, source, selectedPerms);
  };

  const groupLabel = (g: string) => {
    if (g === 'spyware') return 'Overlay / Spyware';
    if (g === 'financial') return 'OTP & Financial';
    if (g === 'system') return 'System Control';
    if (g === 'sensitive') return 'Personal Data';
    return 'Standard';
  };

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
          {t.appTool.title}
        </h1>
        <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-400 max-w-2xl">
          {t.appTool.subtitle}
        </p>
      </header>

      <form
        onSubmit={handleSubmit}
        className="rounded-xl border border-slate-200 dark:border-[#1a2847] bg-white dark:bg-[#0b1325] p-6 space-y-6"
      >
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {t.common.trySample}:
          </span>
          <button
            type="button"
            onClick={() => applyPreset('loan')}
            className="rounded-md bg-slate-100 dark:bg-[#111c36] hover:bg-slate-200 dark:hover:bg-[#1c2e57] px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 cursor-pointer"
          >
            {t.appTool.presetLoan}
          </button>
          <button
            type="button"
            onClick={() => applyPreset('wedding')}
            className="rounded-md bg-slate-100 dark:bg-[#111c36] hover:bg-slate-200 dark:hover:bg-[#1c2e57] px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 cursor-pointer"
          >
            {t.appTool.presetWeddingApk}
          </button>
          <button
            type="button"
            onClick={() => applyPreset('calc')}
            className="rounded-md bg-slate-100 dark:bg-[#111c36] hover:bg-slate-200 dark:hover:bg-[#1c2e57] px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 cursor-pointer"
          >
            {t.appTool.presetCalculator}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-1.5">
            <label htmlFor="app-name" className="block text-sm font-medium text-slate-800 dark:text-slate-200">
              {t.appTool.appNameLabel}
            </label>
            <input
              id="app-name"
              type="text"
              value={appName}
              onChange={(e) => setAppName(e.target.value)}
              placeholder="e.g. Fast KYC Helper"
              className="w-full rounded-lg border border-slate-300 dark:border-[#24365c] bg-slate-50 dark:bg-[#060c1a] px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="app-pkg" className="block text-sm font-medium text-slate-800 dark:text-slate-200">
              {t.appTool.packageLabel}
            </label>
            <input
              id="app-pkg"
              type="text"
              value={packageName}
              onChange={(e) => setPackageName(e.target.value)}
              placeholder="com.vendor.appname"
              className="w-full rounded-lg border border-slate-300 dark:border-[#24365c] bg-slate-50 dark:bg-[#060c1a] px-3.5 py-2.5 text-sm font-mono text-slate-900 dark:text-slate-100"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="app-src" className="block text-sm font-medium text-slate-800 dark:text-slate-200">
              {t.appTool.sourceLabel}
            </label>
            <select
              id="app-src"
              value={source}
              onChange={(e) => setSource(e.target.value as AppSource)}
              className="w-full rounded-lg border border-slate-300 dark:border-[#24365c] bg-slate-50 dark:bg-[#060c1a] px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100"
            >
              {SOURCE_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-800 dark:text-slate-200">
              {t.appTool.permissionsLabel}
            </span>
            <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
              {selectedPerms.length} {t.appTool.selectedCount}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-2.5">
            {APP_PERMISSIONS.map((perm) => {
              const checked = selectedPerms.includes(perm.id);
              return (
                <label
                  key={perm.id}
                  className={`flex items-start gap-3 rounded-lg border p-3 cursor-pointer transition-colors ${
                    checked
                      ? 'border-blue-600 bg-blue-50/70 dark:border-blue-500 dark:bg-blue-950/35'
                      : 'border-slate-200 dark:border-[#1a2847] hover:bg-slate-50 dark:hover:bg-[#111c36]/60'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => togglePerm(perm.id)}
                    className="mt-1 h-4 w-4 rounded accent-blue-700 shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                      {perm.label}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">
                      {groupLabel(perm.group)} · {perm.description}
                    </div>
                  </div>
                </label>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-3 pt-2">
          <button
            type="submit"
            className="rounded-lg bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 px-5 py-2.5 text-sm font-medium text-white transition-colors cursor-pointer whitespace-nowrap"
          >
            {t.appTool.analyzeBtn}
          </button>
          <button
            type="button"
            onClick={() => {
              setAppName('');
              setPackageName('');
              setSource('official_store');
              setSelectedPerms([]);
              setResult(null);
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-[#24365c] px-4 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-[#152342] cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            {t.common.clear}
          </button>
        </div>
      </form>

      {result && (
        <div className="space-y-6">
          <RiskBanner
            risk={result.risk}
            score={result.score}
            title={result.threatProfile}
            summary={result.summary}
            t={t}
          />

          <AppPermissionChart permissions={result.selectedPermissions} />

          {result.dangerousCombos.length > 0 && (
            <section className="rounded-xl border border-red-200 dark:border-red-900/60 bg-red-50/50 dark:bg-red-950/20 overflow-hidden">
              <div className="px-6 py-4 border-b border-red-200/70 dark:border-red-900/50 flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-red-700 dark:text-red-400" aria-hidden="true" />
                <h2 className="text-base font-semibold text-red-900 dark:text-red-200">
                  {t.appTool.combosHeading}
                </h2>
              </div>
              <ul className="divide-y divide-red-200/50 dark:divide-red-900/40">
                {result.dangerousCombos.map((combo) => (
                  <li key={combo.title} className="px-6 py-4 space-y-1">
                    <div className="text-sm font-semibold text-red-900 dark:text-red-200">
                      {combo.title}
                    </div>
                    <p className="text-xs text-red-800/90 dark:text-red-300/90 leading-relaxed">
                      {combo.detail}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <section className="lg:col-span-7 rounded-xl border border-slate-200 dark:border-[#1a2847] bg-white dark:bg-[#0b1325] overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-200 dark:border-[#1a2847]">
                <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  {t.common.findings}
                </h2>
              </div>
              <ul className="divide-y divide-slate-100 dark:divide-[#16223e]">
                {result.findings.map((f) => (
                  <li key={f.id} className="px-6 py-4 flex items-start justify-between gap-4">
                    <div className="space-y-1">
                      <div className="text-sm font-medium text-slate-900 dark:text-slate-100">
                        {f.label}
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        {f.detail}
                      </p>
                    </div>
                    <FindingStatusLabel status={f.status} />
                  </li>
                ))}
              </ul>
            </section>

            <section className="lg:col-span-5 rounded-xl border border-slate-200 dark:border-[#1a2847] bg-white dark:bg-[#0b1325] p-6 space-y-4">
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                {t.common.recommendations}
              </h2>
              <ul className="space-y-3 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {result.recommendations.map((rec, i) => (
                  <li key={i} className="flex gap-2.5">
                    <span className="font-mono text-xs text-slate-400 mt-1 tabular-nums">
                      0{i + 1}.
                    </span>
                    <span>{rec}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      )}
    </div>
  );
}
