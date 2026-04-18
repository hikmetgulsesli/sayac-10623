/**
 * localStorage utilities for sayac-10623
 * Provides safe, typed access to browser storage with error handling
 */

import {
  CURRENT_SCHEMA_VERSION,
  DEFAULT_STORAGE_DATA,
  type StorageData,
  STORAGE_KEYS,
} from '../types';

/** Error thrown when storage operations fail */
export class StorageError extends Error {
  constructor(
    message: string,
    public readonly operation: 'read' | 'write' | 'clear' | 'migrate',
    public readonly originalError?: Error
  ) {
    super(message);
    this.name = 'StorageError';
  }
}

/** Check if localStorage is available */
export function isStorageAvailable(): boolean {
  try {
    const test = '__storage_test__';
    localStorage.setItem(test, test);
    localStorage.removeItem(test);
    return true;
  } catch {
    return false;
  }
}

/** Read data from localStorage */
export function readStorage(): StorageData {
  if (!isStorageAvailable()) {
    console.warn('localStorage not available, using defaults');
    return DEFAULT_STORAGE_DATA;
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEYS.DATA);
    if (!raw) {
      return DEFAULT_STORAGE_DATA;
    }

    const parsed = JSON.parse(raw) as Partial<StorageData>;
    return migrateData(parsed);
  } catch (error) {
    const err = error instanceof Error ? error : new Error(String(error));
    console.error('Failed to read from localStorage:', err);
    throw new StorageError(
      'localStorage okuma hatası',
      'read',
      err
    );
  }
}

/** Write data to localStorage */
export function writeStorage(data: StorageData): void {
  if (!isStorageAvailable()) {
    console.warn('localStorage not available, changes will not persist');
    return;
  }

  try {
    const dataWithVersion = {
      ...data,
      version: CURRENT_SCHEMA_VERSION,
    };
    localStorage.setItem(STORAGE_KEYS.DATA, JSON.stringify(dataWithVersion));
  } catch (error) {
    const err = error instanceof Error ? error : new Error(String(error));
    console.error('Failed to write to localStorage:', err);
    throw new StorageError(
      'localStorage yazma hatası',
      'write',
      err
    );
  }
}

/** Clear all app data from localStorage */
export function clearStorage(): void {
  if (!isStorageAvailable()) {
    return;
  }

  try {
    localStorage.removeItem(STORAGE_KEYS.DATA);
    localStorage.removeItem(STORAGE_KEYS.COUNTER);
    localStorage.removeItem(STORAGE_KEYS.SETTINGS);
  } catch (error) {
    const err = error instanceof Error ? error : new Error(String(error));
    console.error('Failed to clear localStorage:', err);
    throw new StorageError(
      'localStorage temizleme hatası',
      'clear',
      err
    );
  }
}

/** Migrate data from older schema versions */
function migrateData(data: Partial<StorageData>): StorageData {
  const currentVersion = data.version ?? 0;

  if (currentVersion >= CURRENT_SCHEMA_VERSION) {
    return data as StorageData;
  }

  // Migration from v0 (legacy format) to v1
  if (currentVersion === 0) {
    // Handle old separate keys format
    try {
      const counterRaw = localStorage.getItem(STORAGE_KEYS.COUNTER);
      const settingsRaw = localStorage.getItem(STORAGE_KEYS.SETTINGS);

      const migrated: StorageData = {
        ...DEFAULT_STORAGE_DATA,
        counter: counterRaw
          ? { ...DEFAULT_STORAGE_DATA.counter, ...JSON.parse(counterRaw) }
          : DEFAULT_STORAGE_DATA.counter,
        settings: settingsRaw
          ? { ...DEFAULT_STORAGE_DATA.settings, ...JSON.parse(settingsRaw) }
          : DEFAULT_STORAGE_DATA.settings,
        version: CURRENT_SCHEMA_VERSION,
      };

      // Save in new format and clean up old keys
      writeStorage(migrated);
      localStorage.removeItem(STORAGE_KEYS.COUNTER);
      localStorage.removeItem(STORAGE_KEYS.SETTINGS);

      return migrated;
    } catch {
      // If migration fails, return defaults
      return DEFAULT_STORAGE_DATA;
    }
  }

  // Unknown version, return defaults
  return DEFAULT_STORAGE_DATA;
}

/** Update partial data in localStorage */
export function updateStorage(updates: Partial<StorageData>): StorageData {
  const current = readStorage();
  const updated: StorageData = {
    ...current,
    ...updates,
    counter: updates.counter
      ? { ...current.counter, ...updates.counter }
      : current.counter,
    settings: updates.settings
      ? { ...current.settings, ...updates.settings }
      : current.settings,
  };
  writeStorage(updated);
  return updated;
}

/** Safe wrapper for storage operations that never throws */
export function safeReadStorage(): StorageData {
  try {
    return readStorage();
  } catch {
    return DEFAULT_STORAGE_DATA;
  }
}

/** Safe wrapper for storage write that never throws */
export function safeWriteStorage(data: StorageData): void {
  try {
    writeStorage(data);
  } catch {
    // Silently fail - app continues with in-memory state
  }
}
