import pool from "../config/db.js";

try {
  const result = await pool.query(
    "SELECT id, name, email, role, created_at FROM users ORDER BY id",
  );

  if (result.rowCount === 0) {
    console.log("No FixPoint users found.");
  } else {
    console.table(result.rows);
  }
} catch (error) {
  console.error("Could not list users:", error.message);
  process.exitCode = 1;
} finally {
  await pool.end();
}
