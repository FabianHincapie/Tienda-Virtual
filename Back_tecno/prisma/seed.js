import "dotenv/config";
import bcrypt from "bcrypt";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import pgPkg from "pg";

const { Pool } = pgPkg;

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter: new PrismaPg(pool) });

async function main() {
  // Crear vendedor
  const passwordHash = await bcrypt.hash("123456", 10);

  const seller = await prisma.user.upsert({
    where: { email: "seller@test.com" },
    update: {},
    create: { name: "Vendedor", email: "seller@test.com", passwordHash, role: "SELLER" },
  });

  // Crear productos
  const p1 = await prisma.product.create({
    data: {
      title: "iPhone 13",
      description: "iPhone 13 128GB. Excelente estado.",
      price: 2500000,
      stock: 10,
      sellerId: seller.id,
      images: { create: [{ url: "http://localhost:4000/images/iphone.jpg" }] },
    },
  });

  const p2 = await prisma.product.create({
    data: {
      title: "Audífonos Bluetooth",
      description: "Cancelación de ruido, batería larga.",
      price: 120000,
      stock: 30,
      sellerId: seller.id,
      images: { create: [{ url: "http://localhost:4000/images/audifonos.jpg" }] },
    },
  });

  const p3 = await prisma.product.create({
    data: {
      title: "Teclado Mecánico",
      description: "Ideal para gaming y programación.",
      price: 180000,
      stock: 20,
      sellerId: seller.id,
      images: { create: [{ url: "http://localhost:4000/images/teclado.jpg" }] },
    },
  });

  const p4 = await prisma.product.create({
    data: {
      title: "Monitor 24''",
      description: "Full HD 75Hz.",
      price: 650000,
      stock: 8,
      sellerId: seller.id,
      images: { create: [{ url: "http://localhost:4000/images/monitor.jpg" }] },
    },
  });

  console.log("Seed OK ✅");
  console.log("Seller login: seller@test.com / 123456");
  console.log("Products:", [p1.id, p2.id, p3.id, p4.id]);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });
