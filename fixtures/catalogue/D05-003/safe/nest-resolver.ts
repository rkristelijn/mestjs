// catalogue D05-003, safe form: fixed host, args used only as a query value.
import { Resolver, Query, Args } from '@nestjs/graphql';
@Resolver()
export class PreviewResolver {
  @Query(() => String)
  async preview(@Args('id') id: string) {
    const r = await fetch(`https://example.invalid/status?id=${encodeURIComponent(id)}`);
    return r.text();
  }
}
