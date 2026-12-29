import { useEffect, useState } from 'react';
import { CheckSquare } from 'lucide-react';
import { GUIDE_UPI_IMAGE } from '../data/securityData';
import { analyzePayment } from '../utils/analyzers';
import type { Translations } from '../i18n/translations';
import type { PaymentAnalysisResult, PaymentCheckInput, PaymentMethod } from '../types';
import { FindingStatusLabel, RiskBanner } from './RiskBanner';

interface PaymentSafetyViewProps {
  t: Translations;
  onScanSaved: (target: string, score: number, risk: PaymentAnalysisResult['risk']) => void;
}

const DEFAULT_INPUT: PaymentCheckInput = {
  method: 'upi',
  direction: 'pay',
  amount: '',
  payeeIdentifier: '',
  askedForPinOrOtp: false,
  callerOnLine: false,
  urgencyOrThreat: false,
  remoteAppInstalled: false,
  verifiedMerchant: false,
  viaUnknownLink: false,
};

export function PaymentSafetyView({ t, onScanSaved }: PaymentSafetyViewProps) {
  const [form, setForm] = useState<PaymentCheckInput>(DEFAULT_INPUT);
  const [result, setResult] = useState<PaymentAnalysisResult | null>(() =>
    analyzePayment(DEFAULT_INPUT)
  );

  // Real-time live evaluation on every transaction toggle or field edit
  useEffect(() => {
    setResult(analyzePayment(form));
  }, [form]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = analyzePayment(form);
    setResult(res);
    onScanSaved(
      `${form.method.toUpperCase()} ${form.direction}${form.amount ? ` ₹${form.amount}` : ''}`,
      res.score,
      res.risk
    );
  };

  const methods: { id: PaymentMethod; label: string }[] = [
    { id: 'upi', label: 'UPI' },
    { id: 'qr', label: 'QR Code' },
    { id: 'card', label: 'Debit / Credit Card' },
    { id: 'netbanking', label: 'Net Banking' },
    { id: 'bank_transfer', label: 'NEFT / IMPS' },
  ];

  const flagOptions: { key: keyof PaymentCheckInput; label: string; hint: string }[] = [
    {
      key: 'askedForPinOrOtp',
      label: 'Someone asked me to enter PIN, scan QR, or share OTP',
      hint: 'Critical red flag if expecting a refund or incoming payment.',
    },
    {
      key: 'callerOnLine',
      label: 'I am currently on a call with the requester or “support agent”',
      hint: 'Genuine customer support never guides banking PIN entry live.',
    },
    {
      key: 'urgencyOrThreat',
      label: 'There is urgency, account block warning, or arrest threat',
      hint: 'High-pressure deadlines prevent calm verification.',
    },
    {
      key: 'remoteAppInstalled',
      label: 'AnyDesk, TeamViewer, or QuickSupport is installed',
      hint: 'Screen-sharing lets attackers view balances and OTPs.',
    },
    {
      key: 'viaUnknownLink',
      label: 'I reached this payment screen via an SMS / WhatsApp link',
      hint: 'Unverified links often mimic official checkout pages.',
    },
    {
      key: 'verifiedMerchant',
      label: 'I independently verified this merchant or payee name',
      hint: 'Confirmed via official app, physical counter, or known family contact.',
    },
  ];

  return (
    <div className="space-y-8">
      <header className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-8 space-y-2">
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
            {t.paymentTool.title}
          </h1>
          <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-400 max-w-2xl">
            {t.paymentTool.subtitle}
          </p>
        </div>
        <div className="lg:col-span-4 rounded-xl overflow-hidden border border-slate-200 dark:border-[#1a2847] h-36 bg-slate-100 dark:bg-[#111c36]">
          <img
            src={GUIDE_UPI_IMAGE}
            alt="Smartphone and payment card illustrating safe transaction habits"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
      </header>

      <form
        onSubmit={handleSubmit}
        className="rounded-xl border border-slate-200 dark:border-[#1a2847] bg-white dark:bg-[#0b1325] p-6 space-y-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <span className="block text-sm font-medium text-slate-800 dark:text-slate-200">
              {t.paymentTool.methodLabel}
            </span>
            <div className="flex flex-wrap gap-1.5">
              {methods.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setForm((f) => ({ ...f, method: m.id }))}
                  className={`px-3 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                    form.method === m.id
                      ? 'border-blue-700 bg-blue-700 text-white dark:border-blue-500 dark:bg-blue-600'
                      : 'border-slate-200 dark:border-[#24365c] text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-[#152342]'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <span className="block text-sm font-medium text-slate-800 dark:text-slate-200">
              {t.paymentTool.directionLabel}
            </span>
            <div className="inline-flex flex-wrap gap-1 p-1 rounded-lg bg-slate-100 dark:bg-[#111c36]">
              <button
                type="button"
                onClick={() => setForm((f) => ({ ...f, direction: 'pay' }))}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  form.direction === 'pay'
                    ? 'bg-white dark:bg-[#0b1325] text-slate-900 dark:text-slate-100 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                {t.paymentTool.directionPay}
              </button>
              <button
                type="button"
                onClick={() => setForm((f) => ({ ...f, direction: 'receive' }))}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  form.direction === 'receive'
                    ? 'bg-white dark:bg-[#0b1325] text-slate-900 dark:text-slate-100 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                {t.paymentTool.directionReceive}
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label htmlFor="pay-amount" className="block text-sm font-medium text-slate-800 dark:text-slate-200">
              {t.paymentTool.amountLabel}
            </label>
            <input
              id="pay-amount"
              type="text"
              inputMode="decimal"
              value={form.amount}
              onChange={(e) => setForm((f) => ({ ...f, amount: e.target.value }))}
              placeholder="e.g. 12500"
              className="w-full rounded-lg border border-slate-300 dark:border-[#24365c] bg-slate-50 dark:bg-[#060c1a] px-3.5 py-2.5 text-sm font-mono tabular-nums text-slate-900 dark:text-slate-100"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="pay-payee" className="block text-sm font-medium text-slate-800 dark:text-slate-200">
              {t.paymentTool.payeeLabel}
            </label>
            <input
              id="pay-payee"
              type="text"
              value={form.payeeIdentifier}
              onChange={(e) => setForm((f) => ({ ...f, payeeIdentifier: e.target.value }))}
              placeholder="e.g. storename@okaxis or https://..."
              className="w-full rounded-lg border border-slate-300 dark:border-[#24365c] bg-slate-50 dark:bg-[#060c1a] px-3.5 py-2.5 text-sm font-mono text-slate-900 dark:text-slate-100"
            />
          </div>
        </div>

        <div className="space-y-3">
          <span className="block text-sm font-medium text-slate-800 dark:text-slate-200">
            {t.paymentTool.flagsHeading}
          </span>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {flagOptions.map((opt) => {
              const checked = Boolean(form[opt.key]);
              return (
                <label
                  key={opt.key}
                  className={`flex items-start gap-3 rounded-lg border p-3.5 cursor-pointer transition-colors ${
                    checked
                      ? 'border-blue-600 bg-blue-50/70 dark:border-blue-500 dark:bg-blue-950/35'
                      : 'border-slate-200 dark:border-[#1a2847] hover:bg-slate-50 dark:hover:bg-[#111c36]/60'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, [opt.key]: e.target.checked }))
                    }
                    className="mt-1 h-4 w-4 rounded accent-blue-700 shrink-0"
                  />
                  <div>
                    <div className="text-sm font-medium text-slate-900 dark:text-slate-100 leading-snug">
                      {opt.label}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {opt.hint}
                    </div>
                  </div>
                </label>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="submit"
            className="rounded-lg bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 px-5 py-2.5 text-sm font-medium text-white transition-colors cursor-pointer whitespace-nowrap"
          >
            {t.paymentTool.analyzeBtn}
          </button>
          <button
            type="button"
            onClick={() => {
              const trap: PaymentCheckInput = {
                method: 'qr',
                direction: 'receive',
                amount: '15000',
                payeeIdentifier: 'quickrefund-care@ybl',
                askedForPinOrOtp: true,
                callerOnLine: true,
                urgencyOrThreat: true,
                remoteAppInstalled: false,
                verifiedMerchant: false,
                viaUnknownLink: false,
              };
              setForm(trap);
              const res = analyzePayment(trap);
              setResult(res);
              onScanSaved('QR receive ₹15000', res.score, res.risk);
            }}
            className="rounded-lg bg-slate-100 dark:bg-[#111c36] hover:bg-slate-200 dark:hover:bg-[#1c2e57] px-3.5 py-2.5 text-xs font-medium text-slate-700 dark:text-slate-200 cursor-pointer whitespace-nowrap"
          >
            {t.common.trySample}: Refund QR Trap
          </button>
        </div>
      </form>

      {result && (
        <div className="space-y-6">
          <RiskBanner
            risk={result.risk}
            score={result.score}
            title={result.verdict}
            summary={result.summary}
            t={t}
          />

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
                {t.paymentTool.checklistHeading}
              </h2>
              <ul className="space-y-3 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {result.checklist.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <CheckSquare className="h-4 w-4 text-blue-700 dark:text-blue-400 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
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
