// catalogue D05-089, bad form. INTENTIONAL (CWE-200): playground enabled in all envs.
import { GraphQLModule } from '@nestjs/graphql';
export const gql = GraphQLModule.forRoot({
  autoSchemaFile: true,
  playground: true,
  introspection: true,
});
