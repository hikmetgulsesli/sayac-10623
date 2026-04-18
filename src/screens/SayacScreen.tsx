import { Link } from 'react-router-dom';

interface SayacScreenProps {
  value: number;
  onIncrement: () => void;
  onDecrement: () => void;
  onReset: () => void;
  onQuickAdd: (amount: number) => void;
}

export function SayacScreen({
  value,
  onIncrement,
  onDecrement,
  onReset,
  onQuickAdd,
}: SayacScreenProps) {
  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col font-body antialiased selection:bg-primary-container selection:text-on-primary-container">
      {/* TopAppBar */}
      <header className="bg-[#0b1326] flex justify-between items-center w-full px-6 py-4 max-w-screen-xl mx-auto docked full-width top-0 sticky z-40">
        <div className="text-2xl font-black tracking-tighter text-[#dae2fd] font-headline">
          SAYAC
        </div>
        <div className="flex items-center gap-4">
          <button
            aria-label="Koyu Mod Değiştir"
            className="text-blue-500 hover:bg-[#222a3d] transition-colors p-2 rounded-full flex items-center justify-center active:scale-95 transition-transform duration-200"
          >
            <span className="material-symbols-outlined text-[24px]">dark_mode</span>
          </button>
          <Link
            to="/ayarlar"
            aria-label="Ayarlar"
            className="text-[#c2c6d6] hover:bg-[#222a3d] transition-colors p-2 rounded-full flex items-center justify-center active:scale-95 transition-transform duration-200"
          >
            <span className="material-symbols-outlined text-[24px]">settings</span>
          </Link>
        </div>
      </header>

      {/* Main Canvas (The Kinetic Monolith) */}
      <main className="flex-grow flex flex-col items-center justify-center px-4 pb-24 md:pb-8 max-w-screen-xl mx-auto w-full">
        {/* Counter Container */}
        <div className="w-full flex flex-col items-center justify-center space-y-12">
          {/* Metadata Label */}
          <div className="text-center">
            <h2 className="font-headline text-[1.75rem] font-medium text-on-surface tracking-tight mb-2">
              Genel Sayaç
            </h2>
            <p className="font-label text-sm text-on-surface-variant">Son güncelleme: Şimdi</p>
          </div>

          {/* Monolithic Counter Value */}
          <div className="relative group cursor-default">
            {/* Ambient glow behind the number */}
            <div className="absolute inset-0 bg-primary/10 blur-[80px] rounded-full group-hover:bg-primary/20 transition-all duration-700"></div>
            <h1 className="relative font-headline text-[8rem] md:text-[12rem] font-bold text-primary leading-none tracking-[-0.04em] select-none text-center tabular-nums transition-all duration-300">
              {value}
            </h1>
          </div>

          {/* Action Controls */}
          <div className="flex flex-row items-center justify-center gap-6 md:gap-8 w-full max-w-md mt-8">
            {/* Decrement */}
            <button
              aria-label="Azalt"
              onClick={onDecrement}
              className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-surface-container-high hover:bg-surface-container-highest transition-colors flex items-center justify-center active:scale-[0.96] border border-outline-variant/15 text-on-surface shadow-[0_4px_16px_rgba(0,0,0,0.2)]"
            >
              <span className="material-symbols-outlined text-3xl md:text-4xl">remove</span>
            </button>

            {/* Increment (Primary Button) */}
            <button
              aria-label="Artır"
              onClick={onIncrement}
              className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-gradient-to-br from-primary to-primary-container hover:brightness-110 transition-all flex items-center justify-center active:scale-[0.96] text-on-primary shadow-[0_8px_32px_rgba(0,90,194,0.25)] border border-primary/20"
            >
              <span className="material-symbols-outlined text-5xl md:text-6xl filled">add</span>
            </button>

            {/* Reset */}
            <button
              aria-label="Sıfırla"
              onClick={onReset}
              className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-surface-container-high hover:bg-surface-container-highest transition-colors flex items-center justify-center active:scale-[0.96] border border-outline-variant/15 text-tertiary shadow-[0_4px_16px_rgba(0,0,0,0.2)]"
            >
              <span className="material-symbols-outlined text-3xl md:text-4xl">refresh</span>
            </button>
          </div>

          {/* Quick Adjustments */}
          <div className="flex gap-4 mt-12 justify-center flex-wrap">
            <button
              onClick={() => onQuickAdd(5)}
              className="px-6 py-2 rounded-md bg-surface-container-high hover:bg-surface-container-highest active:scale-[0.96] transition-all text-on-surface font-label text-sm border border-outline-variant/10 shadow-sm"
            >
              +5 Ekle
            </button>
            <button
              onClick={() => onQuickAdd(10)}
              className="px-6 py-2 rounded-md bg-surface-container-high hover:bg-surface-container-highest active:scale-[0.96] transition-all text-on-surface font-label text-sm border border-outline-variant/10 shadow-sm"
            >
              +10 Ekle
            </button>
          </div>
        </div>
      </main>

      {/* BottomNavBar (Mobile Only) */}
      <nav className="md:hidden bg-[#0b1326]/60 backdrop-blur-xl fixed bottom-0 w-full z-50 rounded-t-3xl shadow-[0_-8px_32px_rgba(0,90,194,0.15)] bg-gradient-to-t from-[#0b1326] to-transparent fixed bottom-0 left-0 w-full flex justify-around items-center px-4 pb-6 pt-2">
        <button className="flex flex-col items-center justify-center bg-[#222a3d] text-[#adc6ff] rounded-2xl px-6 py-2 active:scale-90 transition-all duration-150 hover:text-[#dae2fd]">
          <span className="material-symbols-outlined mb-1 filled">add_circle</span>
          <span className="font-['Inter'] text-[10px] font-medium uppercase tracking-widest">Sayaç</span>
        </button>
        <Link
          to="/gecmis"
          className="flex flex-col items-center justify-center text-[#c2c6d6] px-6 py-2 hover:text-[#dae2fd] transition-all"
        >
          <span className="material-symbols-outlined mb-1">history</span>
          <span className="font-['Inter'] text-[10px] font-medium uppercase tracking-widest">Geçmiş</span>
        </Link>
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
