
import pool from "../config/db.js";

export async function createAppointmentsTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS appointments (
      id SERIAL PRIMARY KEY,

      customer_id INTEGER NOT NULL
        REFERENCES users(id) ON DELETE CASCADE,

      device_type VARCHAR(100) NOT NULL,
      brand_model VARCHAR(150) NOT NULL,
      problem_description TEXT NOT NULL,

      preferred_date DATE NOT NULL,
      preferred_time TIME NOT NULL,

      status VARCHAR(30) NOT NULL DEFAULT 'pending'
        CHECK (
          status IN (
            'pending',
            'confirmed',
            'received',
            'diagnosing',
            'in_progress',
            'ready_for_pickup',
            'completed',
            'cancelled'
          )
        ),

      technician_id INTEGER
        REFERENCES users(id) ON DELETE SET NULL,

      created_at TIMESTAMP NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMP NOT NULL DEFAULT NOW()
    )
  `);
}

// Create a new appointment
export async function createAppointment(appointment) {
  const {
    customer_id,
    device_type,
    brand_model,
    problem_description,
    preferred_date,
    preferred_time,
  } = appointment;

  const result = await pool.query(
    `INSERT INTO appointments (
      customer_id,
      device_type,
      brand_model,
      problem_description,
      preferred_date,
      preferred_time
    )
    VALUES ($1, $2, $3, $4, $5, $6)
    RETURNING *`,
    [
      customer_id,
      device_type,
      brand_model,
      problem_description,
      preferred_date,
      preferred_time,
    ]
  );

  return result.rows[0];
}

// Get appointments belonging to one customer
export async function findAppointmentsByCustomer(customerId) {
  const result = await pool.query(
    `SELECT *
     FROM appointments
     WHERE customer_id = $1
     ORDER BY created_at DESC`,
    [customerId]
  );

  return result.rows;
}
