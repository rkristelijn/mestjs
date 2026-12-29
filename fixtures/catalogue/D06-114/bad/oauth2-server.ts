// catalogue D06-114, bad form. INTENTIONAL (CWE-287): password grant and wildcard redirect.
import OAuth2Server from 'oauth2-server';
export const server = new OAuth2Server({
  model,
  allowedGrantTypes: ['password', 'implicit'],
  allowedRedirects: ['https://*.example.invalid/cb'],
});
