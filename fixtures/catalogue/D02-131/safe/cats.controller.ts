// catalogue D02-131, safe form: pipe bound on the controller with UsePipes (no bootstrap file here).
import { Body, Controller, Post, UsePipes, ValidationPipe } from '@nestjs/common';
import { CreateCatDto } from './create-cat.dto';

@Controller('cats')
@UsePipes(new ValidationPipe({ whitelist: true }))
export class CatsController {
  @Post()
  create(@Body() dto: CreateCatDto) {
    return dto;
  }
}
