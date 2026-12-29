// catalogue D05-089, bad form. INTENTIONAL (CWE-200): introspection and sandbox on.
import { ApolloServer } from '@apollo/server';
const server = new ApolloServer({
  typeDefs,
  resolvers,
  introspection: true,
});
