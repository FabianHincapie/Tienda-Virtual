import "dotenv/config";

import prismaPkg from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import pgPkg from "pg";

const { PrismaClient } = prismaPkg;
const { Pool } = pgPkg;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL, // aquí ya tienes localhost:5433
});

const adapter = new PrismaPg(pool);

export const prisma = new PrismaClient({ adapter });
