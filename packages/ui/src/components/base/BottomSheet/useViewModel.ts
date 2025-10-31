import { useImperativeHandle } from 'react';

import { Dimensions, LayoutChangeEvent } from 'react-native';

import { Gesture } from 'react-native-gesture-handler';
import {
  runOnJS,
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';

import { type useViewModelProps } from './types';

export const useViewModel = ({
  initialValue = false,
  duration = 500,
  controller,
}: useViewModelProps) => {
  const isOpen = useSharedValue(initialValue);
  const height = useSharedValue(0);
  const translateY = useSharedValue(0);

  const progress = useDerivedValue(() =>
    withTiming(isOpen.value ? 0 : 1, { duration }),
  );

  const sheetStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: progress.value * 2 * height.value }],
  }));

  const backdropStyle = useAnimatedStyle(() => ({
    opacity: 1 - progress.value,
    zIndex: isOpen.value
      ? 1
      : withDelay(duration, withTiming(-1, { duration: 0 })),
  }));

  const onLayout = (e: LayoutChangeEvent) => {
    height.value = e.nativeEvent.layout.height;
  };

  const setOpen = (value: boolean) => {
    isOpen.value = value;
  };

  useImperativeHandle(controller.ref, () => ({
    toggle: onPress,
    open: () => setOpen(true),
    close: () => setOpen(false),
  }));

  const onPress = () => {
    setOpen(!isOpen.value);
  };

  const panGesture = Gesture.Pan()
    .onUpdate(event => {
      if (event.translationY > 0) {
        translateY.value = event.translationY;
      }
    })
    .onEnd(event => {
      if (event.translationY > height.value * 0.25 || event.velocityY > 1000) {
        runOnJS(setOpen)(false);
      } else {
        runOnJS(setOpen)(true);
      }
    });

  return {
    sheetStyle,
    panGesture,
    backdropStyle,
    onPress,
    onLayout,
  };
};
