
import { Router } from "express";

import {
  bookAppointment,
  getMyAppointments,
} from "../controllers/appointmentController.js";

import { requireAuth } from "../middleware/authMiddleware.js";

const router = Router();

// Book a new appointment
router.post("/", requireAuth, bookAppointment);

// Get logged-in customer's appointments
router.get("/my", requireAuth, getMyAppointments);

export default router;
