// catalogue D07-020, safe form: UUID v4 from crypto; Math.random only for jitter.
const session = require('express-session');
const { randomUUID } = require('crypto');

const jitter = Math.random() * 100;
exports.mw = session({ secret: process.env.SESSION_SECRET, genid: () => randomUUID() });
exports.jitter = jitter;
