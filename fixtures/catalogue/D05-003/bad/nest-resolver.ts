// catalogue D05-003, bad form. INTENTIONAL (CWE-918): input host reaches fetch.
import { Resolver, Query, Args } from '@nestjs/graphql';
@Resolver()
export class PreviewResolver {
  @Query(() => String)
  async preview(@Args('host') host: string) {
    const r = await fetch(`https://${host}/status`);
    return r.text();
  }
}
