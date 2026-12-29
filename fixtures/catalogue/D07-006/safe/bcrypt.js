// catalogue D07-006, safe form: bcrypt for passwords.
const bcrypt = require('bcrypt');

exports.hashPassword = (password) => bcrypt.hash(password, 12);
