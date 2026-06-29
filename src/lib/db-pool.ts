import { Pool, type PoolConfig } from "pg";

/**
 * PostgreSQL pool config for Neon and other cloud providers.
 * DATABASE_URL should use Neon's pooled connection string with ?sslmode=require
 */
export function getPoolConfig(): PoolConfig {
  const connectionString = process.env.DATABASE_URL;

  if (!connectionString) {
    throw new Error("DATABASE_URL is not set");
  }

  const needsSsl =
    connectionString.includes("neon.tech") ||
    connectionString.includes("sslmode=require") ||
    process.env.NODE_ENV === "production";

  return {
    connectionString,
    max: 10,
    ...(needsSsl && {
      ssl: { rejectUnauthorized: false },
    }),
  };
}
