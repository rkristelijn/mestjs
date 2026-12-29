// catalogue D05-092, safe form: depthLimit and complexity rules, introspection off.
import { ApolloServer } from '@apollo/server';
import depthLimit from 'graphql-depth-limit';
const server = new ApolloServer({
  typeDefs,
  resolvers,
  introspection: false,
  validationRules: [depthLimit(7), createComplexityRule({ maximumComplexity: 1000 })],
});
