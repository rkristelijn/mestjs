// catalogue D08-057, bad form. INTENTIONAL (CWE-200): raw @Res() returns entity.
import { Controller, Get, Res } from '@nestjs/common';
@Controller('users')
export class UsersController {
  @Get()
  async list(@Res() res) {
    const user = await this.svc.find();
    res.json(user);
  }
}
