import { Link } from 'react-router-dom';
import type { Theme } from '../types';

interface AyarlarScreenProps {
  theme: Theme;
  onThemeChange: (theme: Theme) => void;
  onClearData: () => void;
}

export function AyarlarScreen({ theme, onThemeChange, onClearData }: AyarlarScreenProps) {
  const handleClearData = () => {
    if (window.confirm('Tüm verileriniz silinecek. Bu işlem geri alınamaz. Devam etmek istiyor musunuz?')) {
      onClearData();
    }
  };

  return (
    <div className="bg-background text-on-surface min-h-screen flex flex-col overflow-x-hidden selection:bg-primary-container selection:text-on-primary-container">
      {/* TopAppBar (Web & Tablet) */}
      <header className="hidden md:flex bg-[#0b1326] text-blue-500 font-['Inter'] font-bold tracking-tight docked full-width top-0 bg-[#0b1326] flat no shadows flex justify-between items-center w-full px-6 py-4 max-w-screen-xl mx-auto z-40">
        <div className="text-2xl font-black tracking-tighter text-[#dae2fd]">SAYAC</div>
        <nav className="flex gap-8 items-center">
          <button className="text-[#c2c6d6] hover:bg-[#222a3d] transition-colors rounded-full p-2 flex items-center justify-center">
            <span className="material-symbols-outlined">dark_mode</span>
          </button>
          <button className="text-[#adc6ff] hover:bg-[#222a3d] transition-colors rounded-full p-2 flex items-center justify-center scale-95 transition-transform duration-200">
            <span className="material-symbols-outlined filled">settings</span>
          </button>
        </nav>
      </header>

      {/* Main Canvas */}
      <main className="flex-grow flex flex-col items-center w-full max-w-screen-md mx-auto px-6 pt-12 pb-32 gap-10">
        {/* Header */}
        <div className="w-full text-left">
          <h1 className="text-5xl font-black tracking-tighter text-on-surface mb-2">Ayarlar</h1>
          <p className="text-on-surface-variant font-medium">Uygulama tercihlerinizi yönetin.</p>
        </div>

        {/* Setting Sections Container */}
        <div className="w-full flex flex-col gap-6">
          {/* Section: Görünüm & Tercihler */}
          <section className="bg-surface-container-low rounded-[2rem] p-6 flex flex-col gap-8 shadow-[0_4px_24px_rgba(0,0,0,0.2)]">
            <h2 className="text-xs font-bold uppercase tracking-widest text-primary mb-2">Görünüm & Tercihler</h2>

            {/* Tema */}
            <div className="flex flex-col gap-3">
              <label className="text-sm font-semibold text-on-surface-variant">Tema</label>
              <div className="flex gap-3">
                <button
                  onClick={() => onThemeChange('light')}
                  className={`flex-1 rounded-2xl py-4 flex flex-col items-center justify-center gap-2 border-[1px] transition-colors ${
                    theme === 'light'
                      ? 'bg-primary/5 border-primary/30 text-primary'
                      : 'bg-surface-container-high border-outline-variant/15 text-on-surface-variant hover:bg-surface-bright'
                  }`}
                >
                  <span className="material-symbols-outlined">light_mode</span>
                  <span className="text-xs font-medium">Açık</span>
                </button>
                <button
                  onClick={() => onThemeChange('dark')}
                  className={`flex-1 rounded-2xl py-4 flex flex-col items-center justify-center gap-2 border-[1px] transition-colors ${
                    theme === 'dark'
                      ? 'bg-primary/5 border-primary/30 text-primary'
                      : 'bg-surface-container-high border-outline-variant/15 text-on-surface-variant hover:bg-surface-bright'
                  }`}
                >
                  <span className="material-symbols-outlined filled">dark_mode</span>
                  <span className="text-xs font-medium">Koyu</span>
                </button>
              </div>
            </div>

            {/* Dil */}
            <div className="flex flex-col gap-3">
              <label className="text-sm font-semibold text-on-surface-variant">Dil</label>
              <div className="flex gap-3">
                <button className="flex-1 bg-surface-container-high hover:bg-surface-bright transition-colors rounded-2xl py-4 flex flex-col items-center justify-center gap-2 border-[1px] border-primary/30 text-primary bg-primary/5">
                  <span className="text-lg font-bold">TR</span>
                  <span className="text-xs font-medium">Türkçe</span>
                </button>
                <button className="flex-1 bg-surface-container-high hover:bg-surface-bright transition-colors rounded-2xl py-4 flex flex-col items-center justify-center gap-2 border-[1px] border-outline-variant/15 text-on-surface-variant">
                  <span className="text-lg font-bold">EN</span>
                  <span className="text-xs font-medium">İngilizce</span>
                </button>
              </div>
            </div>
          </section>

          {/* Section: Veri */}
          <section className="bg-surface-container-low rounded-[2rem] p-6 flex flex-col gap-6 shadow-[0_4px_24px_rgba(0,0,0,0.2)]">
            <h2 className="text-xs font-bold uppercase tracking-widest text-primary mb-2">Veri Yönetimi</h2>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              Tüm sayaç verilerinizi ve geçmişinizi kalıcı olarak silmek istiyorsanız bu işlemi kullanın. Bu işlem geri alınamaz.
            </p>
            <button
              onClick={handleClearData}
              className="w-full bg-error-container hover:bg-error-container/80 transition-colors text-on-error-container rounded-xl py-4 font-semibold flex items-center justify-center gap-3"
            >
              <span className="material-symbols-outlined">delete_forever</span>
              Verileri Temizle
            </button>
          </section>

          {/* Section: Hakkında */}
          <section className="bg-surface-container-low rounded-[2rem] p-6 flex flex-col gap-4 shadow-[0_4px_24px_rgba(0,0,0,0.2)] items-center text-center">
            <div className="w-16 h-16 bg-surface-container-high rounded-full flex items-center justify-center mb-2">
              <span className="material-symbols-outlined text-3xl text-primary">timer</span>
            </div>
            <h3 className="text-lg font-bold text-on-surface">SAYAC</h3>
            <p className="text-sm text-on-surface-variant">Versiyon 2.1.0 (Build 44)</p>
            <div className="flex gap-4 mt-2">
              <span className="text-xs text-primary hover:text-primary-container transition-colors font-medium cursor-pointer">
                Gizlilik Politikası
              </span>
              <span className="text-outline-variant text-xs">•</span>
              <span className="text-xs text-primary hover:text-primary-container transition-colors font-medium cursor-pointer">
                Kullanım Koşulları
              </span>
            </div>
          </section>
        </div>
      </main>

      {/* BottomNavBar (Mobile) */}
      <nav className="md:hidden bg-[#0b1326]/60 backdrop-blur-xl text-[#adc6ff] font-['Inter'] text-[10px] font-medium uppercase tracking-widest fixed bottom-0 w-full z-50 rounded-t-3xl bg-gradient-to-t from-[#0b1326] to-transparent shadow-[0_-8px_32px_rgba(0,90,194,0.15)] fixed bottom-0 left-0 w-full flex justify-around items-center px-4 pb-6 pt-2 pb-[calc(1.5rem+env(safe-area-inset-bottom))]">
        {/* Sayaç Tab */}
        <Link
          to="/"
          className="flex flex-col items-center justify-center text-[#c2c6d6] px-6 py-2 hover:text-[#dae2fd] transition-all group"
        >
          <span className="material-symbols-outlined mb-1 group-hover:scale-110 transition-transform">add_circle</span>
          <span className="mt-1">Sayaç</span>
        </Link>
        {/* Geçmiş Tab */}
        <Link
          to="/gecmis"
          className="flex flex-col items-center justify-center text-[#c2c6d6] px-6 py-2 hover:text-[#dae2fd] transition-all group"
        >
          <span className="material-symbols-outlined mb-1 group-hover:scale-110 transition-transform">history</span>
          <span className="mt-1">Geçmiş</span>
        </Link>
        {/* Ayarlar Tab (Active) */}
        <button className="flex flex-col items-center justify-center bg-[#222a3d] text-[#adc6ff] rounded-2xl px-6 py-2 scale-90 transition-all duration-150">
          <span className="material-symbols-outlined mb-1 filled">tune</span>
          <span className="mt-1">Ayarlar</span>
        </button>
      </nav>
    </div>
  );
}
