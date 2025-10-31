import { useRef } from 'react';

import { useDeepEffect } from '../useDeepEffect';

export type AbortableEffectHelpers = {
  signal: AbortSignal;
  isLatest: () => boolean;
  updateIfLatest: (updater: () => void) => void;
};

export type AbortableEffectCallback = (
  helpers: AbortableEffectHelpers,
) => void | (() => void) | Promise<void | (() => void)>;

export const useAbortableEffect = (
  effect: AbortableEffectCallback,
  deps: React.DependencyList,
) => {
  const versionRef = useRef(0);

  useDeepEffect(() => {
    versionRef.current += 1;
    const version = versionRef.current;
    const controller = new AbortController();

    let cleanupFn: void | (() => void);

    const runEffect = async () => {
      try {
        cleanupFn = await effect({
          signal: controller.signal,
          isLatest: () => version === versionRef.current,
          updateIfLatest: updater => {
            if (version === versionRef.current) {
              updater();
            }
          },
        });
      } catch (error: any) {
        if (error?.name !== 'AbortError') {
          console.error('AbortableEffect error:', error);
        }
      }
    };

    runEffect();

    return () => {
      controller.abort();
      if (typeof cleanupFn === 'function') {
        cleanupFn();
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
};
