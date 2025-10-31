import { useRef } from 'react';

import { AbortableEffectCallback } from '../useAbortableEffect';
import { useDeepEffect } from '../useDeepEffect';
import { Guard, checkGuards } from '../useGuardedEffect';

export const useGuardedAbortableEffect = (
  effect: AbortableEffectCallback,
  deps: React.DependencyList,
  guards?: Guard[],
) => {
  const versionRef = useRef(0);

  useDeepEffect(() => {
    let isActive = true;

    const run = async () => {
      const passed = await checkGuards(guards);

      if (!passed || !isActive) {
        return;
      }

      versionRef.current += 1;
      const version = versionRef.current;
      const controller = new AbortController();

      let cleanupFn: void | (() => void);

      const executeEffect = async () => {
        try {
          cleanupFn = await effect({
            signal: controller.signal,
            isLatest: () => version === versionRef.current,
            updateIfLatest: updater => {
              if (version === versionRef.current) updater();
            },
          });
        } catch (error: any) {
          if (error?.name !== 'AbortError') {
            console.error('GuardedAbortableEffect error:', error);
          }
        }
      };

      executeEffect();

      return () => {
        controller.abort();
        if (typeof cleanupFn === 'function') {
          cleanupFn();
        }
      };
    };

    const cleanupPromise = run();

    return () => {
      isActive = false;
      cleanupPromise.then(cleanup => {
        if (typeof cleanup === 'function') {
          cleanup();
        }
      });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
};
