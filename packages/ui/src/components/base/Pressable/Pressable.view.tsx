import React from 'react';

import { Pressable as RNPressable } from 'react-native';

import { PressableProps } from './types';
import { useViewModel } from './useViewModel';

export const Pressable: React.FC<PressableProps> = ({
  onPress,
  style,
  throttled = false,
  throttleTime,
  ...rest
}) => {
  const { pressHandler, activeStyles } = useViewModel({
    onPress,
    style,
    throttleTime,
    throttled,
  });

  return <RNPressable {...rest} style={activeStyles} onPress={pressHandler} />;
};
