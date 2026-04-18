import { useCounter } from '../hooks/useCounter';
import { useHistory } from '../hooks/useHistory';

interface CounterControlsProps {
  onNavigateToHistory?: () => void;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function CounterControls(_props: CounterControlsProps) {
  const { increment, decrement, reset, add } = useCounter();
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
    <>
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
    </>
  );
}
