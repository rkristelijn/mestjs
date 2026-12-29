// catalogue D06-097, bad form. INTENTIONAL (CWE-613): no denylist or token version.
import { Controller, Post, Res } from '@nestjs/common';
@Controller('auth')
export class AuthController {
  @Post('logout')
  logout(@Res() res) { res.clearCookie('jwt'); return res.send(); }
}
