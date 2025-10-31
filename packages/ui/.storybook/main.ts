import type { StorybookConfig } from '@storybook/react-native-web-vite';
import { dirname, join } from 'path';
import reactNativeWeb from 'vite-plugin-react-native-web';
import svgr from 'vite-plugin-svgr';

/**
 * This function is used to resolve the absolute path of a package.
 * It is needed in projects that use Yarn PnP or are set up within a monorepo.
 */
function getAbsolutePath(value: string): any {
  return dirname(require.resolve(join(value, 'package.json')));
}

function withFullPaths(paths: string[]): string[] {
  return paths.map(item => getAbsolutePath(item));
}

const config: StorybookConfig = {
  stories: [
    '../src/**/*.mdx',
    '../src/**/**/**/*.stories.@(js|jsx|mjs|ts|tsx)',
    '../src/**/*.stories.@(js|jsx|mjs|ts|tsx)',
  ],
  addons: withFullPaths([
    '@storybook/addon-links',
    '@storybook/addon-essentials',
    '@storybook/addon-designs',
    '@storybook/addon-highlight',
  ]),
  managerHead: head =>
    `${head}
      <link rel="shortcut icon" href="/favicon.ico" type="image/ico">`,
  framework: {
    name: getAbsolutePath('@storybook/react-native-web-vite'),
    options: {
      pluginReactOptions: {
        babel: {
          plugins: [
            [
              'react-native-unistyles/plugin',
              {
                root: './',
              },
            ],
            'babel-plugin-react-compiler',
            getAbsolutePath('@babel/plugin-proposal-export-namespace-from'),
            `${getAbsolutePath('react-native-reanimated')}/plugin`,
          ],
        },
      },
    },
  },
  async viteFinal(config, { configType }) {
    config.plugins = [
      ...(config.plugins || []),
      reactNativeWeb(),

      svgr({
        svgrOptions: {
          exportType: 'default',
          ref: true,
          svgo: false,
          titleProp: true,
        },
        include: '**/*.svg',
      }),
    ];

    config.resolve = {
      ...(config.resolve || {}),
      alias: {
        ...(config.resolve?.alias || {}),
        'expo-router': require.resolve('./mocks/expo-router.ts'),
      },
    };

    return config;
  },
};
export default config;
