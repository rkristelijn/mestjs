// catalogue D01-017, safe form: literal built from constants, bind for input.
import { Sequelize } from 'sequelize';
import { sequelize } from './db';

const active = Sequelize.literal("status = 'active'");
export const handler = async (event: any) =>
  sequelize.query('SELECT * FROM t WHERE name LIKE $1', { bind: [`%${event.q}%`], type: 'SELECT' }).then((r) => [active, r]);
