import { Router } from "express";
import {
  loginController,
  getCurrentUser,
} from "../controllers/auth.controller";
import { authenticateToken } from "../middleware/auth.middleware";

const router = Router();

// Login
router.post("/login", loginController);

// Get currently authenticated user
router.get(
  "/me",
  authenticateToken,
  getCurrentUser
);

export default router;