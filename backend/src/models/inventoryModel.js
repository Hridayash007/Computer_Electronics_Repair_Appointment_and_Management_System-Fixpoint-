
import pool from "../config/db.js";

// Create inventory table
export async function createInventoryTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS inventory (
      id SERIAL PRIMARY KEY,
      name VARCHAR(150) NOT NULL,
      category VARCHAR(100) NOT NULL,
      stock INTEGER NOT NULL DEFAULT 0 CHECK (stock >= 0),
      reorder_level INTEGER NOT NULL DEFAULT 0 CHECK (reorder_level >= 0),
      created_at TIMESTAMP NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMP NOT NULL DEFAULT NOW()
    )
  `);
}

// Get all inventory parts
export async function getAllParts() {
  const result = await pool.query(
    "SELECT * FROM inventory ORDER BY id DESC"
  );

  return result.rows;
}

// Get one inventory part
export async function getPartById(id) {
  const result = await pool.query(
    "SELECT * FROM inventory WHERE id = $1",
    [id]
  );

  return result.rows[0];
}

// Add inventory part
export async function createPart(name, category, stock, reorderLevel) {
  const result = await pool.query(
    `INSERT INTO inventory (name, category, stock, reorder_level)
     VALUES ($1, $2, $3, $4)
     RETURNING *`,
    [name, category, stock, reorderLevel]
  );

  return result.rows[0];
}

// Update inventory part
export async function updatePart(id, name, category, stock, reorderLevel) {
  const result = await pool.query(
    `UPDATE inventory
     SET name = $1,
         category = $2,
         stock = $3,
         reorder_level = $4,
         updated_at = NOW()
     WHERE id = $5
     RETURNING *`,
    [name, category, stock, reorderLevel, id]
  );

  return result.rows[0];
}

// Delete inventory part
export async function deletePart(id) {
  const result = await pool.query(
    "DELETE FROM inventory WHERE id = $1 RETURNING *",
    [id]
  );

  return result.rows[0];
}
