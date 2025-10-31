import { useQuery as useTRQquery } from '@tanstack/react-query';

import { Options, api, getDefaultOptions } from '../../utils';
import { useRefreshOnFocus } from '../useRefreshOnFocus';
import { type ApiQueryOptions } from './types';

export const useQuery = <T>(options: ApiQueryOptions<T>) => {
  const { enabled, baseURL } = getDefaultOptions(options as Options);

  const data = useTRQquery<T>({
    ...options,
    enabled,
    queryFn: () =>
      api({
        baseURL,
        url: options?.url ?? '',
        ...options.config,
        headers: {
          ...api.defaults.headers,
          ...(options.config?.headers ?? {}),
        },
      }).then(res => res.data),
  });

  const useFocusRefresh = options?.refetchOnWindowFocus
    ? useRefreshOnFocus
    : undefined;
  useFocusRefresh?.(data?.refetch);

  return data;
};
