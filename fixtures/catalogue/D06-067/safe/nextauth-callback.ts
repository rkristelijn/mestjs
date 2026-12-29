// catalogue D06-067, safe form: a NextAuth session callback has no store option.
import NextAuth from 'next-auth';
export const { handlers, auth } = NextAuth({
  providers: [],
  callbacks: {
    async session({ session, token }) {
      return { ...session, userId: token.sub };
    },
  },
});
