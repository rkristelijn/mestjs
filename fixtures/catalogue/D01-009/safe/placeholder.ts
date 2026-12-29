// catalogue D01-009, safe form: placeholder, no custom escaping.
import { Pool } from 'pg';
const pool = new Pool();

export async function find(req: any) {
  return pool.query('SELECT * FROM users WHERE email = $1', [req.body.email]);
}
