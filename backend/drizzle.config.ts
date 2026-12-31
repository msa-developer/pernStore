import { defineConfig } from "drizzle-kit";
import { ENV } from "./src/config/env.ts";

export default defineConfig({
  dialect: "postgresql",
  schema: "./src/db/schema.ts",
  driver: "pglite",
  out: "./drizzle",
  dbCredentials: {
    url: ENV.DB_URL!,
  },
});
