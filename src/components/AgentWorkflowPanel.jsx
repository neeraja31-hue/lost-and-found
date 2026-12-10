import React from 'react';
import {
  Bot,
  FileSearch,
  GitCompareArrows,
  ShieldCheck,
  BellRing,
  Play,
  Loader2,
  Sparkles,
  CheckCircle2,
  Clock,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const AGENT_META = [
  {
    name: 'Report Analysis Agent',
    icon: FileSearch,
    role: 'Parses item descriptions, extracts semantic tokens, color cues & validates hidden verification prompts.',
  },
  {
    name: 'Matching Agent',
    icon: GitCompareArrows,
    role: 'Scores lost ↔ found pairs across text, category, location proximity, time alignment & visual heuristics.',
  },
  {
    name: 'Ownership Verification Agent',
    icon: ShieldCheck,
    role: 'Evaluates claimant responses against undisclosed private item details without exposing answers.',
  },
  {
    name: 'Notification Agent',
    icon: BellRing,
    role: 'Routes real-time match alerts, verification updates & recovery confirmations to owners and finders.',
  },
];

export default function AgentWorkflowPanel({ compact = false }) {
  const { agentStates, agentLogs, aiConfig, isPipelineRunning, runAgenticPipeline } = useApp();

  return (
    <section className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-navy-950 via-navy-900 to-navy-800 px-5 py-4 text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-start sm:items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-violet-600/25 border border-violet-400/30 flex items-center justify-center shrink-0">
            <Bot className="w-5 h-5 text-violet-300" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-base font-bold tracking-tight">Agentic AI Workflow Engine</h2>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-violet-500/20 text-violet-200 border border-violet-400/30">
                <Sparkles className="w-3 h-3" />
                {aiConfig.isDemoAI ? 'Demo AI (Rule-Based Simulation)' : 'Live AI Connected'}
              </span>
            </div>
            <p className="text-xs text-slate-300 mt-0.5">
              4 autonomous agents coordinate intake, matching, verification, and user alerts.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => runAgenticPipeline('Manual Pipeline Scan')}
          disabled={isPipelineRunning}
          className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-60 text-white text-xs font-semibold shadow-sm transition cursor-pointer shrink-0"
        >
          {isPipelineRunning ? (
            <>
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              Running Agents...
            </>
          ) : (
            <>
              <Play className="w-3.5 h-3.5" />
              Run Agent Pipeline
            </>
          )}
        </button>
      </div>

      {/* 4 Specialized Agents Grid */}
      <div className="p-5 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3.5">
        {AGENT_META.map((agent, idx) => {
          const Icon = agent.icon;
          const live = agentStates[agent.name] || { status: 'idle', lastRun: 'Ready', detail: agent.role };
          const isRunning = live.status === 'running';
          const isCompleted = live.status === 'completed';

          return (
            <div
              key={agent.name}
              className={`rounded-xl border p-4 transition-all ${
                isRunning
                  ? 'border-violet-400 bg-violet-50/60 ring-2 ring-violet-200'
                  : isCompleted
                  ? 'border-emerald-200 bg-emerald-50/30'
                  : 'border-slate-200 bg-slate-50/60'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <div className="flex items-center gap-2">
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                      isRunning
                        ? 'bg-violet-600 text-white'
                        : isCompleted
                        ? 'bg-emerald-600 text-white'
                        : 'bg-navy-900 text-violet-300'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Step {idx + 1}
                  </span>
                </div>

                <span
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                    isRunning
                      ? 'bg-violet-100 text-violet-700'
                      : isCompleted
                      ? 'bg-emerald-100 text-emerald-700'
                      : 'bg-slate-200/80 text-slate-600'
                  }`}
                >
                  {isRunning ? (
                    <Loader2 className="w-3 h-3 animate-spin" />
                  ) : isCompleted ? (
                    <CheckCircle2 className="w-3 h-3" />
                  ) : (
                    <Clock className="w-3 h-3" />
                  )}
                  {isRunning ? 'Running' : isCompleted ? 'Done' : 'Standby'}
                </span>
              </div>

              <h3 className="text-sm font-bold text-slate-900">{agent.name}</h3>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                {compact ? live.detail : agent.role}
              </p>
              <div className="mt-3 pt-2.5 border-t border-slate-200/70 flex items-center justify-between text-[11px] text-slate-500">
                <span className="truncate pr-2">{live.detail}</span>
                <span className="font-mono shrink-0 text-slate-400">{live.lastRun}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Activity Logs */}
      <div className="px-5 pb-5">
        <div className="rounded-xl border border-slate-200 bg-slate-950 text-slate-100 p-4">
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-violet-300">
              Live Agent Activity Stream
            </span>
            <span className="text-[11px] text-slate-400">{agentLogs.length} events recorded</span>
          </div>
          <div className={`space-y-2 overflow-y-auto pr-1 ${compact ? 'max-h-36' : 'max-h-56'}`}>
            {agentLogs.slice(0, compact ? 5 : 15).map((log) => (
              <div
                key={log.id}
                className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 text-xs py-1.5 border-b border-slate-800/80 last:border-0"
              >
                <span className="font-mono text-[11px] text-slate-400 shrink-0">
                  {new Date(log.timestamp).toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit',
                    second: '2-digit',
                  })}
                </span>
                <span className="inline-flex items-center px-2 py-0.5 rounded bg-violet-500/20 text-violet-300 font-semibold text-[11px] shrink-0 w-fit">
                  {log.agent}
                </span>
                <span className="text-slate-200 leading-snug">{log.message}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
