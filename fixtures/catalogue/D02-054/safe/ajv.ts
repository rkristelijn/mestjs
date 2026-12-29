// catalogue D02-054, safe form: extra properties are rejected.
export const updateRoute = {
  schema: {
    body: { type: 'object', properties: { name: { type: 'string' } }, additionalProperties: false },
  },
};
