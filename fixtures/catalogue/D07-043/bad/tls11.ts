// catalogue D07-043, bad form. INTENTIONAL (CWE-327): Sequelize allows TLS 1.1.
import { Sequelize } from 'sequelize';

export const db = new Sequelize('app', 'u', process.env.DB_PASS, {
  host: 'db.example.invalid',
  dialect: 'mysql',
  dialectOptions: { ssl: { minVersion: 'TLSv1.1' } },
});
