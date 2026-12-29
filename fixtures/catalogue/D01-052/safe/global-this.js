// catalogue D01-052, safe form: Function with only string literals (the global-this idiom).
const root = typeof window !== 'undefined' ? window : Function('return this;')();
const add = Function('a', 'b', 'return a + b');
module.exports = { root, add };
