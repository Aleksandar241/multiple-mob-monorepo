import { StyleSheet } from 'react-native-unistyles';

import { AppBreakpoints, AppThemes, configuration } from '@repo/ui/theme';

StyleSheet.configure(configuration);

declare module 'react-native-unistyles' {
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  export interface UnistylesThemes extends AppThemes {}
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  export interface UnistylesBreakpoints extends AppBreakpoints {}
}
