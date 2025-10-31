
jest.mock('@repo/localization', () => ({
  useTranslate: () => {
    return {
      t: (str: string) => str,
    };
  },
}));