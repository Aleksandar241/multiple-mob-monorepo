import svgr from 'esbuild-plugin-svgr';
import { Options, defineConfig } from 'tsup';

export default defineConfig((options: Options) => ({
  entry: {
    'components/base/index': 'src/components/base/index.ts',
    'components/base/BottomSheet/index':
      'src/components/base/BottomSheet/index.ts',
    'components/base/Icon/index': 'src/components/base/Icon/index.ts',
    'components/base/LinearGradient/index':
      'src/components/base/LinearGradient/index.ts',
    'components/base/Pressable/index': 'src/components/base/Pressable/index.ts',
    'components/base/Screen/index': 'src/components/base/Screen/index.ts',
    'components/base/Skeleton/index': 'src/components/base/Skeleton/index.ts',
    'components/base/Text/index': 'src/components/base/Text/index.ts',
    'components/feature/index': 'src/components/feature/index.ts',
    'components/feature/Pin/index': 'src/components/feature/Pin/index.ts',
    'theme/index': 'src/theme/index.ts',
    'icons/2FaOutline': 'src/icons/2FaOutline.tsx',
    'icons/index': 'src/icons/index.tsx',
  },
  banner: {
    js: "'use client'",
  },
  clean: true,
  splitting: false,
  format: ['cjs', 'esm'],
  minify: false,
  treeshake: true,
  dts: true,
  esbuildPlugins: [svgr()],
  outExtension({ format }) {
    return format === 'cjs' ? { js: '.cjs' } : { js: '.mjs' };
  },
  external: [
    '@repo/hooks',
    '@repo/localization',
    'expo',
    'expo-linear-gradient',
    'react',
    'react-native',
    'react-native-edge-to-edge',
    'react-native-gesture-handler',
    'react-native-keyboard-controller',
    'react-native-nitro-modules',
    'react-native-reanimated',
    'react-native-safe-area-context',
    'react-native-svg',
    'react-native-unistyles',
  ],
  skipNodeModulesBundle: true,
  ...options,
}));
