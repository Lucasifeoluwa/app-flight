import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';

/**
 * Simple credentials flow.
 * The `login` provider mocks a backend: any valid email + password (>= 8 chars)
 * signs in. Swap `authorize` for a real API call when the backend is ready.
 */
export const { handlers, signIn, signOut, auth, unstable_update } = NextAuth({
  providers: [
    Credentials({
      id: 'login',
      name: 'login',
      credentials: {
        email: {},
        password: {},
        name: {},
      },
      authorize: async (credentials) => {
        const email = String(credentials?.email ?? '');
        const password = String(credentials?.password ?? '');
        const name = String(credentials?.name ?? '');

        if (!email.includes('@') || password.length < 8) {
          return null;
        }

        // TODO: replace with real backend auth call
        const fallbackName = email
          .split('@')[0]
          .replace(/[._-]+/g, ' ')
          .replace(/\b\w/g, (c) => c.toUpperCase());

        return {
          id: email,
          email,
          name: name || fallbackName,
          token: 'mock-token',
        };
      },
    }),
  ],
  pages: {
    error: '/sign-in',
    signIn: '/sign-in',
    signOut: '/sign-in',
  },
  session: {
    strategy: 'jwt',
    maxAge: 60 * 60 * 24 * 5,
  },
  secret: `${process.env.AUTH_SECRET}`,

  callbacks: {
    jwt: async ({ trigger, token, session, user }) => {
      if (trigger === 'update') {
        const updatedToken = token;
        updatedToken.data = session;
        return updatedToken;
      }

      if (user) {
        token.data = user;
      }
      return token;
    },

    session: async ({ session, token }) => {
      const data = token.data as {
        token?: string;
        name?: string;
        email?: string;
      };

      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-ignore
      session.token = data?.token;

      if (session.user && data?.name) {
        session.user.name = data.name;
      }

      return session;
    },

    authorized: async ({ auth }) => {
      return !!auth;
    },

    redirect({ url, baseUrl }) {
      // Allows relative callback URLs
      if (url.startsWith('/')) return `${baseUrl}${url}`;
      // Allows callback URLs on the same origin
      else if (new URL(url).origin === baseUrl) return url;
      return baseUrl;
    },
  },
});
