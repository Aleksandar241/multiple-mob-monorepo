import { useEffect } from 'react';

import { networkListener } from '../../utils';

export const useNetworkListener = (
  cb: Parameters<typeof networkListener>['0'],
) => {
  useEffect(() => {
    const listener = networkListener(cb);

    return () => listener.remove();
  }, [cb]);
};
