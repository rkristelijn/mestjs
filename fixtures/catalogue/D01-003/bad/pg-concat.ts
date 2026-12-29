// catalogue D01-003, bad form. INTENTIONAL (CWE-89): login values concatenated.
import { Pool } from 'pg';
const client = new Pool();

export async function login(req: any) {
  const sql = "SELECT * FROM users WHERE email = '" + req.body.email + "' AND hash = '" + req.body.hash + "'";
  return client.query(sql);
}
