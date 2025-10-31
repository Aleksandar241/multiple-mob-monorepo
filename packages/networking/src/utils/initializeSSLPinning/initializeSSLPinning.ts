import { initializeSslPinning as initPinning } from 'react-native-ssl-public-key-pinning';

import {
  API_URL,
  PUBLIC_KEY_HASHES_1,
  PUBLIC_KEY_HASHES_2,
  USE_SSL,
} from '../../constants';
import { authStorage } from '../authStorage';

export const initializeSslPinning = async () => {
  if (!USE_SSL) {
    authStorage.set('ssl_ready', 'true');
    return;
  }

  try {
    const ssl_domain = API_URL.split('/')[2];

    await initPinning({
      [ssl_domain]: {
        includeSubdomains: true,
        publicKeyHashes: [PUBLIC_KEY_HASHES_1, PUBLIC_KEY_HASHES_2],
      },
    });

    await authStorage.set('ssl_ready', 'true');
  } catch {
    await authStorage.set('ssl_ready', 'false');
  }
};
