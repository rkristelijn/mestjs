// catalogue KEUR-NODE-037, bad form. INTENTIONAL (CWE-79): script allowed and javascript: links kept.
import sanitizeHtml from 'sanitize-html';

export const clean = (html) => sanitizeHtml(html, {
  allowedTags: sanitizeHtml.defaults.allowedTags.concat(['script', 'img']),
  allowVulnerableTags: true,
  allowedSchemes: ['http', 'https', 'javascript'],
});
