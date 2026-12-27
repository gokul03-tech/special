import { useState, useEffect, useCallback } from 'react';

export function readStorage(key, fallbackValue) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallbackValue;
    return JSON.parse(raw);
  } catch {
    return fallbackValue;
  }
}

export function writeStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota / private mode errors gracefully
  }
}

/**
 * React hook backed by localStorage with safe JSON serialization.
 */
export function useLocalStorage(key, defaultValue) {
  const [value, setValue] = useState(() => readStorage(key, defaultValue));

  useEffect(() => {
    writeStorage(key, value);
  }, [key, value]);

  const resetValue = useCallback(() => {
    setValue(defaultValue);
    writeStorage(key, defaultValue);
  }, [key, defaultValue]);

  return [value, setValue, resetValue];
}
