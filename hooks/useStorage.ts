'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { getItem, setItem, removeItem } from '@/utils/storage';

export function useStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(() => {
    if (typeof window === 'undefined') return initialValue;
    const value = getItem<T>(key);
    return value !== null ? value : initialValue;
  });
  const [isLoaded, setIsLoaded] = useState(false);

  // 使用 ref 追踪最新值，解决同一事件循环中多次 setValue 的闭包过期问题
  const latestValueRef = useRef(storedValue);
  latestValueRef.current = storedValue;

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsLoaded(true);
  }, []);

  const setValue = useCallback((value: T | ((val: T) => T)) => {
    if (value instanceof Function) {
      // 函数式更新：使用 React 的 setState 函数式模式确保拿到最新状态
      setStoredValue(prev => {
        const newValue = value(prev);
        setItem(key, newValue);
        return newValue;
      });
    } else {
      setStoredValue(value);
      setItem(key, value);
    }
  }, [key]);

  const removeValue = useCallback(() => {
    removeItem(key);
    setStoredValue(initialValue);
  }, [key, initialValue]);

  return { value: storedValue, setValue, removeValue, isLoaded };
}
