import { prisma } from "../utils/prisma";

export async function createCustomer(data: {
  name: string;
  mobile: string;
  email?: string;
  businessName: string;
  gstNumber?: string;
  customerType: "RETAIL" | "WHOLESALE" | "DISTRIBUTOR";
  address: string;
  status?: "LEAD" | "ACTIVE" | "INACTIVE";
  followUpDate?: Date;
  notes?: string;
  createdById: number;
}) {
  return prisma.customer.create({
    data: {
      name: data.name,
      mobile: data.mobile,
      email: data.email,
      businessName: data.businessName,
      gstNumber: data.gstNumber,
      customerType: data.customerType,
      address: data.address,
      status: data.status ?? "LEAD",
      followUpDate: data.followUpDate,
      notes: data.notes,
      createdById: data.createdById,
    },
  });
}

export async function getCustomers(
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
            mobile: {
              contains: search,
              mode: "insensitive" as const,
            },
          },
          {
            businessName: {
              contains: search,
              mode: "insensitive" as const,
            },
          },
          {
            email: {
              contains: search,
              mode: "insensitive" as const,
            },
          },
        ],
      }
    : undefined;

  const [customers, total] = await Promise.all([
    prisma.customer.findMany({
      where,
      skip,
      take: limit,
      orderBy: {
        createdAt: "desc",
      },
    }),

    prisma.customer.count({
      where,
    }),
  ]);

  return {
    customers,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
}

export async function getCustomerById(id: number) {
  return prisma.customer.findUnique({
    where: { id },
    include: {
      followUps: {
        orderBy: {
          createdAt: "desc",
        },
      },
      challans: {
        orderBy: {
          createdAt: "desc",
        },
      },
    },
  });
}

export async function updateCustomer(
  id: number,
  data: {
    name?: string;
    mobile?: string;
    email?: string;
    businessName?: string;
    gstNumber?: string;
    customerType?: "RETAIL" | "WHOLESALE" | "DISTRIBUTOR";
    address?: string;
    status?: "LEAD" | "ACTIVE" | "INACTIVE";
    followUpDate?: Date;
    notes?: string;
  }
) {
  return prisma.customer.update({
    where: { id },
    data,
  });
}

export async function addCustomerFollowUp(
  customerId: number,
  data: {
    note: string;
    followUpDate: Date;
    createdById: number;
  }
) {
  return prisma.customerFollowUp.create({
    data: {
      customerId,
      note: data.note,
      followUpDate: data.followUpDate,
      createdById: data.createdById,
    },
  });
}