import tseslint from 'typescript-eslint';
import nounsanitized from 'eslint-plugin-no-unsanitized';
export default tseslint.config(...tseslint.configs.recommended, nounsanitized.configs.recommended);
