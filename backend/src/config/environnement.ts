import "dotenv/config";
import { z } from "zod";

const schema_environnement = z.object({
  NODE_ENV: z.string().default("development"),
  ENVIRONNEMENT: z.string().default("developpement"),
  PORT_BACKEND: z.coerce.number().default(4000),
  DATABASE_URL: z.string().min(1),
  JWT_SECRET_ACCESS: z.string().min(16),
  JWT_SECRET_REFRESH: z.string().min(16),
  REDIS_URL: z.string().default("redis://localhost:6379"),
  MEILI_URL: z.string().default("http://localhost:7700"),
  MEILI_MASTER_KEY: z.string().min(3),
  URL_FRONTEND: z.string().default("http://localhost:3000"),
  WEBHOOK_SECRET: z.string().min(6),
  PAYSTACK_SECRET_KEY: z.string().default("dev"),
  CINETPAY_API_KEY: z.string().default("dev"),
  CINETPAY_SITE_ID: z.string().default("dev"),
  TWILIO_ACCOUNT_SID: z.string().default("dev"),
  TWILIO_AUTH_TOKEN: z.string().default("dev"),
  TWILIO_PHONE: z.string().default("+221000000000"),
  RESEND_API_KEY: z.string().default("dev")
});

export const environnement = schema_environnement.parse(process.env);
export const est_production = environnement.ENVIRONNEMENT === "production";
