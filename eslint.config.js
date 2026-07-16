import js from '@eslint/js'
import prettier from 'eslint-plugin-prettier/recommended'

export default [
  js.configs.recommended,
  prettier,
  {
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        console: 'readonly'
      }
    }
  },
  {
    ignores: ['docs/', 'AGENTS.md', '.tgcloud/']
  }
]
