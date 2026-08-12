import { prisma } from "../utils/prisma";

function generateChallanNumber() {
  const timestamp = Date.now();

  const random = Math.floor(
    1000 + Math.random() * 9000
  );

  return `CH-${timestamp}-${random}`;
}

export async function createChallan(data: {
  customerId: number;
  items: {
    productId: number;
    quantity: number;
  }[];
  status: "DRAFT" | "CONFIRMED";
  createdById: number;
}) {
  return prisma.$transaction(async (tx) => {
    // ==========================================
    // 1. Verify customer
    // ==========================================

    const customer = await tx.customer.findUnique({
      where: {
        id: data.customerId,
      },
    });

    if (!customer) {
      throw new Error("Customer not found");
    }

    // ==========================================
    // 2. Prevent duplicate products in one challan
    // ==========================================

    const productIds = data.items.map(
      (item) => item.productId
    );

    if (new Set(productIds).size !== productIds.length) {
      throw new Error(
        "A product cannot be added more than once to the same challan"
      );
    }

    // ==========================================
    // 3. Fetch products
    // ==========================================

    const products = await tx.product.findMany({
      where: {
        id: {
          in: productIds,
        },
        isActive: true,
      },
    });

    if (products.length !== productIds.length) {
      throw new Error(
        "One or more products were not found"
      );
    }

    // ==========================================
    // 4. Calculate total quantity
    // ==========================================

    const totalQuantity = data.items.reduce(
      (total, item) => total + item.quantity,
      0
    );

    // ==========================================
    // 5. If CONFIRMED, verify stock
    // ==========================================

    if (data.status === "CONFIRMED") {
      for (const item of data.items) {
        const product = products.find(
          (product) => product.id === item.productId
        );

        if (!product) {
          throw new Error("Product not found");
        }

        if (product.currentStock < item.quantity) {
          throw new Error(
            `Insufficient stock for ${product.name}. Available stock: ${product.currentStock}, requested: ${item.quantity}`
          );
        }
      }
    }

    // ==========================================
    // 6. Generate automatic challan number
    // ==========================================

    const challanNumber = generateChallanNumber();

    // ==========================================
    // 7. Create challan
    // ==========================================

    const challan = await tx.challan.create({
      data: {
        challanNumber,
        customerId: data.customerId,
        totalQuantity,
        status: data.status,
        createdById: data.createdById,

        items: {
          create: data.items.map((item) => {
            const product = products.find(
              (product) =>
                product.id === item.productId
            )!;

            return {
              productId: product.id,

              // Product snapshot
              productName: product.name,
              sku: product.sku,
              unitPrice: product.unitPrice,

              quantity: item.quantity,
            };
          }),
        },
      },

      include: {
        customer: true,
        items: true,
      },
    });

    // ==========================================
    // 8. Reduce stock if CONFIRMED
    // ==========================================

    if (data.status === "CONFIRMED") {
      for (const item of data.items) {
        const product = products.find(
          (product) => product.id === item.productId
        )!;

        const updatedProduct =
          await tx.product.updateMany({
            where: {
              id: product.id,
              currentStock: {
                gte: item.quantity,
              },
            },

            data: {
              currentStock: {
                decrement: item.quantity,
              },
            },
          });

        // This protects against stock going negative
        if (updatedProduct.count !== 1) {
          throw new Error(
            `Insufficient stock for ${product.name}`
          );
        }

        // ========================================
        // 9. Record OUT stock movement
        // ========================================

        await tx.stockMovement.create({
          data: {
            productId: product.id,
            quantity: item.quantity,
            movementType: "OUT",
            reason: `Sales challan ${challanNumber}`,
            createdById: data.createdById,
          },
        });
      }
    }

    return challan;
  });
}

export async function getChallans(
  page = 1,
  limit = 10
) {
  const skip = (page - 1) * limit;

  const [challans, total] = await Promise.all([
    prisma.challan.findMany({
      skip,
      take: limit,

      include: {
        customer: true,
        items: true,
        createdBy: {
          select: {
            id: true,
            name: true,
            role: true,
          },
        },
      },

      orderBy: {
        createdAt: "desc",
      },
    }),

    prisma.challan.count(),
  ]);

  return {
    challans,

    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(
        total / limit
      ),
    },
  };
}

export async function getChallanById(
  id: number
) {
  return prisma.challan.findUnique({
    where: {
      id,
    },

    include: {
      customer: true,
      items: true,

      createdBy: {
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
        },
      },
    },
  });
}