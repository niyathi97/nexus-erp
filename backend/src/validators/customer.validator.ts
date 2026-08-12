import { z } from "zod";

export const createCustomerSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Customer name must be at least 2 characters"),

  mobile: z
    .string()
    .trim()
    .min(10, "Mobile number must be at least 10 characters"),

  email: z
    .string()
    .trim()
    .email("Please provide a valid email address")
    .optional()
    .or(z.literal("")),

  businessName: z
    .string()
    .trim()
    .min(2, "Business name is required"),

  gstNumber: z
    .string()
    .trim()
    .optional()
    .or(z.literal("")),

  customerType: z.enum([
    "RETAIL",
    "WHOLESALE",
    "DISTRIBUTOR",
  ]),

  address: z
    .string()
    .trim()
    .min(5, "Address is required"),

  status: z
    .enum(["LEAD", "ACTIVE", "INACTIVE"])
    .optional(),

  followUpDate: z
    .coerce
    .date()
    .optional(),

  notes: z
    .string()
    .trim()
    .optional()
    .or(z.literal("")),
});

export const updateCustomerSchema =
  createCustomerSchema.partial();

export const followUpSchema = z.object({
  note: z
    .string()
    .trim()
    .min(2, "Follow-up note is required"),

  followUpDate: z
    .coerce
    .date(),
});

export type CreateCustomerInput =
  z.infer<typeof createCustomerSchema>;

export type UpdateCustomerInput =
  z.infer<typeof updateCustomerSchema>;

export type FollowUpInput =
  z.infer<typeof followUpSchema>;