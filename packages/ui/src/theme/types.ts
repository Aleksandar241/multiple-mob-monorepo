import type { StyleSheet as RNStyleSheet } from 'react-native';

import { StyleSheet as UnistyleStyleSheet } from 'react-native-unistyles';
import { UnistylesMiniRuntime } from 'react-native-unistyles/lib/typescript/src/specs';

import { AppThemes } from './colors';

type ThemeProps = AppThemes['light'];

type ExtractVariants<T> = T extends { variants: infer V }
  ? V
  : T extends object
    ? { [K in keyof T]: ExtractVariants<T[K]> }[keyof T]
    : never;

type VariantsToProps<T> = {
  [K in keyof T]: keyof T[K];
};

export type StyleSheetProps = {
  create: <
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    P = void,
    T extends RNStyleSheet.NamedStyles<T> | RNStyleSheet.NamedStyles<any> = any,
  >(
    styles: T | ((theme: ThemeProps, miniRuntime: UnistylesMiniRuntime) => T),
  ) => T & {
    useVariants: (variants: VariantsToProps<ExtractVariants<T>>) => void;
  };
} & typeof UnistyleStyleSheet;
