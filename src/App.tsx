import { useState } from 'react';
import { Header } from './components/Header';
import { CounterDisplay } from './components/CounterDisplay';
import { HistoryList } from './components/HistoryList';
import { ThemeToggle } from './components/ThemeToggle';
import { storage } from './utils/storage';
import { useCounter } from './hooks/useCounter';
import { useHistory } from './hooks/useHistory';

type Screen = 'counter' | 'history' | 'settings';

function SettingsScreen({ onNavigateToHome }: { onNavigateToHome: () => void }) {
  const handleClearAll = () => {
    if (confirm('Tüm verileri silmek istediğinize emin misiniz?')) {
      storage.clearAll();
      window.location.reload();
    }
  };

  return (
    <div className="min-h-screen bg-surface text-on-surface flex flex-col font-body antialiased">
      {/* TopAppBar - Desktop */}
      <header className="hidden md:flex bg-surface text-primary font-headline font-bold tracking-tight docked full-width top-0 px-6 py-4">
        <div className="text-2xl font-black tracking-tighter">SAYAC</div>
      </header>

      {/* Main Content */}
      <main className="flex-grow flex flex-col items-center w-full max-w-screen-md mx-auto px-6 pt-12 pb-32">
        <h1 className="font-headline text-3xl font-bold text-on-surface mb-8">Ayarlar</h1>
        
        {/* Theme Section */}
        <div className="w-full mb-8">
          <h2 className="font-headline text-lg font-medium text-on-surface mb-4">Tema</h2>
          <ThemeToggle />
        </div>

        {/* Data Section */}
        <div className="w-full mb-8">
          <h2 className="font-headline text-lg font-medium text-on-surface mb-4">Veriler</h2>
          <button
            onClick={handleClearAll}
            className="w-full bg-error-container hover:bg-error-container/80 transition-colors text-on-error-container rounded-xl py-4 font-semibold flex items-center justify-center gap-3"
          >
            <span className="material-symbols-outlined">delete_forever</span>
            Verileri Temizle
          </button>
        </div>

        {/* Links */}
        <div className="flex gap-4 mt-auto">
          <a href="#" className="text-xs text-primary hover:text-primary-container transition-colors font-medium">
            Gizlilik Politikası
          </a>
          <a href="#" className="text-xs text-primary hover:text-primary-container transition-colors font-medium">
            Kullanım Koşulları
          </a>
        </div>
      </main>

      {/* BottomNavBar (Mobile Only) */}
      <nav className="md:hidden bg-surface/60 backdrop-blur-xl fixed bottom-0 w-full z-50 rounded-t-3xl shadow-[0_-8px_32px_rgba(0,90,194,0.15)] fixed bottom-0 left-0 w-full flex justify-around items-center px-4 pb-6 pt-2">
        <button
          onClick={onNavigateToHome}
          className="flex flex-col items-center justify-center text-on-surface-variant px-6 py-2 hover:text-on-surface transition-all"
        >
          <span className="material-symbols-outlined mb-1">add_circle</span>
          <span className="font-label text-[10px] font-medium uppercase tracking-widest">Sayaç</span>
        </button>
        <button
          className="flex flex-col items-center justify-center text-on-surface-variant px-6 py-2 hover:text-on-surface transition-all"
        >
          <span className="material-symbols-outlined mb-1">history</span>
          <span className="font-label text-[10px] font-medium uppercase tracking-widest">Geçmiş</span>
        </button>
        <button
          className="flex flex-col items-center justify-center bg-surface-container-high text-primary rounded-2xl px-6 py-2 scale-90 transition-all duration-150"
        >
          <span className="material-symbols-outlined mb-1">tune</span>
          <span className="font-label text-[10px] font-medium uppercase tracking-widest">Ayarlar</span>
        </button>
      </nav>
    </div>
  );
}

