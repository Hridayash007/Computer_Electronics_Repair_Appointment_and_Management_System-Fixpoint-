
import pool from "../config/db.js";

import {
  isValidTechnicianStatusTransition,
} from "../utils/appointmentStatus.js";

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

// Create attachment table
export async function createAppointmentAttachmentsTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS appointment_attachments (
      id SERIAL PRIMARY KEY,

      appointment_id INTEGER NOT NULL
        REFERENCES appointments(id) ON DELETE CASCADE,

      file_path TEXT NOT NULL,
      original_name VARCHAR(255) NOT NULL,
      mime_type VARCHAR(100) NOT NULL,

      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    )
  `);
}

// Create appointment and save its attachments together
export async function createAppointment(appointment, attachments = []) {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const {
      customer_id,
      device_type,
      brand_model,
      problem_description,
      preferred_date,
      preferred_time,
    } = appointment;

    const result = await client.query(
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

    const newAppointment = result.rows[0];

    for (const file of attachments) {
      await client.query(
        `INSERT INTO appointment_attachments (
          appointment_id,
          file_path,
          original_name,
          mime_type
        )
        VALUES ($1, $2, $3, $4)`,
        [
          newAppointment.id,
          `/uploads/appointments/${file.filename}`,
          file.originalname,
          file.mimetype,
        ]
      );
    }

    await client.query("COMMIT");

    return newAppointment;
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}

// Get appointments belonging to one customer
export async function findAppointmentsByCustomer(customerId) {
  const result = await pool.query(
    `SELECT
      a.*,
      COALESCE(
        (
          SELECT json_agg(
            json_build_object(
              'id', att.id,
              'file_path', att.file_path,
              'original_name', att.original_name,
              'mime_type', att.mime_type
            )
          )
          FROM appointment_attachments att
          WHERE att.appointment_id = a.id
        ),
        '[]'::json
      ) AS attachments
     FROM appointments a
     WHERE a.customer_id = $1
     ORDER BY a.created_at DESC`,
    [customerId]
  );

  return result.rows;
}

// Get all appointments with customer, technician and attachment details
export async function findAllAppointments() {
  const result = await pool.query(`
    SELECT
      a.id,
      a.customer_id,
      a.device_type,
      a.brand_model,
      a.problem_description,
      a.preferred_date,
      a.preferred_time,
      a.status,
      a.technician_id,
      a.created_at,
      a.updated_at,

      customer.name AS customer_name,
      customer.email AS customer_email,

      technician.name AS technician_name,

      COALESCE(
        (
          SELECT json_agg(
            json_build_object(
              'id', att.id,
              'file_path', att.file_path,
              'original_name', att.original_name,
              'mime_type', att.mime_type
            )
          )
          FROM appointment_attachments att
          WHERE att.appointment_id = a.id
        ),
        '[]'::json
      ) AS attachments

    FROM appointments a

    INNER JOIN users customer
      ON a.customer_id = customer.id

    LEFT JOIN users technician
      ON a.technician_id = technician.id

    ORDER BY a.created_at DESC
  `);

  return result.rows;
}


export async function assignTechnician(appointmentId, technicianId) {
  const result = await pool.query(
    `UPDATE appointments
     SET technician_id = $1,
         updated_at = NOW()
     WHERE id = $2
     RETURNING *`,
    [technicianId, appointmentId]
  );

  return result.rows[0];
}

export async function findAppointmentsByTechnician(technicianId) {
  const result = await pool.query(
    `SELECT
       a.*,
       customer.name AS customer_name,
       customer.email AS customer_email,
       COALESCE(
         (
           SELECT json_agg(
             json_build_object(
               'id', att.id,
               'file_path', att.file_path,
               'original_name', att.original_name,
               'mime_type', att.mime_type
             )
           )
           FROM appointment_attachments att
           WHERE att.appointment_id = a.id
         ),
         '[]'::json
       ) AS attachments
     FROM appointments a
     INNER JOIN users customer
       ON a.customer_id = customer.id
     WHERE a.technician_id = $1
     ORDER BY a.preferred_date ASC, a.preferred_time ASC`,
    [technicianId]
  );

  return result.rows;
}

// Technician: Update the status of their assigned appointment
export async function updateTechnicianAppointmentStatus(
  appointmentId,
  technicianId,
  status
) {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    // Find and lock the appointment assigned to this technician
    const currentResult = await client.query(
      `SELECT id, status
       FROM appointments
       WHERE id = $1
         AND technician_id = $2
       FOR UPDATE`,
      [appointmentId, technicianId]
    );

    if (currentResult.rows.length === 0) {
      await client.query("ROLLBACK");
      return null;
    }

    const currentStatus = currentResult.rows[0].status;

    // Validate the transition before updating
    if (!isValidTechnicianStatusTransition(currentStatus, status)) {
      const error = new Error(
        `Cannot change status from ${currentStatus} to ${status}`
      );

      error.statusCode = 400;
      throw error;
    }

    const result = await client.query(
      `UPDATE appointments
       SET status = $1,
           updated_at = NOW()
       WHERE id = $2
         AND technician_id = $3
       RETURNING *`,
      [status, appointmentId, technicianId]
    );

    await client.query("COMMIT");

    return result.rows[0];
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}


// Customer: Cancel their own appointment
export async function cancelCustomerAppointment(
  appointmentId,
  customerId
) {
  const result = await pool.query(
    `UPDATE appointments
     SET status = 'cancelled',
         updated_at = NOW()
     WHERE id = $1
       AND customer_id = $2
       AND status IN ('pending', 'confirmed')
     RETURNING *`,
    [appointmentId, customerId]
  );

  return result.rows[0] || null;
}

// Customer: Reschedule their own appointment
export async function rescheduleCustomerAppointment(
  appointmentId,
  customerId,
  preferredDate,
  preferredTime
) {
  const result = await pool.query(
    `UPDATE appointments
     SET preferred_date = $1,
         preferred_time = $2,
         updated_at = NOW()
     WHERE id = $3
       AND customer_id = $4
       AND status IN ('pending', 'confirmed')
     RETURNING *`,
    [
      preferredDate,
      preferredTime,
      appointmentId,
      customerId,
    ]
  );

  return result.rows[0] || null;
}
