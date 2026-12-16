
import { AppError } from "../utils/AppError.js";

import {
  getAllParts,
  getPartById,
  createPart,
  updatePart,
  deletePart
} from "../models/inventoryModel.js";

// Validate inventory data
function validatePart(data) {
  const { name, category, stock, reorder_level } = data;

  if (
    typeof name !== "string" ||
    !name.trim() ||
    typeof category !== "string" ||
    !category.trim()
  ) {
    throw new AppError("Part name and category are required", 400);
  }

  if (
    !Number.isInteger(stock) ||
    stock < 0 ||
    !Number.isInteger(reorder_level) ||
    reorder_level < 0
  ) {
    throw new AppError(
      "Stock and reorder level must be non-negative whole numbers",
      400
    );
  }

  return {
    name: name.trim(),
    category: category.trim(),
    stock,
    reorderLevel: reorder_level
  };
}

// Validate part ID
function validateId(id) {
  const parsedId = Number(id);

  if (!Number.isInteger(parsedId) || parsedId <= 0) {
    throw new AppError("Invalid inventory part ID", 400);
  }

  return parsedId;
}

// GET all inventory parts
export async function getInventory(req, res) {
  const parts = await getAllParts();

  res.status(200).json({
    success: true,
    count: parts.length,
    parts
  });
}

// CREATE a new inventory part
export async function addInventoryPart(req, res) {
  const data = validatePart(req.body);

  const part = await createPart(
    data.name,
    data.category,
    data.stock,
    data.reorderLevel
  );

  res.status(201).json({
    success: true,
    message: "Inventory part added successfully",
    part
  });
}

// UPDATE an existing inventory part
export async function editInventoryPart(req, res) {
  const id = validateId(req.params.id);
  const data = validatePart(req.body);

  const existingPart = await getPartById(id);

  if (!existingPart) {
    throw new AppError("Inventory part not found", 404);
  }

  const updatedPart = await updatePart(
    id,
    data.name,
    data.category,
    data.stock,
    data.reorderLevel
  );

  res.status(200).json({
    success: true,
    message: "Inventory part updated successfully",
    part: updatedPart
  });
}

// DELETE an inventory part
export async function removeInventoryPart(req, res) {
  const id = validateId(req.params.id);

  const deletedPart = await deletePart(id);

  if (!deletedPart) {
    throw new AppError("Inventory part not found", 404);
  }

  res.status(200).json({
    success: true,
    message: "Inventory part deleted successfully",
    part: deletedPart
  });
}
