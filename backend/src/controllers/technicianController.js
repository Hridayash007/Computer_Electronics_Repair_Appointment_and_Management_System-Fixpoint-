
import { AppError } from "../utils/AppError.js";

import { findAllTechnicians } from "../models/userModel.js";

import {
  assignTechnician,
  findAppointmentsByTechnician,
  updateTechnicianAppointmentStatus,
} from "../models/appointmentModel.js";

import {
  TECHNICIAN_UPDATABLE_STATUSES,
} from "../utils/appointmentStatus.js";

// Admin: Get all technicians
export async function getTechnicians(req, res) {
  const technicians = await findAllTechnicians();

  res.json({
    message: "Technicians retrieved successfully",
    technicians,
  });
}

// Admin: Assign or reassign a technician
export async function assignTechnicianToAppointment(req, res) {
  const appointmentId = Number(req.params.id);
  const technicianId = Number(req.body.technician_id);

  if (!Number.isInteger(appointmentId) || appointmentId <= 0) {
    throw new AppError("Invalid appointment ID", 400);
  }

  if (!Number.isInteger(technicianId) || technicianId <= 0) {
    throw new AppError("Please select a valid technician", 400);
  }

  const technicians = await findAllTechnicians();

  const technicianExists = technicians.some(
    (technician) => technician.id === technicianId
  );

  if (!technicianExists) {
    throw new AppError("Technician not found", 404);
  }

  const appointment = await assignTechnician(
    appointmentId,
    technicianId
  );

  if (!appointment) {
    throw new AppError("Appointment not found", 404);
  }

  res.json({
    message: "Technician assigned successfully",
    appointment,
  });
}

// Technician: Get jobs assigned to the logged-in technician
export async function getMyJobs(req, res) {
  const appointments = await findAppointmentsByTechnician(req.user.id);

  res.json({
    message: "Assigned jobs retrieved successfully",
    appointments,
  });
}

// Technician: Update the status of an assigned appointment
export async function updateMyJobStatus(req, res) {
  const appointmentId = Number(req.params.id);
  const { status } = req.body;

  if (!Number.isInteger(appointmentId) || appointmentId <= 0) {
    throw new AppError("Invalid appointment ID", 400);
  }

  if (!TECHNICIAN_UPDATABLE_STATUSES.includes(status)) {
    throw new AppError("Invalid technician appointment status", 400);
  }

  const appointment = await updateTechnicianAppointmentStatus(
    appointmentId,
    req.user.id,
    status
  );

  if (!appointment) {
    throw new AppError(
      "Appointment not found or not assigned to you",
      404
    );
  }

  res.json({
    message: "Appointment status updated successfully",
    appointment,
  });
}
