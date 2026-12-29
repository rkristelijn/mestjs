// catalogue D06-068, bad form. INTENTIONAL (CWE-598): token from body used for lookup.
import { Controller, Post, Body } from '@nestjs/common';
@Controller('me')
export class MeController {
  @Post()
  me(@Body() b: { token: string }) { return this.sessions.find(b.token); }
}
