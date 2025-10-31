import { AppState, Platform } from 'react-native';

import { renderHook } from '@testing-library/react';

import { useAppState } from './useAppState';

jest.mock('react-native', () => ({
  AppState: {
    currentState: 'active',
    addEventListener: jest.fn(() => ({ remove: jest.fn() })),
  },
  Platform: { OS: 'ios' },
}));

describe('useAppState', () => {
  let addEventListenerMock: jest.SpyInstance;
  let removeMock: jest.Mock;

  beforeEach(() => {
    removeMock = jest.fn();
    addEventListenerMock = jest
      .spyOn(AppState, 'addEventListener')
      .mockImplementation((event, handler) => {
        return { remove: removeMock };
      });

    (AppState as any).currentState = 'active';
  });

  afterEach(() => {
    jest.resetAllMocks();
  });

  it('returns true when AppState.currentState is active', () => {
    (AppState as any).currentState = 'active';
    const { result } = renderHook(() => useAppState());
    expect(result.current).toBe(true);
  });

  it('returns false when AppState.currentState is not active', () => {
    (AppState as any).currentState = 'background';
    const { result } = renderHook(() => useAppState());
    expect(result.current).toBe(false);
  });

  it('subscribes to change event', () => {
    renderHook(() => useAppState());
    expect(addEventListenerMock).toHaveBeenCalledWith(
      'change',
      expect.any(Function),
    );
  });

  it('calls remove on cleanup', () => {
    const { unmount } = renderHook(() => useAppState());
    unmount();
    expect(removeMock).toHaveBeenCalled();
  });

  describe('on Android platform', () => {
    beforeEach(() => {
      (Platform as any).OS = 'android';
    });

    it('subscribes to blur and focus events', () => {
      renderHook(() => useAppState());
      expect(addEventListenerMock).toHaveBeenCalledWith(
        'blur',
        expect.any(Function),
      );
      expect(addEventListenerMock).toHaveBeenCalledWith(
        'focus',
        expect.any(Function),
      );
    });
  });

  describe('on iOS platform', () => {
    beforeEach(() => {
      (Platform as any).OS = 'ios';
    });

    it('does not subscribe to blur and focus events', () => {
      renderHook(() => useAppState());
      expect(addEventListenerMock).not.toHaveBeenCalledWith(
        'blur',
        expect.any(Function),
      );
      expect(addEventListenerMock).not.toHaveBeenCalledWith(
        'focus',
        expect.any(Function),
      );
    });
  });
});
