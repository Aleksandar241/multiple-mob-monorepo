import { MMKV } from 'react-native-mmkv';

export const createStorage = (id: string) => {
  const storage = new MMKV({ id });

  return storage;
};
