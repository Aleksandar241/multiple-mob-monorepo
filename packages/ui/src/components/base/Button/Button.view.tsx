import React, { FC } from 'react';

import { StyleSheet } from '@/theme';

import { Pressable } from '../Pressable';
import { Text } from '../Text';
import { ButtonProps } from './type';

export const Button: FC<ButtonProps> = ({ text, loading, type, ...rest }) => {
  styles.useVariants({ type });

  return (
    <Pressable {...rest} style={styles.button}>
      <Text>{text}</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create(({ colors }) => ({
  button: {
    variants: {
      type: {
        primary: {
          backgroundColor: colors.primary,
        },
      },
    },
  },
}));
