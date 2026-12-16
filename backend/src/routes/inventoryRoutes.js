
import { Router } from "express";

import {
  getInventory,
  addInventoryPart,
  editInventoryPart,
  removeInventoryPart
} from "../controllers/inventoryController.js";

import {
  requireAuth,
  requireAdmin
} from "../middleware/authMiddleware.js";

const router = Router();

// Require login and admin role
router.use(requireAuth, requireAdmin);

// GET all inventory parts
router.get("/", getInventory);

// CREATE a new inventory part
router.post("/", addInventoryPart);

// UPDATE an inventory part
router.put("/:id", editInventoryPart);

// DELETE an inventory part
router.delete("/:id", removeInventoryPart);

export default router;
