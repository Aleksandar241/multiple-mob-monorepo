import { Options, defineConfig } from 'tsup';

export default defineConfig((options: Options) => ({
  entry: {
    'hooks/index': 'src/hooks/index.ts',
    'hooks/useEnableRefetchOnAppFocus/index':
      'src/hooks/useEnableRefetchOnAppFocus/index.ts',
    'hooks/useMutation/index': 'src/hooks/useMutation/index.ts',
    'hooks/useNetworkListener/index': 'src/hooks/useNetworkListener/index.ts',
    'hooks/useQueries/index': 'src/hooks/useQueries/index.ts',
    'hooks/useQuery/index': 'src/hooks/useQuery/index.ts',
    'hooks/useRefreshOnFocus/index': 'src/hooks/useRefreshOnFocus/index.ts',
    'hooks/useSslCheck/index': 'src/hooks/useSslCheck/index.ts',
    'providers/index': 'src/providers/index.ts',
    'utils/index': 'src/utils/index.ts',
    'utils/api/index': 'src/utils/api/index.ts',
    'utils/authStorage/index': 'src/utils/authStorage/index.ts',
    'utils/communicationStorage/index':
      'src/utils/communicationStorage/index.ts',
    'utils/initializeSSLPinning/index':
      'src/utils/initializeSSLPinning/index.ts',
    'utils/network/index': 'src/utils/network/index.ts',
    'utils/queryClient/index': 'src/utils/queryClient/index.ts',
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
  outExtension({ format }) {
    return format === 'cjs' ? { js: '.cjs' } : { js: '.mjs' };
  },
  splitting: false,
  skipNodeModulesBundle: true,
  minify: true,
  treeshake: true,
  ...options,
}));
