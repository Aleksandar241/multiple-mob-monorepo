import {
  StyleSheet as UnistyleStyleSheet,
  UnistylesRuntime,
  useUnistyles,
  withUnistyles,
} from 'react-native-unistyles';

import { createStorage } from '@repo/db/storage';

import { AppBreakpoints, breakpoints } from './breakpoints';
import { AppThemes, appThemes } from './colors';
import { StyleSheetProps } from './types';

export type { AppThemes } from './colors';
export type { AppBreakpoints } from './breakpoints';

const storage = createStorage('theme-storage');

export const changeTheme = () => {
  const newTheme = UnistylesRuntime.themeName === 'dark' ? 'light' : 'dark';
  const backgroundColor =
    newTheme === 'dark'
      ? appThemes.dark.colors.backgroundPrimary
      : appThemes.light.colors.backgroundPrimary;
  storage.set('theme', newTheme);
  UnistylesRuntime.setRootViewBackgroundColor(backgroundColor);
  UnistylesRuntime.setTheme(newTheme);
};

const initialTheme = () => {
  const theme = storage.getString('theme') as
    | keyof typeof appThemes
    | undefined;
  const backgroundColor =
    theme === 'dark'
      ? appThemes.dark.colors.backgroundPrimary
      : appThemes.light.colors.backgroundPrimary;

  UnistylesRuntime.setRootViewBackgroundColor(backgroundColor);

  return theme || 'light';
};

export const StyleSheet: StyleSheetProps =
  UnistyleStyleSheet as unknown as StyleSheetProps;

export const useStyle = useUnistyles;
export const withStyles = withUnistyles;
export const getTheme = () => storage.getString('theme');

declare module 'react-native-unistyles' {
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  export interface UnistylesThemes extends AppThemes {}
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  export interface UnistylesBreakpoints extends AppBreakpoints {}
}

export type Colors = typeof appThemes.light.colors;

export const configuration = {
  themes: appThemes,
  breakpoints,
  settings: {
    initialTheme,
  },
};

StyleSheet.configure(configuration);
