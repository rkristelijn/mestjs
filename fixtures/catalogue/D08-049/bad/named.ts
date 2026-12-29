// catalogue D08-049, bad form. INTENTIONAL (CWE-1295): name set to connect.sid.
import express from 'express';
import session from 'express-session';
const app = express();
app.use(session({ name: 'connect.sid', secret: process.env.SESSION_SECRET }));
