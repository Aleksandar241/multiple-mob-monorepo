module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['module:@react-native/babel-preset'],
    plugins: [
      [
        'module-resolver',
        {
          root: ['./'],
          alias: {
            'test-utils': './tests/test-utils',
            '@/components': './src/components',
            '@/theme': './src/theme',
            '@/icons': './src/assets/icons',
            '@/components/*': './src/components/*',
            '@/theme/*': './src/theme/*',
            '@/icons/*': './src/assets/icons/*',
          },
        },
      ],
      '@babel/plugin-proposal-export-namespace-from',
      'react-native-reanimated/plugin',
      [
        'react-native-unistyles/plugin',
        {
          root: 'app',
        },
      ],
    ],
  };
};
