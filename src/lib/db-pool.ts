import { Pool, type PoolConfig } from "pg";

/**
 * Builds pg Pool config for Supabase / cloud PostgreSQL.
 * - Enables SSL for Supabase hosts (required on Windows)
 * - Password must be URL-encoded in DATABASE_URL (@ → %40, etc.)
 */
export function getPoolConfig(): PoolConfig {
  const connectionString = process.env.DATABASE_URL;

  if (!connectionString) {
    throw new Error("DATABASE_URL is not set");
  }

  const isSupabase = connectionString.includes("supabase.co");

  return {
    connectionString,
    max: 10,
    ...(isSupabase && {
      ssl: { rejectUnauthorized: false },
    }),
  };
}
