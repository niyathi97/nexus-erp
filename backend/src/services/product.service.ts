import { prisma } from "../utils/prisma";

export async function createProduct(data: {
  name: string;
  sku: string;
  category: string;
  unitPrice: number;
  currentStock: number;
  minimumStock: number;
  warehouseLocation: string;
  createdById: number;
}) {
  return prisma.product.create({
    data: {
      name: data.name,
      sku: data.sku,
      category: data.category,
      unitPrice: data.unitPrice,
      currentStock: data.currentStock,
      minimumStock: data.minimumStock,
      warehouseLocation: data.warehouseLocation,
      createdById: data.createdById,
    },
  });
}

export async function getProducts(
  search?: string,
  page = 1,
  limit = 10
) {
  const skip = (page - 1) * limit;

  const where = search
    ? {
        OR: [
          {
            name: {
              contains: search,
              mode: "insensitive" as const,
            },
          },
          {
            sku: {
              contains: search,
              mode: "insensitive" as const,
            },
          },
          {
            category: {
              contains: search,
              mode: "insensitive" as const,
            },
          },
        ],
      }
    : undefined;

  const [products, total] = await Promise.all([
    prisma.product.findMany({
      where,
      skip,
      take: limit,
      orderBy: {
        createdAt: "desc",
      },
    }),

    prisma.product.count({
      where,
    }),
  ]);

  return {
    products,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
}

export async function getProductById(id: number) {
  return prisma.product.findUnique({
    where: { id },
    include: {
      stockMovements: {
        orderBy: {
          createdAt: "desc",
        },
      },
    },
  });
}

export async function updateProduct(
  id: number,
  data: {
    name?: string;
    sku?: string;
    category?: string;
    unitPrice?: number;
    minimumStock?: number;
    warehouseLocation?: string;
  }
) {
  return prisma.product.update({
    where: { id },
    data,
  });
}

export async function getStockMovements(
  productId?: number
) {
  return prisma.stockMovement.findMany({
    where: productId
      ? {
          productId,
        }
      : undefined,
    include: {
      product: true,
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
  });
}