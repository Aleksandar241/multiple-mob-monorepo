import { createSecureStorage } from '@repo/db/storage';

type Keys =
  | 'access_token'
  | 'refresh_token'
  | 'ssl_ready'
  | 'expires_in'
  | 'token_type';

export const authStorage = createSecureStorage<Keys>();
