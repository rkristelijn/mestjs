// catalogue D07-054, safe form: certificate validated against a CA.
const { Sequelize } = require('sequelize');

module.exports = new Sequelize(process.env.DB_URL, {
  dialect: 'postgres',
  dialectOptions: { ssl: { rejectUnauthorized: true, ca: process.env.DB_CA } },
});
