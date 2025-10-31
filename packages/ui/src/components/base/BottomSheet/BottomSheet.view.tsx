import React, { FC } from 'react';

import { Pressable, View } from 'react-native';

import { StyleSheet } from '@/theme';
import { GestureDetector } from 'react-native-gesture-handler';
import Animated from 'react-native-reanimated';

import { type BottomSheetProps } from './types';
import { useViewModel } from './useViewModel';

export const BottomSheet: FC<BottomSheetProps> = ({ children, ...rest }) => {
  const { backdropStyle, sheetStyle, onLayout, onPress, panGesture } =
    useViewModel(rest);

  return (
    <>
      <Animated.View style={[styles.backdrop, backdropStyle]}>
        <Pressable onPress={onPress} style={styles.pressable} />
      </Animated.View>
      <Animated.View onLayout={onLayout} style={[styles.sheet, sheetStyle]}>
        <GestureDetector gesture={panGesture}>
          <View style={styles.topLineContainer}>
            <View style={styles.topLine} />
          </View>
        </GestureDetector>
        <View style={styles.main}>{children}</View>
      </Animated.View>
    </>
  );
};

const styles = StyleSheet.create(({ colors }) => ({
  sheet: {
    backgroundColor: colors.backgroundPrimary,
    borderTopRightRadius: 20,
    borderTopLeftRadius: 20,
    width: '100%',
    position: 'absolute',
    bottom: 0,
    paddingLeft: 16,
    paddingRight: 16,
    minHeight: 150,
    zIndex: 2,
  },
  main: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
  },
  pressable: {
    flex: 1,
  },
  topLineContainer: {
    paddingTop: 16,
    height: 60,
    width: '100%',
  },
  topLine: {
    width: 64,
    height: 4,
    borderRadius: 16,
    alignSelf: 'center',
    backgroundColor: 'grey',
  },
}));
