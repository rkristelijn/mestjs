// catalogue D08-026, bad form. INTENTIONAL (CWE-209): error handler registered before routes.
const express = require('express');
const app = express();
app.use((err, req, res, next) => res.status(500).json({ error: 'failed' }));
app.use('/api', require('./routes'));
app.listen(3000);
