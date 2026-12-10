import React, { useState } from 'react';
import {
  Sparkles,
  LayoutDashboard,
  PlusCircle,
  PackageCheck,
  Search,
  GitCompareArrows,
  Bell,
  ShieldAlert,
  LogOut,
  LogIn,
  Menu,
  X,
  Bot,
  RotateCcw,
  CheckCircle2,
  Info,
  AlertCircle,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function AppShell({ children }) {
  const {
    currentPage,
    navigate,
    currentUser,
    notifications,
    matches,
    logout,
    loginDemoMode,
    handleResetDemo,
    toasts,
    aiConfig,
  } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'report-lost', label: 'Report Lost Item', icon: PlusCircle },
    { id: 'report-found', label: 'Report Found Item', icon: PackageCheck },
    { id: 'browse', label: 'Browse Items', icon: Search },
    { id: 'ai-matching', label: 'AI Matching', icon: GitCompareArrows, badge: matches.length },
    { id: 'notifications', label: 'Notifications', icon: Bell, badge: unreadCount || null },
    { id: 'agents', label: 'AI Agent Workflow', icon: Bot },
    { id: 'admin', label: 'Admin Console', icon: ShieldAlert },
  ];

  const handleNav = (id) => {
    navigate(id);
    setMobileOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col lg:flex-row">
      {/* Mobile Header */}
      <header className="lg:hidden bg-navy-950 text-white px-4 py-3 flex items-center justify-between sticky top-0 z-30 border-b border-white/10">
        <button
          type="button"
          onClick={() => handleNav('landing')}
          className="flex items-center gap-2.5 text-left"
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-violet-700 flex items-center justify-center shadow-md shadow-violet-600/30">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <div>
            <span className="font-extrabold tracking-tight text-base">FINDLY</span>
            <span className="block text-[10px] text-violet-300 leading-none">Smart AI Assistant</span>
          </div>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => handleNav('notifications')}
            className="relative p-2 rounded-lg bg-white/5 hover:bg-white/10"
            aria-label="Notifications"
          >
            <Bell className="w-5 h-5 text-slate-200" />
            {unreadCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-violet-500 text-[10px] font-bold flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 rounded-lg bg-white/5 hover:bg-white/10"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-72 lg:w-64 bg-navy-950 text-slate-200 flex flex-col border-r border-white/10 transform transition-transform duration-200 lg:static lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-5 border-b border-white/10 flex items-center justify-between">
          <button
            type="button"
            onClick={() => handleNav('landing')}
            className="flex items-center gap-3 text-left group"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-violet-700 flex items-center justify-center shadow-lg shadow-violet-600/30 group-hover:scale-105 transition">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="font-extrabold text-white tracking-tight text-lg leading-none">FINDLY</div>
              <div className="text-[11px] text-violet-300 mt-1">Lost &amp; Found AI</div>
            </div>
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="lg:hidden p-1.5 rounded-lg hover:bg-white/10"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active =
              currentPage === item.id ||
              (item.id === 'ai-matching' && currentPage === 'match-details');
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
                  active
                    ? 'bg-gradient-to-r from-violet-600 to-violet-700 text-white shadow-md shadow-violet-950/50'
                    : 'text-slate-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon className="w-4 h-4 shrink-0" />
                  {item.label}
                </span>
                {item.badge ? (
                  <span
                    className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                      active ? 'bg-white/20 text-white' : 'bg-violet-600/25 text-violet-300'
                    }`}
                  >
                    {item.badge}
                  </span>
                ) : null}
              </button>
            );
          })}
        </nav>

        {/* Demo Mode Controls & User Card */}
        <div className="p-3 border-t border-white/10 space-y-2.5">
          <div className="rounded-xl bg-white/5 border border-white/10 p-3">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-violet-300 mb-2">
              Quick Demo Switcher
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => loginDemoMode('user')}
                className="px-2 py-1.5 rounded-lg bg-white/5 hover:bg-violet-600/30 text-[11px] font-medium text-slate-200 transition"
              >
                User Demo
              </button>
              <button
                type="button"
                onClick={() => loginDemoMode('admin')}
                className="px-2 py-1.5 rounded-lg bg-white/5 hover:bg-violet-600/30 text-[11px] font-medium text-slate-200 transition"
              >
                Admin Demo
              </button>
            </div>
            <button
              type="button"
              onClick={handleResetDemo}
              className="mt-2 w-full flex items-center justify-center gap-1.5 px-2 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-[11px] text-slate-300 transition"
            >
              <RotateCcw className="w-3 h-3" />
              Reset Demo Data
            </button>
          </div>

          {currentUser ? (
            <div className="flex items-center justify-between gap-2 px-2 py-1.5">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-full bg-violet-600 text-white text-xs font-bold flex items-center justify-center shrink-0">
                  {currentUser.avatarInitials || 'U'}
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-white truncate">{currentUser.name}</div>
                  <div className="text-[11px] text-slate-400 capitalize truncate">{currentUser.role} mode</div>
                </div>
              </div>
              <button
                type="button"
                onClick={logout}
                title="Sign Out"
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => handleNav('auth')}
              className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold transition"
            >
              <LogIn className="w-4 h-4" />
              Sign In / Create Account
            </button>
          )}
        </div>
      </aside>

      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Demo/Config Status Bar */}
        <div className="bg-white border-b border-slate-200 px-4 sm:px-8 py-2.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs text-slate-600">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-violet-50 text-violet-700 font-semibold border border-violet-200">
              <span className="w-1.5 h-1.5 rounded-full bg-violet-600 animate-pulse" />
              {aiConfig.isDemoAI ? 'Demo AI Mode' : 'Vision AI Active'}
            </span>
            <span className="hidden sm:inline text-slate-500">
              {aiConfig.backendLabel} · Demo data stays in your browser only
            </span>
          </div>

          <div className="flex items-center gap-2">
            {!currentUser && (
              <button
                type="button"
                onClick={() => loginDemoMode('guest')}
                className="text-xs font-semibold text-violet-600 hover:text-violet-700 px-2.5 py-1 rounded-lg hover:bg-violet-50 transition"
              >
                Explore as Guest
              </button>
            )}
            <button
              type="button"
              onClick={() => handleNav('landing')}
              className="text-xs font-medium text-slate-500 hover:text-slate-900 px-2.5 py-1 rounded-lg hover:bg-slate-100 transition"
            >
              Public Home
            </button>
          </div>
        </div>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">{children}</main>
      </div>

      {/* Toast Notifications */}
      <div className="fixed bottom-4 right-4 z-50 space-y-2 max-w-sm w-full pointer-events-none px-4 sm:px-0">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className="pointer-events-auto flex items-start gap-2.5 bg-navy-950 text-white px-4 py-3 rounded-xl shadow-xl border border-white/10 animate-slide-up text-xs"
          >
            {toast.type === 'error' ? (
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
            ) : toast.type === 'info' ? (
              <Info className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
            ) : (
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            )}
            <span className="leading-relaxed">{toast.message}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
