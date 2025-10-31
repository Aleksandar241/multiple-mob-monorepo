import notifee from '@notifee/react-native';
import {
  deleteToken as deleteFcmToken,
  getMessaging,
} from '@react-native-firebase/messaging';

export const deleteToken = () => {
  deleteFcmToken(getMessaging());
  notifee.cancelAllNotifications();
};
