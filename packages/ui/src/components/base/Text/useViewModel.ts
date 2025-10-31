import { useTranslate } from '@repo/localization';

import { ViewModelProps } from './types';

export const useViewModel = ({ text }: ViewModelProps) => {
  const { t } = useTranslate();

  const getTranslatedText = () => {
    if (typeof text !== 'string' && text?.id) {
      return t(text.id, text.params);
    }
    return t(text as string);
  };

  const translate = getTranslatedText();

  return { translate };
};
