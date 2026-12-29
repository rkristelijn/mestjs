// catalogue D09-101, bad form. INTENTIONAL (CWE-250): app connects as superuser.
import { Pool } from 'pg';

export const pool = new Pool({
  connectionString: 'postgres://postgres@db.example.invalid:5432/app',
});
