// catalogue D03-090, safe form: allowlist sanitizer instead of regex removal.
const sanitizeHtml = require('sanitize-html');

function clean(comment) {
  return sanitizeHtml(comment, { allowedTags: ['b', 'i'], allowedAttributes: {} });
}
module.exports = { clean };
