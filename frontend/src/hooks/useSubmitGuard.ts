import { useCallback, useRef } from 'react';

/**
 * Synchronous double-submit guard preventing duplicate submissions
 * within the same JavaScript event tick before React re-renders disabled state.
 */
export function useSubmitGuard() {
  const lockedRef = useRef(false);

  const tryAcquire = useCallback((): boolean => {
    if (lockedRef.current) return false;
    lockedRef.current = true;
    return true;
  }, []);

  const release = useCallback((): void => {
    lockedRef.current = false;
  }, []);

  return { tryAcquire, release };
}
