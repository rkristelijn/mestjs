// catalogue D04-099, bad form. INTENTIONAL (CWE-285): nested field has no check.
export const resolvers = {
  Query: {
    me: (_: unknown, __: unknown, ctx: any) => {
      if (!ctx.user) throw new Error('unauthenticated');
      return ctx.db.user.find(ctx.user.id);
    },
  },
  User: {
    invoices: (user: any, _: unknown, ctx: any) => ctx.db.invoice.findAll(user.id),
  },
};
