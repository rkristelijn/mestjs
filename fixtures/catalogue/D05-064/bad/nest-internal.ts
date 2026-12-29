// catalogue D05-064, bad form. INTENTIONAL (CWE-200): open internal controller.
import { Controller, Get } from '@nestjs/common';
@Controller('internal')
export class InternalController {
  @Get('config')
  config() {
    return { env: process.env, version: process.version };
  }
}
