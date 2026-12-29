// catalogue KEUR-NODE-037, bad form. INTENTIONAL (CWE-79): DOMPurify widened with iframe and onload.
const DOMPurify = require('isomorphic-dompurify');

function cleanWidget(html) {
  return DOMPurify.sanitize(html, { ADD_TAGS: ['iframe'], ADD_ATTR: ['allowfullscreen', 'onload'] });
}
module.exports = { cleanWidget };
