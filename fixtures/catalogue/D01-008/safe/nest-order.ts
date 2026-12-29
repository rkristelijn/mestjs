// catalogue D01-008, safe form: orderBy fed from a fixed map.
import { Controller, Get, Query } from '@nestjs/common';
import knex from 'knex';
const db = knex({ client: 'pg' });
const COLS: Record<string, string> = { name: 'name', price: 'price' };

@Controller('items')
export class ItemsController {
  @Get()
  list(@Query('col') col: string) {
    return db('items').orderBy(COLS[col] ?? 'id');
  }
}
