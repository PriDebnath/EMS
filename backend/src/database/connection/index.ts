

import { Pool } from "pg"
import { drizzle,  } from "drizzle-orm/node-postgres"
import { env } from "../../utils/load-env"
import * as schema from "../model/index"

const isProduction = process.env.NODE_ENV === 'production';

export const pool = new Pool({
connectionString:  env.PG_DATABASE_URL,
  ...(isProduction && { ssl: { rejectUnauthorized:  false } })
})

export const db = drizzle(pool, { schema: schema})

export const connectDB = async () => {
    try {
        await pool.connect()
        console.info("🟩 DB connected")
    } catch (err) {
        console.error("🟥 DB connection failed: ", err)
        process.exit(1)
    }
 }

