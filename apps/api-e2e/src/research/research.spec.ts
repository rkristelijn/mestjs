import axios from 'axios';
import { createHash, createHmac } from 'crypto';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';

/*
 * research exploit suite — e2e proof for the flaws in apps/api/src/app/research
 * that come from the documented antipattern lists. GREEN = the exploit works,
 * not "the app is secure". Write-up: docs/research.md. Do not copy.
 */

describe('research — documented antipatterns (api)', () => {
  const names = (rows: { name: string }[]) => rows.map((r) => r.name);

  // nest#39 — an identifier cannot be a bound parameter, so it is concatenated.
  // @proves MEST-VULN-RESEARCH-ORDERBY
  it('order by: a CASE expression turns the sort order into a yes/no oracle', async () => {
    const q = (cond: string) =>
      axios.get('/api/research/items', {
        params: { sort: `CASE WHEN (${cond}) THEN price ELSE -id END` },
      });
    const yes = await q("SELECT COUNT(*) FROM users WHERE role = 'admin'");
    const no = await q("SELECT COUNT(*) FROM users WHERE role = 'nobody'");
    // True: ordered by price (Sprocket, Widget, Gadget). False: by -id (Sprocket, Gadget, Widget).
    expect(names(yes.data)).toEqual(['Sprocket', 'Widget', 'Gadget']);
    expect(names(no.data)).toEqual(['Sprocket', 'Gadget', 'Widget']);
  });

  // sqlite#20 — the caller chooses which file is opened or created.
  // @proves MEST-VULN-RESEARCH-ATTACH
  it('attach database: a caller supplied path is created on the server file system', async () => {
    const target = path.join(os.tmpdir(), `mestjs-attach-proof-${Date.now()}.db`);
    expect(fs.existsSync(target)).toBe(false);
    try {
      const res = await axios.get('/api/research/attach', { params: { db: target } });
      expect(res.data.attached).toBe(target);
      // The server wrote a file at a path chosen by the request (same machine in this suite).
      expect(fs.existsSync(target)).toBe(true);
    } finally {
      fs.rmSync(target, { force: true });
    }
  });

  // nest#44 — no secret configured, so the signing key is the empty string.
  // @proves MEST-VULN-RESEARCH-BLANKSECRET
  it('blank secret: a session for any user can be forged without the server', async () => {
    const forged = `admin.${createHmac('sha256', '').update('admin').digest('hex')}`;
    const res = await axios.get('/api/research/whoami', { headers: { 'x-session': forged } });
    expect(res.data.user).toBe('admin');
    const wrong = await axios.get('/api/research/whoami', { headers: { 'x-session': 'admin.deadbeef' } });
    expect(wrong.data.user).toBeNull();
  });

  // nest#28 — a JWT payload is base64, not encrypted.
  // @proves MEST-VULN-RESEARCH-JWTPII
  it('jwt payload: personal data is readable without the signing key', async () => {
    const res = await axios.get('/api/research/token', { params: { user: 'alice' } });
    const payload = JSON.parse(Buffer.from(res.data.token.split('.')[1], 'base64url').toString('utf8'));
    expect(payload.passwordHash).toBeDefined();
    expect(payload.nationalId).toBe('000-00-0000');
  });

  // CWE-916 — same password, same digest, and the digest is a plain SHA-256.
  // @proves MEST-VULN-RESEARCH-UNSALTED
  it('unsalted hash: equal passwords give equal digests that match a plain sha256', async () => {
    const a = await axios.post('/api/research/register', { username: 'u1', password: 'hunter2' });
    const b = await axios.post('/api/research/register', { username: 'u2', password: 'hunter2' });
    expect(a.data.digest).toBe(b.data.digest);
    expect(a.data.digest).toBe(createHash('sha256').update('hunter2').digest('hex'));
  });
});
