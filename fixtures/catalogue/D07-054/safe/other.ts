// catalogue D07-054, safe form: rejectUnauthorized false is on an unrelated, local option.
import { Sequelize } from 'sequelize';

export const db = new Sequelize('app', 'u', process.env.DB_PASS, {
  host: 'db.example.invalid',
  dialect: 'mysql',
  dialectOptions: { ssl: { require: true, ca: process.env.DB_CA } },
  logging: false,
});
