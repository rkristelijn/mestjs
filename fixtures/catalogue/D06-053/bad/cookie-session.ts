// catalogue D06-053, bad form. INTENTIONAL (CWE-614): cookie-session sent over http.
import cookieSession from 'cookie-session';
export const sessions = () => cookieSession({ name: 'sid', keys: [process.env.SESSION_KEY!], secure: false, httpOnly: true });
