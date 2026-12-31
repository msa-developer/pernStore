import { Pool } from "pg";
import { ENV } from "../config/env";
import { drizzle } from "drizzle-orm/node-postgres";
import * as schema from "./schema";

const pool = new Pool({
  connectionString: ENV.DB_URL!,
});

pool.on("connect", () => {
  console.log("connected to db");
});

pool.on("error", (error) => {
  console.log("error while connection : ", error);
});

export const db = drizzle(pool, { schema });
