import React from 'react';
import {
  Sparkles,
  ArrowRight,
  Search,
  ShieldCheck,
  Bot,
  Clock,
  MapPin,
  Camera,
  CheckCircle2,
  BellRing,
  FilePlus2,
  PackageCheck,
  FileSearch,
  GitCompareArrows,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function LandingPage() {
  const { navigate, loginDemoMode, reports, matches, currentUser, aiConfig } = useApp();

  const lostCount = reports.filter((r) => r.type === 'lost').length;
  const foundCount = reports.filter((r) => r.type === 'found').length;
  const recoveredCount = reports.filter((r) => r.status === 'recovered').length;
  const topMatch = matches[0] || null;

  const agents = [
    {
      num: 'Agent 01',
      name: 'Report Analysis Agent',
      icon: FileSearch,
      desc: 'Normalizes descriptions, extracts semantic tokens & color cues, and structures private verification questions.',
    },
    {
      num: 'Agent 02',
      name: 'Matching Agent',
      icon: GitCompareArrows,
      desc: 'Compares lost and found reports across text, category, location proximity, timestamps, and visual cues.',
    },
    {
      num: 'Agent 03',
      name: 'Ownership Verification Agent',
      icon: ShieldCheck,
      desc: 'Evaluates claimant responses against undisclosed private item details without ever revealing hidden answers.',
    },
    {
      num: 'Agent 04',
      name: 'Notification Agent',
      icon: BellRing,
      desc: 'Dispatches high-confidence match alerts, verification status updates, and recovery confirmations.',
    },
  ];

  const features = [
    {
      icon: Camera,
      title: 'Visual & Color Signal Analysis',
      desc: 'Upload photos with instant preview. Extracts dominant color palettes locally (or connects to Vision API when configured).',
    },
    {
      icon: Bot,
      title: 'Multi-Agent AI Pipeline',
      desc: 'Four specialized agents handle intake analysis, cross-report matching, private verification, and instant notifications.',
    },
    {
      icon: MapPin,
      title: 'Location & Time Alignment',
      desc: 'Weighs building/zone proximity alongside realistic loss-to-recovery timestamps to eliminate false positives.',
    },
    {
      icon: ShieldCheck,
      title: 'Zero-Leak Ownership Verification',
      desc: 'Claimants answer private questions about stickers, contents, or marks—hidden answers are never exposed.',
    },
    {
      icon: Clock,
      title: 'Transparent 0–100 Match Scores',
      desc: 'Every match explains exactly why two reports align across text, category, location, time, and visual attributes.',
    },
    {
      icon: BellRing,
      title: 'Instant Match & Recovery Alerts',
      desc: 'Owners and finders receive immediate notifications the moment a high-confidence match or verification update occurs.',
    },
  ];

  const steps = [
    {
      num: '01',
      title: 'Submit a Lost or Found Report',
      desc: 'Add item details, location, time, photo, and a private verification question only the real owner can answer.',
    },
    {
      num: '02',
      title: 'Report Analysis & Matching Agents',
      desc: 'FINDLY normalizes descriptors, synonyms, timestamps, and locations to compute transparent 0–100 match scores.',
    },
    {
      num: '03',
      title: 'Private Ownership Verification',
      desc: 'Claimants prove ownership by answering undisclosed identifying questions evaluated by our Verification Agent.',
    },
    {
      num: '04',
      title: 'Safe Recovery & Handoff',
      desc: 'Once verified, both parties are notified and the item status updates to Recovered in the live registry.',
    },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 bg-navy-950/95 backdrop-blur border-b border-white/10 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-violet-700 flex items-center justify-center shadow-lg shadow-violet-600/30">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="font-extrabold text-lg tracking-tight">FINDLY</span>
              <span className="hidden sm:inline text-xs text-violet-300 ml-2">Smart Lost &amp; Found Assistant</span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm text-slate-300">
            <a href="#how-it-works" className="hover:text-white transition">How It Works</a>
            <a href="#features" className="hover:text-white transition">Features</a>
            <button type="button" onClick={() => navigate('browse')} className="hover:text-white transition">
              Browse Items
            </button>
            <button type="button" onClick={() => navigate('ai-matching')} className="hover:text-white transition">
              AI Matches
            </button>
          </nav>

          <div className="flex items-center gap-2.5">
            {currentUser ? (
              <button
                type="button"
                onClick={() => navigate('dashboard')}
                className="px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-xs sm:text-sm font-semibold text-white transition"
              >
                Open Dashboard
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => loginDemoMode('guest')}
                  className="hidden sm:inline-flex px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-xs sm:text-sm font-medium text-white transition"
                >
                  Live Demo
                </button>
                <button
                  type="button"
                  onClick={() => navigate('auth')}
                  className="px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-xs sm:text-sm font-semibold text-white shadow-md shadow-violet-700/30 transition"
                >
                  Sign In
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-navy-950 bg-navy-grid text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-violet-500/15 border border-violet-400/30 text-violet-200 text-xs font-semibold">
              <Bot className="w-4 h-4 text-violet-300" />
              Powered by 4 Specialized AI Recovery Agents
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08]">
              Lost Something?{' '}
              <span className="bg-gradient-to-r from-violet-400 via-fuchsia-300 to-sky-300 bg-clip-text text-transparent">
                Let AI Find It.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
              FINDLY connects people who lost belongings with finders using multi-signal AI matching across descriptions,
              visual color cues, locations, and timestamps—backed by private ownership verification.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={() => navigate('report-lost')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold text-sm shadow-lg shadow-violet-600/35 transition"
              >
                <FilePlus2 className="w-4 h-4" />
                Report Lost Item
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => navigate('report-found')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white text-navy-950 hover:bg-slate-100 font-semibold text-sm shadow-lg transition"
              >
                <PackageCheck className="w-4 h-4 text-violet-600" />
                Report Found Item
              </button>

              <button
                type="button"
                onClick={() => loginDemoMode('guest')}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl border border-white/20 hover:bg-white/10 text-slate-200 font-semibold text-sm transition"
              >
                Explore Demo Workspace
              </button>
            </div>

            <div className="pt-4 flex flex-wrap items-center gap-6 text-xs text-slate-400">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                Zero-config instant demo mode
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                Explainable 0–100 AI scores
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                Private anti-fraud verification
              </span>
            </div>
          </div>

          {/* Interactive Match Preview Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-navy-900/90 border border-white/15 p-5 shadow-2xl space-y-4 backdrop-blur">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-xs font-semibold text-slate-200">
                    Live AI Match Snapshot {aiConfig.isDemoAI ? '(Demo AI)' : ''}
                  </span>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-400/30">
                  {topMatch ? `${topMatch.score}% Confidence` : 'Ready'}
                </span>
              </div>

              {topMatch ? (
                <>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-xl bg-white/5 border border-white/10 p-3">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-rose-300">Lost Report</span>
                      <div className="text-sm font-bold text-white mt-1 line-clamp-1">{topMatch.lostReport.title}</div>
                      <div className="text-[11px] text-slate-400 mt-1 line-clamp-1">
                        {topMatch.lostReport.location} · {topMatch.lostReport.time}
                      </div>
                    </div>
                    <div className="rounded-xl bg-white/5 border border-white/10 p-3">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-teal-300">Found Report</span>
                      <div className="text-sm font-bold text-white mt-1 line-clamp-1">{topMatch.foundReport.title}</div>
                      <div className="text-[11px] text-slate-400 mt-1 line-clamp-1">
                        {topMatch.foundReport.location} · {topMatch.foundReport.time}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between text-slate-300">
                      <span>Text &amp; Feature Similarity</span>
                      <span className="font-semibold text-violet-300">{topMatch.breakdown.text}%</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-violet-500 to-fuchsia-400 rounded-full transition-all"
                        style={{ width: `${topMatch.breakdown.text}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-slate-300 pt-1">
                      <span>Location &amp; Timestamp Alignment</span>
                      <span className="font-semibold text-emerald-300">
                        {Math.round((topMatch.breakdown.location + topMatch.breakdown.time) / 2)}%
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full transition-all"
                        style={{ width: `${Math.round((topMatch.breakdown.location + topMatch.breakdown.time) / 2)}%` }}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => navigate('match-details', { matchId: topMatch.id })}
                      className="py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold transition flex items-center justify-center gap-1.5"
                    >
                      Inspect Top Match
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate('ai-matching')}
                      className="py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-slate-200 text-xs font-semibold transition flex items-center justify-center gap-1.5"
                    >
                      <Search className="w-3.5 h-3.5" />
                      All {matches.length} Matches
                    </button>
                  </div>
                </>
              ) : (
                <div className="py-6 text-center text-xs text-slate-300">
                  Submit a lost or found report to see live AI match comparisons.
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Live Statistics Band */}
      <section className="border-b border-slate-200 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { label: 'Active Lost Reports', value: lostCount, sub: 'Tracked with AI embeddings' },
            { label: 'Found Submissions', value: foundCount, sub: 'Awaiting owner verification' },
            { label: 'AI Potential Matches', value: matches.length, sub: 'Ranked with explainable scores' },
            { label: 'Successfully Recovered', value: recoveredCount, sub: 'Verified returns in registry' },
          ].map((stat) => (
            <div key={stat.label} className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm">
              <div className="text-3xl font-extrabold text-navy-950">{stat.value}</div>
              <div className="text-sm font-semibold text-slate-800 mt-1">{stat.label}</div>
              <div className="text-xs text-slate-500 mt-0.5">{stat.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-violet-600">How FINDLY Works</span>
          <h2 className="text-3xl font-extrabold text-navy-950 mt-2">From Loss to Verified Recovery in 4 Steps</h2>
          <p className="text-slate-600 text-sm sm:text-base mt-3">
            Every report triggers our coordinated agent workflow—reducing manual searching and preventing fraudulent claims.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s) => (
            <div
              key={s.num}
              className="rounded-2xl border border-slate-200 bg-white p-6 hover:border-violet-300 hover:shadow-md transition"
            >
              <div className="w-10 h-10 rounded-xl bg-violet-50 text-violet-700 font-extrabold text-sm flex items-center justify-center border border-violet-200 mb-4">
                {s.num}
              </div>
              <h3 className="font-bold text-slate-900 text-base">{s.title}</h3>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Feature Cards */}
      <section id="features" className="bg-slate-50 border-t border-slate-200/80 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-violet-600">Platform Capabilities</span>
              <h2 className="text-3xl font-extrabold text-navy-950 mt-2">Built Like a Production Recovery Network</h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('dashboard')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-violet-600 hover:text-violet-700"
            >
              Open Interactive Dashboard <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => {
              const Icon = f.icon;
              return (
                <div
                  key={f.title}
                  className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm hover:shadow-md hover:border-violet-200 transition"
                >
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-navy-900 to-violet-700 text-white flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-slate-900 text-base">{f.title}</h3>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Four-Agent AI Workflow Architecture */}
      <section className="bg-navy-950 text-white py-16 sm:py-20 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-violet-300">
                Autonomous Recovery Pipeline
              </span>
              <h2 className="text-3xl font-extrabold mt-2">Four Specialized AI Agents Working Together</h2>
              <p className="text-sm text-slate-300 mt-2 max-w-2xl">
                Every submission moves through a transparent four-agent pipeline. Without external API keys, FINDLY runs a deterministic Demo AI simulation locally in your browser.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('agents')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-xs font-semibold text-white transition self-start md:self-auto"
            >
              <Bot className="w-4 h-4" />
              Open Live Agent Console
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {agents.map((a) => {
              const Icon = a.icon;
              return (
                <div
                  key={a.name}
                  className="rounded-2xl bg-white/5 border border-white/10 p-5 hover:border-violet-400/50 hover:bg-white/[0.07] transition"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-violet-600/25 border border-violet-400/30 text-violet-300 flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-violet-300">{a.num}</span>
                  </div>
                  <h3 className="font-bold text-white text-base">{a.name}</h3>
                  <p className="text-xs text-slate-300 mt-2 leading-relaxed">{a.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-navy-950 text-slate-400 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col lg:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-violet-600 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-white">FINDLY</span>
            <span className="text-xs text-slate-400">— Smart Lost &amp; Found Assistant</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-5 text-xs">
            <button type="button" onClick={() => navigate('report-lost')} className="hover:text-white transition">
              Report Lost
            </button>
            <button type="button" onClick={() => navigate('report-found')} className="hover:text-white transition">
              Report Found
            </button>
            <button type="button" onClick={() => navigate('browse')} className="hover:text-white transition">
              Browse Registry
            </button>
            <button type="button" onClick={() => navigate('agents')} className="hover:text-white transition">
              AI Agents
            </button>
            <button type="button" onClick={() => navigate('admin')} className="hover:text-white transition">
              Admin Console
            </button>
          </div>
          <div className="text-[11px] text-slate-500 text-center lg:text-right">
            Demo Mode · Browser localStorage only (not shared cloud storage) · Transparent Demo AI
          </div>
        </div>
      </footer>
    </div>
  );
}
