import { createStorage } from '@repo/db/storage';

import { API_URL } from '../../constants';
import { Endpoints, Options, PrefixedCodes } from './types';

export const communicationStorage = createStorage('communication');

const setEndpoints = (endpoints: Endpoints) => {
  endpoints.forEach(item => {
    communicationStorage.set(item.code, item.urlPath);
  });
};

const getEndpoint = (code: PrefixedCodes) => {
  const key = code.startsWith('#-') ? code.slice(2) : code;
  return communicationStorage.getString(key);
};

const createBaseUrl = (options: Options) => {
  if (!options?.baseURL) return API_URL;
  if (!(options?.baseURL as string)?.startsWith('#-')) return options.baseURL;
  return getEndpoint(options?.baseURL as PrefixedCodes);
};

const createEndpoint = (options: Options) => {
  if (!options?.service) return null;
  if (!(options?.service as string)?.startsWith('#-')) return options.service;
  return getEndpoint(options?.service as PrefixedCodes);
};

export const getDefaultOptions = (options: Options) => {
  const baseUrl = createBaseUrl(options);
  const endpoint = createEndpoint(options);
  const hasEndpoint = endpoint !== null;
  const enabledOptions = 'enabled' in options ? !!options.enabled : true;

  if (hasEndpoint) {
    return {
      baseURL: (baseUrl || '') + endpoint,
      enabled: !!hasEndpoint && !!baseUrl && enabledOptions,
    };
  }
  return {
    baseURL: baseUrl,
    enabled: !!baseUrl && enabledOptions,
  };
};

export const setCommunicationConfig = (
  endpoints: Endpoints,
  baseUrls: Endpoints,
) => {
  if (endpoints?.length > 0) {
    setEndpoints(endpoints);
  }

  if (baseUrls?.length > 0) {
    setEndpoints(baseUrls);
  }
};
