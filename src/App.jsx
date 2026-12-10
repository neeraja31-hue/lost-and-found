import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import AppShell from './components/AppShell';
import LandingPage from './pages/LandingPage';
import AuthPage from './pages/AuthPage';
import DashboardPage from './pages/DashboardPage';
import ReportFormPage from './pages/ReportFormPage';
import BrowseItemsPage from './pages/BrowseItemsPage';
import AIMatchingPage from './pages/AIMatchingPage';
import MatchDetailsPage from './pages/MatchDetailsPage';
import NotificationsPage from './pages/NotificationsPage';
import AgentsPage from './pages/AgentsPage';
import AdminDashboardPage from './pages/AdminDashboardPage';

function FindlyRouter() {
  const { currentPage } = useApp();

  if (currentPage === 'landing') return <LandingPage />;
  if (currentPage === 'auth') return <AuthPage />;

  return (
    <AppShell>
      {currentPage === 'dashboard' && <DashboardPage />}
      {currentPage === 'report-lost' && <ReportFormPage key="lost" reportType="lost" />}
      {currentPage === 'report-found' && <ReportFormPage key="found" reportType="found" />}
      {currentPage === 'browse' && <BrowseItemsPage />}
      {currentPage === 'ai-matching' && <AIMatchingPage />}
      {currentPage === 'match-details' && <MatchDetailsPage />}
      {currentPage === 'notifications' && <NotificationsPage />}
      {currentPage === 'agents' && <AgentsPage />}
      {currentPage === 'admin' && <AdminDashboardPage />}
    </AppShell>
  );
}

export default function App() {
  return (
    <AppProvider>
      <FindlyRouter />
    </AppProvider>
  );
}
