// catalogue D05-008, bad form. INTENTIONAL (CWE-918): got followRedirect enabled.
import got from 'got';
export async function pull() {
  return got('https://example.invalid/file', { followRedirect: true }).text();
}
