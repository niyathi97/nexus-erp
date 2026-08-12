import { Response } from "express";
import { AuthRequest } from "../middleware/auth.middleware";
import { stockMovementSchema } from "../validators/stock.validator";
import { createStockMovement } from "../services/stock.service";

export async function createStockMovementController(
  req: AuthRequest,
  res: Response
) {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }

    const validation = stockMovementSchema.safeParse(
      req.body
    );

    if (!validation.success) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: validation.error.flatten().fieldErrors,
      });
    }

    const result = await createStockMovement({
      ...validation.data,
      createdById: req.user.userId,
    });

    return res.status(201).json({
      success: true,
      message: "Stock movement recorded successfully",
      data: result,
    });
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Unable to create stock movement";

    if (message === "Product not found") {
      return res.status(404).json({
        success: false,
        message,
      });
    }

    if (message.startsWith("Insufficient stock")) {
      return res.status(400).json({
        success: false,
        message,
      });
    }

    return res.status(500).json({
      success: false,
      message,
    });
  }
}