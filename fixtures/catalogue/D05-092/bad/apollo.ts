// catalogue D05-092, bad form. INTENTIONAL (CWE-400): no depth or complexity limits.
import { ApolloServer } from '@apollo/server';
const server = new ApolloServer({
  typeDefs,
  resolvers,
  introspection: true,
});
