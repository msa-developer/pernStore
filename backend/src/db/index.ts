import { drizzle } from "drizzle-orm/node-postgres";
import { ENV } from "../config/env";
import { Pool } from "pg";
import * as schema from "./schema";

if (!ENV.DB_URL) throw new Error("db url not found");

const pool = new Pool({ connectionString: ENV.DB_URL });

pool.on("connect", () => {
  console.log("connected to db");
});

pool.on("error", (err) => {
  console.log("error while connecting to db : ", err);
});

export const db = drizzle({ client: pool, schema });
