import { useEffect, useState } from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { ArrowUpRight, Pause, Play, PlusCircle, ShieldAlert } from 'lucide-react';
import type { AlertSeverity, ThreatAlert } from '../types';

interface LiveMonitorViewProps {
  alerts: ThreatAlert[];
  isStreaming: boolean;
  onToggleStreaming: () => void;
  onTriggerSampleAlert: () => void;
  onInspectIp: (ip: string) => void;
}

const TOOLTIP_STYLE = {
  backgroundColor: '#0b1325',
  border: '1px solid #1e3159',
  borderRadius: '8px',
  color: '#e6edf9',
  fontSize: '12px',
};

const SEVERITY_COLORS: Record<AlertSeverity, string> = {
  low: 'text-emerald-700 dark:text-emerald-400',
  medium: 'text-amber-700 dark:text-amber-400',
  high: 'text-orange-700 dark:text-orange-400',
  critical: 'text-red-700 dark:text-red-400',
};

const SAMPLE_NODES = [
  { id: 'in', label: 'India (Hub)', x: 64, y: 49, role: 'hub' as const },
  { id: 'eu', label: 'Frankfurt (Sample)', x: 48, y: 28, role: 'peer' as const },
  { id: 'us', label: 'Virginia (Sample)', x: 24, y: 34, role: 'peer' as const },
  { id: 'sg', label: 'Singapore (Sample)', x: 74, y: 58, role: 'peer' as const },
  { id: 'ae', label: 'Dubai (Sample)', x: 58, y: 44, role: 'peer' as const },
];

