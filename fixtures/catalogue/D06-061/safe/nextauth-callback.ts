// catalogue D06-061, safe form: NextAuth session callback, not a cookie configuration.
export const callbacks = {
  async session({ session, token }) {
    session.user.id = token.sub;
    return session;
  },
};
