// catalogue D03-111, safe form: window access with fixed typed checks, sanitizer strips ids.
import DOMPurify from 'dompurify';

export function clean(html: string): string {
  return DOMPurify.sanitize(html, { SANITIZE_NAMED_PROPS: true });
}
export const hasFetch = typeof window.fetch === 'function';
