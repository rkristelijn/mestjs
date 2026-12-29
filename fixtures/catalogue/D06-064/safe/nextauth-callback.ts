// catalogue D06-064, safe form: a NextAuth session callback is not express-session.
import NextAuth from 'next-auth';
export const { handlers, auth } = NextAuth({
  providers: [],
  callbacks: {
    async session({ session, token }) {
      return { ...session, userId: token.sub };
    },
  },
});
