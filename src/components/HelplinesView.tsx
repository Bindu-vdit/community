import { useMemo, useState } from 'react';
import { Check, Copy, ExternalLink, PhoneCall, Search } from 'lucide-react';
import { HELPLINES, type HelplineItem } from '../data/securityData';
import type { Translations } from '../i18n/translations';

interface HelplinesViewProps {
  t: Translations;
}

const CATEGORY_LABELS: Record<'all' | HelplineItem['category'], string> = {
  all: 'All Services',
  cyber: 'Cyber Crime',
  banking: 'Banking & UPI',
  emergency: 'Emergency',
  women_child: 'Women & Child',
  telecom: 'Telecom & SIM',
};

export function HelplinesView({ t }: HelplinesViewProps) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'all' | HelplineItem['category']>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return HELPLINES.filter((item) => {
      if (category !== 'all' && item.category !== category) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.number.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q)
      );
    });
  }, [query, category]);

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1600);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
          {t.helplinesTool.title}
        </h1>
        <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-400 max-w-2xl">
          {t.helplinesTool.subtitle}
        </p>
      </header>

      {/* Golden Hour Callout */}
      <section className="rounded-xl border border-red-200 dark:border-red-900/70 bg-red-50/70 dark:bg-red-950/30 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div className="space-y-1.5 max-w-2xl">
          <h2 className="text-base font-semibold text-red-900 dark:text-red-200">
            {t.helplinesTool.goldenHourTitle}
          </h2>
          <p className="text-sm text-red-800/90 dark:text-red-300 leading-relaxed">
            {t.helplinesTool.goldenHourDesc}
          </p>
        </div>
        <a
          href="tel:1930"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-red-700 hover:bg-red-800 px-5 py-3 text-sm font-semibold text-white transition-colors whitespace-nowrap shrink-0"
        >
          <PhoneCall className="h-4 w-4" aria-hidden="true" />
          <span className="font-mono tabular-nums">{t.common.emergencyCall}</span>
        </a>
      </section>

      {/* Filters */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search
            className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.helplinesTool.searchPlaceholder}
            className="w-full rounded-lg border border-slate-300 dark:border-[#24365c] bg-white dark:bg-[#0b1325] pl-10 pr-4 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(Object.keys(CATEGORY_LABELS) as ('all' | HelplineItem['category'])[]).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                category === cat
                  ? 'border-blue-700 bg-blue-700 text-white dark:border-blue-500 dark:bg-blue-600'
                  : 'border-slate-200 dark:border-[#1a2847] bg-white dark:bg-[#0b1325] text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-[#152342]'
              }`}
            >
              {CATEGORY_LABELS[cat]}
            </button>
          ))}
        </div>
      </div>

      {/* Directory List */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((item) => {
          const isNumeric = /^\d[\d-]*$/.test(item.number);
          return (
            <article
              key={item.id}
              className="rounded-xl border border-slate-200 dark:border-[#1a2847] bg-white dark:bg-[#0b1325] p-6 flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {CATEGORY_LABELS[item.category]}
                  <span aria-hidden="true" className="mx-2">·</span>
                  {item.hours}
                </div>
                <div>
                  <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100 leading-snug">
                    {item.name}
                  </h3>
                  <div className="mt-2 font-mono text-xl font-semibold tabular-nums text-blue-700 dark:text-blue-400 break-all">
                    {item.number}
                  </div>
                  {item.secondary && (
                    <div className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400 mt-0.5">
                      Alternate: {item.secondary}
                    </div>
                  )}
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-slate-100 dark:border-[#1a2847]">
                {isNumeric && (
                  <a
                    href={`tel:${item.number}`}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 px-3.5 py-2 text-xs font-medium hover:opacity-90 whitespace-nowrap"
                  >
                    <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
                    {t.helplinesTool.dialNow}
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => handleCopy(item.id, item.number)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-[#24365c] px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-[#152342] cursor-pointer whitespace-nowrap"
                >
                  {copiedId === item.id ? (
                    <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  {copiedId === item.id ? t.common.copied : t.common.copy}
                </button>
                {item.url && (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1 text-xs font-medium text-blue-700 dark:text-blue-400 hover:underline ml-auto whitespace-nowrap"
                  >
                    {t.common.openPortal}
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
