// catalogue D07-043, safe form: Sequelize requires TLS 1.2.
const { Sequelize } = require('sequelize');

module.exports = new Sequelize(process.env.DB_URL, {
  dialect: 'postgres',
  dialectOptions: { ssl: { minVersion: 'TLSv1.2' } },
});
