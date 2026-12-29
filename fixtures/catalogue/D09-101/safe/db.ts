// catalogue D09-101, safe form: restricted account from the environment.
import { Pool } from 'pg';

// postgres superuser is only used by the migration job, never here.
export const pool = new Pool({
  connectionString: process.env.DATABASE_URL_APP,
});
