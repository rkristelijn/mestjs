// catalogue D07-066, safe form: key resolved by a function, literal only in a comment.
import { expressjwt } from 'express-jwt';
import { getKey } from './keys';

// not secret: 'my-jwt-secret'
export const auth = expressjwt({ secret: getKey, algorithms: ['RS256'] });
