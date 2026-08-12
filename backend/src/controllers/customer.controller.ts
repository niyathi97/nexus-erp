import { Request, Response } from "express";
import {
  createCustomer,
  getCustomers,
  getCustomerById,
  updateCustomer,
  addCustomerFollowUp,
} from "../services/customer.service";

import {
  createCustomerSchema,
  updateCustomerSchema,
  followUpSchema,
} from "../validators/customer.validator";

import { AuthRequest } from "../middleware/auth.middleware";

export async function createCustomerController(
  req: AuthRequest,
  res: Response
) {
  try {
    const validation = createCustomerSchema.safeParse(req.body);

    if (!validation.success) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: validation.error.flatten().fieldErrors,
      });
    }

    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }

    const customer = await createCustomer({
      ...validation.data,
      createdById: req.user.userId,
    });

    return res.status(201).json({
      success: true,
      message: "Customer created successfully",
      data: customer,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Unable to create customer",
    });
  }
}

export async function getCustomersController(
  req: Request,
  res: Response
) {
  try {
    const search =
      typeof req.query.search === "string"
        ? req.query.search
        : undefined;

    const pageNumber = Number(req.query.page ?? 1);
    const limitNumber = Number(req.query.limit ?? 10);

    const page =
      Number.isInteger(pageNumber) && pageNumber > 0
        ? pageNumber
        : 1;

    const limit =
      Number.isInteger(limitNumber) &&
      limitNumber > 0 &&
      limitNumber <= 100
        ? limitNumber
        : 10;

    const result = await getCustomers(
      search,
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
          : "Unable to fetch customers",
    });
  }
}

export async function getCustomerByIdController(
  req: Request,
  res: Response
) {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid customer ID",
      });
    }

    const customer = await getCustomerById(id);

    if (!customer) {
      return res.status(404).json({
        success: false,
        message: "Customer not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: customer,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Unable to fetch customer",
    });
  }
}

export async function updateCustomerController(
  req: AuthRequest,
  res: Response
) {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid customer ID",
      });
    }

    const validation = updateCustomerSchema.safeParse(
      req.body
    );

    if (!validation.success) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: validation.error.flatten().fieldErrors,
      });
    }

    const customer = await updateCustomer(
      id,
      validation.data
    );

    return res.status(200).json({
      success: true,
      message: "Customer updated successfully",
      data: customer,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Unable to update customer",
    });
  }
}

export async function addCustomerFollowUpController(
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

    const customerId = Number(req.params.id);

    if (
      !Number.isInteger(customerId) ||
      customerId <= 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid customer ID",
      });
    }

    const validation = followUpSchema.safeParse(
      req.body
    );

    if (!validation.success) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: validation.error.flatten().fieldErrors,
      });
    }

    const followUp = await addCustomerFollowUp(
      customerId,
      {
        ...validation.data,
        createdById: req.user.userId,
      }
    );

    return res.status(201).json({
      success: true,
      message: "Follow-up added successfully",
      data: followUp,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Unable to add follow-up",
    });
  }
}