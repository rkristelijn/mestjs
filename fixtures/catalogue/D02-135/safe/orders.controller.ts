// catalogue D02-135, safe form: @Body() typed with a concrete DTO class.
import { Body, Controller, Post } from '@nestjs/common';
import { CreateOrderDto } from './create-order.dto';

@Controller('orders')
export class OrdersController {
  @Post()
  create(@Body() dto: CreateOrderDto) {
    return dto;
  }
}
