// catalogue D08-094, safe form: only an opaque id is sent to analytics.
import analytics from './analytics';
export function onLogin(user: any) {
  analytics.identify(user.id, { plan: user.plan });
}
