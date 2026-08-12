import { z } from "zod";

export const stockMovementSchema = z.object({
  productId: z
    .coerce
    .number()
    .int()
    .positive("Product ID must be a positive number"),

  quantity: z
    .coerce
    .number()
    .int()
    .positive("Quantity must be greater than zero"),

  movementType: z.enum(["IN", "OUT"]),

  reason: z
    .string()
    .trim()
    .min(2, "Reason is required"),
});

export type StockMovementInput =
  z.infer<typeof stockMovementSchema>;