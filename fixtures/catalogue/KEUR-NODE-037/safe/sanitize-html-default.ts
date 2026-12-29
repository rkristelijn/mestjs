// catalogue KEUR-NODE-037, safe form: default allow-list plus harmless tags only.
import sanitizeHtml from 'sanitize-html';

export function cleanBio(html: string): string {
  return sanitizeHtml(html, {
    allowedTags: sanitizeHtml.defaults.allowedTags.concat(['img', 'figure']),
    allowedAttributes: { a: ['href', 'title'], img: ['src', 'alt'] },
    allowedSchemes: ['http', 'https', 'mailto'],
  });
}
