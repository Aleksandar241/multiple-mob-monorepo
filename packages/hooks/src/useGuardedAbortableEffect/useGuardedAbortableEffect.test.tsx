import { act, renderHook, waitFor } from '@testing-library/react';

import { AbortableEffectCallback } from '../useAbortableEffect';
import { useGuardedAbortableEffect } from './useGuardedAbortableEffect';

describe('useGuardedAbortableEffect', () => {
  it('calls the effect when guards pass', async () => {
    const effect: AbortableEffectCallback = jest.fn();

    renderHook(() =>
      useGuardedAbortableEffect(
        effect,
        [],
        [{ name: 'test', check: async () => true }],
      ),
    );

    await waitFor(() => {
      expect(effect).toHaveBeenCalledTimes(1);
      expect(effect).toHaveBeenCalledWith(
        expect.objectContaining({
          signal: expect.any(AbortSignal),
          isLatest: expect.any(Function),
          updateIfLatest: expect.any(Function),
        }),
      );
    });
  });

  it('aborts previous effect on re-run', async () => {
    const cleanups: jest.Mock[] = [];
    const effect: AbortableEffectCallback = jest.fn(() => {
      const cleanup = jest.fn();
      cleanups.push(cleanup);
      return cleanup;
    });

    const { rerender } = renderHook(
      ({ dep }) =>
        useGuardedAbortableEffect(
          effect,
          [dep],
          [{ name: 'test', check: async () => true }],
        ),
      { initialProps: { dep: 1 } },
    );

    await waitFor(() => {
      expect(effect).toHaveBeenCalledTimes(1);
      expect(cleanups.length).toBe(1);
    });

    await act(async () => {
      rerender({ dep: 2 });
    });

    await waitFor(() => {
      expect(effect).toHaveBeenCalledTimes(2);
      expect(cleanups[0]).toHaveBeenCalled();
    });
  });

  it('marks latest effect correctly with isLatest', async () => {
    let firstHelpers: any;
    let secondHelpers: any;

    const effect: AbortableEffectCallback = helpers => {
      if (!firstHelpers) firstHelpers = helpers;
      else secondHelpers = helpers;
    };

    const { rerender } = renderHook(
      ({ dep }) =>
        useGuardedAbortableEffect(
          effect,
          [dep],
          [{ name: 'test', check: async () => true }],
        ),
      { initialProps: { dep: 1 } },
    );

    await waitFor(() => {
      expect(firstHelpers).toBeDefined();
      expect(firstHelpers.isLatest()).toBe(true);
    });

    await act(async () => {
      rerender({ dep: 2 });
    });

    await waitFor(() => {
      expect(firstHelpers.isLatest()).toBe(false);
      expect(secondHelpers.isLatest()).toBe(true);
    });
  });

  it('runs updater only if latest', async () => {
    let firstHelpers: any;
    let secondHelpers: any;
    let value = 0;

    const effect: AbortableEffectCallback = helpers => {
      if (!firstHelpers) firstHelpers = helpers;
      else secondHelpers = helpers;
    };

    const { rerender } = renderHook(
      ({ dep }) =>
        useGuardedAbortableEffect(
          effect,
          [dep],
          [{ name: 'test', check: async () => true }],
        ),
      { initialProps: { dep: 1 } },
    );

    await waitFor(() => {
      firstHelpers.updateIfLatest(() => {
        value = 1;
      });
      expect(value).toBe(1);
    });

    await act(async () => {
      rerender({ dep: 2 });
    });

    await waitFor(() => {
      firstHelpers.updateIfLatest(() => {
        value = 2;
      });
      expect(value).toBe(1);

      secondHelpers.updateIfLatest(() => {
        value = 3;
      });
      expect(value).toBe(3);
    });
  });
});
