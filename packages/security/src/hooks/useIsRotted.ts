import { useState } from 'react';

// eslint-disable-next-line @typescript-eslint/no-unused-vars
import * as RN from 'react-native';

import * as Device from 'expo-device';
import JailMonkey from 'jail-monkey';

import { Guard, useGuardedEffect } from '@repo/hooks';

export const useIsRotted = () => {
  const [isRooted, setIsRooted] = useState(true);

  const guards: Guard[] = [
    {
      name: 'Device is rooted/jailbroken',
      check: JailMonkey.isJailBroken,
      message: 'Device is rooted or jailbroken',
    },
    {
      name: 'Development settings mode enabled',
      check: JailMonkey.isDevelopmentSettingsMode,
      message: 'Development settings mode enabled',
    },
    {
      name: 'Is in debug build',
      check: () => __DEV__ === true,
      message: 'App is in debug build',
    },
    {
      name: 'App is being debugged',
      check: JailMonkey.isDebuggedMode,
      message: 'App is being debugged',
    },
    {
      name: 'ADB enabled',
      check: JailMonkey.AdbEnabled,
      message: 'ADB enabled',
    },
    {
      name: 'Running on emulator',
      check: () => !Device.isDevice,
      message: 'Running on emulator',
    },
    {
      name: 'Mock location enabled',
      check: JailMonkey.canMockLocation,
      message: 'Mock location enabled',
    },
    {
      name: 'Hook detected',
      check: JailMonkey.hookDetected,
      message: 'Hook detected',
    },
    {
      name: 'App installed on external storage',
      check: JailMonkey.isOnExternalStorage,
      message: 'App installed on external storage',
    },
    {
      name: 'TrustFall triggered',
      check: JailMonkey.trustFall,
      message: 'TrustFall triggered',
    },
  ];

  useGuardedEffect(() => setIsRooted(false), [], guards);

  return isRooted;
};
