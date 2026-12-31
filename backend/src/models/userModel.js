
import pool from "../config/db.js";

export async function createUsersTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      email VARCHAR(255) UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      role VARCHAR(20) NOT NULL DEFAULT 'customer'
        CHECK (role IN ('admin', 'technician', 'customer')),
      profile_picture TEXT,
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    )
  `);

  // Add profile picture column to existing databases.
  await pool.query(`
    ALTER TABLE users
    ADD COLUMN IF NOT EXISTS profile_picture TEXT
  `);

  // Bring databases created by the earlier student/teacher scaffold up to date.
  await pool.query(`
    UPDATE users
    SET role = CASE role
      WHEN 'student' THEN 'customer'
      WHEN 'teacher' THEN 'technician'
      ELSE role
    END
    WHERE role IN ('student', 'teacher')
  `);

  await pool.query(
    "ALTER TABLE users ALTER COLUMN role SET DEFAULT 'customer'"
  );

  await pool.query(
    "ALTER TABLE users DROP CONSTRAINT IF EXISTS users_role_check"
  );

  await pool.query(`
    ALTER TABLE users
    ADD CONSTRAINT users_role_check
    CHECK (role IN ('admin', 'technician', 'customer'))
  `);
}

const PUBLIC_COLUMNS =
  "id, name, email, role, profile_picture, created_at";

export async function findByEmail(email) {
  const result = await pool.query(
    "SELECT * FROM users WHERE email = $1",
    [email]
  );

  return result.rows[0];
}

export async function findById(id) {
  const result = await pool.query(
    `SELECT ${PUBLIC_COLUMNS} FROM users WHERE id = $1`,
    [id]
  );

  return result.rows[0];
}

export async function createUser(
  name,
  email,
  passwordHash,
  role = "customer"
) {
  const result = await pool.query(
    `INSERT INTO users (name, email, password_hash, role)
     VALUES ($1, $2, $3, $4)
     RETURNING ${PUBLIC_COLUMNS}`,
    [name, email, passwordHash, role]
  );

  return result.rows[0];
}

export async function updateProfilePicture(userId, profilePicture) {
  const result = await pool.query(
    `UPDATE users
     SET profile_picture = $1
     WHERE id = $2
     RETURNING ${PUBLIC_COLUMNS}`,
    [profilePicture, userId]
  );

  return result.rows[0];
}


export async function findAllTechnicians() {
  const result = await pool.query(
    `SELECT id, name, email, profile_picture, created_at
     FROM users
     WHERE role = 'technician'
     ORDER BY name ASC`
  );

  return result.rows;
}
