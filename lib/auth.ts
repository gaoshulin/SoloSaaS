import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Credentials({
      name: "Credentials",
      credentials: {
        username: { label: "Username", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (
          typeof credentials?.username !== "string" ||
          typeof credentials?.password !== "string"
        ) {
          return null;
        }

        const username = credentials.username.trim().toLowerCase();
        const password = credentials.password;
        if (!username || !password) return null;

        const [{ db }, { users }, { eq }, { verifyPassword }] =
          await Promise.all([
            import("@/lib/db"),
            import("@/lib/db/schema"),
            import("drizzle-orm"),
            import("@/lib/password"),
          ]);

        const [user] = await db
          .select()
          .from(users)
          .where(eq(users.username, username))
          .limit(1);
        if (!user || !verifyPassword(password, user.passwordHash)) return null;

        return {
          id: user.id,
          name: user.username,
        };
      },
    }),
  ],
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/login",
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.username = user.name;
      }
      return token;
    },
    async session({ session, token }) {
      if (token && session.user && typeof token.id === "string") {
        session.user.id = token.id;
        if (typeof token.username === "string") {
          session.user.name = token.username;
        }
      }
      return session;
    },
  },
});
