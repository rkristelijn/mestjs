// catalogue D05-095, bad form. INTENTIONAL (CWE-770): batched queries, no alias cap.
import { ApolloServer } from 'apollo-server-express';
const server = new ApolloServer({ typeDefs, resolvers, allowBatchedHttpQueries: true });
