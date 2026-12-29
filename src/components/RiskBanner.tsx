import { AlertTriangle, CheckCircle2, ShieldAlert } from 'lucide-react';
import type { RiskLevel } from '../types';
import type { Translations } from '../i18n/translations';

interface RiskBannerProps {
  risk: RiskLevel;
  score: number;
  title: string;
  summary: string;
  t: Translations;
}

export function RiskBanner({ risk, score, title, summary, t }: RiskBannerProps) {
  const styles =
    risk === 'danger'
      ? {
          surface: 'bg-red-50/80 dark:bg-red-950/35 border-red-200 dark:border-red-900/70',
          accent: 'text-red-700 dark:text-red-300',
          bar: 'bg-red-600 dark:bg-red-500',
          label: t.common.danger,
          Icon: ShieldAlert,
        }
      : risk === 'caution'
      ? {
          surface: 'bg-amber-50/80 dark:bg-amber-950/30 border-amber-200 dark:border-amber-900/70',
          accent: 'text-amber-800 dark:text-amber-300',
          bar: 'bg-amber-500 dark:bg-amber-400',
          label: t.common.caution,
          Icon: AlertTriangle,
        }
      : {
          surface: 'bg-emerald-50/80 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-900/70',
          accent: 'text-emerald-800 dark:text-emerald-300',
          bar: 'bg-emerald-600 dark:bg-emerald-500',
          label: t.common.safe,
          Icon: CheckCircle2,
        };

  const { Icon } = styles;

  return (
    <div className={`rounded-xl border p-6 ${styles.surface}`}>
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-3.5 min-w-0">
          <Icon className={`h-6 w-6 shrink-0 mt-0.5 ${styles.accent}`} aria-hidden="true" />
          <div className="space-y-1.5 min-w-0">
            <div className={`text-xs font-semibold tracking-wide ${styles.accent}`}>
              {styles.label}
              <span aria-hidden="true" className="mx-2 opacity-50">·</span>
              <span className="tabular-nums font-mono">{t.common.riskScore}: {score}/100</span>
            </div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 leading-snug">
              {title}
            </h3>
            <p className="text-sm text-slate-700 dark:text-slate-300 max-w-2xl leading-relaxed">
              {summary}
            </p>
          </div>
        </div>

        <div className="sm:w-44 shrink-0 pt-1">
          <div className="flex items-baseline justify-between mb-2">
            <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
              {t.common.riskScore}
            </span>
            <span className={`text-2xl font-semibold tabular-nums font-mono ${styles.accent}`}>
              {score}
            </span>
          </div>
          <div className="h-2 w-full rounded-full bg-slate-200/80 dark:bg-[#111c36] overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-300 ${styles.bar}`}
              style={{ width: `${Math.max(4, score)}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export function FindingStatusLabel({ status }: { status: 'pass' | 'warn' | 'fail' }) {
  if (status === 'fail') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-700 dark:text-red-400 whitespace-nowrap shrink-0">
        <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
        High risk
      </span>
    );
  }
  if (status === 'warn') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 dark:text-amber-400 whitespace-nowrap shrink-0">
        <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
        Warning
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400 whitespace-nowrap shrink-0">
      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
      Passed
    </span>
  );
}
