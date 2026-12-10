import React, { useState } from 'react';
import {
  ShieldAlert,
  FileText,
  Users,
  GitCompareArrows,
  CheckCircle2,
  Trash2,
  ShieldCheck,
  XCircle,
  Lock,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { StatusBadge, ScorePill } from '../components/ui/Badge';

export default function AdminDashboardPage() {
  const {
    currentUser,
    loginDemoMode,
    reports,
    users,
    matches,
    verifications,
    updateReportStatus,
    deleteReport,
    reviewVerification,
    setMatchStatus,
    toggleUserStatus,
    navigate,
  } = useApp();

  const isAdmin = currentUser?.role === 'admin';
  const [activeTab, setActiveTab] = useState('verifications');

  const recoveredItems = reports.filter((r) => r.status === 'recovered');

  const tabs = [
    { id: 'verifications', label: `Verifications (${verifications.length})`, icon: ShieldCheck },
    { id: 'reports', label: `All Reports (${reports.length})`, icon: FileText },
    { id: 'matches', label: `AI Matches (${matches.length})`, icon: GitCompareArrows },
    { id: 'recovered', label: `Recovered (${recoveredItems.length})`, icon: CheckCircle2 },
    { id: 'users', label: `Users (${users.length})`, icon: Users },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-navy-900 text-violet-300 text-[11px] font-semibold mb-2">
            <ShieldAlert className="w-3.5 h-3.5" />
            Custodian &amp; Admin Console
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy-950 tracking-tight">
            Operations &amp; Verification Management
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Review private ownership claims, moderate reports, confirm AI matches, and track recovered items.
          </p>
        </div>

        {!isAdmin && (
          <button
            type="button"
            onClick={() => loginDemoMode('admin')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold shadow-sm transition self-start"
          >
            <Lock className="w-3.5 h-3.5" />
            Switch to Admin Demo to Unlock Private Keys
          </button>
        )}
      </div>

      {/* Tab Bar */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
        {tabs.map((t) => {
          const Icon = t.icon;
          const active = activeTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTab(t.id)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition ${
                active
                  ? 'bg-violet-600 text-white shadow-sm'
                  : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {t.label}
            </button>
          );
        })}
      </div>

      {/* Verifications Tab */}
      {activeTab === 'verifications' && (
        <div className="space-y-4">
          {verifications.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center text-sm text-slate-500">
              No ownership verification claims submitted yet.
            </div>
          ) : (
            verifications.map((ver) => {
              const foundRep = reports.find((r) => r.id === ver.foundReportId);
              const lostRep = reports.find((r) => r.id === ver.lostReportId);
              return (
                <div
                  key={ver.id}
                  className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-5 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-bold text-slate-900 text-sm">{ver.claimantName}</span>
                      <StatusBadge status={ver.status} />
                      <span className="px-2.5 py-0.5 rounded-full bg-violet-50 text-violet-700 text-xs font-bold border border-violet-200">
                        Agent Confidence: {ver.aiConfidence}%
                      </span>
                    </div>
                    <span className="text-xs text-slate-400">
                      {new Date(ver.createdAt).toLocaleString()}
                    </span>
                  </div>

                  <div className="text-xs text-slate-600">
                    Claiming: <strong>{foundRep?.title || ver.foundReportId}</strong> (Matched to{' '}
                    <strong>{lostRep?.title || ver.lostReportId}</strong>)
                  </div>

                  {/* Admin-only comparison of claimant answer vs hidden ground truth */}
                  <div className="grid md:grid-cols-2 gap-3 text-xs">
                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                      <div className="font-bold text-slate-800 mb-1">Claimant&apos;s Submitted Answers</div>
                      {ver.answers.map((a, i) => (
                        <div key={i} className="mt-1.5">
                          <div className="text-slate-500">{a.question}</div>
                          <div className="font-semibold text-slate-900 mt-0.5">&ldquo;{a.claimantAnswer}&rdquo;</div>
                        </div>
                      ))}
                    </div>

                    <div className="p-3.5 rounded-xl bg-violet-50/70 border border-violet-200">
                      <div className="flex items-center gap-1.5 font-bold text-violet-900 mb-1">
                        <Lock className="w-3.5 h-3.5" />
                        Admin-Only Expected Private Key
                      </div>
                      {isAdmin ? (
                        <>
                          <p className="text-violet-950 font-medium">
                            Found Report Key: {foundRep?.privateAnswer || 'Not recorded'}
                          </p>
                          {lostRep?.privateAnswer && (
                            <p className="text-violet-800 mt-1">
                              Lost Report Key: {lostRep.privateAnswer}
                            </p>
                          )}
                        </>
                      ) : (
                        <div className="space-y-2 mt-1">
                          <p className="text-violet-900 font-medium">
                            Private verification answers are hidden in non-admin mode.
                          </p>
                          <button
                            type="button"
                            onClick={() => loginDemoMode('admin')}
                            className="px-3 py-1 rounded-lg bg-violet-600 hover:bg-violet-500 text-white text-[11px] font-semibold"
                          >
                            Switch to Admin Demo
                          </button>
                        </div>
                      )}
                      <p className="text-[11px] text-violet-700 mt-2">{ver.aiSummary}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-end gap-2 pt-2 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => reviewVerification(ver.id, 'needs_more_detail')}
                      className="px-3 py-1.5 rounded-lg border border-amber-200 bg-amber-50 hover:bg-amber-100 text-amber-800 text-xs font-semibold"
                    >
                      Request More Detail
                    </button>
                    <button
                      type="button"
                      onClick={() => reviewVerification(ver.id, 'rejected')}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-semibold"
                    >
                      <XCircle className="w-3.5 h-3.5" />
                      Reject Claim
                    </button>
                    <button
                      type="button"
                      onClick={() => reviewVerification(ver.id, 'verified')}
                      className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Approve &amp; Mark Recovered
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {/* Reports Tab */}
      {activeTab === 'reports' && (
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-500 uppercase tracking-wider text-[11px]">
                <th className="py-3 px-4">Item</th>
                <th className="py-3 px-4">Type</th>
                <th className="py-3 px-4">Location</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {reports.map((r) => (
                <tr key={r.id} className="hover:bg-slate-50/70">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      {r.imageUrl ? (
                        <img
                          src={r.imageUrl}
                          alt={r.title}
                          className="w-10 h-10 rounded-lg object-cover border border-slate-200 shrink-0"
                        />
                      ) : (
                        <div className="w-10 h-10 rounded-lg border border-slate-200 shrink-0 bg-navy-900 text-slate-300 flex items-center justify-center text-[9px] font-semibold">
                          N/A
                        </div>
                      )}
                      <div>
                        <div className="font-bold text-slate-900">{r.title}</div>
                        <div className="text-[11px] text-slate-500">{r.category}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <StatusBadge status={r.type} />
                  </td>
                  <td className="py-3 px-4 text-slate-600">{r.location}</td>
                  <td className="py-3 px-4 text-slate-600">{r.date}</td>
                  <td className="py-3 px-4">
                    <select
                      value={r.status}
                      onChange={(e) => updateReportStatus(r.id, e.target.value)}
                      className="px-2.5 py-1 rounded-lg border border-slate-200 bg-white text-xs font-semibold"
                    >
                      <option value="active">Active</option>
                      <option value="matched">Matched</option>
                      <option value="verified">Verified</option>
                      <option value="recovered">Recovered</option>
                    </select>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button
                      type="button"
                      onClick={() => deleteReport(r.id)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-rose-600 hover:bg-rose-50 font-semibold"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Matches Tab */}
      {activeTab === 'matches' && (
        <div className="space-y-3">
          {matches.map((m) => (
            <div
              key={m.id}
              className="bg-white rounded-2xl border border-slate-200/80 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <ScorePill score={m.score} />
                  <StatusBadge status={m.overrideStatus} />
                </div>
                <div className="text-sm font-bold text-slate-900">
                  {m.lostReport.title} ↔ {m.foundReport.title}
                </div>
                <div className="text-xs text-slate-500">
                  {m.lostReport.location} / {m.foundReport.location}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => navigate('match-details', { matchId: m.id })}
                  className="px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700"
                >
                  Inspect
                </button>
                <button
                  type="button"
                  onClick={() => setMatchStatus(m.id, 'confirmed')}
                  className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold"
                >
                  Confirm
                </button>
                <button
                  type="button"
                  onClick={() => setMatchStatus(m.id, 'dismissed')}
                  className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold"
                >
                  Dismiss
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Recovered Items Tab */}
      {activeTab === 'recovered' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {recoveredItems.length === 0 ? (
            <div className="col-span-full bg-white rounded-2xl border border-slate-200 p-10 text-center text-sm text-slate-500">
              No items marked as recovered yet.
            </div>
          ) : (
            recoveredItems.map((item) => (
              <div key={item.id} className="bg-white rounded-2xl border border-emerald-200 p-4 flex items-center gap-4">
                {item.imageUrl ? (
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-16 h-16 rounded-xl object-cover border border-slate-200 shrink-0"
                  />
                ) : (
                  <div className="w-16 h-16 rounded-xl border border-slate-200 shrink-0 bg-navy-900 text-slate-300 flex items-center justify-center text-[10px] font-semibold">
                    N/A
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <StatusBadge status={item.type} />
                    <StatusBadge status="recovered" />
                  </div>
                  <div className="font-bold text-slate-900 text-sm truncate">{item.title}</div>
                  <div className="text-xs text-slate-500 truncate">{item.location} · {item.date}</div>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Users Tab */}
      {activeTab === 'users' && (
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-500 uppercase tracking-wider text-[11px]">
                <th className="py-3 px-4">User</th>
                <th className="py-3 px-4">Role</th>
                <th className="py-3 px-4">Joined</th>
                <th className="py-3 px-4">Reports</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {users.map((u) => (
                <tr key={u.id}>
                  <td className="py-3 px-4">
                    <div className="font-bold text-slate-900">{u.name}</div>
                    <div className="text-[11px] text-slate-500">{u.email}</div>
                  </td>
                  <td className="py-3 px-4 capitalize font-medium">{u.role}</td>
                  <td className="py-3 px-4 text-slate-600">{u.joinedAt}</td>
                  <td className="py-3 px-4 font-semibold">{u.reportsCount || 0}</td>
                  <td className="py-3 px-4">
                    <StatusBadge status={u.status === 'active' ? 'verified' : 'rejected'} label={u.status} />
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button
                      type="button"
                      onClick={() => toggleUserStatus(u.id)}
                      className="px-3 py-1 rounded-lg border border-slate-200 hover:bg-slate-50 font-semibold text-slate-700"
                    >
                      {u.status === 'active' ? 'Suspend' : 'Activate'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
