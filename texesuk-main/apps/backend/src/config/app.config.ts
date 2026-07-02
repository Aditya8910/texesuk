import { env } from "../lib/env.js";

export const config = {
  app: {
    name: "texesuk",
    version: "0.1.0",
    env: env.NODE_ENV,
    port: env.PORT,
  },
  cors: {
    origin: env.CORS_ORIGIN.split(","),
    credentials: true,
  },
  rateLimit: {
    windowMs: 15 * 60 * 1000,
    max: 100,
  },
  logger: {
    level: env.LOG_LEVEL,
  },
} as const;
