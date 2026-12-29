// catalogue D01-001, safe form: bound parameter.
import type { Pool } from 'pg';
export const findByEmail = (db: Pool, email: string) => db.query('SELECT id, name FROM users WHERE email = $1', [email]);
