// catalogue D06-005, bad form. INTENTIONAL (CWE-770): file route, no throttler.
import { Controller, Get, Param } from '@nestjs/common';
import { readFile } from 'node:fs/promises';
@Controller('files')
export class FilesController {
  @Get(':name')
  get(@Param('name') name: string) { return readFile(`/data/${name}`); }
}
