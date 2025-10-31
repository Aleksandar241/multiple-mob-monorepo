import { useSyncExternalStore } from 'react';

import {
  AppState,
  type AppStateEvent,
  type AppStateStatus,
  Platform,
} from 'react-native';

import { useStableCallback } from '../useStableCallback';

type AppEvent = {
  name: AppStateEvent;
  enabled: boolean;
  handler: (state: AppStateStatus) => void;
};

export const useAppState = () => {
  const subscribeToAppState = useStableCallback(
    (callback: (state: AppStateStatus) => void) => {
      const events: AppEvent[] = [
        {
          name: 'change',
          enabled: true,
          handler: state => callback(state),
        },
        {
          name: 'blur',
          enabled: Platform.OS === 'android',
          handler: () => callback('inactive'),
        },
        {
          name: 'focus',
          enabled: Platform.OS === 'android',
          handler: () => callback('active'),
        },
      ];

      const subscriptions = events
        .filter(event => event.enabled)
        .map(event => AppState.addEventListener(event.name, event.handler));

      return () => subscriptions.forEach(subscription => subscription.remove());
    },
  );

  const getSnapshot = () => AppState.currentState === 'active';

  const isActive = useSyncExternalStore(subscribeToAppState, getSnapshot);

  return isActive;
};
