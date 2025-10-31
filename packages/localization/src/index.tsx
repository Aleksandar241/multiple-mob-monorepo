import React, { FC, PropsWithChildren, useEffect, useState } from 'react';

import i18n, { changeLanguage, createInstance } from 'i18next';
import {
  I18nextProvider,
  initReactI18next,
  useTranslation,
} from 'react-i18next';

import { useLocalizationStore } from './store';

export const LocalizationProvider: FC<PropsWithChildren> = ({ children }) => {
  const [instance, setInstance] = useState<typeof i18n | null>(null);
  const resources = useLocalizationStore(state => state.resources);

  useEffect(() => {
    if (!resources || instance) {
      return;
    }

    const i18nInstance = createInstance();
    i18nInstance.use(initReactI18next).init(
      {
        resources: mapResources(resources),
        lng: useLocalizationStore.getState().defaultLang,
        fallbackLng: 'en',
        interpolation: { escapeValue: false },
      },
      () => {
        setInstance(i18nInstance);
      },
    );
  }, [resources, instance]);

  if (!instance) {
    return null;
  }
  return <I18nextProvider i18n={instance}>{children}</I18nextProvider>;
};

export type TranslateConfig = {
  resources: Resources;
};

type Resources = {
  [key: string]: Record<string, string>;
};

const mapResources = (resources: Record<string, Record<string, string>>) => {
  return Object.keys(resources).reduce(
    (acc, lang) => {
      acc[lang] = {
        translation: resources[lang],
      };
      return acc;
    },
    {} as Record<string, { translation: Record<string, string> }>,
  );
};

export const useInitTranslation = () => {
  const setResources = useLocalizationStore(state => state.setResources);

  const init = (config: TranslateConfig) => {
    setResources(mapResources(config.resources));
  };

  return init;
};

export const useTranslate = () => {
  const { t, i18n } = useTranslation();
  const setDefaultLang = useLocalizationStore(state => state.setDefaultLang);

  const changeLang = (lng: string) => {
    changeLanguage(lng);
    setDefaultLang(lng);
  };

  return {
    t,
    changeLang,
    currentLang: i18n?.language,
    languages: i18n?.languages,
  };
};
