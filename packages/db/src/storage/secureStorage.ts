import * as Keychain from 'react-native-keychain';

export const createSecureStorage = <T extends string>() => ({
  get: async (key: T) => {
    const credentials = await Keychain.getGenericPassword({ service: key });
    return credentials ? credentials.password : null;
  },
  set: async (key: T, val: string) => {
    await Keychain.setGenericPassword(key, val, { service: key });
  },
  delete: async (key: T) => {
    await Keychain.resetGenericPassword({ service: key });
  },
});
