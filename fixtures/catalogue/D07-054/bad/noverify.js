// catalogue D07-054, bad form. INTENTIONAL (CWE-295): Sequelize skips certificate check.
const { Sequelize } = require('sequelize');

module.exports = new Sequelize(process.env.DB_URL, {
  dialect: 'postgres',
  dialectOptions: { ssl: { rejectUnauthorized: false } },
});
