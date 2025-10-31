import { renderHook } from '@testing-library/react';

import { isDeepEqual, useDeepEffect } from './useDeepEffect';

describe('isDeepEqual', () => {
  it('returns true for primitive equality', () => {
    expect(isDeepEqual(1, 1)).toBe(true);
    expect(isDeepEqual('abc', 'abc')).toBe(true);
    expect(isDeepEqual(null, null)).toBe(true);
    expect(isDeepEqual(undefined, undefined)).toBe(true);
  });

  it('returns false for different primitives', () => {
    expect(isDeepEqual(1, 2)).toBe(false);
    expect(isDeepEqual('a', 'b')).toBe(false);
    expect(isDeepEqual(null, undefined)).toBe(false);
  });

  it('returns true for shallow object equality', () => {
    expect(isDeepEqual({ a: 1 }, { a: 1 })).toBe(true);
    expect(isDeepEqual({}, {})).toBe(true);
  });

  it('returns false for shallow object inequality', () => {
    expect(isDeepEqual({ a: 1 }, { a: 2 })).toBe(false);
    expect(isDeepEqual({ a: 1 }, { b: 1 })).toBe(false);
  });

  it('handles nested objects', () => {
    const obj1 = { a: { b: 2 } };
    const obj2 = { a: { b: 2 } };
    const obj3 = { a: { b: 3 } };
    expect(isDeepEqual(obj1, obj2)).toBe(true);
    expect(isDeepEqual(obj1, obj3)).toBe(false);
  });
});

describe('useDeepEffect', () => {
  it('calls effect initially', () => {
    const effectMock = jest.fn();
    renderHook(() => useDeepEffect(effectMock, [1, 2]));
    expect(effectMock).toHaveBeenCalledTimes(1);
  });

  it('does not call effect if deps are deeply equal', () => {
    const effectMock = jest.fn();
    const deps = [{ a: 1 }];
    const { rerender } = renderHook(() => useDeepEffect(effectMock, deps));

    rerender();
    expect(effectMock).toHaveBeenCalledTimes(1);
  });

  it('calls effect if deps change deeply', () => {
    const effectMock = jest.fn();
    const { rerender } = renderHook(
      ({ deps }) => useDeepEffect(effectMock, deps),
      { initialProps: { deps: [{ a: 1 }] } },
    );

    rerender({ deps: [{ a: 2 }] }); // change deep value
    expect(effectMock).toHaveBeenCalledTimes(2);
  });

  it('calls effect on primitive value change', () => {
    const effectMock = jest.fn();
    const { rerender } = renderHook(
      ({ deps }) => useDeepEffect(effectMock, deps),
      { initialProps: { deps: [1] } },
    );

    rerender({ deps: [2] });
    expect(effectMock).toHaveBeenCalledTimes(2);
  });

  it('calls effect once if primitive value', () => {
    const effectMock = jest.fn();
    const { rerender } = renderHook(
      ({ deps }) => useDeepEffect(effectMock, deps),
      { initialProps: { deps: [1] } },
    );

    rerender({ deps: [1] });
    expect(effectMock).toHaveBeenCalledTimes(1);
  });

  it('calls cleanup if effect returns a function', () => {
    const cleanupMock = jest.fn();
    const effectMock = jest.fn(() => cleanupMock);

    const { rerender, unmount } = renderHook(
      ({ deps }) => useDeepEffect(effectMock, deps),
      { initialProps: { deps: [1] } },
    );

    rerender({ deps: [2] });
    expect(cleanupMock).toHaveBeenCalledTimes(1);

    unmount();
    expect(cleanupMock).toHaveBeenCalledTimes(2);
  });
});
