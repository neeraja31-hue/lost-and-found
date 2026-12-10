import React, { useState } from 'react';
import {
  ArrowLeft,
  ShieldCheck,
  Lock,
  CheckCircle2,
  MapPin,
  Calendar,
  Sparkles,
  AlertCircle,
  Send,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ScorePill, StatusBadge } from '../components/ui/Badge';

export default function MatchDetailsPage() {
  const {
    matches,
    selectedMatchId,
    verifications,
    submitVerification,
    navigate,
    aiConfig,
  } = useApp();

  const match = matches.find((m) => m.id === selectedMatchId) || matches[0];
  const [showVerifyForm, setShowVerifyForm] = useState(false);
  const [answer1, setAnswer1] = useState('');
  const [answer2, setAnswer2] = useState('');
  const [error, setError] = useState('');

  if (!match) {
    return (
      <div className="bg-white rounded-3xl border border-slate-200 p-10 text-center">
        <h2 className="font-bold text-slate-900">No match selected</h2>
        <button
          type="button"
          onClick={() => navigate('ai-matching')}
          className="mt-4 px-4 py-2 rounded-xl bg-violet-600 text-white text-xs font-semibold"
        >
          Back to AI Matching
        </button>
      </div>
    );
  }

  const existingVerifications = verifications.filter((v) => v.matchId === match.id);

  // Build private questions from the found/lost reports WITHOUT EVER revealing privateAnswer
  const primaryQuestion =
    match.foundReport.privateQuestion ||
    match.lostReport.privateQuestion ||
    'Describe any unique stickers, engravings, contents, or marks not shown publicly.';

  const secondaryQuestion =
    'Are there any additional identifying contents, serial digits, or wear marks inside/underneath?';

  const handleVerifySubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!answer1.trim()) {
      setError('Please answer the ownership verification question before submitting.');
      return;
    }
    const payload = [
      { question: primaryQuestion, claimantAnswer: answer1.trim() },
      ...(answer2.trim() ? [{ question: secondaryQuestion, claimantAnswer: answer2.trim() }] : []),
    ];
    submitVerification(match, payload);
    setAnswer1('');
    setAnswer2('');
    setShowVerifyForm(false);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => navigate('ai-matching')}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-navy-950"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to AI Matching
        </button>

        <div className="flex items-center gap-2">
          <ScorePill score={match.score} />
          <StatusBadge status={match.overrideStatus} />
        </div>
      </div>

      {/* Side-by-side Report Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {[
          { label: 'Lost Item Report', report: match.lostReport },
          { label: 'Found Item Report', report: match.foundReport },
        ].map(({ label, report }) => (
          <div
            key={report.id}
            className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden flex flex-col"
          >
            <div className="relative h-56 bg-slate-100">
              {report.imageUrl ? (
                <img src={report.imageUrl} alt={report.title} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-navy-900 to-navy-800 text-slate-300 text-xs font-semibold">
                  No photo attached to this report
                </div>
              )}
              <div className="absolute top-3 left-3 flex items-center gap-2">
                <StatusBadge status={report.type} label={label} />
              </div>
              <div className="absolute top-3 right-3">
                <StatusBadge status={report.status} />
              </div>
            </div>

            <div className="p-6 space-y-3 flex-1">
              <div className="text-xs font-semibold text-violet-600">{report.category}</div>
              <h2 className="text-xl font-extrabold text-navy-950">{report.title}</h2>
              <p className="text-sm text-slate-600 leading-relaxed">{report.description}</p>

              {report.distinguishingFeatures && (
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs text-slate-700">
                  <span className="font-bold text-slate-900 block mb-0.5">Publicly Listed Features</span>
                  {report.distinguishingFeatures}
                </div>
              )}

              <div className="grid grid-cols-2 gap-3 pt-2 text-xs text-slate-600">
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span>{report.location}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span>
                    {report.date} · {report.time}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Match Transparency & Breakdown */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-violet-600" />
              <h3 className="font-bold text-slate-900 text-lg">Why FINDLY AI Flagged This Match ({match.score}%)</h3>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              {aiConfig.visionLabel}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowVerifyForm(!showVerifyForm)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-violet-700 hover:from-violet-500 hover:to-violet-600 text-white text-xs font-semibold shadow-md shadow-violet-600/25 transition"
          >
            <ShieldCheck className="w-4 h-4" />
            {showVerifyForm ? 'Close Verification Form' : 'Request Ownership Verification'}
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {[
            { label: 'Text & Features', val: match.breakdown.text },
            { label: 'Category', val: match.breakdown.category },
            { label: 'Location Proximity', val: match.breakdown.location },
            { label: 'Time Alignment', val: match.breakdown.time },
            { label: aiConfig.hasVisionApi ? 'Vision API' : 'Color Heuristic (Demo)', val: match.breakdown.image },
          ].map((dim) => (
            <div key={dim.label} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
              <div className="text-[11px] font-medium text-slate-500">{dim.label}</div>
              <div className="text-xl font-extrabold text-navy-950 mt-1">{dim.val}%</div>
              <div className="h-1.5 rounded-full bg-slate-200 mt-2 overflow-hidden">
                <div className="h-full bg-violet-600 rounded-full" style={{ width: `${dim.val}%` }} />
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-2">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400">Matching Signals</div>
          <ul className="grid sm:grid-cols-2 gap-2">
            {match.reasons.map((reason, idx) => (
              <li key={idx} className="flex items-start gap-2 text-xs text-slate-700 bg-slate-50 px-3 py-2 rounded-xl border border-slate-200/70">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>{reason}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Private Ownership Verification Form */}
      {showVerifyForm && (
        <form
          onSubmit={handleVerifySubmit}
          className="bg-white rounded-3xl border-2 border-violet-300 shadow-lg p-6 space-y-5 animate-slide-up"
        >
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-violet-100 text-violet-700 flex items-center justify-center shrink-0">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-navy-950 text-lg">Private Ownership Verification Challenge</h3>
              <p className="text-xs text-slate-600 mt-0.5">
                Answer the undisclosed identifying questions below. Expected private answers are encrypted/hidden from claimants and evaluated by the Ownership Verification Agent.
              </p>
            </div>
          </div>

          {error && (
            <div className="flex items-center gap-2 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 px-3.5 py-2.5 text-xs">
              <AlertCircle className="w-4 h-4 shrink-0" />
              {error}
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1.5">
                Question 1: {primaryQuestion}
              </label>
              <textarea
                rows={2}
                required
                value={answer1}
                onChange={(e) => setAnswer1(e.target.value)}
                placeholder="Describe stickers, contents, engravings, lock screen, or unique marks..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1.5">
                Question 2 (Optional): {secondaryQuestion}
              </label>
              <input
                type="text"
                value={answer2}
                onChange={(e) => setAnswer2(e.target.value)}
                placeholder="Any extra private proof (e.g., inside sleeve pocket contents)..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => setShowVerifyForm(false)}
              className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold shadow-sm"
            >
              <Send className="w-3.5 h-3.5" />
              Submit Private Verification
            </button>
          </div>
        </form>
      )}

      {/* Verification Status Timeline (never exposes privateAnswer) */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-6 space-y-4">
        <h3 className="font-bold text-slate-900 text-base">Ownership Verification Status</h3>
        {existingVerifications.length === 0 ? (
          <p className="text-xs text-slate-500">
            No ownership verification submitted for this match yet. Click <strong>Request Ownership Verification</strong> above to initiate verification.
          </p>
        ) : (
          <div className="space-y-3">
            {existingVerifications.map((ver) => (
              <div
                key={ver.id}
                className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold text-slate-900">{ver.claimantName}</span>
                    <StatusBadge status={ver.status} />
                    <span className="text-xs font-semibold text-violet-700">
                      AI Confidence: {ver.aiConfidence}%
                    </span>
                  </div>
                  <p className="text-xs text-slate-600">{ver.aiSummary}</p>
                  <div className="text-[11px] text-slate-400">
                    Submitted {new Date(ver.createdAt).toLocaleString()}
                    {ver.reviewedBy ? ` · Reviewed by ${ver.reviewedBy}` : ''}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
