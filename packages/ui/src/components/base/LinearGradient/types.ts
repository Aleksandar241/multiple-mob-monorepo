import type { PropsWithChildren } from 'react';

import type { StyleProp, ViewStyle } from 'react-native';

import { Colors } from '@/theme';
import type { LinearGradientPoint } from 'expo-linear-gradient';

import type { MinLengthArray } from '@repo/types';

type Props = {
  style?: StyleProp<ViewStyle>;
  colors: MinLengthArray<keyof Colors, 2>;
  start?: LinearGradientPoint | null;
  end?: LinearGradientPoint | null;
};

export type LinearGradientProps = PropsWithChildren<Props>;
