import React, { useState, useMemo } from 'react';
import {
  GitCompareArrows,
  Sparkles,
  Play,
  Loader2,
  ArrowRight,
  Info,
  MapPin,
  Clock,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ScorePill, StatusBadge } from '../components/ui/Badge';

export default function AIMatchingPage() {
  const { matches, aiConfig, isPipelineRunning, runAgenticPipeline, navigate } = useApp();
  const [minScore, setMinScore] = useState(40);

  const visibleMatches = useMemo(
    () => matches.filter((m) => m.score >= minScore),
    [matches, minScore]
  );

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy-950 tracking-tight">
            AI Matching Engine
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Compares lost and found reports across text similarity, category, location proximity, timestamps, and visual cues.
          </p>
        </div>

        <button
          type="button"
          onClick={() => runAgenticPipeline('AI Matching Rescan')}
          disabled={isPipelineRunning}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-violet-700 hover:from-violet-500 hover:to-violet-600 text-white text-xs font-semibold shadow-md shadow-violet-600/25 disabled:opacity-60 transition self-start"
        >
          {isPipelineRunning ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Scanning Registry...
            </>
          ) : (
            <>
              <Play className="w-4 h-4" />
              Run AI Match Scan
            </>
          )}
        </button>
      </div>

      {/* Transparent Engine Banner */}
      <div className="rounded-2xl bg-violet-50/80 border border-violet-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          <Info className="w-5 h-5 text-violet-700 shrink-0 mt-0.5" />
          <div className="text-xs text-violet-950 leading-relaxed">
            <strong>Engine Transparency:</strong> {aiConfig.visionLabel}.{' '}
            {aiConfig.isDemoAI &&
              'When no external Vision API key is set, visual alignment uses local dominant-color extraction & metadata heuristics rather than claiming cloud computer vision.'}
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0 text-xs font-semibold text-violet-900">
          <span>Min Score: {minScore}%</span>
          <input
            type="range"
            min={35}
            max={90}
            step={5}
            value={minScore}
            onChange={(e) => setMinScore(Number(e.target.value))}
            className="accent-violet-600 w-24"
          />
        </div>
      </div>

      {/* Match Cards */}
      {visibleMatches.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center">
          <GitCompareArrows className="w-10 h-10 text-slate-300 mx-auto mb-3" />
          <h3 className="font-bold text-slate-900">No matches above {minScore}%</h3>
          <p className="text-xs text-slate-500 mt-1">Lower the minimum confidence threshold slider to inspect exploratory matches.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {visibleMatches.map((match) => (
            <div
              key={match.id}
              className="bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md hover:border-violet-200 transition p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
                <div className="flex items-center gap-2.5">
                  <ScorePill score={match.score} />
                  <StatusBadge status={match.overrideStatus} />
                  {match.isDemoAI && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[11px] font-medium">
                      <Sparkles className="w-3 h-3 text-violet-500" />
                      Demo AI Score
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => navigate('match-details', { matchId: match.id })}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-navy-900 hover:bg-navy-800 text-white text-xs font-semibold transition"
                >
                  View Match Details &amp; Verify
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 pt-4 items-center">
                {/* Lost Item */}
                <div className="lg:col-span-5 flex items-center gap-3.5">
                  {match.lostReport.imageUrl ? (
                    <img
                      src={match.lostReport.imageUrl}
                      alt={match.lostReport.title}
                      className="w-20 h-20 rounded-xl object-cover border border-slate-200 shrink-0 bg-slate-100"
                    />
                  ) : (
                    <div className="w-20 h-20 rounded-xl border border-slate-200 shrink-0 bg-navy-900 text-slate-300 flex items-center justify-center text-[10px] font-semibold">
                      No Photo
                    </div>
                  )}
                  <div className="min-w-0">
                    <StatusBadge status="lost" />
                    <h3 className="font-bold text-slate-900 text-sm mt-1 truncate">{match.lostReport.title}</h3>
                    <div className="text-xs text-slate-500 flex items-center gap-1 mt-1">
                      <MapPin className="w-3 h-3 shrink-0" />
                      <span className="truncate">{match.lostReport.location}</span>
                    </div>
                    <div className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                      <Clock className="w-3 h-3 shrink-0" />
                      <span>{match.lostReport.date} · {match.lostReport.time}</span>
                    </div>
                  </div>
                </div>

                {/* Score Bars */}
                <div className="lg:col-span-2 flex flex-col gap-1.5 text-[11px]">
                  {[
                    { label: 'Text', val: match.breakdown.text },
                    { label: 'Location', val: match.breakdown.location },
                    { label: 'Time', val: match.breakdown.time },
                    { label: 'Visual', val: match.breakdown.image },
                  ].map((b) => (
                    <div key={b.label}>
                      <div className="flex justify-between text-slate-600 mb-0.5">
                        <span>{b.label}</span>
                        <span className="font-bold">{b.val}%</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden">
                        <div className="h-full bg-violet-600 rounded-full" style={{ width: `${b.val}%` }} />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Found Item */}
                <div className="lg:col-span-5 flex items-center gap-3.5">
                  {match.foundReport.imageUrl ? (
                    <img
                      src={match.foundReport.imageUrl}
                      alt={match.foundReport.title}
                      className="w-20 h-20 rounded-xl object-cover border border-slate-200 shrink-0 bg-slate-100"
                    />
                  ) : (
                    <div className="w-20 h-20 rounded-xl border border-slate-200 shrink-0 bg-navy-900 text-slate-300 flex items-center justify-center text-[10px] font-semibold">
                      No Photo
                    </div>
                  )}
                  <div className="min-w-0">
                    <StatusBadge status="found" />
                    <h3 className="font-bold text-slate-900 text-sm mt-1 truncate">{match.foundReport.title}</h3>
                    <div className="text-xs text-slate-500 flex items-center gap-1 mt-1">
                      <MapPin className="w-3 h-3 shrink-0" />
                      <span className="truncate">{match.foundReport.location}</span>
                    </div>
                    <div className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                      <Clock className="w-3 h-3 shrink-0" />
                      <span>{match.foundReport.date} · {match.foundReport.time}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Reasons */}
              <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap gap-2">
                {match.reasons.map((r, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200/80 text-[11px] text-slate-700"
                  >
                    {r}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
