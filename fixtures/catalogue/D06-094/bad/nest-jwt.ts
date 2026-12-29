// catalogue D06-094, bad form. INTENTIONAL (CWE-345): sign without iss or aud.
import { JwtService } from '@nestjs/jwt';
export class Tokens {
  constructor(private jwt: JwtService) {}
  issue(sub: string) { return this.jwt.sign({ sub }); }
}
