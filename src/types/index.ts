export interface CounterState {
  value: number;
  lastUpdated: string;
}

export interface HistoryEntry {
  id: string;
  value: number;
  timestamp: string;
  action: 'increment' | 'decrement' | 'reset' | 'add';
  amount?: number;
}

export interface ThemeState {
  mode: 'light' | 'dark';
}
