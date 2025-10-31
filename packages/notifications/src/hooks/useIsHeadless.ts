import { useState } from 'react';

import { Platform } from 'react-native';

import { getIsHeadless, getMessaging } from '@react-native-firebase/messaging';

import { useGuardedAbortableEffect } from '@repo/hooks/useGuardedAbortableEffect';

export const useIsHeadless = () => {
  const [isHeadLess, setIsHeadless] = useState(
    Platform.OS === 'ios' ? true : false,
  );

  useGuardedAbortableEffect(
    async () => {
      const res = await getIsHeadless(getMessaging());
      setIsHeadless(res);
    },
    [],
    [{ name: 'headless-check', check: () => Platform.OS === 'ios' }],
  );

  return isHeadLess;
};
