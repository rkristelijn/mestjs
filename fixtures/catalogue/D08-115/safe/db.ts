// catalogue D08-115, safe form: db client guarded with server-only.
import 'server-only';
import { Pool } from 'pg';
export const db = new Pool({ connectionString: process.env.DATABASE_URL });
