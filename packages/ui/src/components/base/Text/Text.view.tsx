import React from 'react';

import { Text as RNText } from 'react-native';

import { StyleSheet } from '@/theme';

import type { TextProps } from './types';
import { useViewModel } from './useViewModel';

export const Text: React.FC<
  TextProps<keyof typeof styles.text.variants.font>
> = ({ text, font = 'caption-default-regular', ...rest }) => {
  const { translate } = useViewModel({ text });
  styles.useVariants({ font });

  return (
    <RNText {...rest} style={[styles.text]}>
      {translate}
    </RNText>
  );
};

const styles = StyleSheet.create(({ colors }) => ({
  text: {
    color: colors.textPrimary,
    variants: {
      font: {
        'h3-bold': {
          fontSize: 24,
          lineHeight: 24,
          letterSpacing: -0.24,
        },
        'caption-default-regular': {
          fontSize: 13,
          lineHeight: 14,
        },
        'caption-default-bold': {
          fontSize: 13,
          lineHeight: 14,
        },
      },
    },
  },
}));
