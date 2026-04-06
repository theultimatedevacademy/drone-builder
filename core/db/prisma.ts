// core/db/prisma.ts

import { PrismaClient } from "../../generated/prisma/client";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";

let prisma: PrismaClient | null = null;

export function initPrisma(databaseUrl: string) {
  const adapter = new PrismaBetterSqlite3({
    url: databaseUrl,
  });

  prisma = new PrismaClient({
    adapter,
  });

  return prisma;
}

export function getPrisma() {
  if (!prisma) {
    throw new Error("Prisma not initialized");
  }
  return prisma;
}
