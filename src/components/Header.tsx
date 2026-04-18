import { useTheme } from '../hooks/useTheme';

interface HeaderProps {
  onNavigateToSettings?: () => void;
}

export function Header({ onNavigateToSettings }: HeaderProps) {
  const { toggle, isDark } = useTheme();

  return (
    <header className="bg-surface flex justify-between items-center w-full px-6 py-4 max-w-screen-xl mx-auto docked full-width top-0 sticky z-40">
      <div className="text-2xl font-black tracking-tighter text-on-surface font-headline">
        SAYAC
      </div>
      <div className="flex items-center gap-4">
        <button
          onClick={toggle}
          aria-label={isDark ? 'Açık Temaya Geç' : 'Koyu Temaya Geç'}
          className="text-primary hover:bg-surface-container-high transition-colors p-2 rounded-full flex items-center justify-center active:scale-95 transition-transform duration-200"
        >
          <span className="material-symbols-outlined text-[24px]">
            {isDark ? 'light_mode' : 'dark_mode'}
          </span>
        </button>
        <button
          onClick={onNavigateToSettings}
          aria-label="Ayarlar"
          className="text-on-surface-variant hover:bg-surface-container-high transition-colors p-2 rounded-full flex items-center justify-center active:scale-95 transition-transform duration-200"
        >
          <span className="material-symbols-outlined text-[24px]">settings</span>
        </button>
      </div>
    </header>
  );
}
