import { useMemo, useState } from 'react';
import { Check, Copy, Eye, EyeOff, RefreshCw } from 'lucide-react';
import { analyzePassword, generateStrongPassword } from '../utils/analyzers';
import type { Translations } from '../i18n/translations';
import { PasswordEntropyChart } from './SecurityCharts';

interface PasswordSafetyViewProps {
  t: Translations;
}

export function PasswordSafetyView({ t }: PasswordSafetyViewProps) {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [genMode, setGenMode] = useState<'random' | 'passphrase'>('random');
  const [genLength, setGenLength] = useState(16);
  const [includeSymbols, setIncludeSymbols] = useState(true);
  const [generated, setGenerated] = useState(() => generateStrongPassword('random', 16, true));
  const [copied, setCopied] = useState(false);

  const analysis = useMemo(() => analyzePassword(password), [password]);

  const strengthMeta = {
    very_weak: { label: 'Very Weak', color: 'text-red-700 dark:text-red-400', bar: 'bg-red-600' },
    weak: { label: 'Weak', color: 'text-red-600 dark:text-red-400', bar: 'bg-red-500' },
    fair: { label: 'Fair', color: 'text-amber-700 dark:text-amber-400', bar: 'bg-amber-500' },
    strong: { label: 'Strong', color: 'text-emerald-700 dark:text-emerald-400', bar: 'bg-emerald-600' },
    very_strong: { label: 'Very Strong', color: 'text-emerald-800 dark:text-emerald-300', bar: 'bg-emerald-700' },
  }[analysis.strength];

  const handleGenerate = (mode = genMode, len = genLength, syms = includeSymbols) => {
    setGenerated(generateStrongPassword(mode, len, syms));
    setCopied(false);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generated);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
          {t.passwordTool.title}
        </h1>
        <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-400 max-w-2xl">
          {t.passwordTool.subtitle}
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Auditor */}
        <section className="lg:col-span-7 rounded-xl border border-slate-200 dark:border-[#1a2847] bg-white dark:bg-[#0b1325] p-6 space-y-6">
          <div className="space-y-2">
            <label
              htmlFor="pwd-input"
              className="block text-sm font-medium text-slate-800 dark:text-slate-200"
            >
              {t.passwordTool.inputLabel}
            </label>
            <div className="relative">
              <input
                id="pwd-input"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={t.passwordTool.placeholder}
                autoComplete="off"
                className="w-full rounded-lg border border-slate-300 dark:border-[#24365c] bg-slate-50 dark:bg-[#060c1a] pl-4 pr-11 py-3 text-sm font-mono text-slate-900 dark:text-slate-100 placeholder:text-slate-400"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 cursor-pointer"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {t.passwordTool.neverStored}
            </p>
          </div>

          {/* Strength Bar */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className={`font-semibold ${password ? strengthMeta.color : 'text-slate-400'}`}>
                {password ? strengthMeta.label : 'Waiting for input'}
              </span>
              <span className="font-mono tabular-nums text-slate-500 dark:text-slate-400">
                {analysis.score}/100
              </span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-slate-100 dark:bg-[#111c36] overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-200 ${password ? strengthMeta.bar : 'bg-slate-300'}`}
                style={{ width: `${password ? Math.max(6, analysis.score) : 0}%` }}
              />
            </div>
          </div>

          {/* Numeric Metrics */}
          <div className="grid grid-cols-3 border border-slate-200 dark:border-[#1a2847] rounded-lg divide-x divide-slate-200 dark:divide-[#1a2847]">
            <div className="p-3.5">
              <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                {t.passwordTool.lengthLabel}
              </div>
              <div className="mt-1 text-lg font-semibold font-mono tabular-nums text-slate-900 dark:text-slate-100">
                {analysis.length}
              </div>
            </div>
            <div className="p-3.5">
              <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                {t.passwordTool.entropyLabel}
              </div>
              <div className="mt-1 text-lg font-semibold font-mono tabular-nums text-slate-900 dark:text-slate-100">
                {analysis.entropyBits} bits
              </div>
            </div>
            <div className="p-3.5">
              <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                {t.passwordTool.crackTimeLabel}
              </div>
              <div className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100 leading-snug">
                {analysis.crackTimeLabel}
              </div>
            </div>
          </div>

          {/* Character Composition */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
            {[
              { label: 'Lowercase (a–z)', ok: analysis.hasLower },
              { label: 'Uppercase (A–Z)', ok: analysis.hasUpper },
              { label: 'Digits (0–9)', ok: analysis.hasNumber },
              { label: 'Symbols (!@#$)', ok: analysis.hasSymbol },
            ].map((item) => (
              <div
                key={item.label}
                className={`rounded-lg border px-3 py-2 font-medium ${
                  item.ok
                    ? 'border-emerald-200 bg-emerald-50/70 text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/35 dark:text-emerald-300'
                    : 'border-slate-200 dark:border-[#1a2847] text-slate-500 dark:text-slate-400'
                }`}
              >
                {item.ok ? 'Included' : 'Missing'} · {item.label.split(' ')[0]}
              </div>
            ))}
          </div>

          {analysis.issues.length > 0 && (
            <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-[#1a2847]">
              <h2 className="text-xs font-semibold text-red-700 dark:text-red-400">
                {t.passwordTool.issuesHeading}
              </h2>
              <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
                {analysis.issues.map((issue, idx) => (
                  <li key={idx}>• {issue}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-[#1a2847]">
            <h2 className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              {t.passwordTool.tipsHeading}
            </h2>
            <ul className="space-y-1.5 text-sm text-slate-600 dark:text-slate-400">
              {analysis.tips.map((tip, idx) => (
                <li key={idx}>• {tip}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* Generator */}
        <section className="lg:col-span-5 rounded-xl border border-slate-200 dark:border-[#1a2847] bg-white dark:bg-[#0b1325] p-6 space-y-5">
          <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            {t.passwordTool.generatorHeading}
          </h2>

          <div className="inline-flex gap-1 p-1 rounded-lg bg-slate-100 dark:bg-[#111c36]">
            <button
              type="button"
              onClick={() => {
                setGenMode('random');
                handleGenerate('random', genLength, includeSymbols);
              }}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                genMode === 'random'
                  ? 'bg-white dark:bg-[#0b1325] text-slate-900 dark:text-slate-100 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              {t.passwordTool.modeRandom}
            </button>
            <button
              type="button"
              onClick={() => {
                setGenMode('passphrase');
                handleGenerate('passphrase', genLength, includeSymbols);
              }}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                genMode === 'passphrase'
                  ? 'bg-white dark:bg-[#0b1325] text-slate-900 dark:text-slate-100 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              {t.passwordTool.modePassphrase}
            </button>
          </div>

          <div className="rounded-lg border border-slate-200 dark:border-[#24365c] bg-slate-50 dark:bg-[#060c1a] p-4 font-mono text-sm sm:text-base text-slate-900 dark:text-slate-100 break-all select-all">
            {generated}
          </div>

          {genMode === 'random' && (
            <div className="space-y-4">
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-medium text-slate-600 dark:text-slate-400">
                  <label htmlFor="pwd-len">{t.passwordTool.lengthLabel}</label>
                  <span className="font-mono tabular-nums">{genLength}</span>
                </div>
                <input
                  id="pwd-len"
                  type="range"
                  min={10}
                  max={28}
                  value={genLength}
                  onChange={(e) => {
                    const nextLen = Number(e.target.value);
                    setGenLength(nextLen);
                    handleGenerate('random', nextLen, includeSymbols);
                  }}
                  className="w-full accent-blue-700"
                />
              </div>

              <label className="flex items-center gap-2.5 text-sm text-slate-700 dark:text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeSymbols}
                  onChange={(e) => {
                    setIncludeSymbols(e.target.checked);
                    handleGenerate('random', genLength, e.target.checked);
                  }}
                  className="h-4 w-4 accent-blue-700 rounded"
                />
                Include symbols (!@#$%^&*)
              </label>
            </div>
          )}

          <div className="flex flex-wrap gap-2.5 pt-2">
            <button
              type="button"
              onClick={handleCopy}
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 px-4 py-2.5 text-sm font-medium text-white transition-colors cursor-pointer whitespace-nowrap"
            >
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              {copied ? t.common.copied : t.common.copy}
            </button>
            <button
              type="button"
              onClick={() => handleGenerate()}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 dark:border-[#24365c] px-4 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-[#152342] cursor-pointer whitespace-nowrap"
            >
              <RefreshCw className="h-4 w-4" />
              {t.passwordTool.generateBtn}
            </button>
          </div>

          <button
            type="button"
            onClick={() => setPassword(generated)}
            className="text-xs font-medium text-blue-700 dark:text-blue-400 hover:underline cursor-pointer"
          >
            Test this generated password in the auditor →
          </button>
        </section>
      </div>

      <PasswordEntropyChart length={analysis.length} entropyBits={analysis.entropyBits} />
    </div>
  );
}
