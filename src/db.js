const { Pool } = require("pg");

// One shared pool for the whole app. The connection string comes from
// the environment, never from code you commit.
const pool = new Pool({
  connectionString:
    process.env.DATABASE_URL ||
    "postgres://postgres:postgres@localhost:5432/tasksdb",
});

module.exports = pool;
