import { Options, defineConfig } from 'tsup';

export default defineConfig((options: Options) => ({
  entry: {
    encryptEnvFiles: './encryptEnvFiles.ts',
    decryptEnvFile: './decryptEnvFile.ts',
    generateEntries: './generateEntries.ts',
    generateExports: './generateExports.ts',
  },
  format: ['cjs', 'esm'],
  dts: true,
  clean: true,
  splitting: false,
  external: ['xcode', 'simple-plist'],
  outExtension: ({ format }) => ({
    js: format === 'cjs' ? '.cjs' : '.mjs',
  }),
  ...options,
}));
