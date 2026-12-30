
import { ensureDatabase, testConnection } from "./db.js";
import { createUsersTable } from "../models/userModel.js";
import { createInventoryTable } from "../models/inventoryModel.js";
import {
  createAppointmentsTable,
  createAppointmentAttachmentsTable,
} from "../models/appointmentModel.js";

export async function initDb() {
  await ensureDatabase();
  await testConnection();

  await createUsersTable();
  await createInventoryTable();
  await createAppointmentsTable();
  await createAppointmentAttachmentsTable();

  console.log("Database tables initialized successfully.");
}
