// catalogue D03-071, bad form. INTENTIONAL (CWE-79): raw HTML enabled for user markdown.
import MarkdownIt from 'markdown-it';

const md = new MarkdownIt({ html: true, linkify: true });

export function renderComment(userText: string): string {
  return md.render(userText);
}
