import * as https from 'https';

/**
 * partner.client.ts — outbound client for a partner API.
 *
 * mestjs — INTENTIONALLY INSECURE. Do NOT copy.
 *
 * KEUR-EXPECT: SEC-037 SEC-039
 * KEUR-CATEGORY: security
 * KEUR-OWASP: A02-cryptographic-failures
 * KEUR-NOTE: self-authored fixture (mestjs nodesec cluster), verified with
 *   keur-rules --dir 2026-12-28: SEC-037 and SEC-039 fire (TP). No @id: the flaw is
 *   a transport setting that cannot be proven over HTTP without a second, self
 *   signed TLS server, so there is no e2e exploit. It is still listed by
 *   list-intentional.sh.
 */

// INTENTIONAL (CWE-295): certificate verification switched off for the partner
// API, so any machine in the path can impersonate it.
export const partnerAgent = new https.Agent({ rejectUnauthorized: false });

export function fetchPartnerStatus(host: string): Promise<string> {
  return new Promise((resolve, reject) => {
    https
      .get({ host, path: '/status', agent: partnerAgent }, (res) => {
        let body = '';
        res.on('data', (chunk) => (body += chunk));
        res.on('end', () => resolve(body));
      })
      .on('error', reject);
  });
}
