// catalogue D02-106, bad form. INTENTIONAL (CWE-1236): csv-stringify with raw user values.
import { stringify } from 'csv-stringify/sync';
export const toCsv = (rows: { name: string; note: string }[]) =>
  stringify(rows.map((r) => [r.name, r.note]));
