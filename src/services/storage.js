import {
  SAMPLE_USERS,
  SAMPLE_REPORTS,
  SAMPLE_VERIFICATIONS,
  SAMPLE_NOTIFICATIONS,
  INITIAL_AGENT_LOGS,
} from '../data/sampleData';

const STORAGE_KEY = 'findly_smart_lost_found_v1';

export function getInitialState() {
  return {
    users: SAMPLE_USERS,
    reports: SAMPLE_REPORTS,
    verifications: SAMPLE_VERIFICATIONS,
    notifications: SAMPLE_NOTIFICATIONS,
    agentLogs: INITIAL_AGENT_LOGS,
    matchOverrides: {}, // { [matchId]: { status: 'confirmed' | 'dismissed' } }
    currentUser: null,
  };
}

export function loadAppState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const initial = getInitialState();
      saveAppState(initial);
      return initial;
    }
    const parsed = JSON.parse(raw);
    return {
      ...getInitialState(),
      ...parsed,
    };
  } catch {
    return getInitialState();
  }
}

export function saveAppState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Handle storage quota gracefully if user uploads huge images
  }
}

export function resetAppState() {
  const initial = getInitialState();
  saveAppState(initial);
  return initial;
}
