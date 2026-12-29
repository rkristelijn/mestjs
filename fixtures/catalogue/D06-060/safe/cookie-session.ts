// catalogue D06-060, safe form: cookie-session with domain.
import cookieSession from 'cookie-session';
export const cs = cookieSession({
  name: 'sess',
  keys: [process.env.COOKIE_KEY!],
  domain: 'app.example.invalid',
});
