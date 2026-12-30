
import fs from "node:fs/promises";

import { AppError } from "../utils/AppError.js";
import {
  createAppointment,
  findAppointmentsByCustomer,
  findAllAppointments,
} from "../models/appointmentModel.js";

// Create appointment with optional attachments
export async function bookAppointment(req, res) {
  const {
    device_type,
    brand_model,
    problem_description,
    preferred_date,
    preferred_time,
  } = req.body;

  if (
    !device_type?.trim() ||
    !brand_model?.trim() ||
    !problem_description?.trim() ||
    !preferred_date ||
    !preferred_time
  ) {
    // Remove uploaded files if appointment details are invalid
    await Promise.all(
      (req.files || []).map((file) =>
        fs.unlink(file.path).catch(() => {})
      )
    );

    throw new AppError("Please provide all appointment details", 400);
  }

  try {
    const appointment = await createAppointment(
      {
        customer_id: req.user.id,
        device_type: device_type.trim(),
        brand_model: brand_model.trim(),
        problem_description: problem_description.trim(),
        preferred_date,
        preferred_time,
      },
      req.files || []
    );

    res.status(201).json({
      message: "Appointment booked successfully",
      appointment,
    });
  } catch (error) {
    // Remove uploaded files if database saving fails
    await Promise.all(
      (req.files || []).map((file) =>
        fs.unlink(file.path).catch(() => {})
      )
    );

    throw error;
  }
}

// Get logged-in customer's appointments
export async function getMyAppointments(req, res) {
  const appointments = await findAppointmentsByCustomer(req.user.id);

  res.json({
    appointments,
  });
}

// Get all appointments (Admin only)
export async function getAllAppointments(req, res) {
  const appointments = await findAllAppointments();

  res.json({
    message: "Appointments retrieved successfully",
    appointments,
  });
}
