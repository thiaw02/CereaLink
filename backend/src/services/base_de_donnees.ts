import { PrismaClient } from "@prisma/client";

export const prisma = new PrismaClient({
  log: process.env.ENVIRONNEMENT === "production" ? ["error"] : ["query", "warn", "error"]
});

