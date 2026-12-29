// catalogue D05-065, bad form. INTENTIONAL (CWE-200): swagger-ui-express open to all.
const swaggerUi = require('swagger-ui-express');
const spec = require('./openapi.json');
module.exports = (app) => {
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(spec));
  app.get('/openapi.json', (_req, res) => res.json(spec));
};
