import { createPersistStore } from '@repo/db/stores';

import { DEFAULT_LANG } from './constants';

type LocalizationState = {
  resources: Record<string, any> | null;
  defaultLang: string;
  setResources: (resources: Record<string, any> | null) => void;
  setDefaultLang: (defaultLang: string) => void;
};

export const useLocalizationStore = createPersistStore<LocalizationState>(
  set => ({
    resources: null,
    defaultLang: DEFAULT_LANG!,
    setResources: resources => set({ resources }),
    setDefaultLang: defaultLang => set({ defaultLang }),
  }),
  'localization-store',
);
