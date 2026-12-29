// catalogue D02-112, bad form. INTENTIONAL (CWE-20): free-form JSON scalar for structured input.
const typeDefs = `
  scalar JSON
  input UpdateInput { id: String, patch: JSON }
  type Mutation { update(input: UpdateInput): Boolean }
`;
module.exports = typeDefs;
