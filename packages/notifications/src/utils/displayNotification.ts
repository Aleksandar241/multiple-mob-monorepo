import { Platform } from 'react-native';

import notifee from '@notifee/react-native';
import { FirebaseMessagingTypes } from '@react-native-firebase/messaging';

let channelCache: any = null;

export const displayNotification = async (
  message: FirebaseMessagingTypes.RemoteMessage,
) => {
  if (Platform.OS === 'android' && !channelCache) {
    channelCache = await notifee.createChannel({
      id: 'default',
      name: 'Default Channel',
    });
  }

  if (!message || !message?.notification) {
    return;
  }
  const { title, body } = message.notification;

  await notifee.displayNotification({
    title,
    body,
    android: {
      channelId: channelCache,
      pressAction: {
        id: 'default',
      },
    },
  });
};
