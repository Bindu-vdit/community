import { useMemo, useState } from 'react';
import { CheckCircle2, Star } from 'lucide-react';
import { LANGUAGE_OPTIONS } from '../data/securityData';
import type { Translations } from '../i18n/translations';
import type { FeedbackCategory, FeedbackEntry, LanguageCode } from '../types';

interface FeedbackViewProps {
  t: Translations;
  currentLang: LanguageCode;
  entries: FeedbackEntry[];
  onSubmitFeedback: (entry: FeedbackEntry) => void;
}

const CATEGORY_LABELS: Record<FeedbackCategory, string> = {
  usability: 'UI & Ease of Use',
  accuracy: 'Analyzer Accuracy',
  language: 'Language / Translation',
  feature: 'Feature Request',
  bug: 'Bug Report',
};

export function FeedbackView({
  t,
  currentLang,
  entries,
  onSubmitFeedback,
}: FeedbackViewProps) {
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [category, setCategory] = useState<FeedbackCategory>('usability');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const stats = useMemo(() => {
    if (entries.length === 0) return { avg: '—', distribution: [5, 4, 3, 2, 1].map((s) => ({ star: s, count: 0, pct: 0 })) };
    const sum = entries.reduce((acc, e) => acc + e.rating, 0);
    const avg = (sum / entries.length).toFixed(1);
    const distribution = [5, 4, 3, 2, 1].map((star) => {
      const count = entries.filter((e) => e.rating === star).length;
      return { star, count, pct: Math.round((count / entries.length) * 100) };
    });
    return { avg, distribution };
  }, [entries]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) {
      setError('Please write a brief feedback message before submitting.');
      return;
    }
    setError('');
    const entry: FeedbackEntry = {
      id: `${Date.now()}`,
      name: name.trim() || 'Anonymous User',
      email: email.trim(),
      rating,
      category,
      languageUsed: currentLang,
      message: message.trim(),
      createdAt: new Date().toISOString(),
    };
    onSubmitFeedback(entry);
    setName('');
    setEmail('');
    setMessage('');
    setRating(5);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3500);
  };

  const langLabel = (code: LanguageCode) =>
    LANGUAGE_OPTIONS.find((l) => l.code === code)?.name || code;

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
          {t.feedbackTool.title}
        </h1>
        <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-400 max-w-2xl">
          {t.feedbackTool.subtitle}
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Feedback Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 rounded-xl border border-slate-200 dark:border-[#1a2847] bg-white dark:bg-[#0b1325] p-6 space-y-5"
        >
          <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            {t.feedbackTool.formHeading}
          </h2>

          {/* Star Rating */}
          <div className="space-y-2">
            <span className="block text-sm font-medium text-slate-800 dark:text-slate-200">
              {t.feedbackTool.ratingLabel}
            </span>
            <div className="flex items-center gap-1.5" role="radiogroup" aria-label="Star rating">
              {[1, 2, 3, 4, 5].map((star) => {
                const active = star <= (hoverRating || rating);
                return (
                  <button
                    key={star}
                    type="button"
                    role="radio"
                    aria-checked={rating === star}
                    aria-label={`${star} star${star > 1 ? 's' : ''}`}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    onClick={() => setRating(star)}
                    className="p-1.5 rounded-md hover:bg-slate-100 dark:hover:bg-[#152342] transition-colors cursor-pointer"
                  >
                    <Star
                      className={`h-6 w-6 transition-colors ${
                        active
                          ? 'fill-amber-400 text-amber-500'
                          : 'text-slate-300 dark:text-slate-600'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
              <span className="ml-2 text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                {rating} / 5
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="fb-cat" className="block text-sm font-medium text-slate-800 dark:text-slate-200">
                {t.feedbackTool.categoryLabel}
              </label>
              <select
                id="fb-cat"
                value={category}
                onChange={(e) => setCategory(e.target.value as FeedbackCategory)}
                className="w-full rounded-lg border border-slate-300 dark:border-[#24365c] bg-slate-50 dark:bg-[#060c1a] px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100"
              >
                {(Object.keys(CATEGORY_LABELS) as FeedbackCategory[]).map((cat) => (
                  <option key={cat} value={cat}>
                    {CATEGORY_LABELS[cat]}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1.5">
              <label htmlFor="fb-name" className="block text-sm font-medium text-slate-800 dark:text-slate-200">
                {t.feedbackTool.nameLabel}
              </label>
              <input
                id="fb-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Optional"
                className="w-full rounded-lg border border-slate-300 dark:border-[#24365c] bg-slate-50 dark:bg-[#060c1a] px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="fb-email" className="block text-sm font-medium text-slate-800 dark:text-slate-200">
              {t.feedbackTool.emailLabel}
            </label>
            <input
              id="fb-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              className="w-full rounded-lg border border-slate-300 dark:border-[#24365c] bg-slate-50 dark:bg-[#060c1a] px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="fb-msg" className="block text-sm font-medium text-slate-800 dark:text-slate-200">
              {t.feedbackTool.messageLabel}
            </label>
            <textarea
              id="fb-msg"
              rows={4}
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (error) setError('');
              }}
              placeholder={t.feedbackTool.messagePlaceholder}
              className="w-full rounded-lg border border-slate-300 dark:border-[#24365c] bg-slate-50 dark:bg-[#060c1a] p-3.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 leading-relaxed"
            />
            {error && (
              <p className="text-xs font-medium text-red-700 dark:text-red-400">{error}</p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              className="rounded-lg bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 px-5 py-2.5 text-sm font-medium text-white transition-colors cursor-pointer whitespace-nowrap"
            >
              {t.feedbackTool.submitBtn}
            </button>
            {submitted && (
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                {t.feedbackTool.thankYou}
              </span>
            )}
          </div>
        </form>

        {/* Rating Summary */}
        <section className="lg:col-span-5 rounded-xl border border-slate-200 dark:border-[#1a2847] bg-white dark:bg-[#0b1325] p-6 space-y-6">
          <div className="grid grid-cols-2 divide-x divide-slate-200 dark:divide-[#1a2847]">
            <div className="pr-4">
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {t.feedbackTool.avgRating}
              </div>
              <div className="mt-1.5 text-3xl font-semibold font-mono tabular-nums text-slate-900 dark:text-slate-100">
                {stats.avg}
              </div>
            </div>
            <div className="pl-5">
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {t.feedbackTool.totalFeedback}
              </div>
              <div className="mt-1.5 text-3xl font-semibold font-mono tabular-nums text-slate-900 dark:text-slate-100">
                {entries.length}
              </div>
            </div>
          </div>

          <div className="space-y-2.5 pt-4 border-t border-slate-100 dark:border-[#1a2847]">
            {stats.distribution.map((row) => (
              <div key={row.star} className="flex items-center gap-3 text-xs">
                <span className="w-10 font-mono tabular-nums text-slate-600 dark:text-slate-400 shrink-0">
                  {row.star} ★
                </span>
                <div className="flex-1 h-2 rounded-full bg-slate-100 dark:bg-[#111c36] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-amber-400 transition-all duration-300"
                    style={{ width: `${row.pct}%` }}
                  />
                </div>
                <span className="w-8 text-right font-mono tabular-nums text-slate-500 dark:text-slate-400 shrink-0">
                  {row.count}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Feedback Entries */}
      <section className="rounded-xl border border-slate-200 dark:border-[#1a2847] bg-white dark:bg-[#0b1325] overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 dark:border-[#1a2847]">
          <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            {t.feedbackTool.listHeading}
          </h2>
        </div>

        {entries.length === 0 ? (
          <div className="p-10 text-center text-sm text-slate-500 dark:text-slate-400">
            {t.feedbackTool.noFeedback}
          </div>
        ) : (
          <ul className="divide-y divide-slate-100 dark:divide-[#16223e]">
            {entries.map((item) => (
              <li key={item.id} className="p-6 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-x-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-semibold text-slate-900 dark:text-slate-100">
                      {item.name}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{CATEGORY_LABELS[item.category]}</span>
                    <span aria-hidden="true">·</span>
                    <span>{langLabel(item.languageUsed)}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">
                      {new Date(item.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="text-xs font-mono font-semibold text-amber-600 dark:text-amber-400 tabular-nums">
                    {'★'.repeat(item.rating)}
                    <span className="text-slate-300 dark:text-slate-700">
                      {'★'.repeat(5 - item.rating)}
                    </span>
                  </div>
                </div>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed max-w-3xl">
                  {item.message}
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
