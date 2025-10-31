import { useRef } from 'react';

import { useStableCallback } from '../useStableCallback';

export const useDebounce = <T extends (...args: any[]) => void>(
  callback: T,
  delay: number = 500,
): T => {
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const stableCallback = useStableCallback(callback);

  return useStableCallback((...args: Parameters<T>) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => {
      stableCallback(...args);
    }, delay);
  }) as T;
};
