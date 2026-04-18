import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import { AyarlarScreen } from './screens/AyarlarScreen';
import { GecmisScreen } from './screens/GecmisScreen';
import { SayacScreen } from './screens/SayacScreen';
import {
  DEFAULT_APP_SETTINGS,
  DEFAULT_COUNTER_STATE,
  type AppSettings,
  type CounterState,
  type StorageData,
} from './types';
import { safeReadStorage, safeWriteStorage } from './utils/storage';

function App() {
  const [counter, setCounter] = useState<CounterState>(DEFAULT_COUNTER_STATE);
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_APP_SETTINGS);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load data from localStorage on mount
  useEffect(() => {
    const data = safeReadStorage();
    setCounter(data.counter);
    setSettings(data.settings);
    setIsLoaded(true);
  }, []);

  // Persist data to localStorage when counter or settings change
  useEffect(() => {
    if (!isLoaded) return;

    const data: StorageData = {
      counter,
      settings,
      version: 1,
    };
    safeWriteStorage(data);
  }, [counter, settings, isLoaded]);

  // Apply theme class to document
  useEffect(() => {
    if (settings.theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [settings.theme]);

  const handleIncrement = () => {
    setCounter((prev) => ({
      ...prev,
      currentValue: prev.currentValue + 1,
      lastUpdated: Date.now(),
    }));
  };

  const handleDecrement = () => {
    setCounter((prev) => ({
      ...prev,
      currentValue: Math.max(0, prev.currentValue - 1),
      lastUpdated: Date.now(),
    }));
  };

  const handleReset = () => {
    setCounter((prev) => ({
      ...prev,
      currentValue: 0,
      lastUpdated: Date.now(),
    }));
  };

  const handleQuickAdd = (amount: number) => {
    setCounter((prev) => ({
      ...prev,
      currentValue: prev.currentValue + amount,
      lastUpdated: Date.now(),
    }));
  };

  const handleThemeChange = (theme: 'light' | 'dark') => {
    setSettings((prev) => ({ ...prev, theme }));
  };

  const handleClearData = () => {
    setCounter(DEFAULT_COUNTER_STATE);
  };

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center">
        <div className="text-on-surface">Yükleniyor...</div>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <SayacScreen
              value={counter.currentValue}
              onIncrement={handleIncrement}
              onDecrement={handleDecrement}
              onReset={handleReset}
              onQuickAdd={handleQuickAdd}
            />
          }
        />
        <Route
          path="/gecmis"
          element={<GecmisScreen history={counter.history} />}
        />
        <Route
          path="/ayarlar"
          element={
            <AyarlarScreen
              theme={settings.theme}
              onThemeChange={handleThemeChange}
              onClearData={handleClearData}
            />
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
