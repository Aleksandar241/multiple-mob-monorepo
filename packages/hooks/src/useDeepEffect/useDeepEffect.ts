import { useEffect, useRef } from 'react';

export const useDeepEffect = (
  effect: () => void | (() => void),
  deps: React.DependencyList,
) => {
  const previousDepsRef = useRef<React.DependencyList | undefined>(undefined);
  const signalRef = useRef(0);

  if (!isDeepEqual(deps, previousDepsRef.current)) {
    previousDepsRef.current = deps;
    signalRef.current += 1;
  }

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => effect(), [signalRef.current]);
};

export const isDeepEqual = (a: any, b: any): boolean => {
  if (a === b) return true;

  if (typeof a !== 'object' || typeof b !== 'object') return false;

  const keysA = Object.keys(a);
  const keysB = Object.keys(b);

  if (keysA.length !== keysB.length) return false;

  return keysA.every(key => {
    const valA = a[key];
    const valB = b[key];

    if (
      typeof valA === 'object' &&
      valA !== null &&
      typeof valB === 'object' &&
      valB !== null
    ) {
      return isDeepEqual(valA, valB);
    }

    return valA === valB;
  });
};
