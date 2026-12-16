
import "dotenv/config";
import bcrypt from "bcryptjs";
import pool from "./db.js";
import {
  createUsersTable,
  findByEmail,
  createUser,
} from "../models/userModel.js";

async function seedAdmin() {
  const name = process.env.ADMIN_NAME;
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;

  if (!name || !email || !password) {
    throw new Error(
      "ADMIN_NAME, ADMIN_EMAIL and ADMIN_PASSWORD must be configured in .env"
    );
  }

  if (password.length < 8 || password.length > 72) {
    throw new Error("Admin password must be between 8 and 72 characters");
  }

  await createUsersTable();

  const existingAdmin = await findByEmail(email);

  if (existingAdmin) {
    if (existingAdmin.role !== "admin") {
      throw new Error(
        "This email already belongs to a non-admin account. Choose another ADMIN_EMAIL."
      );
    }

    console.log("Admin account already exists. No changes made.");
    return;
  }

  const passwordHash = await bcrypt.hash(password, 10);

  await createUser(name.trim(), email, passwordHash, "admin");

  console.log("Admin account created successfully.");
  console.log(`Admin email: ${email}`);
}

seedAdmin()
  .catch((error) => {
    console.error("Admin seeding failed:", error.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    await pool.end();
  });
