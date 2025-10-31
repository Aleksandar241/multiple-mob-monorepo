import React from 'react';

import Animated from 'react-native-reanimated';

import { LinearGradient } from '../LinearGradient';
import type { SkeletonProps } from './types';
import { useViewModel } from './useViewModel';

export const Skeleton: React.FC<SkeletonProps> = ({
  children,
  testID,
  loading,
  ...rest
}) => {
  const { rootStyle, wrapperStyle, gradientProps } = useViewModel({
    ...rest,
    children,
  });

  if (!loading) {
    return children;
  }

  return (
    <Animated.View style={rootStyle} testID={testID}>
      <Animated.View style={wrapperStyle}>
        <LinearGradient {...gradientProps} />
      </Animated.View>
    </Animated.View>
  );
};
