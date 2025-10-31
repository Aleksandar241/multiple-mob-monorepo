import type {
  PressableProps as RNPressableProps,
  StyleProp,
  ViewStyle,
} from 'react-native';

export type ViewModelProps = Pick<RNPressableProps, 'onPress'> & {
  throttled?: boolean;
  style?: StyleProp<ViewStyle>;
  throttleTime?: number;
};

export type PressableProps = Omit<RNPressableProps, 'onPress' | 'style'> &
  ViewModelProps;
