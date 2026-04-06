// core/test/prismaTest.ts

import { initPrisma, getPrisma } from "../db/prisma";

async function test() {
  initPrisma("file:./db/drone.db");

  const prisma = getPrisma();

  const motor = await prisma.motor.create({
    data: {
      name: "Test Motor",
      kv: 1000,
      maxThrust: 3,
      weight: 120,
    },
  });

  console.log("Inserted:", motor);
}

test();
