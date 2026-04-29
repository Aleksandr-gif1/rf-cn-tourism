import dotenv from 'dotenv';
import { z } from 'zod';

dotenv.config();

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().positive().default(4000),
  CORS_ORIGIN: z.string().default('http://localhost:3000'),
  DATABASE_URL: z.string().min(1, 'DATABASE_URL is required'),
  JWT_SECRET: z.string().min(16, 'JWT_SECRET must be at least 16 characters'),
  JWT_EXPIRES_IN: z.string().default('7d'),
  COOKIE_NAME: z.string().default('token'),
  COOKIE_DOMAIN: z.string().optional().default(''),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  // eslint-disable-next-line no-console
  console.error('❌ Invalid environment variables:', parsed.error.flatten().fieldErrors);
  process.exit(1);
}

const raw = parsed.data;

export const env = {
  NODE_ENV: raw.NODE_ENV,
  PORT: raw.PORT,
  CORS_ORIGINS: raw.CORS_ORIGIN.split(',').map((o) => o.trim()).filter(Boolean),
  DATABASE_URL: raw.DATABASE_URL,
  JWT_SECRET: raw.JWT_SECRET,
  JWT_EXPIRES_IN: raw.JWT_EXPIRES_IN,
  COOKIE_NAME: raw.COOKIE_NAME,
  COOKIE_DOMAIN: raw.COOKIE_DOMAIN || undefined,
  IS_PROD: raw.NODE_ENV === 'production',
} as const;
