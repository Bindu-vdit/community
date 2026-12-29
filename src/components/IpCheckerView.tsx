import { useEffect, useState } from 'react';
import { Globe2, Loader2, RotateCcw, Search } from 'lucide-react';
import { analyzeIpAddress, fetchPublicIpInfo } from '../utils/ipAnalyzer';
import type { Translations } from '../i18n/translations';
import type { IpAnalysisResult, IpGeoLookup } from '../types';
import { FindingStatusLabel, RiskBanner } from './RiskBanner';

interface IpCheckerViewProps {
  t: Translations;
  initialIp?: string;
  onScanSaved: (target: string, score: number, risk: IpAnalysisResult['risk']) => void;
}

const SAMPLE_IPS = [
  { label: 'Google DNS', value: '8.8.8.8' },
  { label: 'Cloudflare DNS', value: '1.1.1.1' },
  { label: 'Private LAN', value: '192.168.1.1' },
  { label: 'Loopback', value: '127.0.0.1' },
  { label: 'Sample Test-Net', value: '203.0.113.42' },
  { label: 'IPv6 DNS', value: '2001:4860:4860::8888' },
];

export function IpCheckerView({ t, initialIp, onScanSaved }: IpCheckerViewProps) {
  const [ipInput, setIpInput] = useState(initialIp || '');
  const [result, setResult] = useState<IpAnalysisResult | null>(() =>
    initialIp?.trim() ? analyzeIpAddress(initialIp) : null
  );
  const [geo, setGeo] = useState<IpGeoLookup | null>(null);
  const [geoLoading, setGeoLoading] = useState(false);
  const [geoError, setGeoError] = useState('');

  useEffect(() => {
    if (initialIp?.trim()) {
      setIpInput(initialIp);
      setResult(analyzeIpAddress(initialIp));
      setGeo(null);
      setGeoError('');
    }
  }, [initialIp]);

  // Real-time validation & classification as user types
  useEffect(() => {
    if (!ipInput.trim()) {
      setResult(null);
      setGeo(null);
      setGeoError('');
      return;
    }
    const timer = window.setTimeout(() => {
      setResult(analyzeIpAddress(ipInput));
    }, 100);
    return () => window.clearTimeout(timer);
  }, [ipInput]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ipInput.trim()) return;
    const res = analyzeIpAddress(ipInput);
    setResult(res);
    setGeo(null);
    setGeoError('');
    if (res.valid) {
      onScanSaved(`IP ${res.input}`, res.score, res.risk);
    }
    if (res.valid && res.isPublic) {
      setGeoLoading(true);
      const lookup = await fetchPublicIpInfo(res.input);
      setGeoLoading(false);
      if (lookup) {
        setGeo(lookup);
      } else {
        setGeoError('Public geolocation lookup was unavailable or blocked. Local range analysis above remains complete.');
      }
    }
  };

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
          IP Address Security Checker
        </h1>
        <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-400 max-w-2xl">
          Inspect any IPv4 or IPv6 address safely with RFC range classification and optional approximate public geolocation lookup. No devices or ports are ever scanned.
        </p>
      </header>

      <section className="rounded-xl border border-slate-200 dark:border-[#1a2847] bg-white dark:bg-[#0b1325]/92 backdrop-blur-sm p-6 space-y-5">
        <form onSubmit={handleSubmit} className="space-y-4">
          <label
            htmlFor="ip-checker-input"
            className="block text-sm font-medium text-slate-800 dark:text-slate-200"
          >
            IPv4 or IPv6 address
          </label>
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search
                className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="ip-checker-input"
                type="text"
                value={ipInput}
                onChange={(e) => {
                  setIpInput(e.target.value);
                  setGeo(null);
                  setGeoError('');
                }}
                placeholder="e.g. 8.8.8.8 or 203.0.113.42"
                className="w-full rounded-lg border border-slate-300 dark:border-[#24365c] bg-slate-50 dark:bg-[#060c1a] pl-10 pr-4 py-2.5 text-sm font-mono text-slate-900 dark:text-slate-100 placeholder:text-slate-400"
              />
            </div>
            <div className="flex gap-2">
              <button
                type="submit"
                disabled={geoLoading}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 disabled:opacity-60 px-5 py-2.5 text-sm font-medium text-white transition-colors cursor-pointer whitespace-nowrap"
              >
                {geoLoading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                Check & Lookup
              </button>
              <button
                type="button"
                onClick={() => {
                  setIpInput('');
                  setResult(null);
                  setGeo(null);
                  setGeoError('');
                }}
                className="inline-flex items-center justify-center rounded-lg border border-slate-300 dark:border-[#24365c] px-3.5 py-2.5 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-[#152342] cursor-pointer"
                aria-label={t.common.clear}
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </form>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {t.common.trySample}:
            </span>
            {SAMPLE_IPS.map((sample) => (
              <button
                key={sample.label}
                type="button"
                onClick={() => {
                  setIpInput(sample.value);
                  setGeo(null);
                  setGeoError('');
                }}
                className="rounded-md bg-slate-100 dark:bg-[#13203d] hover:bg-slate-200 dark:hover:bg-[#1b2d54] px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 cursor-pointer whitespace-nowrap"
              >
                {sample.label}
              </button>
            ))}
          </div>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            IP geolocation is approximate
          </span>
        </div>
      </section>

      {result && (
        <div className="space-y-6">
          <RiskBanner
            risk={result.risk}
            score={result.score}
            title={result.classification}
            summary={result.summary}
            t={t}
          />

          <div className="grid grid-cols-1 sm:grid-cols-3 border border-slate-200 dark:border-[#1a2847] rounded-xl bg-white dark:bg-[#0b1325]/92 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 dark:divide-[#1a2847] overflow-hidden">
            <div className="p-5">
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400">Address Version</div>
              <div className="mt-1.5 font-mono text-sm font-semibold text-slate-900 dark:text-slate-100 uppercase">
                {result.version}
              </div>
            </div>
            <div className="p-5">
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400">Publicly Routable</div>
              <div className="mt-1.5 text-sm font-semibold text-slate-900 dark:text-slate-100">
                {result.valid ? (result.isPublic ? 'Yes — Global Internet' : 'No — Local / Reserved') : 'Invalid'}
              </div>
            </div>
            <div className="p-5">
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400">Input Address</div>
              <div className="mt-1.5 font-mono text-sm font-semibold text-slate-900 dark:text-slate-100 break-all">
                {result.input}
              </div>
            </div>
          </div>

          {geoError && (
            <div className="rounded-xl border border-amber-200 dark:border-amber-900/60 bg-amber-50/70 dark:bg-amber-950/25 px-5 py-3.5 text-xs text-amber-800 dark:text-amber-300">
              {geoError}
            </div>
          )}

          {geo && (
            <section className="rounded-xl border border-slate-200 dark:border-[#1a2847] bg-white dark:bg-[#0b1325]/92 overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-200 dark:border-[#1a2847] flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Globe2 className="h-4.5 w-4.5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                  <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                    Approximate Public Location & Network
                  </h2>
                </div>
                <span className="text-xs text-slate-500 dark:text-slate-400">Source: ipwho.is</span>
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-slate-100 dark:divide-[#16223e]">
                <div className="p-5">
                  <div className="text-xs text-slate-500 dark:text-slate-400">Country / Region</div>
                  <div className="mt-1 text-sm font-medium text-slate-900 dark:text-slate-100">
                    {[geo.city, geo.region, geo.country].filter(Boolean).join(', ') || 'Unavailable'}
                  </div>
                </div>
                <div className="p-5">
                  <div className="text-xs text-slate-500 dark:text-slate-400">ISP</div>
                  <div className="mt-1 text-sm font-medium text-slate-900 dark:text-slate-100">
                    {geo.isp || 'Unavailable'}
                  </div>
                </div>
                <div className="p-5">
                  <div className="text-xs text-slate-500 dark:text-slate-400">ASN / Org</div>
                  <div className="mt-1 text-sm font-mono text-slate-900 dark:text-slate-100">
                    {[geo.asn, geo.org].filter(Boolean).join(' · ') || 'Unavailable'}
                  </div>
                </div>
                <div className="p-5">
                  <div className="text-xs text-slate-500 dark:text-slate-400">Timezone</div>
                  <div className="mt-1 text-sm font-mono text-slate-900 dark:text-slate-100">
                    {geo.timezone || 'Unavailable'}
                  </div>
                </div>
              </div>
              <div className="px-6 py-3 border-t border-slate-100 dark:border-[#16223e] text-xs text-slate-500 dark:text-slate-400">
                Note: IP geolocation is always approximate and often resolves to an ISP hub, cloud datacenter, or VPN exit node rather than a physical street address.
              </div>
            </section>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <section className="lg:col-span-7 rounded-xl border border-slate-200 dark:border-[#1a2847] bg-white dark:bg-[#0b1325]/92 overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-200 dark:border-[#1a2847]">
                <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  {t.common.findings}
                </h2>
              </div>
              <ul className="divide-y divide-slate-100 dark:divide-[#16223e]">
                {result.findings.map((f) => (
                  <li key={f.id} className="px-6 py-4 flex items-start justify-between gap-4">
                    <div className="space-y-1">
                      <div className="text-sm font-medium text-slate-900 dark:text-slate-100">{f.label}</div>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{f.detail}</p>
                    </div>
                    <FindingStatusLabel status={f.status} />
                  </li>
                ))}
              </ul>
            </section>

            <section className="lg:col-span-5 rounded-xl border border-slate-200 dark:border-[#1a2847] bg-white dark:bg-[#0b1325]/92 p-6 space-y-4">
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                {t.common.recommendations}
              </h2>
              <ul className="space-y-3 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {result.recommendations.map((rec, i) => (
                  <li key={i} className="flex gap-2.5">
                    <span className="font-mono text-xs text-slate-400 mt-1 tabular-nums">0{i + 1}.</span>
                    <span>{rec}</span>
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
