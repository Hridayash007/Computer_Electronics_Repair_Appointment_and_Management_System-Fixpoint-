
import { ensureDatabase, testConnection } from "./db.js";
import { createUsersTable } from "../models/userModel.js";
import { createInventoryTable } from "../models/inventoryModel.js";
import { createAppointmentsTable } from "../models/appointmentModel.js";

export async function initDb() {
  await ensureDatabase();
  await testConnection();

  await createUsersTable();
  await createInventoryTable();
   await createAppointmentsTable();


  console.log("Database tables initialized successfully.");
}
