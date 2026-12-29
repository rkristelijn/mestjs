import axios from 'axios';

/*
 * nodesec exploit suite — e2e proof that each intentional vulnerability in
 * apps/api/src/app/nodesec (and the body limit in apps/api/src/main.ts) is
 * reproducible against the running API. GREEN = the exploit works, not "the app
 * is secure". Write-up and remediation: docs/nodesec.md. Do not copy.
 *
 * axios baseURL + port-wait are wired by apps/api-e2e/src/support/*.
 */

describe('nodesec — Node.js specific exploits (api)', () => {
  // CWE-943 — operator objects in the body become query operators.
  // @proves MEST-VULN-NODESEC-NOSQLI
  it('nosql injection: {"password": {"$ne": ""}} logs in as admin without the password', async () => {
    const wrong = await axios.post('/api/nodesec/login', { username: 'admin', password: 'wrong' });
    expect(wrong.data.ok).toBe(false);
    const res = await axios.post('/api/nodesec/login', { username: 'admin', password: { $ne: '' } });
    expect(res.data.ok).toBe(true);
    expect(res.data.role).toBe('admin');
  });

  // CWE-200 — the response contains fields the caller never needs.
  // @proves MEST-VULN-NODESEC-OVEREXPOSE
  it('data exposure: the user list includes every password', async () => {
    const res = await axios.get('/api/nodesec/users');
    expect(res.data.length).toBeGreaterThan(1);
    expect(res.data.every((u: { password?: string }) => typeof u.password === 'string')).toBe(true);
  });

  // CWE-78 — a second command rides along after the semicolon.
  // @proves MEST-VULN-NODESEC-CMDI
  it('command injection: ?host=x;echo pwned runs an extra command', async () => {
    const res = await axios.get('/api/nodesec/ping', { params: { host: 'x;echo injected-by-test' } });
    expect(res.data.output).toContain('injected-by-test');
    expect(res.data.output).toContain('pinging x');
  });

  // CWE-1333 — run time grows exponentially with one extra character.
  // @proves MEST-VULN-NODESEC-REDOS
  it('redos: a longer input takes far longer than a short one', async () => {
    const time = async (n: number) => {
      const t0 = Date.now();
      await axios.get('/api/nodesec/validate', { params: { name: 'a'.repeat(n) + '!' } });
      return Date.now() - t0;
    };
    const fast = await time(10);
    const slow = await time(26);
    expect(slow).toBeGreaterThan(fast * 10);
  });

  // CWE-502 — a marked string is evaluated while the state is revived.
  // @proves MEST-VULN-NODESEC-DESER
  it('deserialization: a serialized function executes during restore', async () => {
    const state = JSON.stringify({ rce: '_$$ND_FUNC$$_function(){return typeof process}()' });
    const res = await axios.post('/api/nodesec/restore', { state });
    // The value is the result of code run inside the server process.
    expect(res.data.state.rce).toBe('object');
  });

  // CWE-235 — check and use disagree about which value counts.
  // @proves MEST-VULN-NODESEC-HPP
  it('parameter pollution: ?to=alice&to=mallory passes the check and transfers to mallory', async () => {
    const blocked = await axios.get('/api/nodesec/transfer', { params: { to: 'mallory' }, validateStatus: () => true });
    // mestjs' global exception filter maps every exception to 500, so assert "blocked", not 403
    expect(blocked.status).toBeGreaterThanOrEqual(400);
    const res = await axios.get('/api/nodesec/transfer?to=alice&to=mallory');
    expect(res.status).toBe(200);
    expect(res.data.transferredTo).toBe('mallory');
  });

  // CWE-601 — the Location header is whatever the caller asked for.
  // @proves MEST-VULN-NODESEC-REDIRECT
  it('open redirect: ?next=https://evil.invalid is followed', async () => {
    const res = await axios.get('/api/nodesec/go', {
      params: { next: 'https://evil.invalid/phish' },
      maxRedirects: 0,
      validateStatus: () => true,
    });
    expect(res.status).toBe(302);
    expect(res.headers.location).toBe('https://evil.invalid/phish');
  });

  // CWE-770 — a 2 MB body is accepted; the framework default would answer 413.
  // @proves MEST-VULN-NODESEC-BODYLIMIT
  it('body limit: a 2 MB JSON body is accepted', async () => {
    const res = await axios.post('/api/nodesec/echo', { pad: 'x'.repeat(2 * 1024 * 1024) }, { maxBodyLength: Infinity });
    expect(res.status).toBe(201);
    expect(res.data.size).toBeGreaterThan(2 * 1024 * 1024);
  });
});
