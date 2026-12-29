import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { FRAUD_REASONS } from '../data/securityData';
import type { AppPermissionDef, ScanHistoryItem } from '../types';

const TOOLTIP_STYLE = {
  backgroundColor: '#0b1325',
  border: '1px solid #1e3159',
  borderRadius: '8px',
  color: '#e6edf9',
  fontSize: '12px',
  boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
};

export function RiskDistributionDonut({ scans }: { scans: ScanHistoryItem[] }) {
  const safeCount = scans.filter((s) => s.risk === 'safe').length;
  const cautionCount = scans.filter((s) => s.risk === 'caution').length;
  const dangerCount = scans.filter((s) => s.risk === 'danger').length;

  const data = [
    { name: 'Low Risk', value: safeCount, color: '#10b981' },
    { name: 'Caution', value: cautionCount, color: '#f59e0b' },
    { name: 'High Risk', value: dangerCount, color: '#ef4444' },
  ];

  const hasData = scans.length > 0;
  const chartData = hasData
    ? data.filter((d) => d.value > 0)
    : [{ name: 'No checks yet', value: 1, color: '#1e2f52' }];

  return (
    <div className="rounded-xl border border-slate-200 dark:border-[#1a2847] bg-white dark:bg-[#0b1325] p-6 flex flex-col justify-between gap-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            Risk Distribution
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Live breakdown of your saved checks
          </p>
        </div>
        <span className="font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
          {scans.length} total
        </span>
      </div>

      <div className="relative h-52 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={58}
              outerRadius={82}
              paddingAngle={hasData ? 3 : 0}
              stroke="none"
            >
              {chartData.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Pie>
            {hasData && <Tooltip contentStyle={TOOLTIP_STYLE} itemStyle={{ color: '#e6edf9' }} />}
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-semibold font-mono tabular-nums text-slate-900 dark:text-slate-50">
            {scans.length}
          </span>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            {hasData ? 'checks' : 'run a check'}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 pt-3 border-t border-slate-100 dark:border-[#16223e] text-xs">
        {data.map((d) => (
          <div key={d.name} className="space-y-0.5">
            <div className="text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
              <span
                className="inline-block h-2 w-2 rounded-xs shrink-0"
                style={{ backgroundColor: d.color }}
                aria-hidden="true"
              />
              <span className="truncate">{d.name}</span>
            </div>
            <div className="font-mono tabular-nums font-semibold text-slate-900 dark:text-slate-100 pl-3.5">
              {d.value}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ScansByToolBar({ scans }: { scans: ScanHistoryItem[] }) {
  const types: { key: ScanHistoryItem['type']; label: string; color: string }[] = [
    { key: 'url', label: 'URL', color: '#3b82f6' },
    { key: 'message', label: 'Message', color: '#6366f1' },
    { key: 'app', label: 'App / APK', color: '#0ea5e9' },
    { key: 'payment', label: 'Payment', color: '#10b981' },
  ];

  const data = types.map((t) => {
    const items = scans.filter((s) => s.type === t.key);
    const avgScore =
      items.length > 0
        ? Math.round(items.reduce((sum, item) => sum + item.score, 0) / items.length)
        : 0;
    return { name: t.label, checks: items.length, avgRisk: avgScore, color: t.color };
  });

  return (
    <div className="rounded-xl border border-slate-200 dark:border-[#1a2847] bg-white dark:bg-[#0b1325] p-6 flex flex-col justify-between gap-4">
      <div>
        <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
          Checks by Analyzer Tool
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          Real-time volume across inspection modules
        </p>
      </div>

      <div className="h-56 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 8, right: 12, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" vertical={false} />
            <XAxis
              dataKey="name"
              tick={{ fill: '#8fa3c4', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              allowDecimals={false}
              tick={{ fill: '#8fa3c4', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              contentStyle={TOOLTIP_STYLE}
              itemStyle={{ color: '#e6edf9' }}
              cursor={{ fill: 'rgba(59,130,246,0.08)' }}
            />
            <Bar dataKey="checks" name="Saved Checks" radius={[6, 6, 0, 0]} maxBarSize={42}>
              {data.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export function FraudCategoriesChart() {
  const counts = new Map<string, { critical: number; high: number }>();
  for (const r of FRAUD_REASONS) {
    const existing = counts.get(r.category) || { critical: 0, high: 0 };
    if (r.severity === 'Critical') existing.critical += 1;
    else existing.high += 1;
    counts.set(r.category, existing);
  }

  const data = Array.from(counts.entries()).map(([category, vals]) => ({
    category: category.replace(' & ', '/').split(' ')[0],
    fullCategory: category,
    critical: vals.critical,
    high: vals.high,
  }));

  return (
    <div className="rounded-xl border border-slate-200 dark:border-[#1a2847] bg-white dark:bg-[#0b1325] p-6 flex flex-col justify-between gap-4">
      <div>
        <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
          Reported Fraud Categories
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          Breakdown by severity from the complaint guide
        </p>
      </div>

      <div className="h-56 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 8, right: 12, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" vertical={false} />
            <XAxis
              dataKey="category"
              tick={{ fill: '#8fa3c4', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              allowDecimals={false}
              tick={{ fill: '#8fa3c4', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              contentStyle={TOOLTIP_STYLE}
              itemStyle={{ color: '#e6edf9' }}
              cursor={{ fill: 'rgba(59,130,246,0.08)' }}
            />
            <Bar dataKey="critical" name="Critical Priority" stackId="a" fill="#ef4444" radius={[0, 0, 0, 0]} maxBarSize={36} />
            <Bar dataKey="high" name="High Priority" stackId="a" fill="#f59e0b" radius={[6, 6, 0, 0]} maxBarSize={36} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export function AppPermissionChart({ permissions }: { permissions: AppPermissionDef[] }) {
  if (permissions.length === 0) return null;

  const data = [...permissions]
    .sort((a, b) => b.riskWeight - a.riskWeight)
    .slice(0, 8)
    .map((p) => ({
      name: p.label.length > 18 ? `${p.label.slice(0, 17)}…` : p.label,
      weight: p.riskWeight,
      color: p.riskWeight >= 22 ? '#ef4444' : p.riskWeight >= 12 ? '#f59e0b' : '#3b82f6',
    }));

  return (
    <div className="rounded-xl border border-slate-200 dark:border-[#1a2847] bg-white dark:bg-[#0b1325] p-6 space-y-4">
      <div>
        <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
          Permission Risk Weight Chart
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          Top selected permissions ranked by abuse severity
        </p>
      </div>
      <div className="h-56 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical" margin={{ top: 0, right: 16, left: 10, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" horizontal={false} />
            <XAxis type="number" domain={[0, 35]} tick={{ fill: '#8fa3c4', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis dataKey="name" type="category" width={120} tick={{ fill: '#cbd5e1', fontSize: 11 }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={TOOLTIP_STYLE} itemStyle={{ color: '#e6edf9' }} cursor={{ fill: 'rgba(59,130,246,0.08)' }} />
            <Bar dataKey="weight" name="Risk Weight" radius={[0, 5, 5, 0]} barSize={16}>
              {data.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export function PasswordEntropyChart({
  length,
  entropyBits,
}: {
  length: number;
  entropyBits: number;
}) {
  const bitsPerChar = length > 0 ? entropyBits / length : 4.7;
  const maxX = Math.max(20, length + 4);
  const data = [];
  for (let i = 4; i <= maxX; i += 2) {
    data.push({
      chars: i,
      entropy: Math.min(140, Math.round(i * Math.max(2.5, bitsPerChar))),
    });
  }

  return (
    <div className="rounded-xl border border-slate-200 dark:border-[#1a2847] bg-white dark:bg-[#0b1325] p-6 space-y-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            Entropy Scaling Curve
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Estimated strength bits as password length increases with your current character mix
          </p>
        </div>
        <span className="font-mono text-xs tabular-nums text-blue-600 dark:text-blue-400 shrink-0">
          Current: {entropyBits} bits
        </span>
      </div>
      <div className="h-52 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 12, left: -16, bottom: 0 }}>
            <defs>
              <linearGradient id="entropyGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.35} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" vertical={false} />
            <XAxis
              dataKey="chars"
              tick={{ fill: '#8fa3c4', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              label={{ value: 'Chars', position: 'insideBottomRight', offset: -4, fill: '#64748b', fontSize: 10 }}
            />
            <YAxis
              domain={[0, 128]}
              tick={{ fill: '#8fa3c4', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <ReferenceLine y={60} stroke="#10b981" strokeDasharray="4 4" label={{ value: 'Strong (60b)', fill: '#10b981', fontSize: 10, position: 'insideTopRight' }} />
            <Tooltip contentStyle={TOOLTIP_STYLE} itemStyle={{ color: '#e6edf9' }} />
            <Area
              type="monotone"
              dataKey="entropy"
              name="Entropy (bits)"
              stroke="#3b82f6"
              strokeWidth={2}
              fill="url(#entropyGrad)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export function ReadinessRadialGauge({ score }: { score: number }) {
  const safeScore = Math.max(0, Math.min(100, score));
  const data = [
    { name: 'Completed', value: safeScore, color: '#3b82f6' },
    { name: 'Remaining', value: 100 - safeScore, color: '#16223e' },
  ];

  return (
    <div className="relative h-32 w-32 shrink-0">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            cx="50%"
            cy="50%"
            startAngle={90}
            endAngle={-270}
            innerRadius={42}
            outerRadius={54}
            stroke="none"
          >
            {data.map((entry) => (
              <Cell key={entry.name} fill={entry.color} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-lg font-semibold font-mono tabular-nums text-slate-900 dark:text-slate-50">
          {safeScore}%
        </span>
        <span className="text-[10px] text-slate-500 dark:text-slate-400">ready</span>
      </div>
    </div>
  );
}
