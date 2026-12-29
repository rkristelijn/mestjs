// catalogue D08-047, bad form. INTENTIONAL (CWE-538): static serving of home directory.
import express from 'express';
import os from 'os';
const app = express();
app.use(express.static(os.homedir()));
app.listen(3000);
