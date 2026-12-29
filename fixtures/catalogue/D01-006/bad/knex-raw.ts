// catalogue D01-006, bad form. INTENTIONAL (CWE-89): interpolated knex raw.
import knex from 'knex';
const db = knex({ client: 'pg' });

export function find(name: string) {
  return db.raw(`SELECT * FROM users WHERE name = '${name}'`);
}
