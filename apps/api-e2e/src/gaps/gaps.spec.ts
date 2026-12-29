import axios from 'axios';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';

/*
 * gaps exploit suite — e2e proof for the flaws in apps/api/src/app/gaps that
 * established Node.js scanners find and keur did not. GREEN = the exploit works,
 * not "the app is secure". Write-up: docs/gaps.md. Do not copy.
 */

describe('gaps — flaws found by established scanners (api)', () => {
  // CWE-79 — a string body is sent as text/html.
  // @proves MEST-VULN-GAPS-REFLECT
  it('reflected xss: the query value comes back as markup in an html response', async () => {
    const res = await axios.get('/api/gaps/echo', { params: { q: '<script>alert(1)</script>' } });
    expect(String(res.headers['content-type'])).toContain('text/html');
    expect(res.data).toContain('<script>alert(1)</script>');
  });

  // CWE-22 — path.join resolves the ../ sequences, sendFile serves the result.
  // @proves MEST-VULN-GAPS-SENDFILE
  it('sendfile: a ../ path reads a file outside the served directory', async () => {
    const target = path.join(os.tmpdir(), `mestjs-gaps-proof-${Date.now()}.txt`);
    fs.writeFileSync(target, 'outside-the-served-directory');
    try {
      const up = '../'.repeat(16);
      const res = await axios.get('/api/gaps/file', { params: { name: up + target.replace(/^\//, '') } });
      expect(res.data).toBe('outside-the-served-directory');
    } finally {
      fs.rmSync(target, { force: true });
    }
  });

  // CWE-915 — the caller chooses which property is written.
  // @proves MEST-VULN-GAPS-PROPINJ
  it('property injection: the role setting can be overwritten, not only the theme', async () => {
    const before = await axios.get('/api/gaps/settings');
    expect(before.data.role).toBe('user');
    await axios.post('/api/gaps/settings', { key: 'role', value: 'admin' });
    const after = await axios.get('/api/gaps/settings');
    expect(after.data.role).toBe('admin');
  });
});
