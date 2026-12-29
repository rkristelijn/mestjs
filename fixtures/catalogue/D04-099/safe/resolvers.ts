// catalogue D04-099, safe form: query and nested field both check the user.
export const resolvers = {
  Query: {
    me: (_: unknown, __: unknown, ctx: any) => {
      if (!ctx.user) throw new Error('unauthenticated');
      return ctx.db.user.find(ctx.user.id);
    },
  },
  User: {
    invoices: (user: any, _: unknown, ctx: any) => {
      if (!ctx.user || ctx.user.id !== user.id) throw new Error('forbidden');
      return ctx.db.invoice.findAll(user.id);
    },
  },
};
