import { type UseQueryOptions } from '@tanstack/react-query';

import { type PrefixedCodes } from '../../utils/communicationStorage';

export type ApiQueryOptions<T> = {
  url?: string;
  service?: PrefixedCodes | (string & {});
  baseURL?: PrefixedCodes | (string & {});
  config?: Record<string, any>;
} & UseQueryOptions<T>;
