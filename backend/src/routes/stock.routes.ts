import { Router } from "express";

import { createStockMovementController } from "../controllers/stock.controller";

import { authenticateToken } from "../middleware/auth.middleware";
import { authorizeRoles } from "../middleware/role.middleware";

const router = Router();

// Create stock IN/OUT movement
router.post(
  "/movements",
  authenticateToken,
  authorizeRoles("ADMIN", "WAREHOUSE"),
  createStockMovementController
);

export default router;