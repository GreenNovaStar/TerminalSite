import { configs, plugins } from 'eslint-config-airbnb-extended';
import prettierRecommended from 'eslint-plugin-prettier/recommended';
import globals from 'globals';

export default [
  // Same scope as before the flat-config move: TypeScript sources only.
  { ignores: ['dist', 'node_modules', 'vite.config.ts', '**/*.js', '**/*.mjs'] },

  plugins.stylistic,
  plugins.importX,
  plugins.react,
  plugins.reactA11y,
  plugins.reactHooks,
  plugins.typescriptEslint,

  ...configs.base.recommended,
  ...configs.react.recommended,
  ...configs.base.typescript,
  ...configs.react.typescript,

  // Turns off formatting rules that conflict with Prettier; must come last of
  // the shared configs.
  prettierRecommended,

  {
    languageOptions: {
      globals: { ...globals.browser },
    },
    settings: {
      react: { version: 'detect' },
    },
    rules: {
      'prettier/prettier': 'warn',

      // This is a personal site, not a library — default exports are fine.
      'import-x/prefer-default-export': 'off',
      'react/require-default-props': 'off',

      // We use TypeScript for prop typing; prop-types are redundant.
      'react/prop-types': 'off',

      // The codebase consistently uses arrow-function components.
      'react/function-component-definition': [
        'error',
        {
          namedComponents: 'arrow-function',
          unnamedComponents: 'arrow-function',
        },
      ],

      // Static, never-reordered lists (ASCII art, command tables) — index keys
      // are fine here.
      'react/no-array-index-key': 'off',

      // A terminal prompt should grab focus on load.
      'jsx-a11y/no-autofocus': 'off',
      'jsx-a11y/no-static-element-interactions': 'off',
      'jsx-a11y/click-events-have-key-events': 'off',
      'jsx-a11y/label-has-associated-control': 'off',

      // index.ts re-exports the command modules that import it back — an
      // intentional aggregator cycle.
      'import-x/no-cycle': 'off',

      // A classic counting for-loop is fine.
      'no-plusplus': 'off',

      // Command handlers take (args: string[]) but many don't use it — keep the
      // uniform signature without warnings.
      '@typescript-eslint/no-unused-vars': [
        'warn',
        { argsIgnorePattern: '^args$|^_' },
      ],

      '@typescript-eslint/no-explicit-any': 'off',

      'react-hooks/exhaustive-deps': 'off',
    },
  },
];
