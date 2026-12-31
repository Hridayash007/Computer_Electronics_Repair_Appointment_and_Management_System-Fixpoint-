import { verifyToken } from "../utils/token.js";
import { findById } from "../models/userModel.js";
import { AppError } from "../utils/AppError.js";

export async function requireAuth(req, res, next) {
  const token = req.cookies?.token;

  if (!token) {
    return next(new AppError("Please login first", 401));
  }

  try {
    const decoded = verifyToken(token);
    const user = await findById(decoded.id);

    if (!user) {
      return next(new AppError("User not found", 401));
    }

    req.user = user;
    next();

  } catch (error) {
    if (error.name === "JsonWebTokenError" ||
        error.name === "TokenExpiredError") {
      return next(new AppError("Invalid or expired token", 401));
    }

    next(error);
  } 
}

export function requireAdmin(req, res, next) {
  if (req.user?.role !== "admin") {
    return next(new AppError("Admin access required", 403));
  }

  next();
}


export function requireTechnician(req, res, next) {
  if (req.user?.role !== "technician") {
    return next(new AppError("Technician access required", 403));
  }

  next();
}
