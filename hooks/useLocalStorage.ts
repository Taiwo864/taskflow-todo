"use client";

import { useState, useEffect, useCallback, useRef } from "react";

/**
 * SSR-safe generic localStorage hook.
 * - Returns `initialValue` on the server and during hydration to prevent mismatches.
 * - Reads from localStorage on first client mount.
 * - Writes are guarded against non-browser environments.
 */
export function useLocalStorage<T>(
  key: string,
  initialValue: T
): [T, (value: T | ((prev: T) => T)) => void] {
  // Keep a stable reference to initialValue so the effect dependency doesn't
  // change on every render when callers pass an inline literal (e.g. []).
  const initialValueRef = useRef(initialValue);

  const [storedValue, setStoredValue] = useState<T>(initialValue);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const item = window.localStorage.getItem(key);
      if (item !== null) {
        setStoredValue(JSON.parse(item) as T);
      }
    } catch (err) {
      console.warn(`useLocalStorage: failed to read "${key}"`, err);
    } finally {
      setHydrated(true);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]); // intentionally exclude initialValueRef — stable by design

  const setValue = useCallback(
    (value: T | ((prev: T) => T)) => {
      if (typeof window === "undefined") return;
      try {
        setStoredValue((prev) => {
          const next =
            typeof value === "function"
              ? (value as (prev: T) => T)(prev)
              : value;
          window.localStorage.setItem(key, JSON.stringify(next));
          return next;
        });
      } catch (err) {
        console.warn(`useLocalStorage: failed to write "${key}"`, err);
      }
    },
    [key]
  );

  return [hydrated ? storedValue : initialValueRef.current, setValue];
}
