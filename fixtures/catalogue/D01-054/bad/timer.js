// catalogue D01-054, bad form. INTENTIONAL (CWE-95): string timer, no strict mode.
var data = require('./data');

setTimeout("data.refresh()", 1000);
var n = eval(data.count);
module.exports = n;
