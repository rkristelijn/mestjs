// catalogue D02-112, safe form: specific types and enum instead of a JSON scalar.
const typeDefs = `
  enum Theme { LIGHT DARK }
  input UpdateInput { id: ID!, theme: Theme, nickname: String }
  type Mutation { update(input: UpdateInput!): Boolean }
`;
module.exports = typeDefs;
