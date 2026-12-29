import tseslint from 'typescript-eslint';
import security from 'eslint-plugin-security';
export default tseslint.config(...tseslint.configs.recommended, security.configs.recommended);
