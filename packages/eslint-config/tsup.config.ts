import { Options, defineConfig } from 'tsup';

export default defineConfig((options: Options) => ({
  entry: {
    'eslint-base-config': './eslint-base.config.ts',
  },
  format: ['cjs', 'esm'],
  dts: true,
  clean: true,
  external: ['eslint', 'eslint-config-expo'],
  outExtension: ({ format }) => ({
    js: format === 'cjs' ? '.cjs' : '.mjs',
  }),
  splitting: false,
  ...options,
}));
