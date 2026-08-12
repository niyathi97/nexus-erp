import { Request, Response } from "express";
import { loginUser } from "../services/auth.service";
import { loginSchema } from "../validators/auth.validator";
import { AuthRequest } from "../middleware/auth.middleware";

export async function loginController(
  req: Request,
  res: Response
) {
  try {
    const validation = loginSchema.safeParse(req.body);

    if (!validation.success) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: validation.error.flatten().fieldErrors,
      });
    }

    const { email, password } = validation.data;

    const result = await loginUser(email, password);

    return res.status(200).json({
      success: true,
      message: "Login successful",
      data: result,
    });
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Unable to login";

    return res.status(401).json({
      success: false,
      message,
    });
  }
}

export function getCurrentUser(
  req: AuthRequest,
  res: Response
) {
  if (!req.user) {
    return res.status(401).json({
      success: false,
      message: "Authentication required",
    });
  }

  return res.status(200).json({
    success: true,
    data: {
      userId: req.user.userId,
      role: req.user.role,
    },
  });
}