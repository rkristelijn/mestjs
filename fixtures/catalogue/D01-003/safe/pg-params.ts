// catalogue D01-003, safe form: placeholders and a values array.
import { Pool } from 'pg';
const client = new Pool();

export async function login(req: any) {
  const sql = 'SELECT * FROM users WHERE email = $1 AND hash = $2';
  return client.query(sql, [req.body.email, req.body.hash]);
}
