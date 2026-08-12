import { Router } from "express";

import {
  createChallanController,
  getChallansController,
  getChallanByIdController,
} from "../controllers/challan.controller";

import { authenticateToken } from "../middleware/auth.middleware";
import { authorizeRoles } from "../middleware/role.middleware";

const router = Router();

// View challans
router.get(
  "/",
  authenticateToken,
  getChallansController
);

// View challan details
router.get(
  "/:id",
  authenticateToken,
  getChallanByIdController
);

// Create Draft / Confirmed challan
router.post(
  "/",
  authenticateToken,
  authorizeRoles("ADMIN", "SALES"),
  createChallanController
);

export default router;
