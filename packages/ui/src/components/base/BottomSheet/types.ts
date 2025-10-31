import { PropsWithChildren } from 'react';

import { Controller } from './useBottomSheetController';

export type useViewModelProps = {
  initialValue?: boolean;
  duration?: number;
  controller: Controller;
};

export type BottomSheetProps = PropsWithChildren<useViewModelProps>;
