import { isValidElement, useEffect, useRef } from 'react';

import { Dimensions } from 'react-native';

import { StyleSheet } from '@/theme';
import {
  AnimatedStyle,
  Easing,
  cancelAnimation,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

import type { LinearGradientProps } from '../LinearGradient';
import { ViewModelProps } from './types';

export const useViewModel = ({
  width,
  height = '100%',
  speed = 100,
  borderRadius,
  children,
}: ViewModelProps) => {
  const skeletonWidth = useRef(0);
  const skeleton = useSharedValue(0);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: 0.5 + 0.05 * skeleton.value,
    transform: [{ translateX: skeleton.value }],
  }));

  const isValid = isValidElement(children);
  const style = isValid
    ? (children as React.ReactElement<any>).props?.style
    : {};
  const elementWidth = !width && isValid ? style?.width : width;

  const isElementWidthValid = typeof elementWidth === 'number';

  skeletonWidth.current = isElementWidthValid
    ? elementWidth
    : Dimensions.get('screen').width;

  const rootStyle: AnimatedStyle[] = [
    style,
    styles.skeleton,
    {
      width: elementWidth,
      borderRadius: borderRadius ?? styles.skeleton.borderRadius,
    },
  ];

  const wrapperStyle: AnimatedStyle[] = [
    animatedStyle,
    { height, width: elementWidth },
  ];

  const gradientProps: LinearGradientProps = {
    style: {
      width: elementWidth,
      height,
    },
    colors: ['primary', 'secondary'],
    start: { x: 0, y: 0 },
    end: { x: 1, y: 0 },
  };

  useEffect(() => {
    skeleton.value = withRepeat(
      withTiming(skeletonWidth.current, {
        duration: speed * 10,
        easing: Easing.bezier(0.7, 0.4, 0.6, 1),
      }),
      -1,
      false,
    );

    return () => {
      cancelAnimation(skeleton);
    };
  }, [skeleton, speed, width]);

  return { rootStyle, wrapperStyle, gradientProps };
};

const styles = StyleSheet.create(({ colors }, { rtl }) => ({
  skeleton: {
    borderRadius: 8,
    backgroundColor: colors.backgroundPrimary,
    padding: 0,
    margin: 0,
    overflow: 'hidden',
  },
}));
