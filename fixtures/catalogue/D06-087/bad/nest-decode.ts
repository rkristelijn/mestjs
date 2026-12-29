// catalogue D06-087, bad form. INTENTIONAL (CWE-347): jwtService.decode in guard.
export class RolesGuard {
  canActivate(ctx) {
    const t = ctx.switchToHttp().getRequest().headers.authorization.slice(7);
    return this.jwtService.decode(t)['role'] === 'admin';
  }
}
