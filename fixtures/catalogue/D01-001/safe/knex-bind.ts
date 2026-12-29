// catalogue D01-001, safe form: knex binding.
import type { Knex } from 'knex';
export const search = (knex: Knex, term: string) => knex.raw('SELECT id FROM items WHERE name LIKE ?', [`%${term}%`]);
