import { useState } from 'react';

import { Platform } from 'react-native';

import {
  RESULTS,
  checkNotifications,
  requestNotifications,
} from 'react-native-permissions';

import { useAppState } from '@repo/hooks/useAppState';
import { useGuardedAbortableEffect } from '@repo/hooks/useGuardedAbortableEffect';
import { useGuardedEffect } from '@repo/hooks/useGuardedEffect';

export const useRequestNotificationPermission = () => {
  const [isGranted, setIsGranted] = useState(false);
  const shouldRun =
    Platform.OS === 'ios' ||
    (Platform.OS === 'android' && Number(Platform.Version) >= 33);

  useGuardedAbortableEffect(
    () => {
      const init = async () => {
        const { status } = await requestNotifications([
          'alert',
          'sound',
          'badge',
        ]);

        setIsGranted(status === RESULTS.GRANTED);
      };

      init();
    },
    [shouldRun],
    [{ name: 'permission', check: () => shouldRun }],
  );

  const isActive = useAppState();

  useGuardedEffect(
    () => {
      const check = async () => {
        const { status } = await checkNotifications();
        setIsGranted(status === RESULTS.GRANTED);
      };

      check();
    },
    [isActive],
    [{ name: 'check-notification', check: () => isActive }],
  );

  return isGranted;
};
