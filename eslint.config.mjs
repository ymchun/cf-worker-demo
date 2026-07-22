import pluginImportConfig from 'eslint-plugin-import'
import { configs as pluginPerfectionistConfigs } from 'eslint-plugin-perfectionist'
import pluginPrettierConfig from 'eslint-plugin-prettier/recommended'
import { defineConfig, globalIgnores } from 'eslint/config'
import { dirname } from 'path'
import { parser, plugin as typescriptEslintPlugin } from 'typescript-eslint'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const eslintConfig = defineConfig([
  globalIgnores(['.wrangler', '**/node_modules/**', 'next-env.d.ts', 'pnpm-lock.yaml', 'worker-configuration.d.ts']),
  {
    name: 'eslint config prettier',
    ...pluginPrettierConfig,
  },
  {
    name: 'perfectionist',
    ...pluginPerfectionistConfigs['recommended-natural'],
    rules: {
      ...pluginPerfectionistConfigs['recommended-natural']['rules'],
      'perfectionist/sort-imports': [
        'error',
        {
          customGroups: [
            {
              elementNamePattern: '^@\/.*',
              groupName: 'internal',
              selector: 'type',
            },
            {
              elementNamePattern: '^@\/.*',
              groupName: 'internal',
            },
          ],
          environment: 'node',
          groups: [
            ['side-effect-style', 'side-effect'],
            ['builtin', 'type-builtin', 'external', 'type-external'],
            ['internal'],
            ['parent', 'type-parent', 'sibling', 'type-sibling', 'index', 'type-index'],
            'style',
            'unknown',
          ],
          ignoreCase: true,
          newlinesBetween: 1,
          order: 'asc',
          type: 'natural',
        },
      ],
      'perfectionist/sort-named-imports': [
        'error',
        {
          fallbackSort: { order: 'asc', type: 'alphabetical' },
          ignoreAlias: false,
          ignoreCase: false,
          order: 'asc',
          type: 'natural',
        },
      ],
    },
  },
  {
    files: ['**/*.ts', '**/*.tsx'],
    languageOptions: {
      parser,
      parserOptions: {
        project: ['tsconfig.json'],
        tsconfigRootDir: __dirname,
      },
    },
    name: 'typescript',
    plugins: {
      '@typescript-eslint': typescriptEslintPlugin,
    },
    rules: {
      '@typescript-eslint/adjacent-overload-signatures': 'off',
      '@typescript-eslint/consistent-type-imports': [
        'error',
        {
          fixStyle: 'separate-type-imports',
          prefer: 'type-imports',
        },
      ],
      '@typescript-eslint/no-empty-object-type': [
        'error',
        {
          allowObjectTypes: 'always',
        },
      ],
      '@typescript-eslint/no-floating-promises': 'error',
      '@typescript-eslint/no-misused-promises': [
        'error',
        {
          checksConditionals: true,
          checksVoidReturn: false,
        },
      ],
      '@typescript-eslint/no-unsafe-function-type': ['error'],
      '@typescript-eslint/no-unused-vars': [
        'error',
        {
          args: 'none',
          argsIgnorePattern: '^_',
          vars: 'local',
          varsIgnorePattern: '^_',
        },
      ],
      '@typescript-eslint/no-wrapper-object-types': ['error'],
      '@typescript-eslint/sort-type-constituents': 'off',
    },
  },
  {
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'module',
    },
    name: 'general',
    rules: {
      'arrow-body-style': ['error', 'as-needed'],
      'comma-dangle': ['error', 'always-multiline'],
      'linebreak-style': ['error', 'unix'],
      'max-len': [
        'error',
        {
          code: 120,
          ignoreComments: true,
          ignorePattern: '^import',
          ignoreRegExpLiterals: true,
          ignoreTemplateLiterals: true,
          ignoreTrailingComments: true,
          ignoreUrls: true,
        },
      ],
      'no-alert': 'error',
      'no-debugger': 'error',
      'no-unused-vars': 'off',
      'no-var': 'error',
      'object-shorthand': 'error',
      'prefer-const': ['error', { destructuring: 'all' }],
      quotes: [
        'error',
        'single',
        {
          avoidEscape: true,
        },
      ],
      semi: ['error', 'never'],
      'sort-imports': 'off',
      'sort-keys': 'off',
    },
  },
  {
    name: 'sort and import',
    ...pluginImportConfig.flatConfigs.recommended,
    languageOptions: {
      ...pluginImportConfig.flatConfigs.recommended.languageOptions,
      ecmaVersion: 2022,
    },
    rules: {
      ...pluginImportConfig.flatConfigs.recommended.rules,
      'import/no-duplicates': 'error',
      'import/no-unresolved': 'error',
      'import/order': 'off',
    },
    settings: {
      ...pluginImportConfig.flatConfigs.recommended.settings,
      'import/parsers': {
        '@typescript-eslint/parser': ['.ts', '.tsx'],
      },
      'import/resolver': {
        typescript: {
          alwaysTryTypes: true,
          project: ['tsconfig.json'],
        },
      },
    },
  },
])

function consolidatePlugins(configs) {
  const [newConfigs, globalPlugins] = configs.reduce(
    ([newConfigs, globalPlugins], { plugins, ...rest }) => [
      [...newConfigs, rest],
      { ...globalPlugins, ...(plugins ?? {}) },
    ],
    [[], {}],
  )
  return [{ name: 'global plugins', plugins: globalPlugins }, ...newConfigs]
}

export default consolidatePlugins(eslintConfig)
