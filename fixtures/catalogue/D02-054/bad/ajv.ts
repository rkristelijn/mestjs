// catalogue D02-054, bad form. INTENTIONAL (CWE-915): JSON schema allows extra properties.
export const profileSchema = { type: 'object', properties: { name: { type: 'string' } }, additionalProperties: true };
