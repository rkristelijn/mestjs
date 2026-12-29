// catalogue D03-076, safe form: res.json for the echo, html type only for a fixed literal page.
import { Controller, Get, Query, Res } from '@nestjs/common';

@Controller('echo')
export class EchoController {
  @Get()
  echo(@Query('q') q: string, @Res() res) {
    res.json({ q });
  }
  @Get('page')
  page(@Res() res) {
    res.type('html').send('<h1>Static page</h1>');
  }
}
