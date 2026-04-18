import { useState, useCallback, useEffect } from 'react';
import { HistoryEntry } from '../types';
import { storage } from '../utils/storage';

const MAX_HISTORY = 5;

export function useHistory() {
  const [history, setHistory] = useState<HistoryEntry[]>(() => storage.getHistory());

  const addEntry = useCallback((value: number, action: HistoryEntry['action'], amount?: number) => {
    const newEntry: HistoryEntry = {
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      value,
      timestamp: new Date().toISOString(),
      action,
      amount,
    };

    setHistory((prev) => {
      const updated = [newEntry, ...prev].slice(0, MAX_HISTORY);
      storage.setHistory(updated);
      return updated;
    });
  }, []);

  const clearHistory = useCallback(() => {
    setHistory([]);
    storage.setHistory([]);
  }, []);

  // Sync with localStorage on mount
  useEffect(() => {
    const stored = storage.getHistory();
    if (stored.length !== history.length) {
      setHistory(stored);
    }
  }, []);

  return {
    history,
    addEntry,
    clearHistory,
  };
}
