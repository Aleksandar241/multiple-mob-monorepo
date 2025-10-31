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
  external: [],
  dts: true,
  skipNodeModulesBundle: true,
  minify: true,
  splitting: false,
  treeshake: true,
  ...options,
}));
