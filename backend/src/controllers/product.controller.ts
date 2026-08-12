import { Request, Response } from "express";
import { AuthRequest } from "../middleware/auth.middleware";

import {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  getStockMovements,
} from "../services/product.service";

import {
  createProductSchema,
  updateProductSchema,
} from "../validators/product.validator";

export async function createProductController(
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

    const validation = createProductSchema.safeParse(
      req.body
    );

    if (!validation.success) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: validation.error.flatten().fieldErrors,
      });
    }

    const product = await createProduct({
      ...validation.data,
      createdById: req.user.userId,
    });

    return res.status(201).json({
      success: true,
      message: "Product created successfully",
      data: product,
    });
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Unable to create product";

    return res.status(500).json({
      success: false,
      message,
    });
  }
}

export async function getProductsController(
  req: Request,
  res: Response
) {
  try {
    const search =
      typeof req.query.search === "string"
        ? req.query.search
        : undefined;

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

    const result = await getProducts(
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
          : "Unable to fetch products",
    });
  }
}

export async function getProductByIdController(
  req: Request,
  res: Response
) {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID",
      });
    }

    const product = await getProductById(id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: product,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Unable to fetch product",
    });
  }
}

export async function updateProductController(
  req: AuthRequest,
  res: Response
) {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID",
      });
    }

    const validation = updateProductSchema.safeParse(
      req.body
    );

    if (!validation.success) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: validation.error.flatten().fieldErrors,
      });
    }

    const product = await updateProduct(
      id,
      validation.data
    );

    return res.status(200).json({
      success: true,
      message: "Product updated successfully",
      data: product,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Unable to update product",
    });
  }
}

export async function getStockMovementsController(
  req: Request,
  res: Response
) {
  try {
    const productId = req.query.productId
      ? Number(req.query.productId)
      : undefined;

    if (
      productId !== undefined &&
      (!Number.isInteger(productId) ||
        productId <= 0)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID",
      });
    }

    const movements =
      await getStockMovements(productId);

    return res.status(200).json({
      success: true,
      data: movements,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Unable to fetch stock movements",
    });
  }
}