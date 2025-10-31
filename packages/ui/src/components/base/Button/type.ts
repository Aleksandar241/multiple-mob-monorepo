import { Nullable } from '@repo/types';

import type { PressableProps } from '../Pressable';

export type ButtonProps = Omit<PressableProps, 'children'> & {
  text?: Nullable<string>;
  loading?: boolean;
  type?: 'primary';
};
