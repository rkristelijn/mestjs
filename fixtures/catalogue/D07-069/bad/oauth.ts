// catalogue D07-069, bad form. INTENTIONAL (CWE-798): literal clientSecret in Auth0 strategy.
import { Strategy } from 'passport-auth0';

export const auth0 = new Strategy({
  domain: 'tenant.example.invalid',
  clientID: process.env.AUTH0_ID!,
  clientSecret: 'literal-client-secret',
  callbackURL: '/cb',
}, (a, r, e, profile, done) => done(null, profile));
