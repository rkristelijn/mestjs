// catalogue D02-135, bad form. INTENTIONAL (CWE-20): DTO imported as type only.
import { Body, Controller, Post } from '@nestjs/common';
import type { CreateItemDto } from './create-item.dto';

@Controller('items')
export class ItemsController {
  @Post()
  add(@Body() dto: CreateItemDto) {
    return dto;
  }
}
