// catalogue D06-114, safe form: only code and refresh grants, mentions password in comment.
import OAuth2Server from 'oauth2-server';
// no implicit or password grant here
export const server = new OAuth2Server({
  model,
  allowedGrantTypes: ['authorization_code', 'refresh_token'],
  requireClientAuthentication: { authorization_code: true },
});
