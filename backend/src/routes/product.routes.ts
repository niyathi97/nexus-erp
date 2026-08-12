import { Router } from "express";

import {
  createProductController,
  getProductsController,
  getProductByIdController,
  updateProductController,
  getStockMovementsController,
} from "../controllers/product.controller";

import { authenticateToken } from "../middleware/auth.middleware";
import { authorizeRoles } from "../middleware/role.middleware";

const router = Router();

// List/search products
router.get(
  "/",
  authenticateToken,
  getProductsController
);

// Stock movement history
router.get(
  "/stock-movements",
  authenticateToken,
  getStockMovementsController
);

// Product details
router.get(
  "/:id",
  authenticateToken,
  getProductByIdController
);

// Create product
router.post(
  "/",
  authenticateToken,
  authorizeRoles("ADMIN", "WAREHOUSE"),
  createProductController
);

// Update product
router.put(
  "/:id",
  authenticateToken,
  authorizeRoles("ADMIN", "WAREHOUSE"),
  updateProductController
);

export default router;