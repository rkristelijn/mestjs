// catalogue D06-070, bad form. INTENTIONAL (CWE-613): session stays valid on the server.
import { Controller, Post, Res } from '@nestjs/common';
@Controller('auth')
export class AuthController {
  @Post('logout')
  logout(@Res() res) { res.clearCookie('sid'); return res.send(); }
}
