import {
  UseQueryResult,
  useQueries as useTRQQueries,
} from '@tanstack/react-query';

import { Options, api, getDefaultOptions } from '../../utils';
import { useRefreshOnFocus } from '../useRefreshOnFocus';
import { type ApiQueryOptions } from './types';

export const useQueries = <T extends readonly unknown[]>(
  queries: { [K in keyof T]: ApiQueryOptions<T[K]> },
  refreshOnFocus: boolean = false,
) => {
  const results = useTRQQueries({
    queries: queries.map((q, i) => {
      const { enabled, baseURL } = getDefaultOptions(q as Options);

      return {
        ...q,
        enabled,
        queryFn: () =>
          api({
            baseURL,
            url: q?.url ?? '',
            ...q.config,
            headers: {
              ...api.defaults.headers,
              ...(q.config?.headers ?? {}),
            },
          }).then(res => res.data as T[typeof i]),
      };
    }),
  }) as { [K in keyof T]: UseQueryResult<T[K]> };

  const useFocusRefresh = refreshOnFocus ? useRefreshOnFocus : undefined;

  useFocusRefresh?.(async () => Promise.all(results.map(r => r.refetch())));

  return results;
};
