// catalogue D04-099, bad form. INTENTIONAL (CWE-285): resolver without any guard.
import { Resolver, Query, Args } from '@nestjs/graphql';

@Resolver()
export class OrdersResolver {
  @Query(() => String)
  order(@Args('id') id: string) {
    return this.load(id);
  }
  private load(id: string) { return id; }
}
