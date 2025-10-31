import { Options, defineConfig } from 'tsup';

export default defineConfig((options: Options) => ({
  entry: {
    index: 'src/index.ts',
    'useAbortableEffect/index': 'src/useAbortableEffect/index.ts',
    'useActiveRoutes/index': 'src/useActiveRoutes/index.ts',
    'useAppState/index': 'src/useAppState/index.ts',
    'useDebounce/index': 'src/useDebounce/index.ts',
    'useDeepEffect/index': 'src/useDeepEffect/index.ts',
    'useGuardedAbortableEffect/index': 'src/useGuardedAbortableEffect/index.ts',
    'useGuardedEffect/index': 'src/useGuardedEffect/index.ts',
    'useNavigation/index': 'src/useNavigation/index.ts',
    'useStableCallback/index': 'src/useStableCallback/index.ts',
    'useThrottle/index': 'src/useThrottle/index.ts',
  },
  banner: {
    js: "'use client'",
  },
  outExtension({ format }) {
    return format === 'cjs' ? { js: '.cjs' } : { js: '.mjs' };
  },
  clean: true,
  format: ['cjs', 'esm'],
  external: ['expo-router', 'react', 'react-native'],
  dts: true,
  skipNodeModulesBundle: true,
  minify: true,
  splitting: false,
  treeshake: true,
  ...options,
}));
