import { usePreventScreenCapture } from 'expo-screen-capture';

import { useIsRotted } from './useIsRotted';

export const useSecurityCheck = () => {
  const SECURITY_ACTIVATED = false;

  const useCapture = SECURITY_ACTIVATED ? usePreventScreenCapture : () => {};
  const useIsCompromised = SECURITY_ACTIVATED ? useIsRotted : () => false;

  useCapture();
  const isRooted = useIsCompromised();
  return !isRooted;
};
