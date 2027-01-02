
import { Router } from "express";

import {
  bookAppointment,
  getMyAppointments,
  getAllAppointments,
} from "../controllers/appointmentController.js";

import {
  requireAuth,
  requireAdmin,
  requireTechnician,
} from "../middleware/authMiddleware.js";

import {
  uploadAppointments,
} from "../middleware/uploadMiddleware.js";

import {
  getTechnicians,
  assignTechnicianToAppointment,
  getMyJobs,
} from "../controllers/technicianController.js";

import {
  getTechnicians,
  assignTechnicianToAppointment,
  getMyJobs,
  updateMyJobStatus,
} from "../controllers/technicianController.js";

const router = Router();

// Customer: Book appointment with optional attachments
router.post(
  "/",
  requireAuth,
  uploadAppointments,
  bookAppointment
);

// Customer: View own appointments
router.get("/my", requireAuth, getMyAppointments);

// Admin: View all appointments
router.get("/admin", requireAuth, requireAdmin, getAllAppointments);

// Admin: Get all technicians
router.get(
  "/technicians",
  requireAuth,
  requireAdmin,
  getTechnicians
);

// Admin: Assign or reassign technician
router.patch(
  "/:id/assign",
  requireAuth,
  requireAdmin,
  assignTechnicianToAppointment
);

// Technician: View assigned jobs
router.get(
  "/technician/my-jobs",
  requireAuth,
  requireTechnician,
  getMyJobs
);

export default router;

// Technician: Update status of an assigned job
router.patch(
  "/technician/:id/status",
  requireAuth,
  requireTechnician,
  updateMyJobStatus
);