import { type UseMutationOptions } from '@tanstack/react-query';

import { type PrefixedCodes } from '../../utils/communicationStorage';

export type ApiMutationOptions<TData, TVariables> = {
  url?: string;
  endpoints?: PrefixedCodes | (string & {});
  baseURL?: PrefixedCodes | (string & {});
  config?: Record<string, any>;
} & UseMutationOptions<TData, any, TVariables>;
