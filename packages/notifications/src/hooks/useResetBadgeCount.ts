import notifee from '@notifee/react-native';

import { useAbortableEffect } from '@repo/hooks';

export const useResetBadgeCount = () => {
  useAbortableEffect(({ isLatest }) => {
    if (isLatest()) {
      notifee.setBadgeCount(0);
    }
  }, []);
};
