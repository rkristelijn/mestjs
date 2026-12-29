// catalogue D08-115, safe form: server module, not a client module, may import the db driver.
import 'server-only';
import { Pool } from 'pg';
export const pool = new Pool({ connectionString: process.env.DATABASE_URL });
