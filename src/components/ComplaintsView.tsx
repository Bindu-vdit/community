import { useMemo, useState } from 'react';
import { Check, Copy, Download, ExternalLink, Printer, Trash2 } from 'lucide-react';
import { FRAUD_REASONS } from '../data/securityData';
import type { Translations } from '../i18n/translations';
import type { ComplaintDraft, UserProfile } from '../types';

interface ComplaintsViewProps {
  t: Translations;
  drafts: ComplaintDraft[];
  userProfile?: UserProfile;
  onSaveDraft: (draft: ComplaintDraft) => void;
  onDeleteDraft: (id: string) => void;
}

export function ComplaintsView({
  t,
  drafts,
  userProfile,
  onSaveDraft,
  onDeleteDraft,
}: ComplaintsViewProps) {
  const [activeTab, setActiveTab] = useState<'reasons' | 'draft' | 'saved'>('reasons');
  const [categoryFilter, setCategoryFilter] = useState('All');

  const [fraudCategoryId, setFraudCategoryId] = useState(FRAUD_REASONS[0].id);
  const [fullName, setFullName] = useState(userProfile?.fullName || '');
  const [phone, setPhone] = useState(userProfile?.phone || '');
  const [incidentDate, setIncidentDate] = useState('');
  const [amountLost, setAmountLost] = useState('');
  const [platform, setPlatform] = useState('UPI / Bank App');
  const [suspectContact, setSuspectContact] = useState('');
  const [transactionRef, setTransactionRef] = useState('');
  const [description, setDescription] = useState('');
  const [copied, setCopied] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);

  const categories = ['All', ...Array.from(new Set(FRAUD_REASONS.map((r) => r.category)))];
  const visibleReasons =
    categoryFilter === 'All'
      ? FRAUD_REASONS
      : FRAUD_REASONS.filter((r) => r.category === categoryFilter);

  const selectedReason = useMemo(
    () => FRAUD_REASONS.find((r) => r.id === fraudCategoryId) || FRAUD_REASONS[0],
    [fraudCategoryId]
  );

  const preparedText = useMemo(() => {
    const lines = [
      'CYBER FRAUD COMPLAINT SUMMARY',
      'Prepared for submission at https://cybercrime.gov.in / Helpline 1930',
      '------------------------------------------------------------',
      `Fraud Category: ${selectedReason.title} (${selectedReason.category})`,
      `Complainant Name: ${fullName || '[Your Full Name]'}`,
      `Contact Phone: ${phone || '[Your Phone Number]'}`,
      `Date & Approximate Time of Incident: ${incidentDate || '[Date / Time]'}`,
      `Platform / Channel: ${platform || '[App / SMS / Website]'}`,
      `Amount Lost (INR): ${amountLost ? `₹${amountLost}` : '₹0 / Not Applicable'}`,
      `UTR / Transaction Reference: ${transactionRef || '[12-digit UTR / Ref ID]'}`,
      `Suspect Phone / UPI ID / URL: ${suspectContact || '[Suspect Details]'}`,
      '',
      'Incident Description:',
      description || '[Describe step-by-step how the incident occurred, what message/call you received, and what action followed.]',
      '',
      'Supporting Evidence Checklist:',
      ...selectedReason.evidenceNeeded.map((e, i) => `  ${i + 1}. ${e}`),
    ];
    return lines.join('\n');
  }, [
    selectedReason,
    fullName,
    phone,
    incidentDate,
    platform,
    amountLost,
    transactionRef,
    suspectContact,
    description,
  ]);

  const handleUseReason = (id: string) => {
    setFraudCategoryId(id);
    setActiveTab('draft');
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(preparedText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore
    }
  };

  const handleDownload = () => {
    const blob = new Blob([preparedText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cyber-shield-complaint-${fraudCategoryId}.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const draft: ComplaintDraft = {
      id: `${Date.now()}`,
      fraudCategoryId,
      fraudTitle: selectedReason.title,
      fullName: fullName.trim() || 'Unnamed Complainant',
      phone: phone.trim(),
      incidentDate,
      amountLost: amountLost.trim(),
      platform: platform.trim(),
      suspectContact: suspectContact.trim(),
      transactionRef: transactionRef.trim(),
      description: description.trim(),
      createdAt: new Date().toISOString(),
    };
    onSaveDraft(draft);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  return (
    <div className="space-y-8">
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
            {t.complaintsTool.title}
          </h1>
          <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-400 max-w-2xl">
            {t.complaintsTool.subtitle}
          </p>
        </div>
        <a
          href="https://cybercrime.gov.in"
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-[#24365c] bg-white dark:bg-[#0b1325] px-4 py-2 text-xs font-medium text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-[#152342] whitespace-nowrap shrink-0"
        >
          cybercrime.gov.in
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </header>

      {/* Tabs */}
      <div className="inline-flex flex-wrap gap-1 p-1 rounded-lg bg-slate-100 dark:bg-[#111c36]">
        {[
          { id: 'reasons' as const, label: t.complaintsTool.reasonsTab },
          { id: 'draft' as const, label: t.complaintsTool.draftTab },
          { id: 'saved' as const, label: `${t.complaintsTool.savedTab} (${drafts.length})` },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === tab.id
                ? 'bg-white dark:bg-[#0b1325] text-slate-900 dark:text-slate-100 shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'reasons' && (
        <div className="space-y-5">
          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                  categoryFilter === cat
                    ? 'border-blue-700 bg-blue-700 text-white dark:border-blue-500 dark:bg-blue-600'
                    : 'border-slate-200 dark:border-[#1a2847] bg-white dark:bg-[#0b1325] text-slate-700 dark:text-slate-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {visibleReasons.map((reason) => (
              <article
                key={reason.id}
                className="rounded-xl border border-slate-200 dark:border-[#1a2847] bg-white dark:bg-[#0b1325] p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3 text-xs">
                    <span className="font-medium text-slate-500 dark:text-slate-400">
                      {reason.category}
                    </span>
                    <span
                      className={`font-semibold ${
                        reason.severity === 'Critical'
                          ? 'text-red-700 dark:text-red-400'
                          : 'text-amber-700 dark:text-amber-400'
                      }`}
                    >
                      {reason.severity} priority
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                      {reason.title}
                    </h2>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {reason.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-slate-100 dark:border-[#1a2847] text-xs">
                    <div className="space-y-1.5">
                      <div className="font-semibold text-slate-800 dark:text-slate-200">
                        {t.complaintsTool.evidenceLabel}
                      </div>
                      <ul className="space-y-1 text-slate-600 dark:text-slate-400">
                        {reason.evidenceNeeded.map((e, idx) => (
                          <li key={idx}>• {e}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="space-y-1.5">
                      <div className="font-semibold text-slate-800 dark:text-slate-200">
                        {t.complaintsTool.stepsLabel}
                      </div>
                      <ul className="space-y-1 text-slate-600 dark:text-slate-400">
                        {reason.immediateSteps.map((s, idx) => (
                          <li key={idx}>• {s}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleUseReason(reason.id)}
                  className="self-start rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 px-4 py-2 text-xs font-medium hover:opacity-90 cursor-pointer whitespace-nowrap"
                >
                  {t.complaintsTool.buildDraftBtn}
                </button>
              </article>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'draft' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <form
            onSubmit={handleSave}
            className="lg:col-span-6 rounded-xl border border-slate-200 dark:border-[#1a2847] bg-white dark:bg-[#0b1325] p-6 space-y-4"
          >
            <div className="space-y-1.5">
              <label htmlFor="c-reason" className="block text-sm font-medium text-slate-800 dark:text-slate-200">
                Fraud Category
              </label>
              <select
                id="c-reason"
                value={fraudCategoryId}
                onChange={(e) => setFraudCategoryId(e.target.value)}
                className="w-full rounded-lg border border-slate-300 dark:border-[#24365c] bg-slate-50 dark:bg-[#060c1a] px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100"
              >
                {FRAUD_REASONS.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="c-name" className="block text-sm font-medium text-slate-800 dark:text-slate-200">
                  Full Name
                </label>
                <input
                  id="c-name"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 dark:border-[#24365c] bg-slate-50 dark:bg-[#060c1a] px-3.5 py-2 text-sm text-slate-900 dark:text-slate-100"
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="c-phone" className="block text-sm font-medium text-slate-800 dark:text-slate-200">
                  Phone Number
                </label>
                <input
                  id="c-phone"
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 dark:border-[#24365c] bg-slate-50 dark:bg-[#060c1a] px-3.5 py-2 text-sm font-mono text-slate-900 dark:text-slate-100"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="c-date" className="block text-sm font-medium text-slate-800 dark:text-slate-200">
                  Incident Date
                </label>
                <input
                  id="c-date"
                  type="date"
                  value={incidentDate}
                  onChange={(e) => setIncidentDate(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 dark:border-[#24365c] bg-slate-50 dark:bg-[#060c1a] px-3.5 py-2 text-sm text-slate-900 dark:text-slate-100"
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="c-amt" className="block text-sm font-medium text-slate-800 dark:text-slate-200">
                  Amount Lost (₹)
                </label>
                <input
                  id="c-amt"
                  type="text"
                  inputMode="decimal"
                  value={amountLost}
                  onChange={(e) => setAmountLost(e.target.value)}
                  placeholder="e.g. 25000"
                  className="w-full rounded-lg border border-slate-300 dark:border-[#24365c] bg-slate-50 dark:bg-[#060c1a] px-3.5 py-2 text-sm font-mono text-slate-900 dark:text-slate-100"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="c-platform" className="block text-sm font-medium text-slate-800 dark:text-slate-200">
                  Platform / App
                </label>
                <input
                  id="c-platform"
                  type="text"
                  value={platform}
                  onChange={(e) => setPlatform(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 dark:border-[#24365c] bg-slate-50 dark:bg-[#060c1a] px-3.5 py-2 text-sm text-slate-900 dark:text-slate-100"
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="c-utr" className="block text-sm font-medium text-slate-800 dark:text-slate-200">
                  UTR / Transaction ID
                </label>
                <input
                  id="c-utr"
                  type="text"
                  value={transactionRef}
                  onChange={(e) => setTransactionRef(e.target.value)}
                  placeholder="12-digit reference"
                  className="w-full rounded-lg border border-slate-300 dark:border-[#24365c] bg-slate-50 dark:bg-[#060c1a] px-3.5 py-2 text-sm font-mono text-slate-900 dark:text-slate-100"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="c-suspect" className="block text-sm font-medium text-slate-800 dark:text-slate-200">
                Suspect Phone / UPI ID / Link
              </label>
              <input
                id="c-suspect"
                type="text"
                value={suspectContact}
                onChange={(e) => setSuspectContact(e.target.value)}
                placeholder="e.g. fraudster@ybl or +91 98..."
                className="w-full rounded-lg border border-slate-300 dark:border-[#24365c] bg-slate-50 dark:bg-[#060c1a] px-3.5 py-2 text-sm font-mono text-slate-900 dark:text-slate-100"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="c-desc" className="block text-sm font-medium text-slate-800 dark:text-slate-200">
                What happened?
              </label>
              <textarea
                id="c-desc"
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe the sequence of calls, messages, links, and transactions..."
                className="w-full rounded-lg border border-slate-300 dark:border-[#24365c] bg-slate-50 dark:bg-[#060c1a] p-3 text-sm text-slate-900 dark:text-slate-100 leading-relaxed"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="submit"
                className="rounded-lg bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 px-5 py-2.5 text-sm font-medium text-white cursor-pointer whitespace-nowrap"
              >
                {t.complaintsTool.saveDraftBtn}
              </button>
              {savedNotice && (
                <span className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                  Saved to local drafts.
                </span>
              )}
            </div>
          </form>

          <section className="lg:col-span-6 rounded-xl border border-slate-200 dark:border-[#1a2847] bg-white dark:bg-[#0b1325] overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 dark:border-[#1a2847] flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                {t.complaintsTool.draftHeading}
              </h2>
              <div className="flex items-center gap-2 no-print">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-[#24365c] px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-[#152342] cursor-pointer"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied ? t.common.copied : t.common.copy}
                </button>
                <button
                  type="button"
                  onClick={handleDownload}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-[#24365c] px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-[#152342] cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" />
                  {t.common.download}
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-[#24365c] px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-[#152342] cursor-pointer"
                >
                  <Printer className="h-3.5 w-3.5" />
                  {t.common.print}
                </button>
              </div>
            </div>
            <pre className="p-6 text-xs font-mono text-slate-800 dark:text-slate-200 whitespace-pre-wrap leading-relaxed bg-slate-50 dark:bg-[#060c1a]/70 overflow-x-auto">
              {preparedText}
            </pre>
          </section>
        </div>
      )}

      {activeTab === 'saved' && (
        <section className="rounded-xl border border-slate-200 dark:border-[#1a2847] bg-white dark:bg-[#0b1325] overflow-hidden">
          {drafts.length === 0 ? (
            <div className="p-10 text-center text-sm text-slate-500 dark:text-slate-400">
              {t.complaintsTool.noDrafts}
            </div>
          ) : (
            <ul className="divide-y divide-slate-100 dark:divide-[#16223e]">
              {drafts.map((d) => (
                <li key={d.id} className="p-6 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="space-y-1.5 min-w-0">
                    <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {new Date(d.createdAt).toLocaleDateString()}
                      {d.amountLost && (
                        <>
                          <span aria-hidden="true" className="mx-2">·</span>
                          <span className="font-mono tabular-nums">₹{d.amountLost}</span>
                        </>
                      )}
                      {d.transactionRef && (
                        <>
                          <span aria-hidden="true" className="mx-2">·</span>
                          <span className="font-mono">UTR {d.transactionRef}</span>
                        </>
                      )}
                    </div>
                    <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                      {d.fraudTitle}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2">
                      {d.description || 'No incident narrative provided.'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onDeleteDraft(d.id)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-[#24365c] px-3 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-red-700 hover:border-red-300 dark:hover:text-red-400 cursor-pointer shrink-0"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    {t.common.delete}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
    </div>
  );
}
