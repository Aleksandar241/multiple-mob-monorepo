import { useEffect } from 'react';

import { getMessaging, onMessage } from '@react-native-firebase/messaging';

import { displayNotification } from '../utils/displayNotification';

export const useOnMessage = () => {
  useEffect(() => {
    const unsubscribe = onMessage(getMessaging(), displayNotification);

    return unsubscribe;
  }, []);
};
