// catalogue KEUR-NODE-037, safe form (near miss): iframe and onload are named, but in FORBID lists.
const DOMPurify = require('isomorphic-dompurify');

function cleanWidget(html) {
  return DOMPurify.sanitize(html, { FORBID_TAGS: ['iframe', 'script'], FORBID_ATTR: ['onload', 'onerror'] });
}
module.exports = { cleanWidget };
