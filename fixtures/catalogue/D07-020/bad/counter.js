// catalogue D07-020, bad form. INTENTIONAL (CWE-330): sequential counter and uuid v1.
const session = require('express-session');
const { v1: uuidv1 } = require('uuid');

let n = 0;
exports.a = session({ secret: process.env.SESSION_SECRET, genid: () => `sess-${n++}` });
exports.b = session({ secret: process.env.SESSION_SECRET, genid: () => uuidv1() });
