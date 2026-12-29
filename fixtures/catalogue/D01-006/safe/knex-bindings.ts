// catalogue D01-006, safe form: knex raw with bindings.
import knex from 'knex';
const db = knex({ client: 'pg' });

export function find(name: string) {
  return db.raw('SELECT * FROM users WHERE name = ?', [name]);
}
