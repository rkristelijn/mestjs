// catalogue D01-001, bad form. INTENTIONAL (CWE-89): knex.raw with an interpolated value.
import type { Knex } from 'knex';
export const search = (knex: Knex, term: string) => knex.raw(`SELECT id FROM items WHERE name LIKE '%${term}%'`);
