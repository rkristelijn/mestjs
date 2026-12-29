// catalogue D01-001, safe form: only a constant table name is interpolated, the value is bound.
import type { Pool } from 'pg';
const TABLE = 'users';
export const byId = (db: Pool, id: number) => db.query(`SELECT id, name FROM ${TABLE} WHERE id = $1`, [id]);
