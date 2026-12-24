import { Router } from "express";
import {
  register,
  login,
  logout,
  updateAvatar,
} from "../controllers/authController.js";

import { requireAuth } from "../middleware/authMiddleware.js";
import { uploadAvatar } from "../middleware/uploadMiddleware.js";

const router = Router();

router.post("/register", register);
router.post("/login", login);
router.post("/logout", logout);

router.get("/me", requireAuth, (req, res) => {
  res.json({
    message: "User authenticated",
    user: req.user
  });
});

router.patch(
  "/profile-picture",
  requireAuth,
  uploadAvatar,
  updateAvatar
);

export default router;