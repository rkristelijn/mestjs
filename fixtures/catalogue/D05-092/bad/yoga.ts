// catalogue D05-092, bad form. INTENTIONAL (CWE-400): yoga with graphiql, no limits.
import { createYoga } from 'graphql-yoga';
export const yoga = createYoga({ schema, graphiql: true });
