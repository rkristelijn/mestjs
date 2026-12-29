// catalogue D01-003, bad form. INTENTIONAL (CWE-89): no values array for query.
import { sequelize } from './db';

export function findUser(req: any) {
  return sequelize.query(
    `SELECT * FROM users WHERE email = '${req.body.email}' AND password = '${req.body.password}'`,
  );
}
