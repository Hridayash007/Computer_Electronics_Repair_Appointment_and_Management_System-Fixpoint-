
import { Router } from "express";

import {
  bookAppointment,
  getMyAppointments,
  getAllAppointments,
} from "../controllers/appointmentController.js";

import {
  requireAuth,
  requireAdmin,
} from "../middleware/authMiddleware.js";

import {
  uploadAppointments,
} from "../middleware/uploadMiddleware.js";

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

export default router;
