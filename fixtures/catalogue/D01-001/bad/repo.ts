// catalogue D01-001, bad form. INTENTIONAL (CWE-89): the value is interpolated into SQL.
import type { Pool } from 'pg';
export const findByEmail = (db: Pool, email: string) => db.query(`SELECT id, name FROM users WHERE email = '${email}'`);
