import { useCallback, useRef } from 'react';

export type BottomSheetRef = {
  toggle: () => void;
  open: () => void;
  close: () => void;
};

export type Controller = ReturnType<typeof useBottomSheetController>;

export const useBottomSheetController = () => {
  const ref = useRef<BottomSheetRef>(null);

  const open = useCallback(() => ref.current?.open(), []);
  const close = useCallback(() => ref.current?.close(), []);
  const toggle = useCallback(() => ref.current?.toggle(), []);

  return { ref, open, close, toggle };
};
