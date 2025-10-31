import { GestureResponderEvent, StyleProp, ViewStyle } from 'react-native';

import { useThrottle } from '@repo/hooks';

import { ViewModelProps } from './types';

export const useViewModel = ({
  throttled = false,
  throttleTime = 500,
  style,
  onPress,
}: ViewModelProps) => {
  const useOnPress = throttled
    ? useThrottle
    : (cb: ViewModelProps['onPress']) => (event: GestureResponderEvent) =>
        cb?.(event);

  const pressHandler = useOnPress(
    (event: GestureResponderEvent) => onPress?.(event),
    throttleTime,
  );

  const activeStyles = ({ pressed }: { pressed: boolean }) =>
    [style || {}, { opacity: pressed ? 0.5 : 1 }] as StyleProp<ViewStyle>;

  return {
    activeStyles,
    pressHandler,
  };
};
