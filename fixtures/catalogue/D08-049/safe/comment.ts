// catalogue D08-049, safe form: connect.sid only appears in a comment.
import express from 'express';
import session from 'express-session';
const app = express();
// the default name connect.sid is replaced below
app.use(session({ name: 'app_session', secret: process.env.SESSION_SECRET }));
