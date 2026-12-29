// catalogue D10-067, bad form. INTENTIONAL (CWE-636): Nest guard returns true when the check throws.
import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';

@Injectable()
export class RolesGuard implements CanActivate {
  async canActivate(ctx: ExecutionContext): Promise<boolean> {
    try {
      return await this.check(ctx);
    } catch (e) {
      return true;
    }
  }
}
