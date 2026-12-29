// catalogue D08-047, safe form: dotfiles denied, dist only.
import express from 'express';
const app = express();
app.use(express.static('dist', { dotfiles: 'deny', index: false }));
app.listen(3000);
