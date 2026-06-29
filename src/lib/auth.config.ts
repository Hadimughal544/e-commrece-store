import type { NextAuthConfig } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";

export const authConfig: NextAuthConfig = {
  pages: {
    signIn: "/login",
    error: "/login",
  },
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
      allowDangerousEmailAccountLinking: true,
    }),
    Credentials({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      authorize: () => null,
    }),
  ],
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const isAdmin = auth?.user?.role === "ADMIN";
      const { pathname } = nextUrl;

      const authRoutes = ["/login", "/register", "/forgot-password", "/reset-password"];
      const protectedRoutes = ["/account", "/checkout"];
      const isAdminRoute = pathname.startsWith("/admin");

      if (authRoutes.some((route) => pathname.startsWith(route)) && isLoggedIn) {
        return Response.redirect(new URL("/", nextUrl));
      }

      if (protectedRoutes.some((route) => pathname.startsWith(route)) && !isLoggedIn) {
        const loginUrl = new URL("/login", nextUrl);
        loginUrl.searchParams.set("callbackUrl", pathname);
        return Response.redirect(loginUrl);
      }

      if (isAdminRoute && !isAdmin) {
        return Response.redirect(new URL("/", nextUrl));
      }

      return true;
    },
    async jwt({ token, user, trigger, session }) {
      if (user) {
        token.id = user.id!;
        token.role = (user as { role?: "ADMIN" | "CUSTOMER" }).role ?? "CUSTOMER";
        token.avatar = user.avatar ?? user.image ?? null;
      }

      if (trigger === "update" && session) {
        token.name = session.name;
        token.avatar = session.avatar;
      }

      return token;
    },
    async session({ session, token }) {
      if (token) {
        session.user.id = token.id as string;
        session.user.role = token.role as "ADMIN" | "CUSTOMER";
        session.user.avatar = token.avatar as string | null;
      }
      return session;
    },
  },
  session: { strategy: "jwt" },
};
