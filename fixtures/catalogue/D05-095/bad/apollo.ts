// catalogue D05-095, bad form. INTENTIONAL (CWE-770): unlimited batching enabled.
import { ApolloServer } from '@apollo/server';
const server = new ApolloServer({
  typeDefs,
  resolvers,
  allowBatchedHttpRequests: true,
});
