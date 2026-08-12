import { prisma } from "../utils/prisma";

export async function createStockMovement(data: {
  productId: number;
  quantity: number;
  movementType: "IN" | "OUT";
  reason: string;
  createdById: number;
}) {
  return prisma.$transaction(async (tx) => {
    const product = await tx.product.findUnique({
      where: {
        id: data.productId,
      },
    });

    if (!product) {
      throw new Error("Product not found");
    }

    if (data.movementType === "OUT") {
      if (product.currentStock < data.quantity) {
        throw new Error(
          `Insufficient stock. Available stock: ${product.currentStock}`
        );
      }
    }

    const newStock =
      data.movementType === "IN"
        ? product.currentStock + data.quantity
        : product.currentStock - data.quantity;

    const updatedProduct = await tx.product.update({
      where: {
        id: data.productId,
      },
      data: {
        currentStock: newStock,
      },
    });

    const movement = await tx.stockMovement.create({
      data: {
        productId: data.productId,
        quantity: data.quantity,
        movementType: data.movementType,
        reason: data.reason,
        createdById: data.createdById,
      },
    });

    return {
      product: updatedProduct,
      movement,
    };
  });
}