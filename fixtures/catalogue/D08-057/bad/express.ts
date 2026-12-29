// catalogue D08-057, bad form. INTENTIONAL (CWE-200): res.json of the entity in handler.
import { Controller, Get, Res } from '@nestjs/common';
@Controller('me')
export class MeController {
  @Get() me(@Res() res) { return res.status(200).json(this.svc.user()); }
}
