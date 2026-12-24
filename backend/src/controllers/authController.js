
import bcrypt from "bcryptjs";
import { AppError } from "../utils/AppError.js";
import { validateRegister, validateLogin } from "../utils/validator.js";
import {
  signToken,
  COOKIE_NAME,
  cookieOptions,
  clearCookieOptions,
} from "../utils/token.js";
import {
  createUser,
  findByEmail,
  updateProfilePicture,
} from "../models/userModel.js";
export async function register(req, res) {
  const error = validateRegister(req.body);

  if (error) {
    throw new AppError(error, 400);
  }

  const name = req.body.name.trim();
  const email = req.body.email.trim().toLowerCase();
  const role = req.body.role;

  // Only customers and technicians can register publicly.
  if (!["customer", "technician"].includes(role)) {
    throw new AppError(
      "Only customer and technician accounts can be registered",
      403
    );
  }

  const existing = await findByEmail(email);

  if (existing) {
    throw new AppError("Email already registered", 409);
  }

  const passwordHash = await bcrypt.hash(req.body.password, 10);

  const user = await createUser(name, email, passwordHash, role);

  res.status(201).json({
    message: "Registered successfully",
    user,
  });
}

export async function login(req, res) {
  const error = validateLogin(req.body);

  if (error) {
    throw new AppError(error, 400);
  }

  const email = req.body.email.trim().toLowerCase();
  const user = await findByEmail(email);

  // Verify selected role.
  if (user && req.body.role !== user.role) {
    throw new AppError(
      "This account is not registered as the selected role",
      401
    );
  }

  const passwordMatches = user
    ? await bcrypt.compare(req.body.password, user.password_hash)
    : false;

  if (!user || !passwordMatches) {
    throw new AppError("Invalid email or password", 401);
  }

  const token = signToken(user.id);

  res.cookie(COOKIE_NAME, token, cookieOptions);

  res.json({
    message: "Logged in successfully",
    user: {
  id: user.id,
  name: user.name,
  email: user.email,
  role: user.role,
  profile_picture: user.profile_picture,
  created_at: user.created_at,
},
  });
}

export function logout(req, res) {
  res.clearCookie(COOKIE_NAME, clearCookieOptions);

  res.json({
    message: "Logged out successfully",
  });
}

export async function updateAvatar(req, res) {
  if (!req.file) {
    throw new AppError("Please select a profile picture", 400);
  }

  const profilePicture = `/uploads/avatars/${req.file.filename}`;

  const user = await updateProfilePicture(
    req.user.id,
    profilePicture
  );

  if (!user) {
    throw new AppError("User not found", 404);
  }

  res.json({
    message: "Profile picture updated successfully",
    user,
  });
}