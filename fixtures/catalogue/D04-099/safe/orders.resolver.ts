// catalogue D04-099, safe form: resolver protected by a guard.
import { Resolver, Query, Args } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { GqlAuthGuard } from './gql-auth.guard';

@Resolver()
@UseGuards(GqlAuthGuard)
export class OrdersResolver {
  @Query(() => String)
  order(@Args('id') id: string) {
    return this.load(id);
  }
  private load(id: string) { return id; }
}
