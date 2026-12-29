// catalogue D02-131, bad form. INTENTIONAL (CWE-20): DTO body with no pipe bound.
import { Body, Controller, Post } from '@nestjs/common';
import { CreateCatDto } from './create-cat.dto';

@Controller('cats')
export class CatsController {
  @Post()
  create(@Body() dto: CreateCatDto) {
    return dto;
  }
}
