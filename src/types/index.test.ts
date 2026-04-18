import { describe, expect, it } from 'vitest';
import {
  CURRENT_SCHEMA_VERSION,
  DEFAULT_APP_SETTINGS,
  DEFAULT_COUNTER_STATE,
  DEFAULT_STORAGE_DATA,
  STORAGE_KEYS,
} from './index';

describe('types', () => {
  describe('constants', () => {
    it('should have correct storage keys', () => {
      expect(STORAGE_KEYS.COUNTER).toBe('sayac_counter');
      expect(STORAGE_KEYS.SETTINGS).toBe('sayac_settings');
      expect(STORAGE_KEYS.DATA).toBe('sayac_data');
    });

    it('should have correct schema version', () => {
      expect(CURRENT_SCHEMA_VERSION).toBe(1);
    });

    it('should have valid default counter state', () => {
      expect(DEFAULT_COUNTER_STATE.currentValue).toBe(0);
      expect(DEFAULT_COUNTER_STATE.history).toEqual([]);
      expect(typeof DEFAULT_COUNTER_STATE.lastUpdated).toBe('number');
    });

    it('should have valid default app settings', () => {
      expect(DEFAULT_APP_SETTINGS.theme).toBe('dark');
      expect(DEFAULT_APP_SETTINGS.language).toBe('tr');
      expect(DEFAULT_APP_SETTINGS.persistHistory).toBe(true);
    });

    it('should have valid default storage data', () => {
      expect(DEFAULT_STORAGE_DATA.counter).toEqual(DEFAULT_COUNTER_STATE);
      expect(DEFAULT_STORAGE_DATA.settings).toEqual(DEFAULT_APP_SETTINGS);
      expect(DEFAULT_STORAGE_DATA.version).toBe(CURRENT_SCHEMA_VERSION);
    });
  });
});
