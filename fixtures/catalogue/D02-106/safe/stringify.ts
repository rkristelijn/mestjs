// catalogue D02-106, safe form: values neutralised before csv-stringify.
import { stringify } from 'csv-stringify/sync';
const neutral = (v: string) => (/^[=+\-@\t\0]/.test(v) ? `'${v}` : v);
export const toCsv = (rows: { name: string; note: string }[]) =>
  stringify(rows.map((r) => [neutral(r.name), neutral(r.note)]));
