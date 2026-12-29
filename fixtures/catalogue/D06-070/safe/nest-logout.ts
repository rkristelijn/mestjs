// catalogue D06-070, safe form: store entry deleted before clearing cookie.
import { Controller, Post, Req, Res } from '@nestjs/common';
@Controller('auth')
export class AuthController {
  @Post('logout')
  async logout(@Req() req, @Res() res) { await req.session.destroy(); res.clearCookie('sid'); return res.send(); }
}
