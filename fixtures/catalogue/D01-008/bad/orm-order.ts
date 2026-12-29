// catalogue D01-008, bad form. INTENTIONAL (CWE-89): client column to orderBy.
import { Controller, Get, Query } from '@nestjs/common';
import knex from 'knex';
const db = knex({ client: 'pg' });

@Controller('items')
export class ItemsController {
  @Get()
  list(@Query('col') col: string, @Query('limit') limit: string) {
    return db('items').orderBy(col).limit(limit as any);
  }
}
