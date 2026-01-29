import NextAuth from "next-auth";
import GitHub from "next-auth/providers/github";

export const { handlers, signIn, signOut, auth } = NextAuth({
  // Skip Prisma adapter - use JWT sessions for edge compatibility
  // Users will be created on first conversation
  session: { strategy: "jwt" },
  providers: [
    GitHub({
      clientId: process.env.AUTH_GITHUB_ID,
      clientSecret: process.env.AUTH_GITHUB_SECRET,
    }),
  ],
  pages: {
    signIn: "/login",
  },
  callbacks: {
    jwt({ token, user, profile }) {
      if (user) {
        token.id = user.id;
      }
      // Store GitHub profile info
      if (profile) {
        token.image = profile.avatar_url as string;
        token.name = (profile.name as string) || (profile.login as string);
        token.email = profile.email as string;
        token.githubId = profile.id?.toString();
      }
      return token;
    },
    session({ session, token }) {
      if (session.user) {
        // Use GitHub ID as the user ID for consistency
        session.user.id = (token.githubId as string) || token.sub || "";
        session.user.image = (token.image || token.picture) as string;
        session.user.name = token.name as string;
      }
      return session;
    },
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const isOnChat = nextUrl.pathname === "/";

      if (isOnChat) {
        if (isLoggedIn) return true;
        return false;
      }

      return true;
    },
  },
});
