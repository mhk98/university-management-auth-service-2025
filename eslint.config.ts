import js from '@eslint/js'
import tseslint from 'typescript-eslint'

export default tseslint.config(js.configs.recommended, {
  ignores: ['node_modules/**', 'dist/**', 'eslint.config.ts'],
  files: ['**/*.ts'],
  plugins: {
    '@typescript-eslint': tseslint.plugin,
  },
  languageOptions: {
    parser: tseslint.parser,
    parserOptions: {
      project: './tsconfig.json',
    },
    globals: {
      // Node.js গ্লোবাল ভ্যারিয়েবলসমূহ
      process: 'readonly',
      console: 'readonly',
      __dirname: 'readonly',
      __filename: 'readonly',
      Buffer: 'readonly',
      setTimeout: 'readonly',
      clearTimeout: 'readonly',
      setInterval: 'readonly',
      clearInterval: 'readonly',
    },
  },
  rules: {
    '@typescript-eslint/no-unused-vars': 'error',
    semi: ['error', 'always'],
    quotes: ['error', 'single'],
  },
})
