import { CounterState, HistoryEntry } from '../types';

const STORAGE_KEY = 'sayac-counter';
const HISTORY_KEY = 'sayac-history';

export const storage = {
  getCounter(): CounterState {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      if (data) {
        return JSON.parse(data);
      }
    } catch {
      // Ignore localStorage errors
    }
    return { value: 0, lastUpdated: new Date().toISOString() };
  },

  setCounter(state: CounterState): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore localStorage errors
    }
  },

  getHistory(): HistoryEntry[] {
    try {
      const data = localStorage.getItem(HISTORY_KEY);
      if (data) {
        return JSON.parse(data);
      }
    } catch {
      // Ignore localStorage errors
    }
    return [];
  },

  setHistory(history: HistoryEntry[]): void {
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
    } catch {
      // Ignore localStorage errors
    }
  },

  clearAll(): void {
    try {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(HISTORY_KEY);
    } catch {
      // Ignore localStorage errors
    }
  },
};
