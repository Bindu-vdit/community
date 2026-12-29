import { AlertTriangle, CheckCircle2, ShieldAlert, Sparkles } from 'lucide-react';
import type { AiAnalysisResult } from '../types';

interface AiAnalysisPanelProps {
  loading: boolean;
  error: string | null;
  result: AiAnalysisResult | null;
}

export function AiAnalysisPanel({ loading, error, result }: AiAnalysisPanelProps) {
  if (!loading && !error && !result) return null;

  return (
    <section
      aria-live="polite"
      className="rounded-xl border border-indigo-500/30 dark:border-cyan-500/30 bg-white dark:bg-[#091022]/95 backdrop-blur-md p-6 space-y-4"
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4.5 w-4.5 text-cyan-600 dark:text-cyan-400" aria-hidden="true" />
          <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            AI Deep Security Analysis
          </h2>
        </div>
        {result && !loading && (
          <span className="font-mono text-xs tabular-nums font-semibold text-slate-700 dark:text-cyan-300">
            AI Score: {result.riskScore}/100
          </span>
        )}
      </div>

      {loading && (
        <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300 py-2">
          <span className="h-4 w-4 rounded-full border-2 border-cyan-500 border-t-transparent animate-spin" aria-hidden="true" />
          <span>Evaluating indicators passively using AI threat analysis...</span>
        </div>
      )}

      {error && !loading && (
        <div className="rounded-lg border border-red-500/30 bg-red-50 dark:bg-red-950/30 p-4 flex items-start gap-2.5 text-sm text-red-800 dark:text-red-300">
          <AlertTriangle className="h-4.5 w-4.5 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      {result && !loading && !error && (
        <div className="space-y-4">
          <div className="flex items-start gap-3">
            {result.riskLevel === 'danger' ? (
              <ShieldAlert className="h-5 w-5 text-red-600 dark:text-red-400 shrink-0 mt-0.5" aria-hidden="true" />
            ) : result.riskLevel === 'caution' ? (
              <AlertTriangle className="h-5 w-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
            ) : (
              <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
            )}
            <div className="space-y-1">
              <div
                className={`text-xs font-semibold uppercase tracking-wide ${
                  result.riskLevel === 'danger'
                    ? 'text-red-700 dark:text-red-400'
                    : result.riskLevel === 'caution'
                    ? 'text-amber-700 dark:text-amber-400'
                    : 'text-emerald-700 dark:text-emerald-400'
                }`}
              >
                {result.riskLevel === 'danger'
                  ? 'High Phishing / Scam Risk'
                  : result.riskLevel === 'caution'
                  ? 'Caution Advised'
                  : 'Low Observed Risk'}
              </div>
              <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                {result.summary}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-slate-100 dark:border-[#182747]">
            {result.indicators.length > 0 && (
              <div className="space-y-2">
                <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Key Indicators Spotted
                </h3>
                <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
                  {result.indicators.map((ind, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="text-cyan-600 dark:text-cyan-400 font-mono text-xs mt-1">·</span>
                      <span>{ind}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {result.recommendations.length > 0 && (
              <div className="space-y-2">
                <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Recommended Steps
                </h3>
                <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
                  {result.recommendations.map((rec, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="text-indigo-600 dark:text-indigo-400 font-mono text-xs mt-0.5 tabular-nums">
                        0{i + 1}.
                      </span>
                      <span>{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {result.personalizedTip && (
            <div className="rounded-lg bg-slate-50 dark:bg-[#050a18] border border-slate-200 dark:border-[#1a2b4f] px-4 py-3 text-xs text-slate-700 dark:text-slate-300">
              <strong className="font-semibold text-cyan-700 dark:text-cyan-300">Personalized safety habit:</strong>{' '}
              {result.personalizedTip}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
