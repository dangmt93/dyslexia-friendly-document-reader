import Database from "better-sqlite3";
import path from "path";

// 1. Point to the database file
const databaseDirectory = path.join(process.cwd(), "database");
const databasePath = path.join(databaseDirectory, "relexia.sqlite");

// 2. Open in read-only mode.
// No pragmas, no table creation, no seeding!
export const db = new Database(databasePath, { readonly: true });
