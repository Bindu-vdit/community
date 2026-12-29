import { useState } from 'react';
import { CheckCircle2, RotateCcw, ShieldAlert } from 'lucide-react';
import { GUIDE_OTP_IMAGE, OTP_SCENARIOS } from '../data/securityData';
import type { Translations } from '../i18n/translations';

interface OtpSafetyViewProps {
  t: Translations;
}

const OTP_RULES = [
  {
    title: 'Never read an OTP aloud on any phone call',
    detail: 'Banks, UPI apps, police officers, and courier helplines never ask for OTPs to verify identity or stop fraud.',
  },
  {
    title: 'Read the full SMS before entering the code',
    detail: 'Check whether the text says “debit”, “login”, “card activation”, or “device binding” — never rely on a caller’s summary.',
  },
  {
    title: 'Protect your WhatsApp & Telegram registration code',
    detail: 'A friend whose account is hacked may message claiming they sent a 6-digit code by mistake. Never forward it.',
  },
  {
    title: 'Never allow SMS forwarding or screen sharing',
    detail: 'Attackers hijack OTPs using malicious APKs, SMS forwarders, or remote apps like AnyDesk and QuickSupport.',
  },
  {
    title: 'Enable Two-Step Verification & SIM Lock',
    detail: 'Add an app PIN on WhatsApp and a carrier SIM PIN so a stolen phone or duplicate SIM cannot be abused immediately.',
  },
];

export function OtpSafetyView({ t }: OtpSafetyViewProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answered, setAnswered] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const scenario = OTP_SCENARIOS[currentIdx];

  const handleAnswer = (choseSafe: boolean) => {
    if (answered !== null) return;
    setAnswered(choseSafe);
    if (choseSafe === scenario.isSafeToShare) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 < OTP_SCENARIOS.length) {
      setCurrentIdx((i) => i + 1);
      setAnswered(null);
    } else {
      setFinished(true);
    }
  };

  const restart = () => {
    setCurrentIdx(0);
    setAnswered(null);
    setScore(0);
    setFinished(false);
  };

  const isCorrect = answered !== null && answered === scenario.isSafeToShare;

  return (
    <div className="space-y-8">
      <header className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-8 space-y-2">
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
            {t.otpTool.title}
          </h1>
          <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-400 max-w-2xl">
            {t.otpTool.subtitle}
          </p>
        </div>
        <div className="lg:col-span-4 rounded-xl overflow-hidden border border-slate-200 dark:border-[#1a2847] h-36 bg-slate-100 dark:bg-[#111c36]">
          <img
            src={GUIDE_OTP_IMAGE}
            alt="Brushed steel padlock next to smartphone symbolizing OTP and login security"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Golden Rules */}
        <section className="lg:col-span-6 rounded-xl border border-slate-200 dark:border-[#1a2847] bg-white dark:bg-[#0b1325] overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200 dark:border-[#1a2847]">
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              {t.otpTool.rulesHeading}
            </h2>
          </div>
          <ol className="divide-y divide-slate-100 dark:divide-[#16223e]">
            {OTP_RULES.map((rule, idx) => (
              <li key={rule.title} className="px-6 py-4 flex gap-3.5">
                <span className="font-mono text-xs font-semibold text-blue-700 dark:text-blue-400 mt-0.5 tabular-nums">
                  0{idx + 1}
                </span>
                <div className="space-y-1">
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {rule.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {rule.detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Interactive Scenario Practice */}
        <section className="lg:col-span-6 rounded-xl border border-slate-200 dark:border-[#1a2847] bg-white dark:bg-[#0b1325] p-6 space-y-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                {t.otpTool.quizHeading}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {t.otpTool.quizSubtitle}
              </p>
            </div>
            <span className="font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400 shrink-0">
              {finished ? OTP_SCENARIOS.length : currentIdx + 1} / {OTP_SCENARIOS.length}
            </span>
          </div>

          {finished ? (
            <div className="rounded-lg border border-slate-200 dark:border-[#1a2847] bg-slate-50 dark:bg-[#060c1a] p-6 text-center space-y-4">
              <div className="text-3xl font-semibold font-mono tabular-nums text-slate-900 dark:text-slate-100">
                {score} / {OTP_SCENARIOS.length}
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400 max-w-sm mx-auto">
                {score === OTP_SCENARIOS.length
                  ? 'Excellent instincts — you recognized every OTP trap and safe delivery check.'
                  : 'Review the golden rules on the left and retry any time to stay sharp against phone scams.'}
              </p>
              <button
                type="button"
                onClick={restart}
                className="inline-flex items-center gap-2 rounded-lg bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 px-4 py-2.5 text-sm font-medium text-white cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                {t.otpTool.restartQuiz}
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="rounded-lg bg-slate-50 dark:bg-[#060c1a] border border-slate-200 dark:border-[#1a2847] p-5 space-y-2">
                <p className="text-sm text-slate-900 dark:text-slate-100 leading-relaxed">
                  {scenario.situation}
                </p>
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 pt-1">
                  {scenario.question}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  disabled={answered !== null}
                  onClick={() => handleAnswer(true)}
                  className="rounded-lg border border-slate-300 dark:border-[#24365c] px-4 py-3 text-sm font-medium text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-[#152342] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  {t.otpTool.safeShareBtn}
                </button>
                <button
                  type="button"
                  disabled={answered !== null}
                  onClick={() => handleAnswer(false)}
                  className="rounded-lg border border-red-300 dark:border-red-800 px-4 py-3 text-sm font-medium text-red-700 dark:text-red-300 hover:bg-red-50 dark:hover:bg-red-950/30 disabled:opacity-60 transition-colors cursor-pointer"
                >
                  {t.otpTool.neverShareBtn}
                </button>
              </div>

              {answered !== null && (
                <div
                  className={`rounded-lg border p-4 space-y-2 ${
                    isCorrect
                      ? 'border-emerald-200 bg-emerald-50/70 dark:border-emerald-900 dark:bg-emerald-950/30'
                      : 'border-amber-200 bg-amber-50/70 dark:border-amber-900 dark:bg-amber-950/30'
                  }`}
                >
                  <div
                    className={`flex items-center gap-2 text-xs font-semibold ${
                      isCorrect
                        ? 'text-emerald-800 dark:text-emerald-300'
                        : 'text-amber-800 dark:text-amber-300'
                    }`}
                  >
                    {isCorrect ? (
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <ShieldAlert className="h-4 w-4" aria-hidden="true" />
                    )}
                    {isCorrect ? t.otpTool.correctLabel : t.otpTool.incorrectLabel}
                  </div>
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {scenario.explanation}
                  </p>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={handleNext}
                      className="rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 px-4 py-2 text-xs font-medium hover:opacity-90 cursor-pointer"
                    >
                      {currentIdx + 1 < OTP_SCENARIOS.length
                        ? t.otpTool.nextScenario
                        : 'View Score'}
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
