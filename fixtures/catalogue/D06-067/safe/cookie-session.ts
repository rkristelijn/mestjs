// catalogue D06-067, safe form: a signed client-side session has no server store at all.
import cookieSession from 'cookie-session';
export const sessions = () => cookieSession({ name: 'sid', keys: [process.env.SESSION_KEY!], secure: true, httpOnly: true });
