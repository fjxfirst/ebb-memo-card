'use client';

import { useState, useEffect, useCallback } from 'react';
import { getItem, setItem, removeItem } from '@/utils/storage';

export function useStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(initialValue);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const value = getItem<T>(key);
    if (value !== null) {
      setStoredValue(value);
    }
    setIsLoaded(true);
  }, [key]);

  const setValue = useCallback((value: T | ((val: T) => T)) => {
    const valueToStore = value instanceof Function ? value(storedValue) : value;
    setStoredValue(valueToStore);
    setItem(key, valueToStore);
  }, [key, storedValue]);

  const removeValue = useCallback(() => {
    removeItem(key);
    setStoredValue(initialValue);
  }, [key, initialValue]);

  return { value: storedValue, setValue, removeValue, isLoaded };
}