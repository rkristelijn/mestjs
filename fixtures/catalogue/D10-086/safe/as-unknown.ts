// catalogue D10-086, safe form: widening to unknown (and as const) keeps the checker in charge.
const raw = JSON.parse(text) as unknown;
export const keys = ['a', 'b'] as const;
export function parse(input: string): unknown {
  return JSON.parse(input) as unknown;
}
