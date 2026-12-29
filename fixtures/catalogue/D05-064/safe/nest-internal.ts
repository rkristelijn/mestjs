// catalogue D05-064, safe form: internal controller guarded and no env output.
import { Controller, Get, UseGuards } from '@nestjs/common';
import { AdminGuard } from './admin.guard';
@Controller('internal')
@UseGuards(AdminGuard)
export class InternalController {
  @Get('config')
  config() {
    return { version: process.env.APP_VERSION };
  }
}
