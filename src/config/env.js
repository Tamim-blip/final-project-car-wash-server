import "dotenv/config";

/**
 * Reads a required environment variable.
 * Stops the app early with a clear message if it is missing.
 */
function required(name) {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
}

/**
 * Central place for all environment variables.
 * Import `env` instead of reading `process.env` directly.
 */
export const env = {
  nodeEnv: process.env.NODE_ENV || "development",
  port: Number(process.env.PORT) || 3001,

  // MongoDB database shared with the Next.js / Better Auth app.
  mongoUri: required("BETTER_AUTH_DB_URL"),

  // Frontend origin used by CORS.
  clientUrl: process.env.CLIENT_URL || "http://localhost:3000",

  // Better Auth base URL. Used later to verify JWTs through its JWKS endpoint.
  betterAuthUrl: process.env.BETTER_AUTH_URL || "http://localhost:3000",

  // Stripe values are optional for now. Payments are added in a later phase.
  stripeSecretKey: process.env.STRIPE_SECRET_KEY || "",
  stripeWebhookSecret: process.env.STRIPE_WEBHOOK_SECRET || "",
};
