// Forced ESLint config for the benchmark: the security plugins on every JS/TS file, nothing else.
// Used with --no-config-lookup, so the config of the scanned project does not matter.
import tseslint from 'typescript-eslint';
import security from 'eslint-plugin-security';
import nodeSecurity from 'eslint-plugin-node-security';
import noUnsanitized from 'eslint-plugin-no-unsanitized';

export default [
  {
    files: ['**/*.{js,mjs,cjs,jsx,ts,mts,cts,tsx}'],
    languageOptions: { parser: tseslint.parser, parserOptions: { ecmaFeatures: { jsx: true } } },
    plugins: { security, ...nodeSecurity.configs.recommended.plugins, 'no-unsanitized': noUnsanitized },
    rules: {
      ...security.configs.recommended.rules,
      ...nodeSecurity.configs.recommended.rules,
      'no-unsanitized/method': 'error',
      'no-unsanitized/property': 'error',
    },
  },
];
