// catalogue D08-089, bad form. INTENTIONAL (CWE-200): secret and SSN as plain text input.
export const Form = () => (
  <form>
    <input type="text" name="ssn" />
    <input type="text" name="password" />
  </form>
);
