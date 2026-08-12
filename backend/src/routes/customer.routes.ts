import { Router } from "express";

import {
  createCustomerController,
  getCustomersController,
  getCustomerByIdController,
  updateCustomerController,
  addCustomerFollowUpController,
} from "../controllers/customer.controller";

import { authenticateToken } from "../middleware/auth.middleware";
import { authorizeRoles } from "../middleware/role.middleware";

const router = Router();

// View/search customers
router.get(
  "/",
  authenticateToken,
  getCustomersController
);

// View a specific customer
router.get(
  "/:id",
  authenticateToken,
  getCustomerByIdController
);

// Add customer
router.post(
  "/",
  authenticateToken,
  authorizeRoles("ADMIN", "SALES"),
  createCustomerController
);

// Edit customer
router.put(
  "/:id",
  authenticateToken,
  authorizeRoles("ADMIN", "SALES"),
  updateCustomerController
);

// Add customer follow-up
router.post(
  "/:id/follow-ups",
  authenticateToken,
  authorizeRoles("ADMIN", "SALES"),
  addCustomerFollowUpController
);

export default router;