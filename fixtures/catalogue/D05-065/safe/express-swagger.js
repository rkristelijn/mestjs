// catalogue D05-065, safe form: swagger-ui-express behind an auth middleware.
const swaggerUi = require('swagger-ui-express');
const spec = require('./openapi.json');
const { requireAdmin } = require('./auth');
module.exports = (app) => {
  app.use('/api-docs', requireAdmin, swaggerUi.serve, swaggerUi.setup(spec));
};
