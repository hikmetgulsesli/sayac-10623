import { Link } from 'react-router-dom';
import type { CounterHistoryEntry } from '../types';

interface GecmisScreenProps {
  history: CounterHistoryEntry[];
}

export function GecmisScreen({ history }: GecmisScreenProps) {
  // Show last 5 entries or placeholder data if empty
  const displayHistory = history.length > 0 
    ? history.slice(-5).reverse() 
    : getPlaceholderHistory();

  return (
    <div className="bg-background text-on-background min-h-screen flex flex-col pb-24 md:pb-0">
      {/* TopAppBar */}
      <header className="bg-[#0b1326] flex justify-between items-center w-full px-6 py-4 max-w-screen-xl mx-auto docked full-width top-0 z-40 sticky">
        <div className="flex items-center gap-4">
          <span className="text-2xl font-black tracking-tighter text-[#dae2fd]">SAYAC</span>
        </div>
        <div className="flex items-center gap-4">
          <button className="text-[#c2c6d6] hover:bg-[#222a3d] transition-colors p-2 rounded-full active:scale-95 transition-transform duration-200">
            <span className="material-symbols-outlined">dark_mode</span>
          </button>
          <Link
            to="/ayarlar"
            className="text-[#c2c6d6] hover:bg-[#222a3d] transition-colors p-2 rounded-full active:scale-95 transition-transform duration-200"
          >
            <span className="material-symbols-outlined">settings</span>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow flex flex-col items-center justify-start px-4 md:px-8 py-8 max-w-4xl mx-auto w-full">
        <div className="w-full flex flex-col gap-8">
          {/* Header Section */}
          <div className="flex flex-col gap-2">
            <h1 className="text-[1.75rem] font-bold text-on-surface tracking-tight">Son İşlemler</h1>
            <p className="text-on-surface-variant text-sm">Genel Sayaç geçmişi</p>
          </div>

          {/* History List Layout */}
          <div className="flex flex-col rounded-xl overflow-hidden bg-surface-container-low shadow-lg">
            {displayHistory.map((entry, index) => (
              <div
                key={entry.id}
                className={`flex items-center justify-between p-6 hover:bg-surface-container-high transition-colors ${
                  index % 2 === 1 ? 'bg-surface-container' : ''
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                    entry.action === 'decrement' || entry.value < 0
                      ? 'bg-surface-container-highest text-on-surface-variant'
                      : 'bg-primary-container/20 text-primary'
                  }`}>
                    <span className="material-symbols-outlined">
                      {entry.action === 'decrement' || entry.value < 0 ? 'remove' : 'add_circle'}
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-on-surface font-medium text-lg">
                      {entry.label || (entry.action === 'decrement' ? 'Azaltma' : 'Artırma')}
                    </span>
                    <span className="text-on-surface-variant text-sm">
                      {formatTimestamp(entry.timestamp)}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`font-bold text-xl ${
                    entry.value < 0 ? 'text-error' : 'text-tertiary'
                  }`}>
                    {entry.value >= 0 ? '+' : ''}{entry.value}
                  </span>
                  <span className="text-on-surface-variant text-sm">Adet</span>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center mt-4">
            <Link
              to="/"
              className="px-6 py-3 rounded-xl bg-surface-container-highest text-on-surface hover:bg-surface-bright transition-colors text-sm font-medium"
            >
              Sayaça Dön
            </Link>
          </div>
        </div>
      </main>

      {/* BottomNavBar (Mobile Only) */}
      <nav className="md:hidden bg-[#0b1326]/60 backdrop-blur-xl fixed bottom-0 w-full z-50 rounded-t-3xl shadow-[0_-8px_32px_rgba(0,90,194,0.15)] bg-gradient-to-t from-[#0b1326] to-transparent fixed bottom-0 left-0 w-full flex justify-around items-center px-4 pb-6 pt-2">
        <Link
          to="/"
          className="flex flex-col items-center justify-center text-[#c2c6d6] px-6 py-2 hover:text-[#dae2fd] transition-all"
        >
          <span className="material-symbols-outlined mb-1">add_circle</span>
          <span className="font-['Inter'] text-[10px] font-medium uppercase tracking-widest">Sayaç</span>
        </Link>
        <button className="flex flex-col items-center justify-center bg-[#222a3d] text-[#adc6ff] rounded-2xl px-6 py-2 hover:text-[#dae2fd] transition-all active:scale-90 transition-all duration-150">
          <span className="material-symbols-outlined mb-1 filled">history</span>
          <span className="font-['Inter'] text-[10px] font-medium uppercase tracking-widest">Geçmiş</span>
        </button>
        <Link
          to="/ayarlar"
          className="flex flex-col items-center justify-center text-[#c2c6d6] px-6 py-2 hover:text-[#dae2fd] transition-all"
        >
          <span className="material-symbols-outlined mb-1">tune</span>
          <span className="font-['Inter'] text-[10px] font-medium uppercase tracking-widest">Ayarlar</span>
        </Link>
      </nav>
    </div>
  );
}

function getPlaceholderHistory(): CounterHistoryEntry[] {
  const now = Date.now();
  return [
    { id: '1', value: 1, timestamp: now - 3600000, action: 'increment', label: 'Artırma' },
    { id: '2', value: 1, timestamp: now - 7200000, action: 'increment', label: 'Artırma' },
    { id: '3', value: -1, timestamp: now - 10800000, action: 'decrement', label: 'Azaltma' },
    { id: '4', value: 1, timestamp: now - 86400000, action: 'increment', label: 'Artırma' },
    { id: '5', value: 1, timestamp: now - 90000000, action: 'increment', label: 'Artırma' },
  ];
}

function formatTimestamp(timestamp: number): string {
  const date = new Date(timestamp);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffHours < 1) {
    return 'Şimdi';
  } else if (diffHours < 24) {
    return `Bugün, ${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}`;
  } else if (diffDays === 1) {
    return `Dün, ${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}`;
  } else {
    return `${date.getDate()}/${date.getMonth() + 1}, ${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}`;
  }
}
