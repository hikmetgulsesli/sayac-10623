import { useState, useCallback, useEffect } from 'react';
import { CounterState } from '../types';
import { storage } from '../utils/storage';

export function useCounter() {
  const [state, setState] = useState<CounterState>(() => storage.getCounter());

  const updateStorage = useCallback((newState: CounterState) => {
    setState(newState);
    storage.setCounter(newState);
  }, []);

  const increment = useCallback(() => {
    const newState: CounterState = {
      value: state.value + 1,
      lastUpdated: new Date().toISOString(),
    };
    updateStorage(newState);
    return newState.value;
  }, [state.value, updateStorage]);

  const decrement = useCallback(() => {
    const newState: CounterState = {
      value: Math.max(0, state.value - 1),
      lastUpdated: new Date().toISOString(),
    };
    updateStorage(newState);
    return newState.value;
  }, [state.value, updateStorage]);

  const reset = useCallback(() => {
    const newState: CounterState = {
      value: 0,
      lastUpdated: new Date().toISOString(),
    };
    updateStorage(newState);
    return newState.value;
  }, [updateStorage]);

  const add = useCallback((amount: number) => {
    const newState: CounterState = {
      value: state.value + amount,
      lastUpdated: new Date().toISOString(),
    };
    updateStorage(newState);
    return newState.value;
  }, [state.value, updateStorage]);

  // Sync with localStorage on mount
  useEffect(() => {
    const stored = storage.getCounter();
    if (stored.value !== state.value) {
      setState(stored);
    }
  }, []);

  return {
    value: state.value,
    lastUpdated: state.lastUpdated,
    increment,
    decrement,
    reset,
    add,
  };
}
