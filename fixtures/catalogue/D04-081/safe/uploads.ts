// catalogue D04-081, safe form: private files behind auth and a handler.
import express from 'express';

const app = express();
app.use(requireAuth);
app.get('/files/:name', (req, res) => res.sendFile(req.params.name, { root: '/srv/uploads' }));
app.use(express.static('public'));
declare function requireAuth(a: any, b: any, c: any): void;
