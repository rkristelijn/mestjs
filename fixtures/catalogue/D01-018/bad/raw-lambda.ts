// catalogue D01-018, bad form. INTENTIONAL (CWE-89): event data in knex.raw.
import knex from 'knex';
const db = knex({ client: 'pg' });

export const handler = async (event: any) => {
  const id = event.pathParameters.id;
  return db.raw(`SELECT * FROM orders WHERE id = ${id}`);
};
