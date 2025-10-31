import { Options, defineConfig } from 'tsup';

export default defineConfig((options: Options) => ({
  entry: {
    index: 'src/index.ts',
  },
  banner: {
    js: "'use client'",
  },
  clean: true,
  format: ['cjs', 'esm'],
  external: [
    'expo-device',
    'jail-monkey',
    'expo-screen-capture',
    'react',
    'react-native',
    'react-native-config',
  ],
  outExtension({ format }) {
    return format === 'cjs' ? { js: '.cjs' } : { js: '.mjs' };
  },
  dts: true,
  splitting: false,
  skipNodeModulesBundle: true,
  minify: true,
  treeshake: true,
  ...options,
}));
