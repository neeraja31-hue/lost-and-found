import React from 'react';
import AgentWorkflowPanel from '../components/AgentWorkflowPanel';
import { useApp } from '../context/AppContext';
import { Cpu, Database, Eye } from 'lucide-react';

export default function AgentsPage() {
  const { aiConfig } = useApp();

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-navy-950 tracking-tight">
          Agentic AI Workflow Orchestrator
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          Inspect and trigger FINDLY&apos;s four specialized recovery agents in real time.
        </p>
      </div>

      <AgentWorkflowPanel />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200/80 p-5">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-violet-700 mb-2">
            <Cpu className="w-4 h-4" />
            Matching Logic
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            Deterministic weighted scoring across text &amp; synonym tokens (38%), location proximity (22%), category (18%), temporal alignment (12%), and visual cues (10%).
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 p-5">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-violet-700 mb-2">
            <Eye className="w-4 h-4" />
            Vision Status
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            {aiConfig.visionLabel}. Uploaded photos extract dominant colors locally via HTML5 Canvas without fabricating external computer-vision claims.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 p-5">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-violet-700 mb-2">
            <Database className="w-4 h-4" />
            Storage Layer
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            {aiConfig.backendLabel}. All reports, verification decisions, and agent logs persist across browser reloads.
          </p>
        </div>
      </div>
    </div>
  );
}
