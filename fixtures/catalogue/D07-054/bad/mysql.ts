// catalogue D07-054, bad form. INTENTIONAL (CWE-295): certificate validation off for MySQL.
import { Sequelize } from 'sequelize';

export const db = new Sequelize('app', 'u', process.env.DB_PASS, {
  host: 'db.example.invalid',
  dialect: 'mysql',
  dialectOptions: { ssl: { require: true, rejectUnauthorized: false } },
});
