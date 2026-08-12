import { Request, Response } from "express";
import { AuthRequest } from "../middleware/auth.middleware";

import {
  createChallanSchema,
} from "../validators/challan.validator";

import {
  createChallan,
  getChallans,
  getChallanById,
} from "../services/challan.service";

export async function createChallanController(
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

    const validation = createChallanSchema.safeParse(
      req.body
    );

    if (!validation.success) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: validation.error.flatten().fieldErrors,
      });
    }

    const challan = await createChallan({
      ...validation.data,
      createdById: req.user.userId,
    });

    return res.status(201).json({
      success: true,
      message:
        validation.data.status === "CONFIRMED"
          ? "Sales challan confirmed successfully"
          : "Sales challan saved as draft successfully",
      data: challan,
    });
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Unable to create sales challan";

    if (
      message === "Customer not found" ||
      message === "One or more products were not found"
    ) {
      return res.status(404).json({
        success: false,
        message,
      });
    }

    if (
      message.startsWith("Insufficient stock") ||
      message.includes("cannot be added more than once")
    ) {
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

export async function getChallansController(
  req: Request,
  res: Response
) {
  try {
    const pageNumber = Number(
      req.query.page ?? 1
    );

    const limitNumber = Number(
      req.query.limit ?? 10
    );

    const page =
      Number.isInteger(pageNumber) &&
      pageNumber > 0
        ? pageNumber
        : 1;

    const limit =
      Number.isInteger(limitNumber) &&
      limitNumber > 0 &&
      limitNumber <= 100
        ? limitNumber
        : 10;

    const result = await getChallans(
      page,
      limit
    );

    return res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Unable to fetch challans",
    });
  }
}

export async function getChallanByIdController(
  req: Request,
  res: Response
) {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid challan ID",
      });
    }

    const challan = await getChallanById(id);

    if (!challan) {
      return res.status(404).json({
        success: false,
        message: "Challan not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: challan,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Unable to fetch challan",
    });
  }
}