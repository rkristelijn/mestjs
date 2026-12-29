// catalogue D07-069, safe form: clientSecret from environment, literal only in a comment.
import { Strategy } from 'passport-auth0';

// clientSecret: 'literal-client-secret' was removed
export const auth0 = new Strategy({
  domain: 'tenant.example.invalid',
  clientID: process.env.AUTH0_ID!,
  clientSecret: process.env.AUTH0_SECRET!,
  callbackURL: '/cb',
}, (a, r, e, profile, done) => done(null, profile));
