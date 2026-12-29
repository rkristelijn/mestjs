// catalogue BE-SEC-010, safe form (near miss): a template literal for a log line, the query uses a plain field.
export function byMinStock(min: string) {
  const n = Number.parseInt(min, 10);
  console.info(`stock filter: ${n}`);
  return { stock: n };
}
