import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Link2,
  MessageSquareText,
  Phone,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { analyzeMessage, analyzeUrl } from '../utils/analyzers';
import { runAiSecurityAnalysis } from '../utils/aiClient';
import type { Translations } from '../i18n/translations';
import type {
  AiAnalysisResult,
  MessageAnalysisResult,
  RiskLevel,
  UrlAnalysisResult,
} from '../types';
import { AiAnalysisPanel } from './AiAnalysisPanel';
import { FindingStatusLabel, RiskBanner } from './RiskBanner';

interface UrlMessageAnalyzerViewProps {
  t: Translations;
  initialUrl?: string;
  initialMode?: 'url' | 'message';
  onScanSaved: (
    type: 'url' | 'message',
    target: string,
    score: number,
    risk: RiskLevel
  ) => void;
}

const SAMPLE_URLS = [
  { label: 'Phishing KYC link', value: 'http://sbi-kyc-update.verify-login.xyz/pan-check' },
  { label: 'APK drop link', value: 'https://bit.ly/3x-echallan-app/challan_update.apk' },
  { label: 'Official portal', value: 'https://cybercrime.gov.in' },
  { label: 'IP login page', value: 'http://185.220.101.42/hdfc-secure-login' },
];

const SAMPLE_MESSAGES: {
  label: string;
  channel: MessageAnalysisResult['channel'];
  text: string;
}[] = [
  {
    label: 'Bank KYC SMS',
    channel: 'sms',
    text: 'URGENT: Dear customer, your SBI account will be blocked tonight due to pending PAN KYC update. Click immediately http://sbi-kyc-update.verify-login.xyz/pan or call customer care 9876543210.',
  },
  {
    label: 'Digital Arrest Call',
    channel: 'call_transcript',
    text: 'This is CBI narcotics officer calling. An illegal FedEx parcel with your Aadhaar is seized. Do not disconnect the video call and do not tell anyone. Transfer money to a safe account for verification to avoid arrest warrant.',
  },
  {
    label: 'Wedding Invite APK',
    channel: 'whatsapp',
    text: 'Namaste! You are warmly invited to Rohit & Sneha wedding. Please download and install Wedding_Invitation_Card.apk to view venue map and photos.',
  },
  {
    label: 'Part-Time Job Trap',
    channel: 'whatsapp',
    text: 'Congratulations! You are selected for work from home part-time job earning 5000 daily. Just like YouTube videos and join Telegram task group immediately.',
  },
];

function looksLikeStandaloneUrl(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed || /\s/.test(trimmed)) return false;
  return /^(https?:\/\/|www\.|[a-z0-9-]+(\.[a-z0-9-]+)+(\/.*)?$)/i.test(trimmed);
}

