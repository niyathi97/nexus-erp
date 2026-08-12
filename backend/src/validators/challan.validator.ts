import { z } from "zod";

const challanItemSchema = z.object({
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
});

export const createChallanSchema = z.object({
  customerId: z
    .coerce
    .number()
    .int()
    .positive("Customer ID must be a positive number"),

  items: z
    .array(challanItemSchema)
    .min(1, "At least one product is required"),

  status: z
    .enum(["DRAFT", "CONFIRMED"])
    .default("DRAFT"),
});

export type CreateChallanInput =
  z.infer<typeof createChallanSchema>;