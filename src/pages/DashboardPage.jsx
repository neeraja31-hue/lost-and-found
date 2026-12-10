import React from 'react';
import {
  FileWarning,
  PackageCheck,
  GitCompareArrows,
  CheckCircle2,
  ArrowRight,
  PlusCircle,
  Search,
  Clock,
  TrendingUp,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { StatusBadge, ScorePill } from '../components/ui/Badge';
import AgentWorkflowPanel from '../components/AgentWorkflowPanel';

export default function DashboardPage() {
  const { reports, matches, verifications, notifications, navigate, currentUser } = useApp();

  const lostReports = reports.filter((r) => r.type === 'lost');
  const foundReports = reports.filter((r) => r.type === 'found');
  const recoveredReports = reports.filter((r) => r.status === 'recovered');

  const highConfidence = matches.filter((m) => m.score >= 80).length;
  const mediumConfidence = matches.filter((m) => m.score >= 60 && m.score < 80).length;
  const lowConfidence = matches.filter((m) => m.score < 60).length;
  const avgConfidence = matches.length
    ? Math.round(matches.reduce((sum, m) => sum + m.score, 0) / matches.length)
    : 0;

  const stats = [
    {
      label: 'Total Lost Reports',
      value: lostReports.length,
      icon: FileWarning,
      tone: 'from-rose-500 to-pink-600',
      sub: `${lostReports.filter((r) => r.status === 'active').length} actively searching`,
    },
    {
      label: 'Total Found Reports',
      value: foundReports.length,
      icon: PackageCheck,
      tone: 'from-sky-500 to-indigo-600',
      sub: `${foundReports.filter((r) => r.status !== 'recovered').length} awaiting claim`,
    },
    {
      label: 'Potential AI Matches',
      value: matches.length,
      icon: GitCompareArrows,
      tone: 'from-violet-600 to-purple-700',
      sub: `${highConfidence} high-confidence (80%+)`,
    },
    {
      label: 'Recovered Items',
      value: recoveredReports.length,
      icon: CheckCircle2,
      tone: 'from-emerald-500 to-teal-600',
      sub: `${verifications.filter((v) => v.status === 'verified').length} verified claims`,
    },
  ];

  const recentActivity = [
    ...reports.slice(0, 3).map((r) => ({
      id: r.id,
      title: `${r.type === 'lost' ? 'Lost' : 'Found'}: ${r.title}`,
      meta: `${r.location} · ${r.date}`,
      status: r.status,
      time: r.createdAt,
      action: () => navigate('browse'),
    })),
    ...notifications.slice(0, 2).map((n) => ({
      id: n.id,
      title: n.title,
      meta: n.message,
      status: n.type === 'recovery' ? 'recovered' : 'matched',
      time: n.createdAt,
      action: () => (n.relatedMatchId ? navigate('match-details', { matchId: n.relatedMatchId }) : navigate('notifications')),
    })),
  ].sort((a, b) => new Date(b.time) - new Date(a.time));

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy-950 tracking-tight">
            {currentUser ? `Welcome, ${currentUser.name}` : 'FINDLY Recovery Dashboard'}
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Real-time overview of lost &amp; found intake, AI match confidence, and autonomous agent activity.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => navigate('report-lost')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold shadow-sm transition"
          >
            <PlusCircle className="w-4 h-4" />
            Report Lost Item
          </button>
          <button
            type="button"
            onClick={() => navigate('report-found')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-navy-900 hover:bg-navy-800 text-white text-xs font-semibold shadow-sm transition"
          >
            <PackageCheck className="w-4 h-4" />
            Report Found Item
          </button>
          <button
            type="button"
            onClick={() => navigate('browse')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold transition"
          >
            <Search className="w-4 h-4" />
            Browse All
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm hover:shadow-md transition"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500">{card.label}</span>
                <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${card.tone} text-white flex items-center justify-center shadow-sm`}>
                  <Icon className="w-4 h-4" />
                </div>
              </div>
              <div className="text-3xl font-extrabold text-navy-950 mt-3">{card.value}</div>
              <div className="text-xs text-slate-500 mt-1">{card.sub}</div>
            </div>
          );
        })}
      </div>

      {/* Middle Row: Match Statistics + Top Matches + Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Match Statistics */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/80 shadow-sm p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-violet-600" />
                <div>
                  <h2 className="font-bold text-slate-900 text-base">Match Confidence Distribution</h2>
                  <p className="text-[11px] text-slate-500">Average match score: {avgConfidence}% across {matches.length} pairs</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => navigate('ai-matching')}
                className="text-xs font-semibold text-violet-600 hover:text-violet-700"
              >
                View All
              </button>
            </div>

            <div className="space-y-4">
              {[
                { label: 'High Confidence (80–100%)', count: highConfidence, color: 'bg-emerald-500' },
                { label: 'Medium Confidence (60–79%)', count: mediumConfidence, color: 'bg-violet-500' },
                { label: 'Exploratory (38–59%)', count: lowConfidence, color: 'bg-amber-400' },
              ].map((tier) => {
                const pct = matches.length ? Math.round((tier.count / matches.length) * 100) : 0;
                return (
                  <div key={tier.label}>
                    <div className="flex justify-between text-xs font-medium text-slate-700 mb-1.5">
                      <span>{tier.label}</span>
                      <span className="font-bold">{tier.count} ({pct}%)</span>
                    </div>
                    <div className="h-2.5 rounded-full bg-slate-100 overflow-hidden">
                      <div className={`h-full rounded-full ${tier.color} transition-all`} style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Top 2 Suggested Matches */}
          <div className="mt-6 pt-4 border-t border-slate-100 space-y-2.5">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400">Top Ranked Pairs</div>
            {matches.slice(0, 2).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => navigate('match-details', { matchId: m.id })}
                className="w-full text-left p-3 rounded-xl bg-slate-50 hover:bg-violet-50/70 border border-slate-200/80 hover:border-violet-200 transition flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="text-xs font-bold text-slate-900 truncate">
                    {m.lostReport.title} ↔ {m.foundReport.title}
                  </div>
                  <div className="text-[11px] text-slate-500 truncate mt-0.5">{m.foundReport.location}</div>
                </div>
                <ScorePill score={m.score} />
              </button>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/80 shadow-sm p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-violet-600" />
              <h2 className="font-bold text-slate-900 text-base">Recent Activity</h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('notifications')}
              className="text-xs font-semibold text-violet-600 hover:text-violet-700 flex items-center gap-1"
            >
              Notifications <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="divide-y divide-slate-100">
            {recentActivity.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={item.action}
                className="w-full py-3.5 text-left flex items-start justify-between gap-3 hover:bg-slate-50/80 px-2 rounded-xl transition"
              >
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-slate-900 truncate">{item.title}</div>
                  <div className="text-xs text-slate-500 mt-0.5 line-clamp-1">{item.meta}</div>
                </div>
                <div className="flex flex-col items-end gap-1 shrink-0">
                  <StatusBadge status={item.status} />
                  <span className="text-[11px] text-slate-400">
                    {new Date(item.time).toLocaleDateString()}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Visible 4-Agent Workflow Panel */}
      <AgentWorkflowPanel compact />
    </div>
  );
}
