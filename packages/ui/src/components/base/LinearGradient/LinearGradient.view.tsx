import React from 'react';

import { useStyle } from '@/theme';
import { LinearGradient as ExpoGradient } from 'expo-linear-gradient';

import type { LinearGradientProps } from './types';

export const LinearGradient: React.FC<LinearGradientProps> = ({
  children,
  colors,
  style,
  start,
  end,
}) => {
  const {
    theme: { colors: colorPallet },
  } = useStyle();
  const gradient = colors.map(
    item => colorPallet[item],
  ) as unknown as readonly [string, string, ...string[]];

  return (
    <ExpoGradient
      colors={gradient}
      children={children}
      start={start}
      end={end}
      style={style}
    />
  );
};
