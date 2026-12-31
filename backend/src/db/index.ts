import { Pool } from "pg";
import { ENV } from "../config/env";
import { drizzle } from "drizzle-orm/node-postgres";
import * as schema from "./schema";

const pool = new Pool({
  connectionString: ENV.DB_URL,
});

export const db = drizzle({ client: pool, schema });
