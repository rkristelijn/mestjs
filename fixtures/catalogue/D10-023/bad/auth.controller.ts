// catalogue D10-023, bad form. INTENTIONAL (CWE-770): NestJS login without throttler.
import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly auth: AuthService) {}

  @Post('login')
  login(@Body() dto: { user: string; password: string }) {
    return this.auth.login(dto.user, dto.password);
  }
}
