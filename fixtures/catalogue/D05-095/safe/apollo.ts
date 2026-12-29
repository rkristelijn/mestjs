// catalogue D05-095, safe form: batching disabled, allowBatchedHttpRequests false.
import { ApolloServer } from '@apollo/server';
const server = new ApolloServer({
  typeDefs,
  resolvers,
  allowBatchedHttpRequests: false,
});
