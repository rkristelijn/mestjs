// catalogue D02-054, bad form. INTENTIONAL (CWE-915): the route body schema allows extra properties.
export const updateRoute = {
  schema: {
    body: { type: 'object', properties: { name: { type: 'string' } }, additionalProperties: true },
  },
};
