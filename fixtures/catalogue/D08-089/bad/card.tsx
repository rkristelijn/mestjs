// catalogue D08-089, bad form. INTENTIONAL (CWE-200): card field allows autofill and storage.
export const Card = () => (
  <input type="text" name="cardNumber" autoComplete="on" />
);
