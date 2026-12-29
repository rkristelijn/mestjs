// catalogue D06-110, bad form. INTENTIONAL (CWE-285): guard checks signature only.
import { CanActivate, ExecutionContext } from '@nestjs/common';
export class AuthGuard implements CanActivate {
  canActivate(ctx: ExecutionContext) {
    const req = ctx.switchToHttp().getRequest();
    req.user = this.jwt.verify(req.headers.authorization.slice(7));
    return true;
  }
}
