// catalogue KEUR-NODE-037, bad form. INTENTIONAL (CWE-79): allow-lists switched off.
import sanitizeHtml from 'sanitize-html';

export function cleanBio(html: string): string {
  return sanitizeHtml(html, {
    allowedTags: false,
    allowedAttributes: false,
  });
}
