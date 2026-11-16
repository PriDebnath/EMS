import { migrate } from "drizzle-orm/node-postgres/migrator";
import { db } from "./connection";

async function runMigration() {
  console.log("\n==================================");
  console.log("       DAAKO DATABASE MIGRATION");
  console.log("==================================\n");

  try {
    console.log("⏳ Starting database migration...\n");

    await migrate(db, {
      migrationsFolder: "./src/database/migrations/drizzle",
    });

    console.log("\n==================================");
    console.log("✅ DATABASE MIGRATION SUCCESSFUL");
    console.log("==================================\n");

    process.exitCode = 0;
  } catch (error) {
    console.error("\n==================================");
    console.error("❌ DATABASE MIGRATION FAILED");
    console.error("==================================\n");

    console.error(error);

    process.exitCode = 1;
  }
}

runMigration();