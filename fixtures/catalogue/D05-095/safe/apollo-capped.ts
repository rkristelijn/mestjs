// catalogue D05-095, safe form: batching capped, alias limit rule applied.
import { ApolloServer } from '@apollo/server';
const server = new ApolloServer({
  typeDefs,
  resolvers,
  allowBatchedHttpRequests: true,
  validationRules: [aliasLimit(10), batchLimit(5)],
});
