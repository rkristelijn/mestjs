// catalogue D04-075, bad form. INTENTIONAL (CWE-862): guard allows when no roles.
import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}
  canActivate(ctx: ExecutionContext): boolean {
    const roles = this.reflector.get<string[]>('roles', ctx.getHandler());
    if (!roles) return true;
    return roles.includes(ctx.switchToHttp().getRequest().user.role);
  }
}
