import {
  PersistOptions,
  StateStorage,
  createJSONStorage,
  persist,
} from 'zustand/middleware';

import { createStorage } from '../storage';
import { createStore } from './store';

export function createPersistStore<TState>(
  initializer: (set: any, get: any) => TState,
  name: string,
  options?: Partial<Omit<PersistOptions<TState>, 'name' | 'storage'>>,
) {
  return createStore(
    persist(initializer, {
      ...options,
      name,
      storage: createJSONStorage(() => {
        const storage = createStorage(name);

        const adapter: StateStorage = {
          getItem: async (key: string) => {
            const value = storage.getString(key);
            return value ?? null;
          },
          setItem: async (key: string, value: string) => {
            storage.set(key, value);
          },
          removeItem: async (key: string) => {
            storage.delete(key);
          },
        };

        return adapter;
      }),
    }),
  );
}
