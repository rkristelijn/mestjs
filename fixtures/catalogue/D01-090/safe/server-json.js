// catalogue D01-090, safe form: JSON.parse of server-side config, not a cookie.
const fs = require('fs');

// cookie values are never parsed here
const settings = JSON.parse(fs.readFileSync('./settings.json', 'utf8'));
module.exports = settings;
