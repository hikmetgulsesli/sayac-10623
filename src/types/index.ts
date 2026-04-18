/**
 * Core type definitions for sayac-10623
 * All types use Turkish naming where appropriate for UI consistency
 */

/** Counter value history entry */
export interface CounterHistoryEntry {
  /** Unique identifier for the entry */
  id: string;
  /** The counter value at this point in time */
  value: number;
  /** Timestamp when this value was recorded */
  timestamp: number;
  /** Type of action that created this entry */
  action: 'increment' | 'decrement' | 'reset' | 'quick_add';
  /** Optional label describing the action */
  label?: string;
}

/** Counter state stored in localStorage */
export interface CounterState {
  /** Current counter value */
  currentValue: number;
  /** Last 5 value history entries */
  history: CounterHistoryEntry[];
  /** Timestamp of last update */
  lastUpdated: number;
}

/** Theme options */
export type Theme = 'light' | 'dark';

/** Language options */
export type Language = 'tr' | 'en';

/** Application settings stored in localStorage */
export interface AppSettings {
  /** Current theme preference */
  theme: Theme;
  /** Current language preference */
  language: Language;
  /** Whether to persist history */
  persistHistory: boolean;
}

/** Complete localStorage data structure */
export interface StorageData {
  /** Counter state */
  counter: CounterState;
  /** Application settings */
  settings: AppSettings;
  /** Schema version for migrations */
  version: number;
}

/** Storage keys for localStorage */
export const STORAGE_KEYS = {
  COUNTER: 'sayac_counter',
  SETTINGS: 'sayac_settings',
  DATA: 'sayac_data',
} as const;

/** Current schema version */
export const CURRENT_SCHEMA_VERSION = 1;

/** Default counter state */
export const DEFAULT_COUNTER_STATE: CounterState = {
  currentValue: 0,
  history: [],
  lastUpdated: Date.now(),
};

/** Default app settings */
export const DEFAULT_APP_SETTINGS: AppSettings = {
  theme: 'dark',
  language: 'tr',
  persistHistory: true,
};

/** Default complete storage data */
export const DEFAULT_STORAGE_DATA: StorageData = {
  counter: DEFAULT_COUNTER_STATE,
  settings: DEFAULT_APP_SETTINGS,
  version: CURRENT_SCHEMA_VERSION,
};
