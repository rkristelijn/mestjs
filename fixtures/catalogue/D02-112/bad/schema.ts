// catalogue D02-112, bad form. INTENTIONAL (CWE-89): resolver arg interpolated into SQL.
import { Args, Query, Resolver } from '@nestjs/graphql';
@Resolver()
export class UserResolver {
  @Query(() => [String])
  names(@Args('filter') filter: string) {
    return this.db.query(`SELECT name FROM users WHERE role = '${filter}'`);
  }
}
