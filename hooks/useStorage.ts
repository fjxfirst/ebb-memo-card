'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { getItem, setItem, removeItem } from '@/utils/storage';

export function useStorage<T>(key: string, initialValue: T) {
  // 始终使用 initialValue 作为初始状态，避免 SSR/CSR 水合不匹配
  const [storedValue, setStoredValue] = useState<T>(initialValue);
  const [isLoaded, setIsLoaded] = useState(false);

  // 使用 ref 追踪最新值，解决同一事件循环中多次 setValue 的闭包过期问题
  const latestValueRef = useRef(storedValue);
  latestValueRef.current = storedValue;

  useEffect(() => {
    const value = getItem<T>(key);
    if (value !== null) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setStoredValue(value);
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsLoaded(true);
  }, [key]);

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
