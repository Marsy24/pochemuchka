import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTypeScript from 'eslint-config-next/typescript';
import prettier from 'eslint-config-prettier/flat';

export default defineConfig([
  ...nextVitals,
  ...nextTypeScript,

  {
    files: ['**/*.{js,jsx,ts,tsx,mjs,cjs}'],

    rules: {
      // Всегда использовать фигурные скобки.
      curly: ['error', 'all'],

      // Запрещает нестрогое сравнение, кроме удобной проверки null.
      eqeqeq: ['error', 'always', { null: 'ignore' }],

      // console.log подсвечивается, console.warn/error разрешены.
      'no-console': [
        'warn',
        {
          allow: ['warn', 'error'],
        },
      ],

      // Требует const, если переменная не переназначается.
      'prefer-const': 'error',

      // Использовать сокращённую запись объектов.
      'object-shorthand': ['error', 'always'],

      // Не писать явно значение true в JSX.
      'react/jsx-boolean-value': ['error', 'never'],

      // Современный React не требует import React.
      'react/react-in-jsx-scope': 'off',
    },
  },

  {
    files: ['**/*.{ts,tsx}'],

    rules: {
      // Неиспользуемые переменные разрешены с префиксом "_".
      '@typescript-eslint/no-unused-vars': [
        'warn',
        {
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
          caughtErrorsIgnorePattern: '^_',
          ignoreRestSiblings: true,
        },
      ],

      // Отделяет импорты типов от обычных импортов.
      '@typescript-eslint/consistent-type-imports': [
        'warn',
        {
          prefer: 'type-imports',
          fixStyle: 'inline-type-imports',
        },
      ],

      // Запрещает пустые object-типы вроде {}.
      '@typescript-eslint/no-empty-object-type': 'warn',
    },
  },

  globalIgnores([
    '.next/**',
    '.turbo/**',
    '.vercel/**',
    'node_modules/**',
    'out/**',
    'build/**',
    'dist/**',
    'coverage/**',
    'next-env.d.ts',
  ]),

  // Должен находиться последним среди конфигов с правилами:
  // отключает правила ESLint, конфликтующие с Prettier.
  prettier,
]);