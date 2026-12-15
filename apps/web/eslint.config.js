import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import reactHooks from 'eslint-plugin-react-hooks';
import globals from 'globals';

/** Capas del ADR-03: domain → application → infrastructure → ui. */
const layer = (name, forbidden) => ({
  files: [`src/${name}/**/*.{ts,tsx}`],
  rules: {
    'no-restricted-imports': ['error', {
      patterns: forbidden.map((f) => ({ group: [`**/${f}/**`, `**/${f}`], message: `La capa ${name} no puede importar de ${f} (ADR-03).` })),
    }],
  },
});

export default tseslint.config(
  { ignores: ['dist', 'node_modules'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  jsxA11y.flatConfigs.strict,
  {
    files: ['**/*.{ts,tsx}'],
    languageOptions: { globals: { ...globals.browser } },
    plugins: { 'react-hooks': reactHooks },
    rules: {
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',
      'jsx-a11y/no-autofocus': ['error', { ignoreNonDOM: true }],
      // Safari/VoiceOver quita la semántica de lista cuando list-style es none; role="list" la devuelve.
      'jsx-a11y/no-redundant-roles': ['error', { ul: ['list'] }],
    },
  },
  layer('domain', ['application', 'infrastructure', 'ui']),
  layer('application', ['ui']),
  layer('infrastructure', ['application', 'ui']),
);
