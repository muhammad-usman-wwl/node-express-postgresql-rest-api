const fs = require("fs");
const path = require("path");
const pool = require("./db");

async function migrate() {
  const sql = fs.readFileSync(path.join(__dirname, "..", "sql", "schema.sql"), "utf8");
  await pool.query(sql);
  console.log("tasks table is ready");
  await pool.end();
}

migrate().catch((err) => {
  console.error("migration failed:", err.message);
  process.exit(1);
});
