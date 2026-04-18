import { useTheme } from '../hooks/useTheme';

interface ThemeToggleProps {
  compact?: boolean;
}

export function ThemeToggle({ compact = false }: ThemeToggleProps) {
  const { mode, setTheme, isDark } = useTheme();

  if (compact) {
    return (
      <button
        onClick={() => setTheme(isDark ? 'light' : 'dark')}
        aria-label={isDark ? 'Açık Temaya Geç' : 'Koyu Temaya Geç'}
        className="text-on-surface-variant hover:bg-surface-container-high transition-colors p-2 rounded-full flex items-center justify-center"
      >
        <span className="material-symbols-outlined">
          {isDark ? 'light_mode' : 'dark_mode'}
        </span>
      </button>
    );
  }

  return (
    <div className="flex gap-2">
      <button
        onClick={() => setTheme('light')}
        className={`flex-1 bg-surface-container-high hover:bg-surface-bright transition-colors rounded-2xl py-4 flex flex-col items-center justify-center gap-2 border-[1px] ${
          mode === 'light'
            ? 'border-primary/30 text-primary bg-primary/5'
            : 'border-outline-variant/15 text-on-surface-variant'
        }`}
      >
        <span className="material-symbols-outlined">light_mode</span>
        <span className="text-sm font-medium">Açık</span>
      </button>
      <button
        onClick={() => setTheme('dark')}
        className={`flex-1 bg-surface-container-high hover:bg-surface-bright transition-colors rounded-2xl py-4 flex flex-col items-center justify-center gap-2 border-[1px] ${
          mode === 'dark'
            ? 'border-primary/30 text-primary bg-primary/5'
            : 'border-outline-variant/15 text-on-surface-variant'
        }`}
      >
        <span className="material-symbols-outlined">dark_mode</span>
        <span className="text-sm font-medium">Koyu</span>
      </button>
    </div>
  );
}
