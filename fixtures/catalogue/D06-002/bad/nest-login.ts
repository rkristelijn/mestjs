// catalogue D06-002, bad form. INTENTIONAL (CWE-307): no lockout or failure counter.
import { Controller, Post, Body } from '@nestjs/common';
@Controller('auth')
export class AuthController {
  @Post('login')
  async login(@Body() dto: { user: string; password: string }) {
    return this.auth.validate(dto.user, dto.password);
  }
}
