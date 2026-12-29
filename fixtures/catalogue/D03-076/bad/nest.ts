// catalogue D03-076, bad form. INTENTIONAL (CWE-79): JSON text echoed with text/html type.
import { Controller, Get, Query, Res } from '@nestjs/common';

@Controller('echo')
export class EchoController {
  @Get()
  echo(@Query('q') q: string, @Res() res) {
    res.type('html').send(JSON.stringify({ q }));
  }
}
