// catalogue BE-SEC-010, bad form. INTENTIONAL (CWE-943): $where with a template literal, value inserted.
export function byMinStock(min: string) {
  return {
    $where: `this.stock > '${min}'`,
  };
}
