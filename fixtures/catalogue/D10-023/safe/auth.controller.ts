// catalogue D10-023, safe form: NestJS login limited with @Throttle.
import { Body, Controller, Post } from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly auth: AuthService) {}

  @Throttle({ default: { limit: 5, ttl: 60000 } })
  @Post('login')
  login(@Body() dto: { user: string; password: string }) {
    return this.auth.login(dto.user, dto.password);
  }
}
