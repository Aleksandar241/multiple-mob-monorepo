import { Options, defineConfig } from 'tsup';

export default defineConfig((options: Options) => ({
  entry: {
    'storage/index': 'src/storage/index.ts',
    'stores/index': 'src/stores/index.ts',
  },
  banner: {
    js: "'use client'",
  },
  clean: true,
  format: ['cjs', 'esm'],
  external: [
    '@react-navigation/native',
    'react',
    'react-native',
    'react-native-mmkv',
    'expo-network',
    'expo-build-properties',
    'react-native-ssl-public-key-pinning',
    'react-native-config',
  ],
  dts: true,
  splitting: false,
  skipNodeModulesBundle: true,
  minify: false,
  outExtension({ format }) {
    return format === 'cjs' ? { js: '.cjs' } : { js: '.mjs' };
  },
  treeshake: true,
  ...options,
}));
