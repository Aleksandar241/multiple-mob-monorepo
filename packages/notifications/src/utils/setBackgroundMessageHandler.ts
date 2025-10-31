import notifee from '@notifee/react-native';
import {
  getMessaging,
  setBackgroundMessageHandler as setBackgroundMessageHandlerFcm,
} from '@react-native-firebase/messaging';

import { displayNotification } from './displayNotification';

export const setBackgroundMessageHandler = () => {
  setBackgroundMessageHandlerFcm(getMessaging(), async remoteMessage => {
    await displayNotification(remoteMessage);
    await notifee.incrementBadgeCount();
  });
};