export function UrlMessageAnalyzerView({
  t,
  initialUrl,
  initialMode = 'url',
  onScanSaved,
}: UrlMessageAnalyzerViewProps) {
  const [mode, setMode] = useState<'url' | 'message'>(initialUrl ? 'url' : initialMode);

  // URL state
  const [urlInput, setUrlInput] = useState(initialUrl || '');
  const [urlResult, setUrlResult] = useState<UrlAnalysisResult | null>(() =>
    initialUrl && initialUrl.trim() ? analyzeUrl(initialUrl) : null
  );

  // Message state
  const [channel, setChannel] = useState<MessageAnalysisResult['channel']>('sms');
  const [messageInput, setMessageInput] = useState('');
  const [messageResult, setMessageResult] = useState<MessageAnalysisResult | null>(null);

  // Shared UI & AI state
  const [savedToast, setSavedToast] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [aiResult, setAiResult] = useState<AiAnalysisResult | null>(null);

  useEffect(() => {
    if (initialUrl && initialUrl.trim()) {
      setMode('url');
      setUrlInput(initialUrl);
      const res = analyzeUrl(initialUrl);
      setUrlResult(res);
      setAiResult(null);
      setAiError(null);
      onScanSaved('url', res.hostname, res.score, res.risk);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialUrl]);

  // Live URL analysis
  useEffect(() => {
    if (mode !== 'url') return;
    const trimmed = urlInput.trim();
    if (!trimmed) {
      setUrlResult(null);
      return;
    }
    const timer = window.setTimeout(() => {
      setUrlResult(analyzeUrl(trimmed));
    }, 120);
    return () => window.clearTimeout(timer);
  }, [urlInput, mode]);

  // Live Message analysis
  useEffect(() => {
    if (mode !== 'message') return;
    const trimmed = messageInput.trim();
    if (!trimmed) {
      setMessageResult(null);
      return;
    }
    const timer = window.setTimeout(() => {
      setMessageResult(analyzeMessage(trimmed, channel));
    }, 120);
    return () => window.clearTimeout(timer);
  }, [messageInput, channel, mode]);

  const showSavedFeedback = () => {
    setSavedToast(true);
    window.setTimeout(() => setSavedToast(false), 1800);
  };

  const switchMode = (next: 'url' | 'message') => {
    if (next === mode) return;
    setMode(next);
    setAiResult(null);
    setAiError(null);
  };

  const runUrlCheck = (input: string) => {
    if (!input.trim()) return;
    const res = analyzeUrl(input);
    setUrlResult(res);
    onScanSaved('url', res.hostname, res.score, res.risk);
    showSavedFeedback();
  };

  const runMessageCheck = (msg: string, ch: MessageAnalysisResult['channel']) => {
    if (!msg.trim()) return;
    const res = analyzeMessage(msg, ch);
    setMessageResult(res);
    onScanSaved('message', `${ch.toUpperCase()}: ${msg.slice(0, 36)}`, res.score, res.risk);
    showSavedFeedback();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'url') {
      runUrlCheck(urlInput);
    } else {
      runMessageCheck(messageInput, channel);
    }
  };

  const handleClear = () => {
    if (mode === 'url') {
      setUrlInput('');
      setUrlResult(null);
    } else {
      setMessageInput('');
      setMessageResult(null);
    }
    setAiResult(null);
    setAiError(null);
  };

  const handleAiAnalyze = async () => {
    const content = mode === 'url' ? urlInput.trim() : messageInput.trim();
    if (!content || aiLoading) return;
    setAiLoading(true);
    setAiError(null);
    setAiResult(null);
    try {
      const res = await runAiSecurityAnalysis(
        mode === 'url'
          ? { type: 'url', content }
          : { type: 'message', content, channel }
      );
      setAiResult(res);
    } catch (err) {
      setAiError(err instanceof Error ? err.message : 'Unable to reach AI analysis service.');
    } finally {
      setAiLoading(false);
    }
  };

  const inspectExtractedUrl = (url: string) => {
    setMode('url');
    setUrlInput(url);
    setAiResult(null);
    setAiError(null);
    runUrlCheck(url);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentContent = mode === 'url' ? urlInput.trim() : messageInput.trim();
  const suggestSwitchToMessage =
    mode === 'url' && urlInput.trim().length > 18 && !looksLikeStandaloneUrl(urlInput);
  const suggestSwitchToUrl =
    mode === 'message' && looksLikeStandaloneUrl(messageInput);

  const channels: { id: MessageAnalysisResult['channel']; label: string }[] = [
    { id: 'sms', label: t.messageTool.channelSms },
    { id: 'whatsapp', label: t.messageTool.channelWhatsapp },
    { id: 'email', label: t.messageTool.channelEmail },
    { id: 'call_transcript', label: t.messageTool.channelCall },
  ];

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
          URL &amp; Message Analyzer
        </h1>
        <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-400 max-w-2xl">
          Inspect suspicious website links, SMS texts, WhatsApp forwards, emails, or call scripts in one unified scanner. Instant checks stay local; optional AI Deep Check explains phishing tactics passively without ever opening risky links.
        </p>
      </header>

      <section className="rounded-xl border border-slate-200 dark:border-[#1e2f57] bg-white dark:bg-[#091022]/90 backdrop-blur-md p-6 space-y-5">
        {/* Unified Mode Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-[#182747]">
          <div
            className="inline-flex p-1 rounded-lg bg-slate-100 dark:bg-[#101c38]"
            role="tablist"
            aria-label="Analyzer input mode"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'url'}
              onClick={() => switchMode('url')}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                mode === 'url'
                  ? 'bg-white dark:bg-[#081023] text-cyan-800 dark:text-cyan-300 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              <Link2 className="h-4 w-4" aria-hidden="true" />
              Website URL
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'message'}
              onClick={() => switchMode('message')}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                mode === 'message'
                  ? 'bg-white dark:bg-[#081023] text-cyan-800 dark:text-cyan-300 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              <MessageSquareText className="h-4 w-4" aria-hidden="true" />
              Message / Scam Text
            </button>
          </div>

          <span className="text-xs text-slate-500 dark:text-slate-400">
            {savedToast ? 'Saved to history' : 'Updates live as you type'}
          </span>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'url' ? (
            <div className="space-y-2">
              <label
                htmlFor="unified-url-input"
                className="block text-sm font-medium text-slate-800 dark:text-slate-200"
              >
                {t.urlTool.inputLabel}
              </label>
              <div className="relative">
                <Link2
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  id="unified-url-input"
                  type="text"
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  placeholder={t.urlTool.placeholder}
                  className="w-full rounded-lg border border-slate-300 dark:border-[#243863] bg-slate-50 dark:bg-[#050a18] pl-10 pr-4 py-2.5 text-sm font-mono text-slate-900 dark:text-slate-100 placeholder:text-slate-400"
                />
              </div>
              {suggestSwitchToMessage && (
                <p className="text-xs text-cyan-700 dark:text-cyan-300">
                  This looks like a full message rather than a single link.{' '}
                  <button
                    type="button"
                    onClick={() => {
                      setMessageInput(urlInput);
                      switchMode('message');
                    }}
                    className="font-semibold underline underline-offset-2 cursor-pointer"
                  >
                    Switch to Message mode
                  </button>
                </p>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              <div className="space-y-2">
                <span className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                  {t.messageTool.channelLabel}
                </span>
                <div className="inline-flex flex-wrap gap-1 p-1 rounded-lg bg-slate-100 dark:bg-[#101c38]">
                  {channels.map((ch) => (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => setChannel(ch.id)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                        channel === ch.id
                          ? 'bg-white dark:bg-[#081023] text-slate-900 dark:text-slate-100 shadow-xs'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                      }`}
                    >
                      {ch.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="unified-msg-textarea"
                  className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                >
                  {t.messageTool.inputLabel}
                </label>
                <textarea
                  id="unified-msg-textarea"
                  rows={5}
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  placeholder={t.messageTool.placeholder}
                  className="w-full rounded-lg border border-slate-300 dark:border-[#243863] bg-slate-50 dark:bg-[#050a18] p-3.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 leading-relaxed"
                />
                {suggestSwitchToUrl && (
                  <p className="text-xs text-cyan-700 dark:text-cyan-300">
                    This looks like a standalone website link.{' '}
                    <button
                      type="button"
                      onClick={() => {
                        setUrlInput(messageInput.trim());
                        switchMode('url');
                      }}
                      className="font-semibold underline underline-offset-2 cursor-pointer"
                    >
                      Switch to URL mode
                    </button>
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Samples + Actions */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400 mr-1">
                {t.common.trySample}:
              </span>
              {mode === 'url'
                ? SAMPLE_URLS.map((sample) => (
                    <button
                      key={sample.label}
                      type="button"
                      onClick={() => {
                        setUrlInput(sample.value);
                        runUrlCheck(sample.value);
                      }}
                      className="rounded-md bg-slate-100 dark:bg-[#13203d] hover:bg-slate-200 dark:hover:bg-[#1b2d54] px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {sample.label}
                    </button>
                  ))
                : SAMPLE_MESSAGES.map((s) => (
                    <button
                      key={s.label}
                      type="button"
                      onClick={() => {
                        setChannel(s.channel);
                        setMessageInput(s.text);
                        runMessageCheck(s.text, s.channel);
                      }}
                      className="rounded-md bg-slate-100 dark:bg-[#13203d] hover:bg-slate-200 dark:hover:bg-[#1b2d54] px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {s.label}
                    </button>
                  ))}
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-lg bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 px-5 py-2.5 text-sm font-medium text-white transition-colors whitespace-nowrap cursor-pointer"
              >
                {mode === 'url' ? t.urlTool.analyzeBtn : t.messageTool.analyzeBtn}
              </button>
              <button
                type="button"
                disabled={!currentContent || aiLoading}
                onClick={() => void handleAiAnalyze()}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 px-4 py-2.5 text-sm font-medium text-white transition-colors whitespace-nowrap cursor-pointer disabled:cursor-not-allowed"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                {aiLoading ? 'Analyzing...' : 'AI Deep Check'}
              </button>
              <button
                type="button"
                onClick={handleClear}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 dark:border-[#243863] px-3.5 py-2.5 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-[#152342] transition-colors cursor-pointer"
                aria-label={t.common.clear}
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </form>
      </section>

      {/* URL Results */}
      {mode === 'url' &&
        (!urlResult ? (
          <div className="rounded-xl border border-dashed border-slate-300 dark:border-[#243863] p-10 text-center text-sm text-slate-500 dark:text-slate-400">
            {t.urlTool.emptyHint}
          </div>
        ) : (
          <div className="space-y-6">
            <RiskBanner
              risk={urlResult.risk}
              score={urlResult.score}
              title={urlResult.hostname}
              summary={urlResult.summary}
              t={t}
            />

            <AiAnalysisPanel loading={aiLoading} error={aiError} result={aiResult} />

            <div className="grid grid-cols-1 md:grid-cols-3 border border-slate-200 dark:border-[#1e2f57] rounded-xl bg-white dark:bg-[#091022]/90 divide-y md:divide-y-0 md:divide-x divide-slate-200 dark:divide-[#1a2847] overflow-hidden">
              <div className="p-5">
                <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {t.urlTool.protocolLabel}
                </div>
                <div className="mt-1.5 font-mono text-sm font-medium text-slate-900 dark:text-slate-100">
                  {urlResult.protocol}
                </div>
              </div>
              <div className="p-5">
                <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {t.urlTool.domainLabel}
                </div>
                <div className="mt-1.5 font-mono text-sm font-medium text-slate-900 dark:text-slate-100 break-all">
                  {urlResult.hostname}
                </div>
              </div>
              <div className="p-5">
                <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {t.urlTool.pathLabel}
                </div>
                <div className="mt-1.5 font-mono text-sm font-medium text-slate-900 dark:text-slate-100 break-all">
                  {urlResult.pathname}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <section className="lg:col-span-8 rounded-xl border border-slate-200 dark:border-[#1e2f57] bg-white dark:bg-[#091022]/90 overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-200 dark:border-[#1a2847]">
                  <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                    {t.common.findings}
                  </h2>
                </div>
                <ul className="divide-y divide-slate-100 dark:divide-[#16223e]">
                  {urlResult.findings.map((f) => (
                    <li
                      key={f.id}
                      className="px-6 py-4 flex flex-col sm:flex-row sm:items-start justify-between gap-3"
                    >
                      <div className="space-y-1 min-w-0">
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

              <section className="lg:col-span-4 rounded-xl border border-slate-200 dark:border-[#1e2f57] bg-white dark:bg-[#091022]/90 p-6 space-y-4">
                <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  {t.common.recommendations}
                </h2>
                <ul className="space-y-3 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {urlResult.recommendations.map((rec, i) => (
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
        ))}

      {/* Message Results */}
      {mode === 'message' && messageResult && (
        <div className="space-y-6">
          <RiskBanner
            risk={messageResult.risk}
            score={messageResult.score}
            title={
              messageResult.indicators.length > 0
                ? `${messageResult.indicators.length} scam signal category(ies) matched`
                : 'No strong phishing signals matched'
            }
            summary={messageResult.summary}
            t={t}
          />

          <AiAnalysisPanel loading={aiLoading} error={aiError} result={aiResult} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-8 space-y-6">
              <section className="rounded-xl border border-slate-200 dark:border-[#1e2f57] bg-white dark:bg-[#091022]/90 overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-200 dark:border-[#1a2847]">
                  <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                    {t.messageTool.indicatorsHeading}
                  </h2>
                </div>
                {messageResult.indicators.length === 0 ? (
                  <p className="p-6 text-sm text-slate-600 dark:text-slate-400">
                    {t.messageTool.noIndicators}
                  </p>
                ) : (
                  <ul className="divide-y divide-slate-100 dark:divide-[#16223e]">
                    {messageResult.indicators.map((ind) => (
                      <li key={ind.category} className="p-6 space-y-2">
                        <div className="flex items-center justify-between gap-3">
                          <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                            {ind.category}
                          </h3>
                          <span
                            className={`text-xs font-semibold whitespace-nowrap ${
                              ind.severity === 'fail'
                                ? 'text-red-700 dark:text-red-400'
                                : 'text-amber-700 dark:text-amber-400'
                            }`}
                          >
                            {ind.severity === 'fail' ? 'Critical signal' : 'Warning cue'}
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                          {ind.explanation}
                        </p>
                        <div className="text-xs text-slate-500 dark:text-slate-400 pt-1">
                          Matched phrases:{' '}
                          <span className="font-mono text-slate-800 dark:text-slate-200">
                            {ind.matches.join(' · ')}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </section>

              {messageResult.extractedUrls.length > 0 && (
                <section className="rounded-xl border border-slate-200 dark:border-[#1e2f57] bg-white dark:bg-[#091022]/90 overflow-hidden">
                  <div className="px-6 py-4 border-b border-slate-200 dark:border-[#1a2847]">
                    <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                      {t.messageTool.extractedUrlsHeading}
                    </h2>
                  </div>
                  <ul className="divide-y divide-slate-100 dark:divide-[#16223e]">
                    {messageResult.extractedUrls.map((u) => (
                      <li
                        key={u.url}
                        className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <div className="font-mono text-xs text-slate-900 dark:text-slate-100 truncate">
                            {u.url}
                          </div>
                          <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
                            {u.hostname} · Score {u.score}/100
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => inspectExtractedUrl(u.url)}
                          className="inline-flex items-center gap-1 text-xs font-medium text-cyan-700 dark:text-cyan-400 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          Inspect URL
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>

            <div className="lg:col-span-4 space-y-6">
              {messageResult.extractedPhones.length > 0 && (
                <section className="rounded-xl border border-slate-200 dark:border-[#1e2f57] bg-white dark:bg-[#091022]/90 p-6 space-y-3">
                  <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {t.messageTool.extractedPhonesHeading}
                  </h2>
                  <ul className="space-y-2">
                    {messageResult.extractedPhones.map((ph) => (
                      <li
                        key={ph}
                        className="flex items-center gap-2 text-sm font-mono tabular-nums text-slate-700 dark:text-slate-300"
                      >
                        <Phone className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                        {ph}
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              <section className="rounded-xl border border-slate-200 dark:border-[#1e2f57] bg-white dark:bg-[#091022]/90 p-6 space-y-4">
                <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  {t.common.recommendations}
                </h2>
                <ul className="space-y-3 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {messageResult.recommendations.map((rec, i) => (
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
        </div>
      )}
    </div>
  );
}
