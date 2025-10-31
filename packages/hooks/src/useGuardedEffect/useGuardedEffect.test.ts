import { renderHook } from '@testing-library/react';

import { type Guard, checkGuards, useGuardedEffect } from './useGuardedEffect';

describe('checkGuards', () => {
  it('returns true when no guards are provided', async () => {
    const result = await checkGuards();
    expect(result).toBe(true);
  });

  it('returns true when all guards pass', async () => {
    const guards: Guard[] = [
      { name: 'g1', check: () => true, message: '' },
      { name: 'g2', check: async () => true, message: '' },
    ];

    const result = await checkGuards(guards);
    expect(result).toBe(true);
  });

  it('returns false and calls onFail when a guard fails (sync)', async () => {
    const onFail = jest.fn();
    const guards: Guard[] = [
      { name: 'g1', check: () => true, message: '' },
      { name: 'g2', check: () => false, message: '', onFail },
    ];

    const result = await checkGuards(guards);
    expect(result).toBe(false);
    expect(onFail).toHaveBeenCalled();
  });

  it('returns false and calls onFail when a guard fails (async)', async () => {
    const onFail = jest.fn();
    const guards: Guard[] = [
      { name: 'g1', check: async () => true, message: '' },
      { name: 'g2', check: async () => false, message: '', onFail },
    ];

    const result = await checkGuards(guards);
    expect(result).toBe(false);
    expect(onFail).toHaveBeenCalled();
  });

  it('stops checking after first failing guard', async () => {
    const guard2Check = jest.fn();
    const guards: Guard[] = [
      { name: 'g1', check: () => false, message: '' },
      { name: 'g2', check: guard2Check, message: '' },
    ];

    const result = await checkGuards(guards);
    expect(result).toBe(false);
    expect(guard2Check).not.toHaveBeenCalled();
  });
});

describe('useGuardedEffect', () => {
  it('does not run effect when a guard fails', async () => {
    const effect = jest.fn();
    const guards: Guard[] = [
      { name: 'g1', check: () => false, message: '', onFail: jest.fn() },
    ];

    renderHook(() => useGuardedEffect(effect, [], guards));
    expect(effect).not.toHaveBeenCalled();
  });

  it('runs cleanup function returned by effect', async () => {
    const cleanup = jest.fn();
    const effect = jest.fn(() => cleanup);
    const guards: Guard[] = [{ name: 'g1', check: () => true, message: '' }];

    renderHook(() => useGuardedEffect(effect, [], guards));

    cleanup();
    expect(cleanup).toHaveBeenCalled();
  });
});
