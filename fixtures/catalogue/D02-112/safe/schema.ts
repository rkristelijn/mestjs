// catalogue D02-112, safe form: enum argument and parameterised query.
import { Args, Query, Resolver } from '@nestjs/graphql';
@Resolver()
export class UserResolver {
  @Query(() => [String])
  names(@Args('role', { type: () => RoleEnum }) role: RoleEnum) {
    return this.db.query('SELECT name FROM users WHERE role = $1', [role]);
  }
}
