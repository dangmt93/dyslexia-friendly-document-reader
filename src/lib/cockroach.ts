import { Pool } from "pg";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
    throw new Error("DATABASE_URL is not set.");
}

declare global {
    // Prevents creating too many pools during Next.js hot reload in development.
    // eslint-disable-next-line no-var
    var cockroachPool: Pool | undefined;
}

export const cockroachPool =
    globalThis.cockroachPool ??
    new Pool({
        connectionString,
    });

if (process.env.NODE_ENV !== "production") {
    globalThis.cockroachPool = cockroachPool;
}