import { renderHook } from '@testing-library/react';
import JailMonkey from 'jail-monkey';

import { useIsRotted } from './useIsRotted';

jest.mock('@repo/hooks', () => ({
  useGuardedEffect: jest.fn((effect: () => void) => {
    effect();
  }),
}));

jest.mock('jail-monkey', () => ({
  isJailBroken: jest.fn(),
  isDevelopmentSettingsMode: jest.fn(),
  isDebuggedMode: jest.fn(),
  AdbEnabled: jest.fn(),
  canMockLocation: jest.fn(),
  hookDetected: jest.fn(),
  isOnExternalStorage: jest.fn(),
  trustFall: jest.fn(),
}));

jest.mock('expo-device', () => ({
  isDevice: true,
}));

describe('useIsRotted', () => {
  beforeEach(() => {
    jest.resetAllMocks();
  });

  it('returns true if any guard fails', () => {
    (JailMonkey.isJailBroken as jest.Mock).mockReturnValue(true); // simulate rooted
    (JailMonkey.isDevelopmentSettingsMode as jest.Mock).mockReturnValue(false);
    (JailMonkey.isDebuggedMode as jest.Mock).mockReturnValue(false);
    (JailMonkey.AdbEnabled as jest.Mock).mockReturnValue(false);
    (JailMonkey.canMockLocation as jest.Mock).mockReturnValue(false);
    (JailMonkey.hookDetected as jest.Mock).mockReturnValue(false);
    (JailMonkey.isOnExternalStorage as jest.Mock).mockReturnValue(false);
    (JailMonkey.trustFall as jest.Mock).mockReturnValue(false);

    const { result } = renderHook(() => useIsRotted());

    expect(result.current).toBe(true);
  });
});
