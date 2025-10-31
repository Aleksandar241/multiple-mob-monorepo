const { defineConfig } = require('eslint/config');
const base = require('@repo/eslint-config/base');

module.exports = defineConfig([
  ...base,
  {
    extends: ['plugin:storybook/recommended'],
  },
]);
