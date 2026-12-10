import { createInterface } from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import pool from "../config/db.js";

const prompt = createInterface({ input, output });

try {
  console.warn("This permanently removes every FixPoint user account.");
  const confirmation = await prompt.question('Type "RESET USERS" to continue: ');

  if (confirmation !== "RESET USERS") {
    console.log("User reset cancelled.");
    process.exitCode = 1;
  } else {
    const result = await pool.query("DELETE FROM users");
    console.log(`Removed ${result.rowCount} user account(s).`);
  }
} catch (error) {
  console.error("Could not reset users:", error.message);
  process.exitCode = 1;
} finally {
  prompt.close();
  await pool.end();
}
