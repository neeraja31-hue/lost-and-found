import React, { useState } from 'react';
import { Sparkles, Mail, Lock, User, ArrowRight, Shield, UserCheck, AlertCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function AuthPage() {
  const { login, signup, loginDemoMode, navigate } = useApp();
  const [mode, setMode] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.trim().length < 4) {
      setError('Password must be at least 4 characters.');
      return;
    }
    const result = mode === 'login' ? login(email, password) : signup(name, email, password);
    if (!result.ok) {
      setError(result.error);
    }
  };

  return (
    <div className="min-h-screen bg-navy-950 bg-navy-grid flex items-center justify-center p-4">
      <div className="max-w-4xl w-full grid md:grid-cols-12 bg-white rounded-3xl overflow-hidden shadow-2xl border border-white/10">
        {/* Left Brand Panel */}
        <div className="md:col-span-5 bg-gradient-to-br from-navy-950 via-navy-900 to-violet-950 text-white p-8 flex flex-col justify-between">
          <div>
            <button
              type="button"
              onClick={() => navigate('landing')}
              className="flex items-center gap-2.5 text-left"
            >
              <div className="w-9 h-9 rounded-xl bg-violet-600 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="font-extrabold text-xl tracking-tight">FINDLY</span>
            </button>

            <h2 className="text-2xl font-bold mt-8 leading-snug">
              AI-assisted recovery with zero-leak verification.
            </h2>
            <p className="text-sm text-slate-300 mt-3 leading-relaxed">
              Sign in to manage your lost &amp; found reports, inspect AI match breakdowns, and verify ownership securely.
            </p>
          </div>

          <div className="mt-8 space-y-2.5 pt-6 border-t border-white/10">
            <div className="text-[11px] uppercase tracking-wider font-semibold text-violet-300">
              Instant Judge &amp; Demo Access
            </div>
            <button
              type="button"
              onClick={() => loginDemoMode('user')}
              className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-semibold transition"
            >
              <span className="flex items-center gap-2">
                <UserCheck className="w-4 h-4 text-violet-300" />
                Demo User (Alex Rivera)
              </span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => loginDemoMode('admin')}
              className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-semibold transition"
            >
              <span className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-emerald-300" />
                Demo Admin Console
              </span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => loginDemoMode('guest')}
              className="w-full flex items-center justify-center px-4 py-2 rounded-xl border border-white/20 hover:bg-white/10 text-xs font-medium text-slate-200 transition"
            >
              Continue as Guest (No Account)
            </button>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="md:col-span-7 p-8 sm:p-10">
          <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-xl w-fit mb-6">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setError('');
              }}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition ${
                mode === 'login' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('signup');
                setError('');
              }}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition ${
                mode === 'signup' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Create Account
            </button>
          </div>

          <h1 className="text-2xl font-extrabold text-navy-950">
            {mode === 'login' ? 'Welcome back' : 'Create your FINDLY account'}
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            {mode === 'login'
              ? 'Demo localStorage auth is active—any email & password works immediately.'
              : 'Register locally in seconds to track reports and match alerts.'}
          </p>

          {error && (
            <div className="mt-4 flex items-center gap-2 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 px-3.5 py-2.5 text-xs font-medium">
              <AlertCircle className="w-4 h-4 shrink-0" />
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {mode === 'signup' && (
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Full Name</label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Rivera"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Email Address</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex.rivera@findly.demo"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-violet-600 to-violet-700 hover:from-violet-500 hover:to-violet-600 text-white font-semibold text-sm shadow-md shadow-violet-600/25 transition flex items-center justify-center gap-2"
            >
              {mode === 'login' ? 'Sign In to FINDLY' : 'Create Account'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-slate-100 space-y-2 text-xs text-slate-500">
            <div className="flex items-center justify-between gap-2">
              <span>Seeded demo email: alex.rivera@findly.demo</span>
              <button
                type="button"
                onClick={() => navigate('landing')}
                className="font-semibold text-violet-600 hover:text-violet-700 shrink-0"
              >
                Back to Home
              </button>
            </div>
            <p className="text-[11px] text-slate-400">
              Privacy &amp; Demo Notice: Accounts and reports are stored locally in your browser&apos;s localStorage for demonstration only—not shared multi-user cloud storage.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
