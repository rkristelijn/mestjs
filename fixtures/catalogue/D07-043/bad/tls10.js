// catalogue D07-043, bad form. INTENTIONAL (CWE-327): Sequelize allows TLS 1.0.
const { Sequelize } = require('sequelize');

module.exports = new Sequelize(process.env.DB_URL, {
  dialect: 'postgres',
  dialectOptions: { ssl: { minVersion: 'TLSv1' } },
});
