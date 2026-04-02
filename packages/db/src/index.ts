import { drizzle } from "drizzle-orm/node-mssql";
import * as schema from "./schema/index";

export const db = drizzle({
  connection: {
    server: process.env.FABRIC_SQL_SERVER || "localhost",
    port: parseInt(process.env.FABRIC_SQL_PORT || "1433"),
    database: process.env.FABRIC_SQL_DATABASE || "agenthub",
    user: process.env.FABRIC_SQL_USER || "sa",
    password: process.env.FABRIC_SQL_PASSWORD || "YourStrong!Passw0rd",
    options: {
      encrypt: process.env.NODE_ENV === "production",
      trustServerCertificate: process.env.NODE_ENV !== "production",
    },
  },
  schema,
});

export * from "./schema/index";
