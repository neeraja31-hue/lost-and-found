import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import {
  loadAppState,
  saveAppState,
  resetAppState,
} from '../services/storage';
import {
  generateAllMatches,
  evaluateVerificationAnswers,
  extractColorTagsFromText,
  tokenize,
  getAIConfigStatus,
} from '../services/aiEngine';

const AppContext = createContext(null);

const DEFAULT_AGENT_STATES = {
  'Report Analysis Agent': { status: 'idle', lastRun: 'Ready', detail: 'Extracts tokens, category signals & color tags' },
  'Matching Agent': { status: 'idle', lastRun: 'Ready', detail: 'Scores lost ↔ found pairs across 5 dimensions' },
  'Ownership Verification Agent': { status: 'idle', lastRun: 'Ready', detail: 'Validates undisclosed private item details' },
  'Notification Agent': { status: 'idle', lastRun: 'Ready', detail: 'Dispatches match, verification & recovery alerts' },
};

export function AppProvider({ children }) {
  const [state, setState] = useState(() => loadAppState());
  const [currentPage, setCurrentPage] = useState('landing');
  const [selectedMatchId, setSelectedMatchId] = useState(null);
  const [selectedReportId, setSelectedReportId] = useState(null);
  const [agentStates, setAgentStates] = useState(DEFAULT_AGENT_STATES);
  const [isPipelineRunning, setIsPipelineRunning] = useState(false);
  const [toasts, setToasts] = useState([]);

  const aiConfig = useMemo(() => getAIConfigStatus(), []);

  useEffect(() => {
    saveAppState(state);
  }, [state]);

  const addToast = useCallback((message, type = 'success') => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4200);
  }, []);

  const pushAgentLog = useCallback((agent, status, message) => {
    setState((prev) => ({
      ...prev,
      agentLogs: [
        {
          id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          agent,
          status,
          message,
          timestamp: new Date().toISOString(),
        },
        ...prev.agentLogs,
      ].slice(0, 40),
    }));
  }, []);

  const updateAgentCard = useCallback((agent, status, detail) => {
    setAgentStates((prev) => ({
      ...prev,
      [agent]: {
        ...prev[agent],
        status,
        lastRun: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        detail: detail || prev[agent]?.detail,
      },
    }));
  }, []);

  const matches = useMemo(() => {
    const rawMatches = generateAllMatches(state.reports, 38);
    return rawMatches.map((m) => ({
      ...m,
      overrideStatus: state.matchOverrides[m.id]?.status || 'potential',
    }));
  }, [state.reports, state.matchOverrides]);

  const navigate = useCallback((page, options = {}) => {
    if (options.matchId) setSelectedMatchId(options.matchId);
    if (options.reportId) setSelectedReportId(options.reportId);
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Auth Actions
  const login = useCallback((email, password) => {
    if (!email || !password) {
      return { ok: false, error: 'Please enter both email and password.' };
    }
    const existing = state.users.find((u) => u.email.toLowerCase() === email.trim().toLowerCase());
    if (existing) {
      if (existing.status === 'suspended') {
        return { ok: false, error: 'This account is suspended. Contact an administrator.' };
      }
      setState((prev) => ({ ...prev, currentUser: existing }));
      addToast(`Welcome back, ${existing.name}!`);
      navigate('dashboard');
      return { ok: true };
    }
    // Allow instant demo login for any email/password entered if no external auth backend is configured
    const namePart = email.split('@')[0].replace(/[._-]/g, ' ');
    const displayName = namePart.replace(/\b\w/g, (c) => c.toUpperCase()) || 'Demo User';
    const newUser = {
      id: `user-${Date.now()}`,
      name: displayName,
      email: email.trim().toLowerCase(),
      role: 'user',
      avatarInitials: displayName.slice(0, 2).toUpperCase(),
      status: 'active',
      joinedAt: new Date().toISOString().slice(0, 10),
      reportsCount: 0,
    };
    setState((prev) => ({
      ...prev,
      users: [newUser, ...prev.users],
      currentUser: newUser,
    }));
    addToast(`Signed in via Demo Auth as ${newUser.name}`);
    navigate('dashboard');
    return { ok: true };
  }, [state.users, addToast, navigate]);

  const signup = useCallback((name, email, password) => {
    if (!name.trim() || !email.trim() || !password.trim()) {
      return { ok: false, error: 'All fields are required to create an account.' };
    }
    const exists = state.users.some((u) => u.email.toLowerCase() === email.trim().toLowerCase());
    if (exists) {
      return { ok: false, error: 'An account with this email already exists. Try signing in.' };
    }
    const newUser = {
      id: `user-${Date.now()}`,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      role: 'user',
      avatarInitials: name.trim().split(' ').map((p) => p[0]).join('').slice(0, 2).toUpperCase(),
      status: 'active',
      joinedAt: new Date().toISOString().slice(0, 10),
      reportsCount: 0,
    };
    setState((prev) => ({
      ...prev,
      users: [newUser, ...prev.users],
      currentUser: newUser,
    }));
    addToast(`Account created! Welcome to FINDLY, ${newUser.name}.`);
    navigate('dashboard');
    return { ok: true };
  }, [state.users, addToast, navigate]);

  const loginDemoMode = useCallback((role = 'user') => {
    const target =
      role === 'admin'
        ? state.users.find((u) => u.role === 'admin')
        : role === 'guest'
        ? {
            id: 'guest-judge',
            name: 'Guest Explorer',
            email: 'guest@findly.demo',
            role: 'guest',
            avatarInitials: 'GE',
            status: 'active',
            joinedAt: new Date().toISOString().slice(0, 10),
            reportsCount: 0,
          }
        : state.users.find((u) => u.id === 'user-alex') || state.users[0];

    setState((prev) => ({ ...prev, currentUser: target }));
    addToast(
      role === 'admin'
        ? 'Entered Admin Demo Mode'
        : role === 'guest'
        ? 'Entered Guest Demo Mode — explore all features freely'
        : `Signed in as ${target.name} (Demo)`
    );
    navigate(role === 'admin' ? 'admin' : 'dashboard');
  }, [state.users, addToast, navigate]);

  const logout = useCallback(() => {
    setState((prev) => ({ ...prev, currentUser: null }));
    addToast('Signed out of FINDLY', 'info');
    navigate('landing');
  }, [addToast, navigate]);

  // Animated Agentic Pipeline Trigger
  const runAgenticPipeline = useCallback(async (contextLabel = 'Full catalog scan') => {
    if (isPipelineRunning) return;
    setIsPipelineRunning(true);

    updateAgentCard('Report Analysis Agent', 'running', `Analyzing ${contextLabel}...`);
    await new Promise((r) => setTimeout(r, 380));
    pushAgentLog('Report Analysis Agent', 'completed', `Processed ${state.reports.length} reports (${contextLabel}).`);
    updateAgentCard('Report Analysis Agent', 'completed', `Indexed ${state.reports.length} active & historical reports`);

    updateAgentCard('Matching Agent', 'running', 'Cross-matching lost & found vectors...');
    await new Promise((r) => setTimeout(r, 450));
    const freshMatches = generateAllMatches(state.reports, 38);
    pushAgentLog('Matching Agent', 'completed', `Identified ${freshMatches.length} potential matches (top score: ${freshMatches[0]?.score || 0}%).`);
    updateAgentCard('Matching Agent', 'completed', `${freshMatches.length} ranked matches available`);

    updateAgentCard('Ownership Verification Agent', 'running', 'Auditing verification queue...');
    await new Promise((r) => setTimeout(r, 340));
    const pendingVerCount = state.verifications.filter((v) => v.status !== 'verified' && v.status !== 'rejected').length;
    pushAgentLog('Ownership Verification Agent', 'completed', `Checked ${state.verifications.length} verification claims (${pendingVerCount} pending).`);
    updateAgentCard('Ownership Verification Agent', 'completed', `${pendingVerCount} pending · ${state.verifications.length - pendingVerCount} resolved`);

    updateAgentCard('Notification Agent', 'running', 'Syncing user alerts...');
    await new Promise((r) => setTimeout(r, 300));
    pushAgentLog('Notification Agent', 'completed', `Alert queue synchronized (${state.notifications.filter((n) => !n.read).length} unread).`);
    updateAgentCard('Notification Agent', 'completed', 'All match & status alerts delivered');

    setIsPipelineRunning(false);
    addToast(`AI Agent Pipeline completed: ${freshMatches.length} potential matches ranked.`);
  }, [isPipelineRunning, state.reports, state.verifications, state.notifications, updateAgentCard, pushAgentLog, addToast]);

  // Create Report + trigger 4-agent workflow
  const addReport = useCallback(async (reportInput) => {
    const userId = state.currentUser?.id || 'guest-judge';
    const tokens = tokenize(`${reportInput.title} ${reportInput.description} ${reportInput.distinguishingFeatures}`);
    const derivedColors = [
      ...(reportInput.detectedColors || []),
      ...extractColorTagsFromText(`${reportInput.title} ${reportInput.description} ${reportInput.distinguishingFeatures}`),
    ];

    const newReport = {
      id: `rep-${reportInput.type}-${Date.now()}`,
      ...reportInput,
      colorTags: [...new Set(derivedColors)],
      userId,
      status: 'active',
      createdAt: new Date().toISOString(),
    };

    updateAgentCard('Report Analysis Agent', 'running', `Extracting metadata for "${newReport.title}"`);

    const nextReports = [newReport, ...state.reports];
    const newMatches = generateAllMatches(nextReports, 38).filter(
      (m) => m.lostReportId === newReport.id || m.foundReportId === newReport.id
    );

    const newNotifications = [];
    if (newMatches.length > 0) {
      const top = newMatches[0];
      const counterpart = newReport.type === 'lost' ? top.foundReport : top.lostReport;
      newNotifications.push({
        id: `notif-${Date.now()}`,
        userId,
        type: 'match',
        title: `New AI Match (${top.score}%) for ${newReport.title}`,
        message: `Matching Agent found a ${top.score}% potential match with "${counterpart.title}" at ${counterpart.location}.`,
        relatedMatchId: top.id,
        read: false,
        createdAt: new Date().toISOString(),
      });
      if (counterpart.userId && counterpart.userId !== userId) {
        newNotifications.push({
          id: `notif-${Date.now()}-2`,
          userId: counterpart.userId,
          type: 'match',
          title: `Counterpart Report Matched (${top.score}%)`,
          message: `A newly filed ${newReport.type} report ("${newReport.title}") matched your item at ${top.score}%.`,
          relatedMatchId: top.id,
          read: false,
          createdAt: new Date().toISOString(),
        });
      }
    }

    setState((prev) => ({
      ...prev,
      reports: nextReports.map((r) =>
        newMatches.some((m) => m.score >= 70 && (m.lostReportId === r.id || m.foundReportId === r.id)) && r.status === 'active'
          ? { ...r, status: 'matched' }
          : r
      ),
      notifications: [...newNotifications, ...prev.notifications],
      users: prev.users.map((u) =>
        u.id === userId ? { ...u, reportsCount: (u.reportsCount || 0) + 1 } : u
      ),
    }));

    pushAgentLog(
      'Report Analysis Agent',
      'completed',
      `Analyzed "${newReport.title}" (${tokens.length} semantic tokens, ${derivedColors.length} color cues).`
    );
    updateAgentCard('Report Analysis Agent', 'completed', `Processed "${newReport.title}"`);

    pushAgentLog(
      'Matching Agent',
      'completed',
      newMatches.length > 0
        ? `Found ${newMatches.length} candidate match(es) for "${newReport.title}" (top: ${newMatches[0].score}%).`
        : `No high-confidence match yet for "${newReport.title}"; monitoring incoming reports.`
    );
    updateAgentCard('Matching Agent', 'completed', `${newMatches.length} matches for new report`);

    if (newNotifications.length > 0) {
      pushAgentLog(
        'Notification Agent',
        'completed',
        `Sent ${newNotifications.length} match alert(s) for "${newReport.title}".`
      );
      updateAgentCard('Notification Agent', 'completed', `Dispatched ${newNotifications.length} new alert(s)`);
    }

    const hasStrongMatch = newMatches.some((m) => m.score >= 70);
    if (hasStrongMatch) {
      newReport.status = 'matched';
    }

    addToast(
      newMatches.length > 0
        ? `Report published! AI found ${newMatches.length} potential match(es) (Top: ${newMatches[0].score}%).`
        : 'Report published! Matching Agent will alert you if a counterpart is filed.'
    );

    return { report: newReport, matches: newMatches };
  }, [state.currentUser, state.reports, updateAgentCard, pushAgentLog, addToast]);

  // Submit Ownership Verification (NEVER discloses private answers to claimant)
  const submitVerification = useCallback((match, claimantAnswersList) => {
    const combinedText = claimantAnswersList.map((a) => a.claimantAnswer).join(' ');
    const evaluation = evaluateVerificationAnswers(combinedText, match.lostReport, match.foundReport);
    const claimantId = state.currentUser?.id || 'guest-judge';
    const claimantName = state.currentUser?.name || 'Guest Claimant';

    const newVerification = {
      id: `ver-${Date.now()}`,
      matchId: match.id,
      lostReportId: match.lostReportId,
      foundReportId: match.foundReportId,
      claimantId,
      claimantName,
      answers: claimantAnswersList,
      aiConfidence: evaluation.aiConfidence,
      aiSummary: evaluation.summary,
      status: evaluation.recommendedStatus,
      reviewedBy: null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const notif = {
      id: `notif-ver-${Date.now()}`,
      userId: claimantId,
      type: 'verification',
      title: `Verification Submitted (${evaluation.aiConfidence}% AI Confidence)`,
      message: `Ownership Verification Agent evaluated your private answers for "${match.foundReport.title}". Status: ${evaluation.recommendedStatus.replace(/_/g, ' ')}.`,
      relatedMatchId: match.id,
      read: false,
      createdAt: new Date().toISOString(),
    };

    setState((prev) => ({
      ...prev,
      verifications: [newVerification, ...prev.verifications],
      notifications: [notif, ...prev.notifications],
    }));

    updateAgentCard('Ownership Verification Agent', 'completed', `Evaluated claim (${evaluation.aiConfidence}% confidence)`);
    pushAgentLog(
      'Ownership Verification Agent',
      'completed',
      `Evaluated ${claimantName}'s private answers for match ${match.id} → ${evaluation.recommendedStatus} (${evaluation.aiConfidence}%).`
    );
    pushAgentLog(
      'Notification Agent',
      'completed',
      `Notified ${claimantName} & item custodian of verification status.`
    );

    addToast('Ownership verification submitted! Your private response is under secure evaluation.');
    return newVerification;
  }, [state.currentUser, updateAgentCard, pushAgentLog, addToast]);

  // Admin / Custodian Verification Review
  const reviewVerification = useCallback((verificationId, newStatus) => {
    const reviewer = state.currentUser?.name || 'Admin Reviewer';
    const target = state.verifications.find((v) => v.id === verificationId);
    if (!target) return;

    setState((prev) => ({
      ...prev,
      verifications: prev.verifications.map((v) =>
        v.id === verificationId
          ? { ...v, status: newStatus, reviewedBy: reviewer, updatedAt: new Date().toISOString() }
          : v
      ),
      reports:
        newStatus === 'verified'
          ? prev.reports.map((r) =>
              r.id === target.lostReportId || r.id === target.foundReportId
                ? { ...r, status: 'recovered' }
                : r
            )
          : prev.reports,
      matchOverrides:
        newStatus === 'verified'
          ? { ...prev.matchOverrides, [target.matchId]: { status: 'confirmed' } }
          : newStatus === 'rejected'
          ? { ...prev.matchOverrides, [target.matchId]: { status: 'dismissed' } }
          : prev.matchOverrides,
      notifications: [
        {
          id: `notif-rev-${Date.now()}`,
          userId: target.claimantId,
          type: newStatus === 'verified' ? 'recovery' : 'verification',
          title:
            newStatus === 'verified'
              ? 'Ownership Verified — Ready for Recovery!'
              : newStatus === 'rejected'
              ? 'Verification Declined'
              : 'Additional Verification Details Requested',
          message:
            newStatus === 'verified'
              ? `Your ownership claim was approved by ${reviewer}. Both reports are now marked Recovered.`
              : `Verification status updated to "${newStatus.replace(/_/g, ' ')}" by ${reviewer}.`,
          relatedMatchId: target.matchId,
          read: false,
          createdAt: new Date().toISOString(),
        },
        ...prev.notifications,
      ],
    }));

    pushAgentLog(
      'Ownership Verification Agent',
      'completed',
      `Claim ${verificationId} marked "${newStatus}" by ${reviewer}.`
    );
    pushAgentLog(
      'Notification Agent',
      'completed',
      `Sent ${newStatus} update to ${target.claimantName}.`
    );
    addToast(`Verification updated to ${newStatus.replace(/_/g, ' ')}.`);
  }, [state.currentUser, state.verifications, pushAgentLog, addToast]);

  const updateReportStatus = useCallback((reportId, status) => {
    setState((prev) => ({
      ...prev,
      reports: prev.reports.map((r) => (r.id === reportId ? { ...r, status } : r)),
    }));
    addToast(`Report status updated to "${status}".`);
  }, [addToast]);

  const deleteReport = useCallback((reportId) => {
    setState((prev) => ({
      ...prev,
      reports: prev.reports.filter((r) => r.id !== reportId),
      verifications: prev.verifications.filter(
        (v) => v.lostReportId !== reportId && v.foundReportId !== reportId
      ),
    }));
    addToast('Report removed from registry.', 'info');
  }, [addToast]);

  const setMatchStatus = useCallback((matchId, status) => {
    setState((prev) => ({
      ...prev,
      matchOverrides: { ...prev.matchOverrides, [matchId]: { status } },
    }));
    addToast(`Match marked as ${status}.`);
  }, [addToast]);

  const toggleUserStatus = useCallback((userId) => {
    setState((prev) => ({
      ...prev,
      users: prev.users.map((u) =>
        u.id === userId ? { ...u, status: u.status === 'active' ? 'suspended' : 'active' } : u
      ),
    }));
    addToast('User status updated.');
  }, [addToast]);

  const markNotificationRead = useCallback((notifId) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => (n.id === notifId ? { ...n, read: true } : n)),
    }));
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
    addToast('All notifications marked as read.', 'info');
  }, [addToast]);

  const handleResetDemo = useCallback(() => {
    const fresh = resetAppState();
    setState((prev) => ({ ...fresh, currentUser: prev.currentUser }));
    setAgentStates(DEFAULT_AGENT_STATES);
    addToast('Demo dataset restored to initial state.', 'info');
  }, [addToast]);

  const value = {
    ...state,
    matches,
    aiConfig,
    currentPage,
    selectedMatchId,
    selectedReportId,
    agentStates,
    isPipelineRunning,
    toasts,
    navigate,
    login,
    signup,
    loginDemoMode,
    logout,
    addReport,
    submitVerification,
    reviewVerification,
    updateReportStatus,
    deleteReport,
    setMatchStatus,
    toggleUserStatus,
    markNotificationRead,
    markAllNotificationsRead,
    runAgenticPipeline,
    handleResetDemo,
    addToast,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
