// catalogue D08-094, bad form. INTENTIONAL (CWE-359): email and token sent to analytics.
import analytics from './analytics';
export function onLogin(user: any) {
  analytics.identify(user.id, { email: user.email, token: user.token });
}
