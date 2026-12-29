// catalogue D06-068, bad form. INTENTIONAL (CWE-598): session id taken from the URL by decorator.
import { Controller, Get, Query } from '@nestjs/common';
@Controller('me')
export class MeController {
  @Get()
  me(@Query('sessionId') sessionId: string) { return this.sessions.get(sessionId); }
}
