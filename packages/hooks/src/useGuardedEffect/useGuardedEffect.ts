import { logger } from '@repo/utils/logger';

import { useDeepEffect } from '../useDeepEffect';

export type Guard = {
  name: string;
  check: () => boolean | Promise<boolean>;
  message?: string;
  onFail?: () => void;
};

export const checkGuards = async (guards: Guard[] = []) => {
  if (!guards?.length) return true;

  for (const g of guards) {
    const result =
      g.check.constructor.name === 'AsyncFunction'
        ? await g.check()
        : g.check();

    if (!result) {
      g.onFail?.();
      return false;
    }
    if (g?.message) {
      logger.log(g.message);
    }
  }

  return true;
};

export const useGuardedEffect = (
  effect: () => void | (() => void),
  deps: React.DependencyList,
  guards?: Guard[],
) => {
  useDeepEffect(() => {
    const runGuards = async () => {
      const passed = await checkGuards(guards);

      if (!passed) {
        return;
      }
      const cleanup = effect();
      if (typeof cleanup === 'function') return cleanup;
    };

    runGuards();
  }, deps);
};
