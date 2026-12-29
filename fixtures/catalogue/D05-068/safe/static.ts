// catalogue D05-068, safe form: public dir only, dotfiles ignored.
import express from 'express';
const app = express();
app.use(express.static('public', { dotfiles: 'ignore' }));
app.listen(3000);
