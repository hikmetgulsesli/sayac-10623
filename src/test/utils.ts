import { render } from '@testing-library/react';
import type { ReactElement } from 'react';

/**
 * Custom render function with providers if needed
 * Currently just wraps React Testing Library's render
 */
export function renderWithProviders(ui: ReactElement) {
  return render(ui);
}

/**
 * Helper to create a mock localStorage with initial data
 */
export function createMockLocalStorage(initialData: Record<string, string> = {}) {
  const storage: Record<string, string> = { ...initialData };

  return {
    getItem: (key: string): string | null => storage[key] ?? null,
    setItem: (key: string, value: string): void => {
      storage[key] = value;
    },
    removeItem: (key: string): void => {
      delete storage[key];
    },
    clear: (): void => {
      Object.keys(storage).forEach((key) => delete storage[key]);
    },
    get storage() {
      return { ...storage };
    },
  };
}

/**
 * Helper to wait for a specified duration
 */
export function wait(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
