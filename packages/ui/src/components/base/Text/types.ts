import type { TextProps as RNTextProps } from 'react-native';

export type ViewModelProps = {
  text?: string | { id: string; params?: Record<string, string> };
};

export type StyleProps<T> = {
  font?: T;
};

export type TextProps<T> = RNTextProps & ViewModelProps & StyleProps<T>;
