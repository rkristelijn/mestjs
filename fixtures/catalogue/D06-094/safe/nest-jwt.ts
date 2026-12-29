// catalogue D06-094, safe form: iss and aud set when signing.
import { JwtService } from '@nestjs/jwt';
export class Tokens {
  constructor(private jwt: JwtService) {}
  issue(sub: string) { return this.jwt.sign({ sub }, { issuer: 'https://auth.example.invalid', audience: 'api', expiresIn: '15m' }); }
}