export function LiveMonitorView({
  alerts,
  isStreaming,
  onToggleStreaming,
  onTriggerSampleAlert,
  onInspectIp,
}: LiveMonitorViewProps) {
  const [severityFilter, setSeverityFilter] = useState<'all' | AlertSeverity>('all');
  const [trafficSeries, setTrafficSeries] = useState(() => {
    const now = Date.now();
    return Array.from({ length: 14 }, (_, idx) => {
      const ts = new Date(now - (13 - idx) * 2000);
      return {
        time: ts.toLocaleTimeString([], { minute: '2-digit', second: '2-digit' }),
        benign: 140 + Math.round(Math.sin(idx * 0.7) * 35),
        flagged: 6 + (idx % 4 === 0 ? 12 : 3),
      };
    });
  });

  useEffect(() => {
    if (!isStreaming) return;
    const id = window.setInterval(() => {
      const label = new Date().toLocaleTimeString([], { minute: '2-digit', second: '2-digit' });
      const benign = 125 + Math.round(Math.random() * 85);
      const flagged = Math.random() > 0.72 ? 14 + Math.round(Math.random() * 18) : 2 + Math.round(Math.random() * 6);
      setTrafficSeries((prev) => [...prev.slice(-15), { time: label, benign, flagged }]);
    }, 2200);
    return () => window.clearInterval(id);
  }, [isStreaming]);

  const filteredAlerts =
    severityFilter === 'all' ? alerts : alerts.filter((a) => a.severity === severityFilter);

  const criticalCount = alerts.filter((a) => a.severity === 'critical').length;
  const highCount = alerts.filter((a) => a.severity === 'high').length;
  const latestPoint = trafficSeries[trafficSeries.length - 1];

  return (
    <div className="space-y-8">
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
            Real-Time Threat Monitor
          </h1>
          <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-400 max-w-2xl">
            Interactive demonstration console displaying live-updating traffic curves, simulated security alerts, and sample origin routes for project walkthroughs.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleStreaming}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 dark:border-[#24365c] bg-white dark:bg-[#0b1325] px-4 py-2 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-[#13203d] cursor-pointer whitespace-nowrap"
          >
            {isStreaming ? (
              <Pause className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
            ) : (
              <Play className="h-3.5 w-3.5 text-blue-500" aria-hidden="true" />
            )}
            {isStreaming ? 'Pause Stream' : 'Resume Stream'}
          </button>
          <button
            type="button"
            onClick={onTriggerSampleAlert}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 px-4 py-2 text-xs font-semibold text-white cursor-pointer whitespace-nowrap"
          >
            <PlusCircle className="h-3.5 w-3.5" aria-hidden="true" />
            Trigger Sample Event
          </button>
        </div>
      </header>

      {/* Honest Simulation Disclosure */}
      <div className="rounded-xl border border-blue-200 dark:border-blue-900/60 bg-blue-50/70 dark:bg-blue-950/25 px-5 py-3.5 flex items-start gap-3 text-xs text-blue-900 dark:text-blue-200">
        <ShieldAlert className="h-4 w-4 shrink-0 mt-0.5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
        <p className="leading-relaxed">
          <strong>Simulated Sample Telemetry:</strong> Traffic charts, RFC 5737 test IP addresses (203.0.113.x / 198.51.100.x), and map arcs on this screen are clearly labeled authorized sample events generated locally for demonstration—never genuine attacks on your device.
        </p>
      </div>

      {/* Live Numeric Metrics */}
      <section className="grid grid-cols-2 lg:grid-cols-4 border border-slate-200 dark:border-[#1a2847] rounded-xl bg-white dark:bg-[#0b1325]/92 divide-y lg:divide-y-0 lg:divide-x divide-slate-200 dark:divide-[#1a2847] overflow-hidden">
        {[
          { label: 'Sample Packets / sec', value: `${latestPoint.benign + latestPoint.flagged}` },
          { label: 'Flagged Events (Stream)', value: `${latestPoint.flagged}` },
          { label: 'Alerts Logged', value: `${alerts.length}` },
          { label: 'Critical / High', value: `${criticalCount} / ${highCount}` },
        ].map((m) => (
          <div key={m.label} className="p-5">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">{m.label}</div>
            <div className="mt-1.5 text-2xl font-semibold font-mono tabular-nums text-slate-900 dark:text-slate-50">
              {m.value}
            </div>
          </div>
        ))}
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Live Network Activity Chart */}
        <section className="lg:col-span-7 rounded-xl border border-slate-200 dark:border-[#1a2847] bg-white dark:bg-[#0b1325]/92 p-6 space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                Simulated Network Traffic Monitor
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Normal requests (emerald) vs flagged anomaly samples (blue)
              </p>
            </div>
            <span className="text-xs font-mono text-slate-500 dark:text-slate-400 shrink-0">
              {isStreaming ? 'Streaming (2.2s)' : 'Paused'}
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trafficSeries} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
                <defs>
                  <linearGradient id="benignGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.28} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0.02} />
                  </linearGradient>
                  <linearGradient id="flaggedGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" vertical={false} />
                <XAxis dataKey="time" tick={{ fill: '#8fa3c4', fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#8fa3c4', fontSize: 10 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={TOOLTIP_STYLE} itemStyle={{ color: '#e6edf9' }} />
                <Area type="monotone" dataKey="benign" name="Normal Traffic (sample)" stroke="#10b981" strokeWidth={2} fill="url(#benignGrad)" />
                <Area type="monotone" dataKey="flagged" name="Flagged Anomalies (sample)" stroke="#3b82f6" strokeWidth={2} fill="url(#flaggedGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>

        {/* Sample Threat Map Visualization */}
        <section className="lg:col-span-5 rounded-xl border border-slate-200 dark:border-[#1a2847] bg-white dark:bg-[#0b1325]/92 p-6 flex flex-col justify-between gap-4">
          <div>
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              Sample Event Flow Map
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Illustrative sample routes (not real geolocation attacks)
            </p>
          </div>

          <div className="relative flex-1 min-h-[210px] rounded-lg bg-slate-900 dark:bg-[#050b18] border border-slate-800 overflow-hidden">
            <svg viewBox="0 0 100 72" className="w-full h-full" role="img" aria-label="Illustrative sample security event flow map">
              {/* Subtle longitude/latitude grid */}
              {[15, 30, 45, 60, 75, 90].map((x) => (
                <line key={`vx-${x}`} x1={x} y1={0} x2={x} y2={72} stroke="rgba(59,130,246,0.1)" strokeWidth="0.3" />
              ))}
              {[18, 36, 54].map((y) => (
                <line key={`hy-${y}`} x1={0} y1={y} x2={100} y2={y} stroke="rgba(59,130,246,0.1)" strokeWidth="0.3" />
              ))}

              {/* Simplified continent silhouettes */}
              <path d="M12,18 L34,15 L38,28 L28,38 L22,55 L16,52 L14,34 Z" fill="rgba(30,58,138,0.28)" stroke="rgba(59,130,246,0.22)" strokeWidth="0.35" />
              <path d="M43,16 L59,14 L68,26 L62,48 L50,54 L44,38 Z" fill="rgba(30,58,138,0.28)" stroke="rgba(59,130,246,0.22)" strokeWidth="0.35" />
              <path d="M62,22 L84,20 L88,42 L74,56 L66,46 Z" fill="rgba(30,58,138,0.28)" stroke="rgba(59,130,246,0.22)" strokeWidth="0.35" />
              <path d="M76,55 L88,54 L90,64 L78,65 Z" fill="rgba(30,58,138,0.28)" stroke="rgba(59,130,246,0.22)" strokeWidth="0.35" />

              {/* Curved sample telemetry arcs */}
              {SAMPLE_NODES.filter((n) => n.role === 'peer').map((node, i) => (
                <path
                  key={node.id}
                  d={`M ${node.x} ${node.y} Q ${(node.x + 64) / 2} ${Math.min(node.y, 49) - 12 - i * 2} 64 49`}
                  fill="none"
                  stroke={i % 2 === 0 ? '#3b82f6' : '#10b981'}
                  strokeWidth="0.55"
                  strokeDasharray="2 1.5"
                  opacity="0.75"
                />
              ))}

              {/* Nodes */}
              {SAMPLE_NODES.map((n) => (
                <g key={n.id}>
                  <circle
                    cx={n.x}
                    cy={n.y}
                    r={n.role === 'hub' ? 2.6 : 1.7}
                    fill={n.role === 'hub' ? '#10b981' : '#3b82f6'}
                  />
                  <text
                    x={n.x}
                    y={n.y + 5.2}
                    textAnchor="middle"
                    fill="#94a3b8"
                    fontSize="2.7"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    {n.label.split(' ')[0]}
                  </text>
                </g>
              ))}
            </svg>
          </div>
        </section>
      </div>

      {/* Live Alerts Feed */}
      <section className="rounded-xl border border-slate-200 dark:border-[#1a2847] bg-white dark:bg-[#0b1325]/92 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 dark:border-[#1a2847] flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            Recent Security Events & Alerts
          </h2>
          <div className="flex flex-wrap gap-1.5">
            {(['all', 'critical', 'high', 'medium', 'low'] as const).map((sev) => (
              <button
                key={sev}
                type="button"
                onClick={() => setSeverityFilter(sev)}
                className={`px-2.5 py-1 text-xs font-medium rounded-md capitalize cursor-pointer transition-colors ${
                  severityFilter === sev
                    ? 'bg-blue-700 text-white dark:bg-blue-600'
                    : 'bg-slate-100 dark:bg-[#13203d] text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-[#1a2c54]'
                }`}
              >
                {sev}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="border-b border-slate-200 dark:border-[#1a2847] text-xs font-medium text-slate-500 dark:text-slate-400">
                <th className="py-3 px-6">Severity</th>
                <th className="py-3 px-4">Event</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Source IP</th>
                <th className="py-3 px-4">Origin</th>
                <th className="py-3 px-6 text-right">Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-[#16223e]">
              {filteredAlerts.slice(0, 12).map((alert) => (
                <tr key={alert.id} className="hover:bg-slate-50 dark:hover:bg-[#101a33] transition-colors">
                  <td className={`py-3 px-6 text-xs font-semibold capitalize whitespace-nowrap ${SEVERITY_COLORS[alert.severity]}`}>
                    {alert.severity}
                  </td>
                  <td className="py-3 px-4">
                    <div className="font-medium text-slate-900 dark:text-slate-100">{alert.title}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 max-w-md truncate">{alert.detail}</div>
                  </td>
                  <td className="py-3 px-4 text-xs text-slate-600 dark:text-slate-300 whitespace-nowrap">
                    {alert.category}
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => onInspectIp(alert.sourceIp)}
                      className="inline-flex items-center gap-1 font-mono text-xs text-blue-700 dark:text-blue-400 hover:underline cursor-pointer"
                    >
                      {alert.sourceIp}
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </button>
                  </td>
                  <td className="py-3 px-4 text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap">
                    {alert.simulated ? 'Simulated' : 'Local report'}
                  </td>
                  <td className="py-3 px-6 text-right font-mono tabular-nums text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap">
                    {new Date(alert.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
