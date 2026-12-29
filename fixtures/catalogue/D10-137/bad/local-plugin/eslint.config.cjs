const nx = require('@nx/eslint-plugin');
const repoRules = require('./libs/eslint-rules');
module.exports = [...nx.configs['flat/typescript'], { plugins: { repo: repoRules } }];
