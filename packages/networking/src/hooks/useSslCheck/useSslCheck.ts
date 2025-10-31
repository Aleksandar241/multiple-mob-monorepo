import { useEffect, useState } from 'react';

import {
  PinningError,
  addSslPinningErrorListener,
} from 'react-native-ssl-public-key-pinning';

export const useSslCheck = () => {
  const [sslPinningError, setSslPinningError] = useState<PinningError | null>(
    null,
  );

  useEffect(() => {
    const subscription = addSslPinningErrorListener(setSslPinningError);
    return () => subscription.remove();
  }, []);

  return sslPinningError;
};
