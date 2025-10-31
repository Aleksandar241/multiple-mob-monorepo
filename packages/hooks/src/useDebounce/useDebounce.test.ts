import { act, renderHook } from '@testing-library/react';

import { useDebounce } from './useDebounce';

describe('useDebounce', () => {
  it('should delay function execution', () => {
    const mockFn = jest.fn();
    const { result } = renderHook(() => useDebounce(mockFn, 1000));

    act(() => {
      result.current('Hello');
    });

    expect(mockFn).not.toHaveBeenCalled();

    act(() => {
      jest.advanceTimersByTime(1000);
    });

    expect(mockFn).toHaveBeenCalledWith('Hello');
  });

  it('should reset timer on new call', () => {
    const mockFn = jest.fn();
    const { result } = renderHook(() => useDebounce(mockFn, 1000));

    act(() => {
      result.current('Hello');
      jest.advanceTimersByTime(500);
      result.current('World');
    });

    act(() => {
      jest.advanceTimersByTime(500);
    });

    expect(mockFn).not.toHaveBeenCalled();

    act(() => {
      jest.advanceTimersByTime(500);
    });

    expect(mockFn).toHaveBeenCalledWith('World');
  });
});
