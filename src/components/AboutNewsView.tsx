import { useState } from 'react';
import { Award, CheckCircle2, Mail, Newspaper, RotateCcw, Send, ShieldCheck, XCircle } from 'lucide-react';
import { SECURITY_CHALLENGE_QUESTIONS, SECURITY_NEWS } from '../data/securityData';

export function AboutNewsView() {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [answeredCount, setAnsweredCount] = useState(0);
  const [quizDone, setQuizDone] = useState(false);

  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactError, setContactError] = useState('');
  const [contactSent, setContactSent] = useState(false);

  const currentQuestion = SECURITY_CHALLENGE_QUESTIONS[questionIndex];

  const handleSelectOption = (idx: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(idx);
    setAnsweredCount((c) => c + 1);
    if (idx === currentQuestion.correctIndex) {
      setCorrectCount((c) => c + 1);
    }
  };

  const handleNextQuestion = () => {
    if (questionIndex + 1 >= SECURITY_CHALLENGE_QUESTIONS.length) {
      setQuizDone(true);
    } else {
      setQuestionIndex((i) => i + 1);
      setSelectedOption(null);
    }
  };

  const handleRestartQuiz = () => {
    setQuestionIndex(0);
    setSelectedOption(null);
    setCorrectCount(0);
    setAnsweredCount(0);
    setQuizDone(false);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (contactName.trim().length < 2) {
      setContactError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail.trim())) {
      setContactError('Please enter a valid email address.');
      return;
    }
    if (contactMessage.trim().length < 10) {
      setContactError('Please write a message of at least 10 characters.');
      return;
    }
    setContactError('');
    setContactSent(true);
    setContactName('');
    setContactEmail('');
    setContactMessage('');
  };

  return (
    <div className="space-y-10">
      <header className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
          Updates, Security Quiz &amp; About Cyber Shield
        </h1>
        <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-400 max-w-2xl">
          Stay informed with curated cybersecurity best-practice briefs, test your instincts with the multi-topic challenge, and learn how this platform protects your privacy.
        </p>
      </header>

      {/* Curated News & Advisories */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Newspaper className="h-5 w-5 text-cyan-600 dark:text-cyan-400" aria-hidden="true" />
          <div>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
              Cybersecurity Advisories &amp; Updates
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Curated educational summaries covering common consumer threat patterns.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {SECURITY_NEWS.map((item) => (
            <article
              key={item.id}
              className="rounded-xl border border-slate-200 dark:border-[#1e2f57] bg-white dark:bg-[#091022]/90 backdrop-blur-md p-6 flex flex-col justify-between gap-4 hover:border-cyan-500/40 transition-colors"
            >
              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-medium text-cyan-700 dark:text-cyan-300">
                    {item.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{item.date}</span>
                </div>
                <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100 leading-snug">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {item.summary}
                </p>
              </div>
              <p className="text-xs text-slate-700 dark:text-slate-300 pt-3 border-t border-slate-100 dark:border-[#162342]">
                <strong className="font-semibold">Recommended action:</strong> {item.action}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Interactive Security Challenge Quiz */}
      <section className="rounded-xl border border-slate-200 dark:border-[#1e2f57] bg-white dark:bg-[#091022]/90 backdrop-blur-md p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <Award className="h-5 w-5 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
            <div>
              <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
                Cybersecurity Challenge Quiz
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {SECURITY_CHALLENGE_QUESTIONS.length} questions across phishing, ransomware, passwords, network hygiene, and privacy.
              </p>
            </div>
          </div>
          <span className="font-mono text-xs tabular-nums font-semibold text-cyan-700 dark:text-cyan-300">
            Score: {correctCount} / {answeredCount}
          </span>
        </div>

        {quizDone ? (
          <div className="rounded-xl border border-cyan-500/25 bg-slate-50 dark:bg-[#050a18] p-8 text-center space-y-4">
            <div className="text-4xl font-semibold font-mono tabular-nums text-slate-900 dark:text-cyan-300">
              {correctCount} / {SECURITY_CHALLENGE_QUESTIONS.length}
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto">
              {correctCount === SECURITY_CHALLENGE_QUESTIONS.length
                ? 'Excellent work — you spotted every single threat pattern cleanly.'
                : correctCount >= 4
                ? 'Strong digital safety instincts. Review the remaining tools to close the final gaps.'
                : 'Good warm-up! Visit the Awareness Center to strengthen each defense skill.'}
            </p>
            <button
              type="button"
              onClick={handleRestartQuiz}
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 px-5 py-2.5 text-sm font-medium text-white cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Retake Challenge
            </button>
          </div>
        ) : (
          <div className="space-y-5">
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <span className="font-medium text-indigo-700 dark:text-indigo-300">
                Topic: {currentQuestion.topic}
              </span>
              <span className="font-mono tabular-nums">
                Question {questionIndex + 1} of {SECURITY_CHALLENGE_QUESTIONS.length}
              </span>
            </div>

            <h3 className="text-base sm:text-lg font-medium text-slate-900 dark:text-slate-100 leading-snug">
              {currentQuestion.question}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {currentQuestion.options.map((opt, idx) => {
                const isSelected = selectedOption === idx;
                const isCorrect = idx === currentQuestion.correctIndex;
                let style =
                  'border-slate-200 dark:border-[#243863] bg-slate-50 dark:bg-[#050a18] hover:border-cyan-500/60 text-slate-800 dark:text-slate-200';
                if (selectedOption !== null) {
                  if (isCorrect) {
                    style =
                      'border-emerald-500/70 bg-emerald-50 dark:bg-emerald-950/35 text-emerald-900 dark:text-emerald-200';
                  } else if (isSelected) {
                    style =
                      'border-red-500/70 bg-red-50 dark:bg-red-950/35 text-red-900 dark:text-red-200';
                  } else {
                    style =
                      'border-slate-200 dark:border-[#1a294a] bg-slate-50/50 dark:bg-[#050a18]/60 text-slate-500 dark:text-slate-500';
                  }
                }
                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={selectedOption !== null}
                    onClick={() => handleSelectOption(idx)}
                    className={`rounded-lg border p-4 text-left text-sm font-medium transition-colors flex items-start justify-between gap-2 ${style} ${
                      selectedOption === null ? 'cursor-pointer' : 'cursor-default'
                    }`}
                  >
                    <span>{opt}</span>
                    {selectedOption !== null && isCorrect && (
                      <CheckCircle2 className="h-4.5 w-4.5 text-emerald-500 shrink-0 mt-0.5" aria-hidden="true" />
                    )}
                    {selectedOption !== null && isSelected && !isCorrect && (
                      <XCircle className="h-4.5 w-4.5 text-red-500 shrink-0 mt-0.5" aria-hidden="true" />
                    )}
                  </button>
                );
              })}
            </div>

            {selectedOption !== null && (
              <div className="rounded-lg border border-slate-200 dark:border-[#22355e] bg-slate-50 dark:bg-[#070e20] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {currentQuestion.explanation}
                </p>
                <button
                  type="button"
                  onClick={handleNextQuestion}
                  className="rounded-lg bg-cyan-500 hover:bg-cyan-400 px-4 py-2 text-xs font-semibold text-slate-950 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {questionIndex + 1 >= SECURITY_CHALLENGE_QUESTIONS.length ? 'View Score' : 'Next Question'}
                </button>
              </div>
            )}
          </div>
        )}
      </section>

      {/* About & Contact */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section className="lg:col-span-6 rounded-xl border border-slate-200 dark:border-[#1e2f57] bg-white dark:bg-[#091022]/90 backdrop-blur-md p-6 space-y-4">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-cyan-600 dark:text-cyan-400" aria-hidden="true" />
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              About Cyber Shield
            </h2>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Cyber Shield is a privacy-first digital safety and cybersecurity learning suite designed to help students, families, and everyday internet users verify suspicious links, understand phishing tactics, audit app permissions, and respond calmly to online fraud.
          </p>
          <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
            <li>Local-first analyzers evaluate URLs, messages, payments, and passwords right inside your browser.</li>
            <li>Optional AI Deep Analysis calls our server-side endpoint to explain phishing cues without ever visiting risky links.</li>
            <li>Monitoring streams, sample attack flow maps, and demo accounts are clearly labeled so simulated telemetry is never mistaken for real threats.</li>
          </ul>
        </section>

        <section className="lg:col-span-6 rounded-xl border border-slate-200 dark:border-[#1e2f57] bg-white dark:bg-[#091022]/90 backdrop-blur-md p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Mail className="h-5 w-5 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              Contact Project Team
            </h2>
          </div>

          {contactSent ? (
            <div className="rounded-lg border border-emerald-500/30 bg-emerald-50 dark:bg-emerald-950/30 p-5 space-y-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-emerald-800 dark:text-emerald-300">
                <CheckCircle2 className="h-4.5 w-4.5" aria-hidden="true" />
                Message received (local demo confirmation)
              </div>
              <p className="text-xs text-emerald-700 dark:text-emerald-300/90 leading-relaxed">
                Thank you for reaching out. For real cybercrime emergencies, please always dial 1930 or file directly at cybercrime.gov.in.
              </p>
              <button
                type="button"
                onClick={() => setContactSent(false)}
                className="text-xs font-medium text-emerald-800 dark:text-emerald-200 underline underline-offset-4 cursor-pointer"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleContactSubmit} className="space-y-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label htmlFor="contact-name" className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="Full name"
                    className="w-full rounded-lg border border-slate-300 dark:border-[#243863] bg-slate-50 dark:bg-[#050a18] px-3 py-2 text-sm text-slate-900 dark:text-slate-100"
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="contact-email" className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-lg border border-slate-300 dark:border-[#243863] bg-slate-50 dark:bg-[#050a18] px-3 py-2 text-sm text-slate-900 dark:text-slate-100"
                  />
                </div>
              </div>
              <div className="space-y-1">
                <label htmlFor="contact-msg" className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                  Message
                </label>
                <textarea
                  id="contact-msg"
                  rows={3}
                  value={contactMessage}
                  onChange={(e) => setContactMessage(e.target.value)}
                  placeholder="Share questions, suggestions, or educational collaboration notes..."
                  className="w-full rounded-lg border border-slate-300 dark:border-[#243863] bg-slate-50 dark:bg-[#050a18] p-3 text-sm text-slate-900 dark:text-slate-100"
                />
              </div>
              {contactError && (
                <p className="text-xs font-medium text-red-700 dark:text-red-400">{contactError}</p>
              )}
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 px-4 py-2 text-sm font-medium text-white transition-colors cursor-pointer"
              >
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
                Send Message
              </button>
            </form>
          )}
        </section>
      </div>
    </div>
  );
}
