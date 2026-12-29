// catalogue D08-115, bad form. INTENTIONAL (CWE-200): client module reads the db driver and a server secret.
'use client';
import { Pool } from 'pg';
export const db = new Pool({ connectionString: process.env.DATABASE_URL });
