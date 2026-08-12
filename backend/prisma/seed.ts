import "dotenv/config";
import bcrypt from "bcrypt";
import { prisma } from "../src/utils/prisma";

async function main() {
  const passwordHash = await bcrypt.hash(
    "Admin@12345",
    12
  );

  const admin = await prisma.user.upsert({
    where: {
      email: "admin@nexuserp.com",
    },
    update: {
      name: "NEXUS Administrator",
      passwordHash,
      role: "ADMIN",
      isActive: true,
    },
    create: {
      name: "NEXUS Administrator",
      email: "admin@nexuserp.com",
      passwordHash,
      role: "ADMIN",
      isActive: true,
    },
  });

  console.log("Admin user created/updated:");
  console.log({
    id: admin.id,
    name: admin.name,
    email: admin.email,
    role: admin.role,
  });
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });