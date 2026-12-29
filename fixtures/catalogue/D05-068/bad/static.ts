// catalogue D05-068, bad form. INTENTIONAL (CWE-538): project root served with dotfiles.
import express from 'express';
const app = express();
app.use(express.static('.', { dotfiles: 'allow' }));
app.listen(3000);
