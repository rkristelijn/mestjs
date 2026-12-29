// catalogue D06-005, safe form: @nestjs/throttler guard on the controller.
import { Controller, Get, UseGuards } from '@nestjs/common';
import { ThrottlerGuard } from '@nestjs/throttler';
@UseGuards(ThrottlerGuard)
@Controller('files')
export class FilesController {
  @Get(':name')
  get() { return this.files.read(); }
}
