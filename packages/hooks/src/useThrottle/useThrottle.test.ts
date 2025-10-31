import { act, renderHook } from '@testing-library/react';

import { useThrottle } from './useThrottle';

describe('useThrottle', () => {
  it('should call the function immediately on first call', () => {
    const mockFn = jest.fn();
    const { result } = renderHook(() => useThrottle(mockFn, 1000));

    act(() => {
      result.current();
    });

    expect(mockFn).toHaveBeenCalledTimes(1);
  });

  it('should throttle subsequent calls within the delay', () => {
    const mockFn = jest.fn();
    const { result } = renderHook(() => useThrottle(mockFn, 1000));

    act(() => {
      result.current();
      result.current();
      result.current();
    });

    expect(mockFn).toHaveBeenCalledTimes(1);
  });

  it('should allow execution after the delay', () => {
    const mockFn = jest.fn();
    const { result } = renderHook(() => useThrottle(mockFn, 1000));

    act(() => {
      result.current();
    });

    expect(mockFn).toHaveBeenCalledTimes(1);

    act(() => {
      jest.advanceTimersByTime(1000);
      result.current();
    });

    expect(mockFn).toHaveBeenCalledTimes(2);
  });

  it('should not call the function if called before the delay expires', () => {
    const mockFn = jest.fn();
    const { result } = renderHook(() => useThrottle(mockFn, 2000));

    act(() => {
      result.current();
    });

    expect(mockFn).toHaveBeenCalledTimes(1);

    act(() => {
      jest.advanceTimersByTime(1000);
      result.current();
    });

    expect(mockFn).toHaveBeenCalledTimes(1);
  });
});
