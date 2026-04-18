import { HistoryList } from '../components/HistoryList';
import { storage } from '../utils/storage';

interface GecmisProps {
  onNavigateToHome?: () => void;
  onNavigateToSettings?: () => void;
}

export function Gecmis({ onNavigateToHome, onNavigateToSettings }: GecmisProps) {
  const handleClearAll = () => {
    if (confirm('Tüm verileri silmek istediğinize emin misiniz?')) {
      storage.clearAll();
      window.location.reload();
    }
  };

  return (
    <div className="min-h-screen bg-surface text-on-surface flex flex-col font-body antialiased selection:bg-primary-container selection:text-on-primary-container">
      {/* TopAppBar */}
      <header className="bg-surface flex justify-between items-center w-full px-6 py-4 max-w-screen-xl mx-auto docked full-width top-0 sticky z-40">
        <div className="text-2xl font-black tracking-tighter text-on-surface font-headline">
          SAYAC
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={onNavigateToSettings}
            aria-label="Ayarlar"
            className="text-on-surface-variant hover:bg-surface-container-high transition-colors p-2 rounded-full flex items-center justify-center active:scale-95 transition-transform duration-200"
          >
            <span className="material-symbols-outlined text-[24px]">settings</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow flex flex-col items-center justify-start px-4 md:px-8 py-8 max-w-4xl mx-auto w-full">
        <h1 className="font-headline text-3xl font-bold text-on-surface mb-8">Geçmiş</h1>
        <HistoryList />
        
        <button
          onClick={handleClearAll}
          className="mt-8 w-full bg-error-container hover:bg-error-container/80 transition-colors text-on-error-container rounded-xl py-4 font-semibold flex items-center justify-center gap-3"
        >
          <span className="material-symbols-outlined">delete_forever</span>
          Verileri Temizle
        </button>
      </main>

      {/* BottomNavBar (Mobile Only) */}
      <nav className="md:hidden bg-surface/60 backdrop-blur-xl fixed bottom-0 w-full z-50 rounded-t-3xl shadow-[0_-8px_32px_rgba(0,90,194,0.15)] bg-gradient-to-t from-surface to-transparent fixed bottom-0 left-0 w-full flex justify-around items-center px-4 pb-6 pt-2">
        <button
          onClick={onNavigateToHome}
          className="flex flex-col items-center justify-center text-on-surface-variant px-6 py-2 hover:text-on-surface transition-all"
        >
          <span className="material-symbols-outlined mb-1">add_circle</span>
          <span className="font-label text-[10px] font-medium uppercase tracking-widest">Sayaç</span>
        </button>
        <button
          className="flex flex-col items-center justify-center bg-surface-container-high text-primary rounded-2xl px-6 py-2 hover:text-on-surface transition-all active:scale-90 transition-all duration-150"
        >
          <span className="material-symbols-outlined mb-1">history</span>
          <span className="font-label text-[10px] font-medium uppercase tracking-widest">Geçmiş</span>
        </button>
        <button
          onClick={onNavigateToSettings}
          className="flex flex-col items-center justify-center text-on-surface-variant px-6 py-2 hover:text-on-surface transition-all"
        >
          <span className="material-symbols-outlined mb-1">tune</span>
          <span className="font-label text-[10px] font-medium uppercase tracking-widest">Ayarlar</span>
        </button>
      </nav>
    </div>
  );
}
