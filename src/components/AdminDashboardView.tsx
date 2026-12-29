import { useMemo, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Download, Search, Trash2 } from 'lucide-react';
import type {
  ComplaintDraft,
  FeedbackEntry,
  IncidentStatus,
  ScanHistoryItem,
  ThreatAlert,
  UserProfile,
} from '../types';

interface AdminDashboardViewProps {
  profile: UserProfile;
  drafts: ComplaintDraft[];
  scans: ScanHistoryItem[];
  feedbackEntries: FeedbackEntry[];
  alerts: ThreatAlert[];
  onUpdateDraftStatus: (id: string, status: IncidentStatus) => void;
  onDeleteDraft: (id: string) => void;
}

const TOOLTIP_STYLE = {
  backgroundColor: '#0b1325',
  border: '1px solid #1e3159',
  borderRadius: '8px',
  color: '#e6edf9',
  fontSize: '12px',
};

export function AdminDashboardView({
  profile,
  drafts,
  scans,
  feedbackEntries,
  alerts,
  onUpdateDraftStatus,
  onDeleteDraft,
}: AdminDashboardViewProps) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | IncidentStatus>('all');

  const filteredDrafts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return drafts.filter((d) => {
      const currentStatus: IncidentStatus = d.status || 'open';
      if (statusFilter !== 'all' && currentStatus !== statusFilter) return false;
      if (!q) return true;
      return (
        d.fraudTitle.toLowerCase().includes(q) ||
        d.fullName.toLowerCase().includes(q) ||
        d.transactionRef.toLowerCase().includes(q) ||
        d.description.toLowerCase().includes(q)
      );
    });
  }, [drafts, search, statusFilter]);

  const statusCounts = useMemo(() => {
    const open = drafts.filter((d) => (d.status || 'open') === 'open').length;
    const investigating = drafts.filter((d) => d.status === 'investigating').length;
    const resolved = drafts.filter((d) => d.status === 'resolved').length;
    return [
      { name: 'Open', count: open, color: '#ef4444' },
      { name: 'Investigating', count: investigating, color: '#f59e0b' },
      { name: 'Resolved', count: resolved, color: '#10b981' },
    ];
  }, [drafts]);

  const severityCounts = useMemo(() => {
    return [
      { name: 'Critical', count: alerts.filter((a) => a.severity === 'critical').length, color: '#ef4444' },
      { name: 'High', count: alerts.filter((a) => a.severity === 'high').length, color: '#f97316' },
      { name: 'Medium', count: alerts.filter((a) => a.severity === 'medium').length, color: '#f59e0b' },
      { name: 'Low', count: alerts.filter((a) => a.severity === 'low').length, color: '#10b981' },
    ];
  }, [alerts]);

  const exportJsonReport = () => {
    const report = {
      generatedAt: new Date().toISOString(),
      workspace: 'Cyber Shield (Local Browser Storage)',
      activeProfile: profile.fullName || 'Local User',
      summary: {
        savedChecks: scans.length,
        highRiskChecks: scans.filter((s) => s.risk === 'danger').length,
        incidentReports: drafts.length,
        feedbackEntries: feedbackEntries.length,
        alertsLogged: alerts.length,
      },
      incidentReports: drafts,
      recentScans: scans,
      feedbackEntries,
    };
    const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cybershield-security-report-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const exportCsvIncidents = () => {
    const headers = ['ID', 'Category', 'Complainant', 'Status', 'AmountLost', 'UTR', 'Date'];
    const escapeCsv = (val: string) => `"${(val || '').replace(/"/g, '""')}"`;
    const rows = drafts.map((d) =>
      [
        d.id,
        d.fraudTitle,
        d.fullName,
        d.status || 'open',
        d.amountLost,
        d.transactionRef,
        d.createdAt,
      ]
        .map(escapeCsv)
        .join(',')
    );
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cybershield-incidents-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const avgFeedback =
    feedbackEntries.length > 0
      ? (feedbackEntries.reduce((s, f) => s + f.rating, 0) / feedbackEntries.length).toFixed(1)
      : '—';

  return (
    <div className="space-y-8">
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
            Admin & Incident Center
          </h1>
          <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-400 max-w-2xl">
            Review locally saved incident reports, update triage status, analyze threat severity counts, and export downloadable security reports.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 shrink-0">
          <button
            type="button"
            onClick={exportCsvIncidents}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-[#24365c] bg-white dark:bg-[#0b1325] px-4 py-2 text-xs font-medium text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-[#13203d] cursor-pointer whitespace-nowrap"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Export CSV
          </button>
          <button
            type="button"
            onClick={exportJsonReport}
            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 px-4 py-2 text-xs font-medium text-white cursor-pointer whitespace-nowrap"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Download Full Report
          </button>
        </div>
      </header>

      {/* Admin KPI Row */}
      <section className="grid grid-cols-2 lg:grid-cols-4 border border-slate-200 dark:border-[#1a2847] rounded-xl bg-white dark:bg-[#0b1325]/92 divide-y lg:divide-y-0 lg:divide-x divide-slate-200 dark:divide-[#1a2847] overflow-hidden">
        {[
          { label: 'Incident Reports', value: String(drafts.length) },
          { label: 'High-Risk Scans Caught', value: String(scans.filter((s) => s.risk === 'danger').length) },
          { label: 'Local Profile Ready', value: profile.fullName.trim() ? 'Yes' : 'Not set' },
          { label: 'Avg App Rating', value: avgFeedback },
        ].map((item) => (
          <div key={item.label} className="p-5">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">{item.label}</div>
            <div className="mt-1.5 text-2xl font-semibold font-mono tabular-nums text-slate-900 dark:text-slate-50">
              {item.value}
            </div>
          </div>
        ))}
      </section>

      {/* Analytics Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="rounded-xl border border-slate-200 dark:border-[#1a2847] bg-white dark:bg-[#0b1325]/92 p-6 space-y-4">
          <div>
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              Incident Workflow Status
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Live status distribution of your saved fraud complaints
            </p>
          </div>
          <div className="h-52 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={statusCounts} margin={{ top: 8, right: 12, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" vertical={false} />
                <XAxis dataKey="name" tick={{ fill: '#8fa3c4', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis allowDecimals={false} tick={{ fill: '#8fa3c4', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={TOOLTIP_STYLE} itemStyle={{ color: '#e6edf9' }} cursor={{ fill: 'rgba(59,130,246,0.08)' }} />
                <Bar dataKey="count" name="Reports" radius={[6, 6, 0, 0]} maxBarSize={48}>
                  {statusCounts.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="rounded-xl border border-slate-200 dark:border-[#1a2847] bg-white dark:bg-[#0b1325]/92 p-6 space-y-4">
          <div>
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              Monitor Alert Severity
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Includes live simulated stream events & local reports
            </p>
          </div>
          <div className="h-52 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={severityCounts} margin={{ top: 8, right: 12, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" vertical={false} />
                <XAxis dataKey="name" tick={{ fill: '#8fa3c4', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis allowDecimals={false} tick={{ fill: '#8fa3c4', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={TOOLTIP_STYLE} itemStyle={{ color: '#e6edf9' }} cursor={{ fill: 'rgba(59,130,246,0.08)' }} />
                <Bar dataKey="count" name="Alerts" radius={[6, 6, 0, 0]} maxBarSize={44}>
                  {severityCounts.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>

      {/* Incident Management Table */}
      <section className="rounded-xl border border-slate-200 dark:border-[#1a2847] bg-white dark:bg-[#0b1325]/92 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 dark:border-[#1a2847] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            Incident Report Management
          </h2>
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search incidents..."
                className="rounded-lg border border-slate-300 dark:border-[#24365c] bg-slate-50 dark:bg-[#060c1a] pl-8 pr-3 py-1.5 text-xs text-slate-900 dark:text-slate-100"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as 'all' | IncidentStatus)}
              className="rounded-lg border border-slate-300 dark:border-[#24365c] bg-slate-50 dark:bg-[#060c1a] px-3 py-1.5 text-xs text-slate-900 dark:text-slate-100 cursor-pointer"
              aria-label="Filter by incident status"
            >
              <option value="all">All Status</option>
              <option value="open">Open</option>
              <option value="investigating">Investigating</option>
              <option value="resolved">Resolved</option>
            </select>
          </div>
        </div>

        {filteredDrafts.length === 0 ? (
          <div className="p-10 text-center text-sm text-slate-500 dark:text-slate-400">
            No incident reports match the current filter. Save a report inside Fraud Complaints to manage its triage status here.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="border-b border-slate-200 dark:border-[#1a2847] text-xs font-medium text-slate-500 dark:text-slate-400">
                  <th className="py-3 px-6">Fraud Type</th>
                  <th className="py-3 px-4">Reporter</th>
                  <th className="py-3 px-4">Amount</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-6 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-[#16223e]">
                {filteredDrafts.map((d) => {
                  const status: IncidentStatus = d.status || 'open';
                  return (
                    <tr key={d.id} className="hover:bg-slate-50 dark:hover:bg-[#101a33] transition-colors">
                      <td className="py-3 px-6">
                        <div className="font-medium text-slate-900 dark:text-slate-100">{d.fraudTitle}</div>
                        <div className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                          {d.transactionRef ? `UTR ${d.transactionRef}` : new Date(d.createdAt).toLocaleDateString()}
                        </div>
                      </td>
                      <td className="py-3 px-4 text-xs text-slate-700 dark:text-slate-300 whitespace-nowrap">
                        {d.fullName}
                      </td>
                      <td className="py-3 px-4 font-mono tabular-nums text-xs text-slate-800 dark:text-slate-200 whitespace-nowrap">
                        {d.amountLost ? `₹${d.amountLost}` : '—'}
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        <select
                          value={status}
                          onChange={(e) => onUpdateDraftStatus(d.id, e.target.value as IncidentStatus)}
                          aria-label={`Status for ${d.fraudTitle}`}
                          className="rounded-md border border-slate-300 dark:border-[#24365c] bg-slate-50 dark:bg-[#060c1a] px-2.5 py-1 text-xs font-medium text-slate-800 dark:text-slate-100 cursor-pointer"
                        >
                          <option value="open">Open</option>
                          <option value="investigating">Investigating</option>
                          <option value="resolved">Resolved</option>
                        </select>
                      </td>
                      <td className="py-3 px-6 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => onDeleteDraft(d.id)}
                          className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-red-600 dark:hover:text-red-400 cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          Delete
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
