// catalogue D01-018, safe form: id sanitised with parseInt.
import knex from 'knex';
const db = knex({ client: 'pg' });

export const handler = async (event: any) => {
  const id = parseInt(event.pathParameters.id, 10);
  return db.raw(`SELECT * FROM orders WHERE id = ${id}`);
};
