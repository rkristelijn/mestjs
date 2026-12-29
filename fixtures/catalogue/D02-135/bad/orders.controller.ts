// catalogue D02-135, bad form. INTENTIONAL (CWE-20): @Body() typed with an interface.
import { Body, Controller, Post } from '@nestjs/common';

interface CreateOrderDto { sku: string; qty: number }

@Controller('orders')
export class OrdersController {
  @Post()
  create(@Body() dto: CreateOrderDto) {
    return dto;
  }
}
