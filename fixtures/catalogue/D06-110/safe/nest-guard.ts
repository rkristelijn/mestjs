// catalogue D06-110, safe form: guard verifies audience and requires scope.
import { CanActivate, ExecutionContext } from '@nestjs/common';
export class AuthGuard implements CanActivate {
  canActivate(ctx: ExecutionContext) {
    const req = ctx.switchToHttp().getRequest();
    const p = this.jwt.verify(req.headers.authorization.slice(7), { audience: 'api' });
    return p.scope?.includes('orders:read') ?? false;
  }
}
