import { Options, defineConfig } from 'tsup';

export default defineConfig((options: Options) => ({
  entry: {
    index: 'src/index.tsx',
  },
  banner: {
    js: "'use client'",
  },
  clean: true,
  format: ['cjs', 'esm'],
  external: ['react', 'react-native', '@repo/db'],
  outExtension({ format }) {
    return format === 'cjs' ? { js: '.cjs' } : { js: '.mjs' };
  },
  dts: true,
  skipNodeModulesBundle: true,
  minify: false,
  splitting: false,
  treeshake: true,
  ...options,
}));
