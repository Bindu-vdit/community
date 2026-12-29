import { useState } from 'react';
import { AWARENESS_MODULES } from '../data/securityData';
import type { Translations } from '../i18n/translations';

interface AwarenessViewProps {
  t: Translations;
}

export function AwarenessView({ t }: AwarenessViewProps) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', ...Array.from(new Set(AWARENESS_MODULES.map((m) => m.category)))];
  const visibleModules =
    selectedCategory === 'All'
      ? AWARENESS_MODULES
      : AWARENESS_MODULES.filter((m) => m.category === selectedCategory);

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
          {t.awarenessTool.title}
        </h1>
        <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-400 max-w-2xl">
          {t.awarenessTool.subtitle}
        </p>
      </header>

      <div className="flex flex-wrap gap-1.5">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
              selectedCategory === cat
                ? 'border-blue-700 bg-blue-700 text-white dark:border-blue-500 dark:bg-blue-600'
                : 'border-slate-200 dark:border-[#1a2847] bg-white dark:bg-[#0b1325] text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-[#152342]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {visibleModules.map((mod) => (
          <article
            key={mod.id}
            className="rounded-xl border border-slate-200 dark:border-[#1a2847] bg-white dark:bg-[#0b1325] overflow-hidden flex flex-col"
          >
            {mod.image && (
              <div className="h-44 w-full bg-slate-100 dark:bg-[#111c36] overflow-hidden">
                <img
                  src={mod.image}
                  alt={mod.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <div className="p-6 flex-1 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {mod.category}
                  <span aria-hidden="true" className="mx-2">·</span>
                  {mod.readTime}
                </div>
                <div className="space-y-2">
                  <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100 leading-snug">
                    {mod.title}
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {mod.summary}
                  </p>
                </div>

                <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-[#1a2847]">
                  <h3 className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    {t.awarenessTool.keyHabits}
                  </h3>
                  <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {mod.keyPoints.map((pt, i) => (
                      <li key={i} className="flex gap-2">
                        <span className="font-mono text-xs text-slate-400 mt-0.5 tabular-nums">
                          {i + 1}.
                        </span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-slate-100 dark:border-[#1a2847]">
                <div className="rounded-lg bg-red-50/70 dark:bg-red-950/25 p-3.5 space-y-1">
                  <div className="text-[11px] font-semibold text-red-700 dark:text-red-400">
                    {t.awarenessTool.warningExample}
                  </div>
                  <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                    {mod.warningExample}
                  </p>
                </div>
                <div className="rounded-lg bg-emerald-50/70 dark:bg-emerald-950/25 p-3.5 space-y-1">
                  <div className="text-[11px] font-semibold text-emerald-800 dark:text-emerald-400">
                    {t.awarenessTool.safeAction}
                  </div>
                  <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                    {mod.safeAction}
                  </p>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
