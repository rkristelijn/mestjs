// catalogue D08-047, bad form. INTENTIONAL (CWE-538): static serving of repo root.
const express = require('express');
const app = express();
app.use(express.static(__dirname));
app.use('/modules', express.static('node_modules'));
app.listen(3000);
