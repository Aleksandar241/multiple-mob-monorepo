import { onlineManager } from '@tanstack/react-query';
import * as Network from 'expo-network';

export const networkListener = Network.addNetworkStateListener;

export const setupOnlineManager = () =>
  onlineManager.setEventListener(setOnline => {
    const eventSubscription = networkListener(state => {
      setOnline(!!state.isConnected);
    });
    return eventSubscription.remove;
  });
