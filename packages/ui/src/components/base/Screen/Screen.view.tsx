import React from 'react';

import { StyleSheet, withStyles } from '@/theme';
import { KeyboardAwareScrollView as RNKASW } from 'react-native-keyboard-controller';
import { SafeAreaView as RNSAV } from 'react-native-safe-area-context';

import { ScreenProps } from './types';

const SafeAreaView = withStyles(RNSAV);
const KeyboardAwareScrollView = withStyles(RNKASW);

export const Screen: React.FC<ScreenProps> = ({
  testID = 'SCREEN',
  children,
  footer,
  header,
  avoidKeyboard,
  bounces = false,
  contentContainerStyle,
  edges = ['top', 'bottom'],
  style,
  ...scrollViewProps
}) => {
  return (
    <SafeAreaView
      edges={edges}
      style={[styles.container, style]}
      testID={testID}>
      <KeyboardAwareScrollView
        bottomOffset={62}
        enabled={avoidKeyboard}
        style={styles.scrollView}
        contentContainerStyle={[
          styles.contentContainerDefault,
          contentContainerStyle,
        ]}
        bounces={bounces}
        {...scrollViewProps}>
        {header ? header : null}
        {children ? children : null}
        {footer ? footer : null}
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create(({ colors }) => ({
  container: {
    flexGrow: 1,
  },
  contentContainerDefault: {
    flexGrow: 1,
    backgroundColor: colors.backgroundPrimary,
  },
  scrollView: {
    flexGrow: 1,
  },
}));
