// catalogue D07-011, bad form. INTENTIONAL (CWE-916): saltRounds constant below 10.
const bcryptjs = require('bcryptjs');

const saltRounds = 8;
exports.hash = (pw) => bcryptjs.hashSync(pw, saltRounds);
