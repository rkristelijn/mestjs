// catalogue D01-003, safe form: bind values for every user value.
import { sequelize } from './db';

export function findUser(req: any) {
  return sequelize.query('SELECT * FROM users WHERE email = $1 AND password = $2', {
    bind: [req.body.email, req.body.password],
  });
}
