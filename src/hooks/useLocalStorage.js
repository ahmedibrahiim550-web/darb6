// ═══════════════════════════════════════════════════
//  useLocalStorage — persistent state with localStorage
// ═══════════════════════════════════════════════════
import { useState, useCallback } from 'react';

export function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (_err) {
      return initialValue;
    }
  });

  const setValue = useCallback((value) => {
    try {
      const val = value instanceof Function ? value(storedValue) : value;
      setStoredValue(val);
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) {
      // eslint-disable-next-line no-console
      console.warn('localStorage write failed:', e);
    }
  }, [key, storedValue]);

  return [storedValue, setValue];
}
