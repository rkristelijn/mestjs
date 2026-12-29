// catalogue D01-009, bad form. INTENTIONAL (CWE-89): hand-made escaping.
import { Pool } from 'pg';
const pool = new Pool();

function escapeSql(s: string) {
  return s.replace(/'/g, "''");
}
export async function find(req: any) {
  return pool.query("SELECT * FROM users WHERE email = '" + escapeSql(req.body.email) + "'");
}
