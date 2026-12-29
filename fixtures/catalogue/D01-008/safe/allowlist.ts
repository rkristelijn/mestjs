// catalogue D01-008, safe form: allowlist for column and direction.
import { Pool } from 'pg';
const pool = new Pool();
const SORTABLE: Record<string, string> = { name: 'name', created: 'created_at' };

export async function list(req: any) {
  const col = SORTABLE[req.query.sort] ?? 'id';
  const dir = req.query.dir === 'desc' ? 'DESC' : 'ASC';
  return pool.query(`SELECT * FROM items ORDER BY ${col} ${dir} LIMIT ${Number(req.query.limit) || 20}`);
}
