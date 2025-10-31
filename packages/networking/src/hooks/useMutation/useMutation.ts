import { useMutation as useTRQMutation } from '@tanstack/react-query';

import { api, getDefaultOptions } from '../../utils';
import { ApiMutationOptions } from './types';

export const useMutation = <TData, TVariables = void>(
  options: ApiMutationOptions<TData, TVariables>,
) => {
  const { baseURL } = getDefaultOptions(options);

  const mutation = useTRQMutation<TData, any, TVariables>({
    ...options,
    mutationFn: (variables?: TVariables) =>
      api({
        baseURL,
        url: options?.url || '',
        ...options.config,
        headers: {
          ...api.defaults.headers,
          ...(options.config?.headers ?? {}),
        },
        data: variables,
      }).then(res => res.data),
  });
  return mutation;
};
