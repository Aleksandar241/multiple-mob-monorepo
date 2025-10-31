import type { PropsWithChildren } from 'react';

import type { DimensionValue } from 'react-native';

export type ViewModelProps = PropsWithChildren<{
  width?: number;
  height?: DimensionValue;
  speed?: number;
  borderRadius?: number;
}>;

type Props = ViewModelProps & {
  loading: boolean;
  testID?: string;
};

export type SkeletonProps = Props;