function HistoryScreen({ onNavigateToHome, onNavigateToSettings }: { onNavigateToHome: () => void; onNavigateToSettings: () => void }) {
  const handleClearAll = () => {
    if (confirm('Tüm verileri silmek istediğinize emin misiniz?')) {
      storage.clearAll();
      window.location.reload();
    }
  };

  return (
    <div className="min-h-screen bg-surface text-on-surface flex flex-col font-body antialiased">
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
      <nav className="md:hidden bg-surface/60 backdrop-blur-xl fixed bottom-0 w-full z-50 rounded-t-3xl shadow-[0_-8px_32px_rgba(0,90,194,0.15)] fixed bottom-0 left-0 w-full flex justify-around items-center px-4 pb-6 pt-2">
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

function CounterScreen({ onNavigateToHistory, onNavigateToSettings }: { onNavigateToHistory: () => void; onNavigateToSettings: () => void }) {
  const { value, increment, decrement, reset, add } = useCounter();
  const { addEntry } = useHistory();

  const handleIncrement = () => {
    const newValue = increment();
    addEntry(newValue, 'increment');
  };

  const handleDecrement = () => {
    const newValue = decrement();
    addEntry(newValue, 'decrement');
  };

  const handleReset = () => {
    const newValue = reset();
    addEntry(newValue, 'reset');
  };

  const handleAdd = (amount: number) => {
    const newValue = add(amount);
    addEntry(newValue, 'add', amount);
  };

  return (
    <div className="min-h-screen bg-surface text-on-surface flex flex-col font-body antialiased selection:bg-primary-container selection:text-on-primary-container">
      {/* TopAppBar */}
      <Header onNavigateToSettings={onNavigateToSettings} />

      {/* Main Canvas (The Kinetic Monolith) */}
      <main className="flex-grow flex flex-col items-center justify-center px-4 pb-24 md:pb-8 max-w-screen-xl mx-auto w-full">
        <CounterDisplay value={value} />

        {/* Action Controls */}
        <div className="flex flex-row items-center justify-center gap-6 md:gap-8 w-full max-w-md mt-8">
          {/* Decrement */}
          <button
            onClick={handleDecrement}
            aria-label="Azalt"
            className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-surface-container-high hover:bg-surface-container-highest transition-colors flex items-center justify-center active:scale-[0.96] border border-outline-variant/15 text-on-surface shadow-[0_4px_16px_rgba(0,0,0,0.2)]"
          >
            <span className="material-symbols-outlined text-3xl md:text-4xl">remove</span>
          </button>

          {/* Increment (Primary Button) */}
          <button
            onClick={handleIncrement}
            aria-label="Artır"
            className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-gradient-to-br from-primary to-primary-container hover:brightness-110 transition-all flex items-center justify-center active:scale-[0.96] text-on-primary shadow-[0_8px_32px_rgba(0,90,194,0.25)] border border-primary/20"
          >
            <span className="material-symbols-outlined text-5xl md:text-6xl" style={{ fontVariationSettings: "'FILL' 1" }}>add</span>
          </button>

          {/* Reset */}
          <button
            onClick={handleReset}
            aria-label="Sıfırla"
            className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-surface-container-high hover:bg-surface-container-highest transition-colors flex items-center justify-center active:scale-[0.96] border border-outline-variant/15 text-tertiary shadow-[0_4px_16px_rgba(0,0,0,0.2)]"
          >
            <span className="material-symbols-outlined text-3xl md:text-4xl">refresh</span>
          </button>
        </div>

        {/* Quick Adjustments */}
        <div className="flex gap-4 mt-12 justify-center flex-wrap">
          <button
            onClick={() => handleAdd(5)}
            className="px-6 py-2 rounded-md bg-surface-container-high hover:bg-surface-container-highest active:scale-[0.96] transition-all text-on-surface font-label text-sm border border-outline-variant/10 shadow-sm"
          >
            +5 Ekle
          </button>
          <button
            onClick={() => handleAdd(10)}
            className="px-6 py-2 rounded-md bg-surface-container-high hover:bg-surface-container-highest active:scale-[0.96] transition-all text-on-surface font-label text-sm border border-outline-variant/10 shadow-sm"
          >
            +10 Ekle
          </button>
        </div>
      </main>

      {/* BottomNavBar (Mobile Only) */}
      <nav className="md:hidden bg-surface/60 backdrop-blur-xl fixed bottom-0 w-full z-50 rounded-t-3xl shadow-[0_-8px_32px_rgba(0,90,194,0.15)] bg-gradient-to-t from-surface to-transparent fixed bottom-0 left-0 w-full flex justify-around items-center px-4 pb-6 pt-2">
        <button
          className="flex flex-col items-center justify-center bg-surface-container-high text-primary rounded-2xl px-6 py-2 active:scale-90 transition-all duration-150 hover:text-on-surface"
        >
          <span className="material-symbols-outlined mb-1" style={{ fontVariationSettings: "'FILL' 1" }}>add_circle</span>
          <span className="font-label text-[10px] font-medium uppercase tracking-widest">Sayaç</span>
        </button>
        <button
          onClick={onNavigateToHistory}
          className="flex flex-col items-center justify-center text-on-surface-variant px-6 py-2 hover:text-on-surface transition-all"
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

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('counter');

  return (
    <>
      {currentScreen === 'counter' && (
        <CounterScreen
          onNavigateToHistory={() => setCurrentScreen('history')}
          onNavigateToSettings={() => setCurrentScreen('settings')}
        />
      )}
      {currentScreen === 'history' && (
        <HistoryScreen
          onNavigateToHome={() => setCurrentScreen('counter')}
          onNavigateToSettings={() => setCurrentScreen('settings')}
        />
      )}
      {currentScreen === 'settings' && (
        <SettingsScreen
          onNavigateToHome={() => setCurrentScreen('counter')}
        />
      )}
    </>
  );
}

export default App;
