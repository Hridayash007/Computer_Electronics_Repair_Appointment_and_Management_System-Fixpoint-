
import { AppError } from "../utils/AppError.js";
import {
  createAppointment,
  findAppointmentsByCustomer,
} from "../models/appointmentModel.js";

// Create appointment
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
    throw new AppError("Please provide all appointment details", 400);
  }

  const appointment = await createAppointment({
    customer_id: req.user.id,
    device_type: device_type.trim(),
    brand_model: brand_model.trim(),
    problem_description: problem_description.trim(),
    preferred_date,
    preferred_time,
  });

  res.status(201).json({
    message: "Appointment booked successfully",
    appointment,
  });
}

// Get logged-in customer's appointments
export async function getMyAppointments(req, res) {
  const appointments = await findAppointmentsByCustomer(req.user.id);

  res.json({
    appointments,
  });
}
