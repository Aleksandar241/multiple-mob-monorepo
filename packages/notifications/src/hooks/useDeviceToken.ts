import { Platform } from 'react-native';

import {
  getAPNSToken,
  getMessaging,
  getToken,
  onTokenRefresh,
} from '@react-native-firebase/messaging';

import { useGuardedAbortableEffect } from '@repo/hooks/useGuardedAbortableEffect';

import { useRequestNotificationPermission } from './useRequestNotificationPermission';

const fetchToken = async () => {
  if (Platform.OS === 'android') {
    const token = await getToken(getMessaging());
    return token;
  }
  const apnsToken = await getAPNSToken(getMessaging());

  return apnsToken;
};

export const useDeviceToken = (
  onTokenRefreshHandler: (token: string) => void,
) => {
  const isGranted = useRequestNotificationPermission();

  useGuardedAbortableEffect(
    () => {
      let unsubscribe: (() => void) | undefined;

      const init = async () => {
        const token = await fetchToken();

        if (token) {
          onTokenRefreshHandler(token);
        }

        unsubscribe = onTokenRefresh(getMessaging(), onTokenRefreshHandler);
      };

      init();

      return () => {
        if (unsubscribe) unsubscribe();
      };
    },
    [onTokenRefreshHandler, isGranted],
    [{ name: 'token', check: () => isGranted }],
  );
};
