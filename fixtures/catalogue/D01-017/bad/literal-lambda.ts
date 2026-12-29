// catalogue D01-017, bad form. INTENTIONAL (CWE-89): event data in a literal.
import { Sequelize } from 'sequelize';

export const handler = async (event: any) => {
  const criteria = event.queryStringParameters.q;
  const where = Sequelize.literal(`name LIKE '%${criteria}%'`);
  return { statusCode: 200, body: JSON.stringify(where) };
};
