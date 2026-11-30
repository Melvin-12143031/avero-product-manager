import pg from "pg";

const { Pool } = pg;

const isTestEnvironment = process.env.NODE_ENV === "test";

const connectionString = isTestEnvironment
  ? process.env.TEST_DATABASE_URL
  : process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error(
    `Missing ${isTestEnvironment ? "TEST_DATABASE_URL" : "DATABASE_URL"} environment variable`,
  );
}

const pool = new Pool({
  connectionString,
  ssl: {
    rejectUnauthorized: false,
  },
});

export default pool;
