// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');
const layerImportsRule = require('./eslint/rules/layer-imports');

const localPlugin = {
  rules: {
    'layer-imports': layerImportsRule,
  },
};

module.exports = defineConfig([
  expoConfig,
  {
    plugins: {
      local: localPlugin,
    },
    rules: {
      'local/layer-imports': 'error',
    },
  },
  {
    ignores: ['dist/*'],
  },
]);
