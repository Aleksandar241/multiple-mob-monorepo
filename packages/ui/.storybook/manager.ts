import { addons } from '@storybook/manager-api';

import pcbTheme from './theme';

addons.setConfig({
  theme: pcbTheme,
  isFullscreen: true,
});
