// catalogue D01-008, bad form. INTENTIONAL (CWE-89): sort appended to query.
import { Pool } from 'pg';
const pool = new Pool();

export async function list(req: any) {
  const sql = `SELECT * FROM ${req.params.table} ORDER BY ${req.query.sort} ${req.query.dir}`;
  return pool.query(sql);
}
