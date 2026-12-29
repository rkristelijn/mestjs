// catalogue D01-062, bad form. INTENTIONAL (CWE-94): vm2 is unmaintained and has known escapes.
const { NodeVM } = require('vm2');
module.exports.run = (src) => new NodeVM({ sandbox: {} }).run(src);
