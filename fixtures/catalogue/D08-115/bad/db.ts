// catalogue D08-115, bad form. INTENTIONAL (CWE-200): db client without server-only.
import { Pool } from 'pg';
export const db = new Pool({ connectionString: process.env.DATABASE_URL });
