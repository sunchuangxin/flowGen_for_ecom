import Database from "better-sqlite3";
import { drizzle } from "drizzle-orm/better-sqlite3";
import * as schema from "@/infrastructure/persistence/schema";

const sqlite = new Database("data/flowgen.db");

export const db = drizzle(sqlite, { schema });
