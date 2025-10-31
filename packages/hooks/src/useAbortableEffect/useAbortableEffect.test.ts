import { act, renderHook, waitFor } from '@testing-library/react';

import {
  AbortableEffectCallback,
  useAbortableEffect,
} from './useAbortableEffect';

describe('useAbortableEffect', () => {
  it('calls the effect on mount', async () => {
    const effect = jest.fn<
      ReturnType<AbortableEffectCallback>,
      Parameters<AbortableEffectCallback>
    >();

    renderHook(() => useAbortableEffect(effect, []));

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
    const effect: jest.MockedFunction<AbortableEffectCallback> = jest.fn(_ => {
      const cleanup = jest.fn();
      cleanups.push(cleanup);
      return cleanup;
    });

    const { rerender } = renderHook(
      ({ dep }) => useAbortableEffect(effect, [dep]),
      { initialProps: { dep: 1 } },
    );

    await act(async () => {
      rerender({ dep: 2 });
    });

    await waitFor(() => {
      expect(effect).toHaveBeenCalledTimes(2);
      expect(cleanups[0]).toHaveBeenCalled();
    });
  });

  it('marks latest effect correctly with isLatest', async () => {
    let capturedHelpers: any;
    const effect: AbortableEffectCallback = helpers => {
      capturedHelpers = helpers;
    };

    const { rerender } = renderHook(
      ({ deps }) => useAbortableEffect(effect, deps),
      { initialProps: { deps: [1] } },
    );

    const firstHelpers = capturedHelpers;

    await act(async () => {
      rerender({ deps: [2] });
    });

    const secondHelpers = capturedHelpers;

    expect(firstHelpers.isLatest()).toBe(false);
    expect(secondHelpers.isLatest()).toBe(true);
  });

  it('runs updater only if latest', async () => {
    let value = 0;
    let firstHelpers: any;
    let secondHelpers: any;

    const effect: AbortableEffectCallback = helpers => {
      if (!firstHelpers) {
        firstHelpers = helpers;
      } else {
        secondHelpers = helpers;
      }
    };

    const { rerender } = renderHook(
      ({ deps }) => useAbortableEffect(effect, deps),
      { initialProps: { deps: [1] } },
    );

    act(() => {
      firstHelpers.updateIfLatest(() => {
        value = 1;
      });
    });
    expect(value).toBe(1);

    await act(async () => {
      rerender({ deps: [2] });
    });

    act(() => {
      firstHelpers.updateIfLatest(() => {
        value = 2;
      });
    });
    expect(value).toBe(1); //

    act(() => {
      secondHelpers.updateIfLatest(() => {
        value = 3;
      });
    });
    expect(value).toBe(3);
  });

  it('aborts fetch-like async calls on unmount', async () => {
    let aborted = false;

    const effect: AbortableEffectCallback = async ({ signal }) => {
      signal.addEventListener('abort', () => {
        aborted = true;
      });
      await new Promise(res => setTimeout(res, 50));
    };

    const { unmount } = renderHook(() => useAbortableEffect(effect, []));

    await act(async () => {
      unmount();
    });

    expect(aborted).toBe(true);
  });
});
