// catalogue D05-089, safe form: playground and introspection off.
import { GraphQLModule } from '@nestjs/graphql';
export const gql = GraphQLModule.forRoot({
  autoSchemaFile: true,
  playground: false,
  introspection: false,
});
