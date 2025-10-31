import { Options, defineConfig } from 'tsup';

export default defineConfig((options: Options) => ({
  entry: {
    setupEnvConfig: './setupEnvConfig.ts',
    iosPermissions: './iosPermissions.ts',
    notifeeSetup: './notifeeSetup.ts',
  },
  format: ['cjs', 'esm'],
  dts: true,
  clean: true,
  external: [],
  outExtension: ({ format }) => ({
    js: format === 'cjs' ? '.cjs' : '.mjs',
  }),
  splitting: false,
  ...options,
}));
