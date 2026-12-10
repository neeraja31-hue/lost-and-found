import React, { useState } from 'react';
import { Bell, CheckCheck, GitCompareArrows, ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function NotificationsPage() {
  const { notifications, markNotificationRead, markAllNotificationsRead, navigate } = useApp();
  const [filter, setFilter] = useState('all');

  const visible = notifications.filter((n) => (filter === 'all' ? true : n.type === filter));
  const unreadCount = notifications.filter((n) => !n.read).length;

  const iconForType = (type) => {
    if (type === 'match') return <GitCompareArrows className="w-4 h-4 text-violet-600" />;
    if (type === 'recovery') return <CheckCircle2 className="w-4 h-4 text-emerald-600" />;
    return <ShieldCheck className="w-4 h-4 text-amber-600" />;
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy-950 tracking-tight">Notifications</h1>
          <p className="text-sm text-slate-600 mt-1">
            Potential match alerts, ownership verification updates, and recovery confirmations.
          </p>
        </div>

        <button
          type="button"
          onClick={markAllNotificationsRead}
          disabled={unreadCount === 0}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 disabled:opacity-50 text-xs font-semibold text-slate-700 self-start"
        >
          <CheckCheck className="w-4 h-4 text-violet-600" />
          Mark All Read ({unreadCount})
        </button>
      </div>

      {/* Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'all', label: 'All Alerts' },
          { id: 'match', label: 'Potential Matches' },
          { id: 'verification', label: 'Verification Updates' },
          { id: 'recovery', label: 'Recovery Status' },
        ].map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFilter(f.id)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition ${
              filter === f.id
                ? 'bg-navy-900 text-white border-navy-900'
                : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center">
          <Bell className="w-10 h-10 text-slate-300 mx-auto mb-3" />
          <h3 className="font-bold text-slate-900">No notifications in this category</h3>
          <p className="text-xs text-slate-500 mt-1">New match and verification alerts will appear here automatically.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {visible.map((n) => (
            <div
              key={n.id}
              onClick={() => markNotificationRead(n.id)}
              className={`rounded-2xl border p-4 sm:p-5 transition cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                n.read
                  ? 'bg-white border-slate-200/80'
                  : 'bg-violet-50/50 border-violet-200 shadow-sm'
              }`}
            >
              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-white border border-slate-200 flex items-center justify-center shrink-0 mt-0.5">
                  {iconForType(n.type)}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-bold text-slate-900">{n.title}</h3>
                    {!n.read && <span className="w-2 h-2 rounded-full bg-violet-600" />}
                  </div>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">{n.message}</p>
                  <div className="text-[11px] text-slate-400 mt-1.5">
                    {new Date(n.createdAt).toLocaleString()}
                  </div>
                </div>
              </div>

              {n.relatedMatchId && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    markNotificationRead(n.id);
                    navigate('match-details', { matchId: n.relatedMatchId });
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-navy-900 hover:bg-navy-800 text-white text-xs font-semibold shrink-0 self-start sm:self-center"
                >
                  Open Match <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
