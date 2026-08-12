import { z } from "zod";

export const createProductSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Product name must be at least 2 characters"),

  sku: z
    .string()
    .trim()
    .min(2, "SKU is required"),

  category: z
    .string()
    .trim()
    .min(2, "Category is required"),

  unitPrice: z
    .coerce
    .number()
    .nonnegative("Unit price cannot be negative"),

  currentStock: z
    .coerce
    .number()
    .int("Stock must be a whole number")
    .nonnegative("Stock cannot be negative"),

  minimumStock: z
    .coerce
    .number()
    .int("Minimum stock must be a whole number")
    .nonnegative("Minimum stock cannot be negative"),

  warehouseLocation: z
    .string()
    .trim()
    .min(2, "Warehouse location is required"),
});

export const updateProductSchema =
  createProductSchema.partial();

export type CreateProductInput =
  z.infer<typeof createProductSchema>;

export type UpdateProductInput =
  z.infer<typeof updateProductSchema>;