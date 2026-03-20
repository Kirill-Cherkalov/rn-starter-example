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
            'import/order': [
                'error',
                {
                    pathGroups: [
                        {
                            pattern: 'repositories/**',
                            group: 'internal',
                        },
                        {
                            pattern: 'src/**',
                            group: 'internal',
                        },
                        {
                            pattern: 'components/**',
                            group: 'internal',
                            position: 'after',
                        },
                    ],
                    groups: [['builtin', 'external'], 'internal', 'sibling', 'parent', 'index', 'object'],
                    pathGroupsExcludedImportTypes: ['internal'],
                    'newlines-between': 'always',
                    distinctGroup: false,
                },
            ],
        },
    },
    {
        ignores: ['dist/*'],
    },
]);
