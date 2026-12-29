// catalogue D07-043, safe form: TLS 1.3 minimum, old version only in a comment.
import { Sequelize } from 'sequelize';

// minVersion: 'TLSv1' was removed.
export const db = new Sequelize('app', 'u', process.env.DB_PASS, {
  host: 'db.example.invalid',
  dialect: 'mariadb',
  dialectOptions: { ssl: { minVersion: 'TLSv1.3' } },
});
