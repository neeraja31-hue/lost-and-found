import React from 'react';

const STATUS_STYLES = {
  active: 'bg-sky-50 text-sky-700 border-sky-200',
  matched: 'bg-violet-50 text-violet-700 border-violet-200',
  verified: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  recovered: 'bg-emerald-100 text-emerald-800 border-emerald-300',
  pending_review: 'bg-amber-50 text-amber-700 border-amber-200',
  ai_pre_verified: 'bg-violet-50 text-violet-700 border-violet-200',
  needs_more_detail: 'bg-orange-50 text-orange-700 border-orange-200',
  rejected: 'bg-rose-50 text-rose-700 border-rose-200',
  lost: 'bg-rose-50 text-rose-700 border-rose-200',
  found: 'bg-teal-50 text-teal-700 border-teal-200',
  confirmed: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  dismissed: 'bg-slate-100 text-slate-600 border-slate-200',
  potential: 'bg-violet-50 text-violet-700 border-violet-200',
};

export function StatusBadge({ status, label }) {
  const normalized = (status || 'active').toLowerCase();
  const style = STATUS_STYLES[normalized] || 'bg-slate-100 text-slate-700 border-slate-200';
  const text = label || normalized.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${style}`}>
      {text}
    </span>
  );
}

export function ScorePill({ score }) {
  let color = 'bg-slate-100 text-slate-700 border-slate-200';
  if (score >= 80) color = 'bg-emerald-50 text-emerald-700 border-emerald-200';
  else if (score >= 60) color = 'bg-violet-50 text-violet-700 border-violet-200';
  else if (score >= 40) color = 'bg-amber-50 text-amber-700 border-amber-200';

  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold border ${color}`}>
      {score}% Match
    </span>
  );
}
