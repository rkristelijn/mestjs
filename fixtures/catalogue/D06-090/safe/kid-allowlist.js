// catalogue D06-090, safe form: kid looked up in a fixed map, header.jku ignored.
const jwt = require('jsonwebtoken');
const keys = { k1: process.env.KEY_K1 };
const getKey = (header, cb) => cb(keys[header.kid] ? null : new Error('kid'), keys[header.kid]);
module.exports = (t) => jwt.verify(t, getKey);
