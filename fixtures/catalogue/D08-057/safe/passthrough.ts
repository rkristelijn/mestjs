// catalogue D08-057, safe form: @Res with passthrough keeps serialization.
import { Controller, Get, Res } from '@nestjs/common';
@Controller('me')
export class MeController {
  @Get() me(@Res({ passthrough: true }) res) { res.status(200); return this.svc.user(); }
}
