import { betterAuth } from 'better-auth';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { db } from '../server/index.js'; // your drizzle instance

export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: 'pg',
  }),
  socialProviders: {
    github: {
      clientId: process.env.GITHUB_CLIENT_ID!,
      clientSecret: process.env.GITHUB_CLIENT_SECRET!,
    },
  },
  trustedOrigins: [
    process.env.FRONTEND_DEVELOPMENT_URL!,
    'https://scribblenotes.vercel.app',
  ],
  advanced: {
    cookies: { state: { attributes: { sameSite: 'none', secure: true } } },
    ipAddress: {
      ipAddressHeaders: ['true-client-ip', 'cf-connecting-ip'],
    },
  },
});
