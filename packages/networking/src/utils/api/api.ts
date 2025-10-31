import axios, { AxiosError } from 'axios';

import {
  API_URL,
  DEFAULT_LANG,
  OCP_API_SUBSCRIPTION_KEY,
} from '../../constants';
import { authStorage } from '../authStorage';
import { initializeSslPinning } from '../initializeSSLPinning';

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Ocp-Apim-Subscription-Key': OCP_API_SUBSCRIPTION_KEY,
    ValidateSignature: 'true',
    'Content-Type': 'application/json',
  },
});

let sslReadyCache: boolean | null = null;
let sslReadyPromise: Promise<void> | null = null;

let accessTokenCache: string | null = null;
let refreshingTokenPromise: Promise<void> | null = null;
let tokenType: string = 'Bearer ';

async function ensureSslReady() {
  if (sslReadyCache === true) return;

  if (!sslReadyPromise) {
    sslReadyPromise = (async () => {
      try {
        await initializeSslPinning();
        const sslReady = await authStorage.get('ssl_ready');
        sslReadyCache = sslReady === 'true';
      } catch (e) {
        console.log(e);
      } finally {
        sslReadyPromise = null;
      }
    })();
  }

  await sslReadyPromise;

  if (!sslReadyCache) throw new Error('SSL pinning failed or not initialized');
}

async function getAccessToken() {
  if (accessTokenCache) return accessTokenCache;

  accessTokenCache = await authStorage.get('access_token');
  const type = await authStorage.get('token_type');
  tokenType = type ? type + ' ' : tokenType;
  return accessTokenCache;
}

async function refreshAccessToken() {
  if (refreshingTokenPromise) {
    await refreshingTokenPromise;
    return accessTokenCache;
  }

  refreshingTokenPromise = (async () => {
    const refreshToken = await authStorage.get('refresh_token');
    if (!refreshToken) throw new Error('No refresh token available');

    try {
      const { data } = await axios.post(`${API_URL}/auth/refresh`, {
        refresh_token: refreshToken,
      });
      accessTokenCache = data.access_token;
      await authStorage.set('access_token', data.access_token);
    } catch (err) {
      accessTokenCache = null;
      await authStorage.delete('access_token');
      await authStorage.delete('refresh_token');
      throw err;
    } finally {
      refreshingTokenPromise = null;
    }
  })();

  await refreshingTokenPromise;
  return accessTokenCache;
}

api.interceptors.request.use(async config => {
  // await ensureSslReady();
  config.headers['acceptLanguage'] = DEFAULT_LANG;

  const token = await getAccessToken();
  if (token && config.headers) {
    config.headers['Authorization'] = tokenType + token;
  }

  return config;
});

api.interceptors.response.use(
  response => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as typeof error.config & {
      _retry?: boolean;
    };

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      const newToken = await refreshAccessToken();
      originalRequest.headers['Authorization'] = `Bearer ${newToken}`;
      return axios(originalRequest);
    }

    throw error;
  },
);
