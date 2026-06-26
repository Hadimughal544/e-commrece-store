import "dotenv/config";
import { Pool } from "pg";
import { getPoolConfig } from "../src/lib/db-pool";

async function main() {
  const pool = new Pool(getPoolConfig());
  try {
    const result = await pool.query("SELECT 1 AS ok");
    console.log("Database connection OK:", result.rows[0]);
  } catch (error) {
    console.error("Database connection failed:");
    console.error(error instanceof Error ? error.message : error);
    console.error("\nTips:");
    console.error("- Copy the URI from Supabase → Settings → Database");
    console.error("- URL-encode special characters in password (@ → %40)");
    console.error("- Use the Session pooler string if direct connection fails");
    process.exit(1);
  } finally {
    await pool.end();
  }
}

main();
