// catalogue D03-071, safe form: raw HTML disabled, output sanitized.
import MarkdownIt from 'markdown-it';
import DOMPurify from 'isomorphic-dompurify';

const md = new MarkdownIt({ html: false, linkify: true });

export function renderComment(userText: string): string {
  return DOMPurify.sanitize(md.render(userText));
}
