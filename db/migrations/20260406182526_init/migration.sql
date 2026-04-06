-- CreateTable
CREATE TABLE "Motor" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "name" TEXT NOT NULL,
    "kv" INTEGER NOT NULL,
    "maxThrust" REAL NOT NULL,
    "weight" REAL NOT NULL
);
