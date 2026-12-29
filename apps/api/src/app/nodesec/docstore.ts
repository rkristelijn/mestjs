/**
 * docstore.ts — a tiny in-memory document store with Mongo-style query operators.
 *
 * mestjs uses SQLite everywhere else; the NoSQL-injection fixture needs a store
 * that interprets operator objects ($ne, $gt, $regex ...) without pulling in a
 * database server. The store itself is not the vulnerability: it behaves like
 * MongoDB does when it is handed an attacker-shaped query object.
 *
 * Not annotated as a vulnerable file on purpose (no INTENTIONAL marker here).
 */
export type Doc = Record<string, unknown>;
export type Query = Record<string, unknown>;

function applyOperator(op: string, value: unknown, arg: unknown): boolean {
  switch (op) {
    case '$eq':
      return value === arg;
    case '$ne':
      return value !== arg;
    case '$gt':
      return (value as number) > (arg as number);
    case '$lt':
      return (value as number) < (arg as number);
    case '$in':
      return Array.isArray(arg) && arg.includes(value);
    case '$regex':
      return new RegExp(String(arg)).test(String(value));
    default:
      return false;
  }
}

function matchField(value: unknown, condition: unknown): boolean {
  if (condition !== null && typeof condition === 'object' && !Array.isArray(condition)) {
    return Object.entries(condition as Record<string, unknown>).every(([op, arg]) =>
      applyOperator(op, value, arg)
    );
  }
  return value === condition;
}

export class DocStore {
  constructor(private readonly docs: Doc[]) {}

  find(query: Query): Doc[] {
    return this.docs.filter((doc) =>
      Object.entries(query).every(([field, condition]) => matchField(doc[field], condition))
    );
  }

  findOne(query: Query): Doc | undefined {
    return this.find(query)[0];
  }
}
