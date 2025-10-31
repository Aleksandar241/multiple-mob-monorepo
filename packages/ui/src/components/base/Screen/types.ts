import type { PropsWithChildren } from 'react';

import type { ScrollViewProps, StyleProp, ViewStyle } from 'react-native';

import type { Edge } from 'react-native-safe-area-context';

export type ScreenProps = PropsWithChildren<
  {
    testID?: string;
    edges?: readonly Edge[];
    style?: StyleProp<ViewStyle>;
    footer?: React.ReactNode;
    avoidKeyboard?: boolean;
    header?: React.ReactNode;
  } & Omit<ScrollViewProps, 'style' | 'children'>
>;
